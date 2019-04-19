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
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/BorrowRequest/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data[0], self.BorrowRequest);


                                            //可用不可用状态控制
                                            if (self.BorrowRequest.Canceled() === "Yes"//单据已取消
                                                || self.BorrowRequest.DocStatus() === "Close"//单据已关闭
                                                || (self.BorrowRequest.DocStatus() === "Open"
                                                    && self.BorrowRequest.Approve() === "Yes"
                                                    && self.BorrowRequest.ApproveStatus() !== "Rejected")
                                                || (self.BorrowRequest.UIStatus() !== "New"
                                                    && self.BorrowRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                            ) {
                                                self.OrderEdit(true);  //
                                            } else {
                                                self.OrderEdit(false);
                                            }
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
                amount: ko.observable(0)
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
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
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                
            };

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
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //被删除行的集合
                var DeleteDataList = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.BorrowRequest.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.PayType())) {
                            app.message("请选择支付方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.AccountNumber())) {
                            app.message("请输入收款账号(银行卡号)");
                            return false;
                        }
                        if (self.BorrowRequest.PayType() === "银行转账") {
                            if (Common.Utilities.isEmpty(self.BorrowRequest.AcceptingUnit())) {
                                app.message("请输入受理银行");
                                return false;
                            }
                        }
                        self.BorrowRequest.DocNum(self.BorrowRequest.DocEntry());
                        Common.Utilities.ajax("api/BorrowRequest/Save", ko.toJSON(self.BorrowRequest),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data, self.BorrowRequest);
                                    if (options.Method === "Search") {
                                        console.log("先执行");
                                        //Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data, options.baseObject);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.BorrowRequest(response.data));
                                        self.isSave(false);
                                        //self.newEvent();
                                    }
                                    //监控是否可编辑
                                    self.OrderEdit(false);
                                    if (self.BorrowRequest.Approve() === "Yes") {
                                        self.OrderEdit(true);
                                        console.log("1");
                                    }
                                    if (self.BorrowRequest.Canceled() === "Yes") {
                                        self.OrderEdit(true);
                                        console.log("2");
                                    }
                                    if (self.BorrowRequest.ApproveStatus() === "Pending" || self.BorrowRequest.ApproveStatus() === "Approved") {
                                        self.OrderEdit(true);
                                        console.log("3");
                                    }
                                    if (self.BorrowRequest.Closed() === "Yes" && self.BorrowRequest.DocStatus() === "Close") {
                                        self.OrderEdit(true);
                                        console.log("4");
                                    }
                                    if (self.BorrowRequest.FinalState() === "Finish") {
                                        self.OrderEdit(true);
                                        console.log("5");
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
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderEdit(false);
                        self.BorrowRequest.Approve("Yes");
                        self.BorrowRequest.UIStatus("Modify");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.BorrowRequest, "", self.BorrowRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };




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
                };
                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        //获取打印服务的地址
                        $.ajax({
                            url: "api/ReportViewer/GetPrintServicesURL",
                            async: false,
                            type: "GET",
                        }).done(function (url) {
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                        { FieldName: "ReportType", Operation: "EQUAL", ConditionValue: "D", Relationship: "AND" },
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.BorrowRequest.ObjectType() },
                                    ],
                                },
                            };
                            //获取当前订单的打印模板

                            Common.Utilities.ajax("api/PrintServices/GetPrintReport", JSON.stringify(criteria), function (result) {
                                if (result.RecordCount <= 0) {
                                    app.message("报表模板不存在，请联系管理员");
                                    return;
                                }
                                var reportId = result.data[0].ReportId;
                                var queryString = {
                                    "timelint": (new Date()).getTime(),
                                    "ReportId": reportId,
                                    "CurrentUserId": app.user.userId(),
                                    "branchId": app.user.company(),
                                    "Parameters": JSON.stringify({
                                        'ReportId': reportId,
                                        'ReportParameters': [
                                            {
                                                'PlainData': '{DocEntry}',
                                                'ParameterValue': self.BorrowRequest.DocEntry(),
                                            }
                                        ]
                                    })
                                };
                                queryString = Common.Utilities.Base64_Encode(JSON.stringify(queryString));
                                app.loading(false);
                                window.open(url + "?" + queryString);
                            }, function (error) {
                                app.message(error);
                            })
                        }).fail(function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

            }

            {
                self.PayTypeSelectChange = function (e) {
                    if (self.BorrowRequest.PayType() != undefined && self.BorrowRequest.PayType() != "银行转账") {
                        self.BorrowRequest.AcceptingUnit(self.BorrowRequest.PayType());
                    }
                    else {
                        self.BorrowRequest.AcceptingUnit("");
                        self.BorrowRequest.AccountNumber("");
                    }
                };
            }

        };
        return BorrowRequestViewModel;
    });