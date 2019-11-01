require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PettyCashModel: "Views/Models/PettyCashModel",
        PettyCashDetailsModel: "Views/Models/PettyCashDetailsModel"
    },
});
define(['Enumerator', 'PettyCashModel', 'PettyCashDetailsModel'],
    function (Enumerator, PettyCashModel, PettyCashDetailsModel) {
        var PettyCashViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PettyCashInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new PettyCashModel();

            //业务冲销明细Model
            var myDetailModel = new PettyCashDetailsModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.PettyCash = new myModel.PettyCash({});

            //列表
            self.PettyCashDetailsGridView = new MagicBox.GridView();

            //冲销明细
            self.PettyCashDetailsList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.PettyCashDetailsGridView.initializer({
                        objectName: "PettyCashDetailsGridView",
                        tableId: self.modelId + "-gridview",
                        model: myDetailModel.PettyCashDetails,
                        models: self.PettyCashDetailsList
                    });
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: options.baseObject.PettyCashCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/PettyCash/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.PettyCash, response.data[0], self.PettyCash);

                                            //加载借款冲销明细
                                            self.PettyCashDetailsGridView.dataLoading({
                                                url: "api/PettyCashDetails/GetRecords",
                                                model: myDetailModel.PettyCashDetails,
                                                models: self.PettyCashDetailsList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: self.PettyCash.PettyCashCode(), Relationship: "AND" },
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                },
                                            });
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //还款金额
                    {
                        //还款金额
                        ko.computed(function () {
                            self.sum.amount(0);
                            //总冲销金额
                            ko.utils.arrayForEach(self.PettyCashDetailsList(), function (item, index) {
                                var direction = item.Direction();
                                if (direction === "Out") {
                                    self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) - Common.Convert.ToDouble(item.Amount())).Digits2());
                                } else {
                                    self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).Digits2());
                                }
                            });

                        });
                    }

                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //余额额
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
                            app.PettyCashClose(args);
                        }
                    });
                }
                else {
                    app.PettyCashClose(args);
                }
            };
            /*==============================================================================*/

            //事件处理
            {


                //打开详情
                self.showDetail = function (value) {
                    try {
                        //ToDo
                        app.loading(true);
                        var args = {};
                        switch (value.BaseType()) {
                            case "Reimbursement":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Reimbursement",
                                    BusinessObjectType: requirejs("ReimbursementViewModel"),
                                    html: "Views/Reimbursement/Reimbursement.html",
                                    baseObject: { DocEntry: value.BaseEntry }
                                };
                                break;
                            case "Borrow":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Borrow",
                                    BusinessObjectType: requirejs("BorrowViewModel"),
                                    html: "Views/Borrow/Borrow.html",
                                    baseObject: { DocEntry: value.BaseEntry },
                                };
                                break;
                            case "BusinessTravel":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "BusinessTravel",
                                    BusinessObjectType: requirejs("BusinessTravelViewModel"),
                                    html: "Views/BusinessTravel/BusinessTravel.html",
                                    baseObject: { DocEntry: value.BaseEntry }
                                };
                                break;
                            case "Repayment":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Repayment",
                                    BusinessObjectType: requirejs("RepaymentViewModel"),
                                    html: "Views/Repayment/Repayment.html",
                                    baseObject: { DocEntry: value.BaseEntry }
                                };
                                break;

                            default:
                        }

                        //var args = {
                        //    app: app,
                        //    Method: "Search",
                        //    BusinessObjectName: businessObjectName,
                        //    BusinessObjectType: requirejs(businessObjectType),
                        //    html: busienssObjectHtml,// "MagicBox.System/ApprovalNote/ApprovalNote.html",
                        //    Models: null,
                        //    baseObject: bo,
                        //    BaseFrom: "ApprovalNote",
                        //    ApproveFlag: self.IsAfterApprove()
                        //};
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }



            //备用金添加行
            {
                //添加行
                self.newLineEvent = function () {
                    try {
                        var htmlContent = Common.Utilities.getHtmlString("Views/PettyCash/ChooseButton.html");
                        var reg = new RegExp("HtmlStringTemplate", "g");
                        var newString = self.modelId;
                        htmlContent = htmlContent.replace(reg, newString);

                        var args = {
                            init: {
                                title: "请选择备用金明细方向",
                                htmlContent: htmlContent
                            },
                            bindEventHandle: {
                                //入
                                EnterPettyCash: function () { var thisSelf = this; openEnterPettyCash(); thisSelf.closing(); },
                                //出
                                OutPettyCash: function () { var thisSelf = this; openOutPettyCash(); thisSelf.closing(); },
                                cancel: function () {
                                    var thisSelf = this;
                                    self.closing();
                                    thisSelf.closing();
                                }
                            }
                        };
                        Common.message.ShowCustomer(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //方向入
                var openEnterPettyCash = function () {
                    var thisSelf = this;
                    var conds = [
                        { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: self.PettyCash.PettyCashCode(), RelationShip: 'AND' },
                        { FieldName: "Direction", Operation: "EQUAL", ConditionValue: "I", RelationShip: 'AND' }
                    ];
                    var args = {
                        url: "api/PettyCashDetails/GetRecords",
                        isSingle: false,
                        title: "请选择备用金明细",
                        searchField: "单据编号",
                        primaryKey: "DocEntry",
                        init: {
                            fields: [
                                { name: "DocEntry", description: "单据编号", width: 80 },
                                { name: "PettyCashName", description: "名称", width: 120 },
                                { name: "Amount", description: "金额", width: 80 },
                                { name: "CompanyName", description: "公司", width: 80 },
                                { name: "Remarks", description: "备注", width: 80 }
                            ]
                        },
                        model: function (JSObject) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.DocEntry = ko.observable(JSObject.DocEntry);
                            myself.PettyCashCode = ko.observable(JSObject.PettyCashCode);
                            myself.PettyCashName = ko.observable(JSObject.PettyCashName);
                            myself.BaseEntry = ko.observable(JSObject.BaseEntry);
                            myself.BaseType = ko.observable(JSObject.BaseType);
                            myself.Amount = ko.observable(JSObject.Amount);
                            myself.Direction = ko.observable(JSObject.Direction);
                            myself.CompanyName = ko.observable(JSObject.CompanyName);
                            myself.Remarks = ko.observable(JSObject.Remarks);
                            myself.Creator = ko.observable(JSObject.Creator);
                            myself.CreateDate = ko.observable(JSObject.CreateDate);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                        //选择数据
                        selectedCallBack: function (selectedData) {
                            for (var i in selectedData) {
                                var line = selectedData[i];
                                self.PettyCashDetailsGridView.addRow({
                                    DocEntry: line.DocEntry,
                                    PettyCashCode: line.PettyCashCode,
                                    PettyCashName: line.PettyCashName,
                                    BaseEntry: line.BaseEntry,
                                    BaseType: line.BaseType,
                                    Amount: line.Amount,
                                    Direction: line.Direction,
                                    Remarks: line.Remarks,
                                    Creator: line.Creator,
                                    CreateDate: line.CreateDate,
                                    UIStatus: "New"
                                });
                            }
                        },
                        noSelectedValueCallBack: function () {
                        }
                    };
                    Common.ChooseFormList.show(app, args);
                };

                //方向出
                var openOutPettyCash = function () {
                    var thisSelf = this;
                    var conds = [
                        { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: self.PettyCash.PettyCashCode(), RelationShip: 'AND' },
                        { FieldName: "Direction", Operation: "EQUAL", ConditionValue: "O", RelationShip: 'AND' }
                    ];
                    var args = {
                        url: "api/PettyCashDetails/GetRecords",
                        isSingle: false,
                        title: "请选择备用金明细",
                        searchField: "单据编号",
                        primaryKey: "DocEntry",
                        init: {
                            fields: [
                                { name: "DocEntry", description: "单据编号", width: 80 },
                                { name: "PettyCashName", description: "名称", width: 120 },
                                { name: "Amount", description: "金额", width: 80 },
                                { name: "CompanyName", description: "公司", width: 80 },
                                { name: "Remarks", description: "备注", width: 80 }
                            ]
                        },
                        model: function (JSObject) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.DocEntry = ko.observable(JSObject.DocEntry);
                            myself.PettyCashCode = ko.observable(JSObject.PettyCashCode);
                            myself.PettyCashName = ko.observable(JSObject.PettyCashName);
                            myself.BaseType = ko.observable(JSObject.BaseType);
                            myself.BaseEntry = ko.observable(JSObject.BaseEntry);
                            myself.Amount = ko.observable(JSObject.Amount);
                            myself.Direction = ko.observable(JSObject.Direction);
                            myself.CompanyName = ko.observable(JSObject.CompanyName);
                            myself.Remarks = ko.observable(JSObject.Remarks);
                            myself.Creator = ko.observable(JSObject.Creator);
                            myself.CreateDate = ko.observable(JSObject.CreateDate);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                        //选择数据
                        selectedCallBack: function (selectedData) {
                            for (var i in selectedData) {
                                var line = selectedData[i];
                                self.PettyCashDetailsGridView.addRow({
                                    DocEntry: line.DocEntry,
                                    PettyCashCode: line.PettyCashCode,
                                    PettyCashName: line.PettyCashName,
                                    BaseEntry: line.BaseEntry,
                                    BaseType: line.BaseType,
                                    Amount: line.Amount,
                                    Direction: line.Direction,
                                    Remarks: line.Remarks,
                                    Creator: line.Creator,
                                    CreateDate: line.CreateDate,
                                    UIStatus: "New"
                                });
                            }
                        },
                        noSelectedValueCallBack: function () {
                        }
                    };
                    Common.ChooseFormList.show(app, args);
                };

                //删除行
                self.DeleteEvent = function () {
                    try {
                        var line = self.PettyCashDetailsGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        if (line.UIStatus() === 'New') {//新增加的数据直接删除
                            self.PettyCashDetailsList.remove(line);
                        }
                        else {
                            line.UIStatus('Delete');
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
        };

        return PettyCashViewModel;
    });