require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        ReimbursementRequestListViewModel: "Views/ReimbursementRequest/ReimbursementRequestListViewModel",
        ReimbursementListViewModel: "Views/Reimbursement/ReimbursementListViewModel",
        //ExpendRequestListViewModel: "Views/ExpendRequest/ExpendRequestListViewModel",
        //ExpendListViewModel: "Views/Expend/ExpendListViewModel",
        BorrowRequestListViewModel: "Views/BorrowRequest/BorrowRequestListViewModel",
        BorrowListViewModel: "Views/Borrow/BorrowListViewModel",
        BacklogListViewModel: "Views/BacklogList/BacklogListViewModel",
        //ExpendTypeListViewModel: "Views/ExpendType/ExpendTypeListViewModel",
        CostTypeListViewModel: "Views/CostType/CostTypeListViewModel",
        VatListViewModel: "Views/Vat/VatListViewModel",
        BusinessPartnerListViewModel: "Views/BusinessPartner/BusinessPartnerListViewModel",
        ReimbursementTypeListViewModel: "Views/ReimbursementType/ReimbursementTypeListViewModel",
        BusinesstravelListViewModel: "Views/Businesstravel/BusinesstravelListViewModel",
        BusinesstravelRequestListViewModel: "Views/BusinesstravelRequest/BusinesstravelRequestListViewModel",
        RepaymentRequestListViewModel: "Views/RepaymentRequest/RepaymentRequestListViewModel",
        RepaymentListViewModel: "Views/Repayment/RepaymentListViewModel",
        VehicleManagementListViewModel: "Views/VehicleManagement/VehicleManagementListViewModel",
        AdvancePayRequestListViewModel: "Views/AdvancePayRequest/AdvancePayRequestListViewModel",
        AdvancePayListViewModel: "Views/AdvancePay/AdvancePayListViewModel",
        test4devrListViewModel: "Views/test4devr/test4devrListViewModel",
        DataDictionaryListViewModel: "Views/DataDictionary/DataDictionaryListViewModel",
        AdvPayRqtUseLogListViewModel: "Views/AdvPayRqtUseLog/AdvPayRqtUseLogListViewModel",
        MeetingRoomListViewModel: "Views/MeetingRoom/MeetingRoomListViewModel",
        BankListViewModel: "Views/Bank/BankListViewModel"
    }
});
define([
    'ReimbursementRequestListViewModel',
    'ReimbursementListViewModel',
    //'ExpendRequestListViewModel',
    //'ExpendListViewModel',
    'BorrowRequestListViewModel',
    'BorrowListViewModel',
    'BacklogListViewModel',
    //'ExpendTypeListViewModel',
    'CostTypeListViewModel',
    'VatListViewModel',
    'BusinessPartnerListViewModel',
    'ReimbursementTypeListViewModel',
    'BusinesstravelListViewModel',
    'BusinesstravelRequestListViewModel',
    'RepaymentRequestListViewModel',
    'RepaymentListViewModel',
    'VehicleManagementListViewModel',
    'AdvancePayRequestListViewModel',
    'AdvancePayListViewModel',
    'test4devrListViewModel',
    'DataDictionaryListViewModel',
    'AdvPayRqtUseLogListViewModel',
    "MeetingRoomListViewModel",
    "BankListViewModel",
    'Views/Common.js'
], function (
    ReimbursementRequestListViewModel,
    ReimbursementListViewModel,
    //ExpendRequestListViewModel,
    //ExpendListViewModel,
    BorrowRequestListViewModel,
    BorrowListViewModel,
    BacklogListViewModel,
    //ExpendTypeListViewModel,
    CostTypeListViewModel,
    VatListViewModel,
    BusinessPartnerListViewModel,
    ReimbursementTypeListViewModel,
    BusinesstravelListViewModel,
    BusinesstravelRequestListViewModel,
    RepaymentRequestListViewModel,
    RepaymentListViewModel,
    VehicleManagementListViewModel,
    AdvancePayRequestListViewModel,
    AdvancePayListViewModel,
    test4devrListViewModel,
    DataDictionaryListViewModel,
    AdvPayRqtUseLogListViewModel,
    MeetingRoomListViewModel,
    BankListViewModel) {
        return new function () {
            var self = this;

            self.register = function (app, modelId, ModelCode) {
                switch (ModelCode) {
                    case "ReimbursementRequestList":
                        //报销申请单
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/ReimbursementRequest/ReimbursementRequestList.html",
                            factory: ReimbursementRequestListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;

                    case "ReimbursementList":
                        //报销单
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Reimbursement/ReimbursementList.html",
                            factory: ReimbursementListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    //case "ExpendRequestList":
                    //    //支出申请单
                    //    app.register({
                    //        modelId: modelId,
                    //        modelType: ModelCode,
                    //        htmlURL: "Views/ExpendRequest/ExpendRequestList.html",
                    //        factory: ExpendRequestListViewModel,
                    //        initialize: function (mySelf) {
                    //            mySelf.initialize();
                    //        }
                    //    });
                    //    break;
                    //case "ExpendList":
                    //    //支出单
                    //    app.register({
                    //        modelId: modelId,
                    //        modelType: ModelCode,
                    //        htmlURL: "Views/Expend/ExpendList.html",
                    //        factory: ExpendListViewModel,
                    //        initialize: function (mySelf) {
                    //            mySelf.initialize();
                    //        }
                    //    });
                    //    break;
                    case "BorrowRequestList":
                        //借款申请单
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/BorrowRequest/BorrowRequestList.html",
                            factory: BorrowRequestListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "BorrowList":

                        //借款单
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Borrow/BorrowList.html",
                            factory: BorrowListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "BacklogList":
                        //待办事项 
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/BacklogList/BacklogList.html",
                            factory: BacklogListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize("BacklogList");
                            },
                            TaskType: "BacklogList"
                        });
                        break;
                    //case "ExpendType":
                    //    //支出类型
                    //    app.register({
                    //        modelId: modelId,
                    //        modelType: ModelCode,
                    //        htmlURL: "Views/ExpendType/ExpendTypeList.html",
                    //        factory: ExpendTypeListViewModel,
                    //        initialize: function (mySelf) {
                    //            mySelf.initialize();
                    //        }
                    //    });
                    //    break;
                    case "CostType":
                        //费用类型
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/CostType/CostTypeList.html",
                            factory: CostTypeListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "Vat":
                        //税
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Vat/VatList.html",
                            factory: VatListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "ReimbursementType":
                        //支出类型
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/ReimbursementType/ReimbursementTypeList.html",
                            factory: ReimbursementTypeListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "VehicleManagement":
                        //车辆管理
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/VehicleManagement/VehicleManagementList.html",
                            factory: VehicleManagementListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "BusinesstravelRequestList":
                        //支出类型
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/BusinesstravelRequest/BusinesstravelRequestList.html",
                            factory: BusinesstravelRequestListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "BusinesstravelList":
                        //支出类型
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Businesstravel/BusinesstravelList.html",
                            factory: BusinesstravelListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "BusinessPartner":
                        //业务伙伴信息
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/BusinessPartner/BusinessPartnerList.html",
                            factory: BusinessPartnerListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "RepaymentRequestList":
                        //线下还款申请
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/RepaymentRequest/RepaymentRequestList.html",
                            factory: RepaymentRequestListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "RepaymentList":
                        //还款单(财务)
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Repayment/RepaymentList.html",
                            factory: RepaymentListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "AdvancePayRequestList":
                        //预支申请
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/AdvancePayRequest/AdvancePayRequestList.html",
                            factory: AdvancePayRequestListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "AdvancePayList":
                        //预支单（财务）
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/AdvancePay/AdvancePayList.html",
                            factory: AdvancePayListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "DataDictionary":
                        //预支申请
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/DataDictionary/DataDictionaryList.html",
                            factory: DataDictionaryListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "test4devr":
                        //测试页面
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/test4devr/test4devrList.html",
                            factory: test4devrListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "AdvPayRqtUseLogList":
                        //预支记录
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/AdvPayRqtUseLog/AdvPayRqtUseLogList.html",
                            factory: AdvPayRqtUseLogListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "MeetingRoomList":
                        //会议室管理
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/MeetingRoom/MeetingRoomList.html",
                            factory: MeetingRoomListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "BankList":
                        //银行信息管理
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Bank/BankList.html",
                            factory: BankListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "OpenPaymentList":
                        //待支付订单
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/BacklogList/BacklogList.html",
                            factory: BacklogListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize("OpenPaymentList");
                            },
                            TaskType: "OpenPaymentList"
                        });
                        break;
                    default:
                        app.message("正在建设中……");
                        return;
                };
            };
        }
    }
);
