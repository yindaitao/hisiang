require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        UserModel: "MagicBox.System/Models/UserModel",
        PettyCashModel: "Views/Models/PettyCashModel",
        PettyCashDetailsModel: "Views/Models/PettyCashDetailsModel",
        PettyCashDetailsViewModel: "Views/PettyCash/PettyCashDetailsViewModel"
    }
});
define(['Enumerator', 'UserModel', 'PettyCashModel', 'PettyCashDetailsModel', 'PettyCashDetailsViewModel'],
    function (Enumerator, UserModel, PettyCashModel, PettyCashDetailsModel, PettyCashDetailsViewModel) {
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

            //Model
            self.PettyCash = new myModel.PettyCash({});

            //列表
            self.PettyCashDetailsGridView = new MagicBox.GridView();

            //备用金明细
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
                                                        { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: self.PettyCash.PettyCashCode(), Relationship: "AND" }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                }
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
                self.pettyCashManagement = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "PettyCashDetails",
                            BusinessObjectType: require('PettyCashDetailsViewModel'),
                            html: "Views/PettyCash/PettyCashDetails.html",
                            Method: "New",
                            Models: self.PettyCashList,
                            baseObject: self.PettyCash,
                            callback: function () {
                                self.PettyCashDetailsGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }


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
                                    baseObject: { DocEntry: value.BaseEntry }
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
                            case "PettyCashDetails":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "PettyCashDetails",
                                    BusinessObjectType: requirejs("PettyCashDetailsViewModel"),
                                    html: "Views/PettyCash/PettyCashDetails.html",
                                    baseObject: { DocEntry: value.BaseEntry, OpenAmount: self.PettyCash.Balance }
                                };
                                break;
                            case "Payment":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Payment",
                                    BusinessObjectType: requirejs("PaymentViewModel"),
                                    html: "Views/Payment/Payment.html",
                                    baseObject: { DocEntry: value.BaseEntry, OpenAmount: self.PettyCash.Balance }
                                };
                                break;
                            case "Collection":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Collection",
                                    BusinessObjectType: requirejs("CollectionViewModel"),
                                    html: "Views/Collection/Collection.html",
                                    baseObject: { DocEntry: value.BaseEntry, OpenAmount: self.PettyCash.Balance }
                                };
                                break;
                            case "Cash":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Cash",
                                    BusinessObjectType: requirejs("CashViewModel"),
                                    html: "Views/Cash/Cash.html",
                                    baseObject: { DocEntry: value.BaseEntry, OpenAmount: self.PettyCash.Balance }
                                };
                                break;
                            default:
                        }
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }


        };

        return PettyCashViewModel;
    });