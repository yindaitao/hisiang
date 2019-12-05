require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BacklogModel: "Views/Models/BacklogModel",
    }
});
define(['Enumerator', 'BacklogModel'],
    function (Enumerator, BacklogModel) {
        var BacklogListViewModel = function (app, options) {
            var self = this;
            console.log(options);
            //模块信息
            self.myName = "BacklogListInfo";

            //模块Id
            self.modelId = options.modelId;

            self.title = ko.observable(options.TaskType === "OpenPaymentList" ? "待处理订单" : "待办任务");

            //Model
            var myBlacklogModel = new BacklogModel();

            //列表
            self.BacklogListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BacklogList = ko.observableArray();

            self.searchTaskCondition = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.BacklogListGridView.initializer({
                        objectName: "BacklogListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.BacklogListGridView.dataLoading({
                        url: "api/Backlog/GetRecords",
                        model: myBlacklogModel.Backlog,
                        models: self.BacklogList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.searchTaskCondition,
                            Sorts: [
                                { FieldName: "CreateDate", type: "Ascending" }
                            ]
                        }
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BacklogListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    //TODO
                    //app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app[options.TaskType + "Close"](args);
            };

            //搜索
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    //ToDo
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        return;
                    }
                    var fieldName = columnName.Code;

                    self.searchTaskCondition.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });

                    //gridView 加载数据
                    self.BacklogListGridView.dataLoading({
                        url: "api/Backlog/GetRecords",
                        model: myBlacklogModel.Blacklog,
                        models: self.BacklogList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.searchTaskCondition,
                            Sorts: [
                                { FieldName: "CreateDate", type: "Ascending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {

                    cons = Common.Utilities.ConnectConditions(self.searchTaskCondition, ko.toJS(cons));
                    //gridView 加载数据
                    self.BorrowListGridView.dataLoading({
                        url: "api/Borrow/GetRecords",
                        model: myBorrowModel.Borrow,
                        models: self.BorrowList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "CreateDate", type: "Ascending" }
                            ]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    switch (value.BaseType()) {
                        case "ReimbursementRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ReimbursementRequest",
                                BusinessObjectType: requirejs("ReimbursementRequestViewModel"),
                                html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Reimbursement":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Reimbursement",
                                BusinessObjectType: requirejs("ReimbursementViewModel"),
                                html: "Views/Reimbursement/Reimbursement.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "BorrowRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BorrowRequest",
                                BusinessObjectType: requirejs("BorrowRequestViewModel"),
                                html: "Views/BorrowRequest/BorrowRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Borrow":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Borrow",
                                BusinessObjectType: requirejs("BorrowViewModel"),
                                html: "Views/Borrow/Borrow.html",
                                Models: self.BacklogList,
                                baseObject: value,
                                BaseForm: "Backlog"
                            };
                            break;
                        case "BusinessTravelRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BusinessTravelRequest",
                                BusinessObjectType: requirejs("BusinessTravelRequestViewModel"),
                                html: "Views/BusinessTravelRequest/BusinessTravelRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "BusinessTravel":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BusinessTravel",
                                BusinessObjectType: requirejs("BusinessTravelViewModel"),
                                html: "Views/BusinessTravel/BusinessTravel.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "RepaymentRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "RepaymentRequest",
                                BusinessObjectType: requirejs("RepaymentRequestViewModel"),
                                html: "Views/RepaymentRequest/RepaymentRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Repayment":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Repayment",
                                BusinessObjectType: requirejs("RepaymentViewModel"),
                                html: "Views/Repayment/Repayment.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "ApprovalNote":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ApprovalNote",
                                BusinessObjectType: requirejs("ApprovalNoteViewModel"),
                                html: "MagicBox.System/ApprovalNote/ApprovalNote.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "AdvancePayRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "AdvancePayRequest",
                                BusinessObjectType: requirejs("AdvancePayRequestViewModel"),
                                html: "Views/AdvancePayRequest/AdvancePayRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "AdvancePay":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "AdvancePay",
                                BusinessObjectType: requirejs("AdvancePayViewModel"),
                                html: "Views/AdvancePay/AdvancePay.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "DepleteDetails":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "DepleteDetails",
                                BusinessObjectType: requirejs("DepleteDetailsViewModel"),
                                html: "Views/DepleteDetails/DepleteDetails.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Payment":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Payment",
                                BusinessObjectType: requirejs("PaymentViewModel"),
                                html: "Views/Payment/Payment.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "PaymentRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "PaymentRequest",
                                BusinessObjectType: requirejs("PaymentRequestViewModel"),
                                html: "Views/PaymentRequest/PaymentRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Collection":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Collection",
                                BusinessObjectType: requirejs("CollectionViewModel"),
                                html: "Views/Collection/Collection.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "CollectionRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "CollectionRequest",
                                BusinessObjectType: requirejs("CollectionRequestViewModel"),
                                html: "Views/CollectionRequest/CollectionRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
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
        };
        return BacklogListViewModel;
    });