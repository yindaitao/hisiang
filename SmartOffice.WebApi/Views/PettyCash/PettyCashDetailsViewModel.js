require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PettyCashDetailsModel: "Views/Models/PettyCashDetailsModel"
    }
});
define(['Enumerator', 'PettyCashDetailsModel'],
    function (Enumerator, PettyCashDetailsModel) {
        var PettyCashDetailsViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "PettyCashDetailsInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new PettyCashDetailsModel();
            //收款核销
            self.PettyCashDetails = new myModel.PettyCashDetails({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //余额
            self.OpenAmount = ko.observable(0);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    self.OpenAmount(options.baseObject.Balance());
                                    CreateNewObject(myModel.PettyCashDetails, "", self.PettyCashDetails);
                                    flagData(true);
                                    
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    self.OpenAmount(options.baseObject.OpenAmount());
                                    Common.Utilities.ajax("api/PettyCashDetails/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.PettyCashDetails, response.data[0], self.PettyCashDetails);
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.PettyCashDetailsClose(args);
                        }
                    });
                }
                else {
                    app.PettyCashDetailsClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("PettyCashDetails"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.PettyCashCode(options.baseObject.PettyCashCode());
                bindUIModel.PettyCashName(options.baseObject.PettyCashName());
            };

            //保存事件
            self.Save = function (myself, event, callback) {
                try {
                    app.loading(true);
                    
                    if (Common.Utilities.isEmpty(self.PettyCashDetails.PettyCashCode())) {
                        app.message("请选择编码");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.PettyCashDetails.Amount())) {
                        app.message("请输入金额");
                        return false;
                    }
                    Common.Utilities.ajax("api/PettyCashDetails/Save", ko.toJSON(self.PettyCashDetails),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.PettyCashDetails, response.data, self.PettyCashDetails);
                                self.isSave(false);
                                toastr.success('保存成功!');
                                self.closing();
                                app.loading(false);
                                if (options.callback) {
                                    options.callback();
                                }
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
            };
            
        };
        return PettyCashDetailsViewModel;
    });