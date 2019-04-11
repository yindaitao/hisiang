require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BorrowRequestModel: "Views/Models/BorrowRequestModel",
    },
});
define(['Enumerator', 'BorrowRequestModel', 'ChooseFormList'],
    function (Enumerator, BorrowRequestModel, ChooseFormList) {
        var BorrowRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BorrowRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BorrowRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.BorrowRequest = new myModel.BorrowRequest({});

            //列表
            self.BorrowRequestLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    
                                    CreateNewObject(myModel.BorrowRequest, "", self.BorrowRequest);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(),Relationship:"AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/BorrowRequest/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            console.log(response);
                                            Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data[0], self.BorrowRequest);

                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //金额
                amount: ko.observable(0),
            }

            //关闭
            self.closing = function (data, event) {

                console.log(self.BorrowRequest);



                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BorrowRequestClose(args);
                        }
                    });
                }
                else {
                    app.BorrowRequestClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("BorrowRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                
                bindUIModel.OrganizationCode(app.user.organization());
            }

            //事件处理
            {
                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.BorrowRequest.Canceled("Yes");
                                self.BorrowRequest.UIStatus("Modify");
                                save();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //被删除行的集合
                var DeleteDataList = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        console.log(self.BorrowRequest);
                        self.BorrowRequest.DocNum(self.BorrowRequest.DocEntry());
                        Common.Utilities.ajax("api/BorrowRequest/Save", ko.toJSON(self.BorrowRequest),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data, self.BorrowRequest);
                                    if (options.Method === "Search") {
                                        Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data, options.baseObject);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.BorrowRequest(response.data));
                                        self.newEvent();
                                    }
                                    app.message("保存成功！");
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                }

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.BorrowRequest.Approve("Yes");
                        self.BorrowRequest.UIStatus("Modify");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        console.log("")
                        
                        CreateNewObject(myModel.BorrowRequest, "", self.BorrowRequest);
                    } catch (e) {
                        app.message(e);
                    }
                }

               


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            objType: self.BorrowRequest.ObjectType(),
                            FieldValue: self.BorrowRequest.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

        }
        return BorrowRequestViewModel;
    });