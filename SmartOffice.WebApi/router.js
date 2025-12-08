require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        ReimbursementRequestListViewModel: "Views/ReimbursementRequest/ReimbursementRequestListViewModel",
        ReimbursementListViewModel: "Views/Reimbursement/ReimbursementListViewModel",
        PrepaidExpenessListViewModel: "Views/PrepaidExpeness/PrepaidExpenessListViewModel",
        BorrowRequestListViewModel: "Views/BorrowRequest/BorrowRequestListViewModel",
        BorrowListViewModel: "Views/Borrow/BorrowListViewModel",
        BacklogListViewModel: "Views/BacklogList/BacklogListViewModel",
        CostTypeListViewModel: "Views/CostType/CostTypeListViewModel",
        VatListViewModel: "Views/Vat/VatListViewModel",
        BusinessPartnerListViewModel: "Views/BusinessPartner/BusinessPartnerListViewModel",
        ReimbursementTypeListViewModel: "Views/ReimbursementType/ReimbursementTypeListViewModel",
        BusinessTravelListViewModel: "Views/BusinessTravel/BusinessTravelListViewModel",
        BusinessTravelRequestListViewModel: "Views/BusinessTravelRequest/BusinessTravelRequestListViewModel",
        RepaymentRequestListViewModel: "Views/RepaymentRequest/RepaymentRequestListViewModel",
        RepaymentListViewModel: "Views/Repayment/RepaymentListViewModel",
        VehicleManagementListViewModel: "Views/VehicleManagement/VehicleManagementListViewModel",
        MeetingRoomListViewModel: "Views/MeetingRoom/MeetingRoomListViewModel",
        BankListViewModel: "Views/Bank/BankListViewModel",
        PettyCashListViewModel: "Views/PettyCash/PettyCashListViewModel",
        DepleteListViewModel: "Views/Deplete/DepleteListViewModel",
        DepleteDetailsListViewModel: "Views/DepleteDetails/DepleteDetailsListViewModel",
        HolidayTypeListViewModel: "Views/HolidayType/HolidayTypeListViewModel",
        LeaveListViewModel: "Views/Leave/LeaveListViewModel",
        TripListViewModel: "Views/Trip/TripListViewModel",
        ExtraWorkListViewModel: "Views/ExtraWork/ExtraWorkListViewModel",
        GooutListViewModel: "Views/Goout/GooutListViewModel",
        HolidayScheduleListViewModel: "Views/HolidaySchedule/HolidayScheduleListViewModel",
        WorkRecordListViewModel: "Views/WorkRecord/WorkRecordListViewModel",
        EmployeeListViewModel: "Views/Employee/EmployeeListViewModel",
        ScheduleListViewModel: "Views/Schedule/ScheduleListViewModel",
        AccountingCompanyListViewModel: "Views/AccountingCompany/AccountingCompanyListViewModel",
        HolidayDelayListViewModel: "Views/HolidayDelay/HolidayDelayListViewModel",
        StaffContractListViewModel: "Views/StaffContract/StaffContractListViewModel",
        ContractListViewModel: "Views/Contract/ContractListViewModel",
        NoticeViewModel: "Views/Notice/NoticeViewModel",
        MyNoticeListViewModel: "Views/Notice/MyNoticeListViewModel",
        PunishListViewModel: "Views/Punish/PunishListViewModel",
        RecruitRequestListViewModel: "Views/RecruitRequest/RecruitRequestListViewModel",
        SalaryAdjustListViewModel: "Views/SalaryAdjust/SalaryAdjustListViewModel",
        StaffTransferListViewModel: "Views/StaffTransfer/StaffTransferListViewModel",
        AttendanceRecordViewModel: "Views/AttendanceRecord/AttendanceRecordViewModel",
        PaymentRequestListViewModel: "Views/PaymentRequest/PaymentRequestListViewModel",
        PaymentListViewModel: "Views/Payment/PaymentListViewModel",
        PePrePaymentRequestListViewModel: "Views/PePrePaymentRequest/PePrePaymentRequestListViewModel",
        PePrePaymentListViewModel: "Views/PePrePayment/PePrePaymentListViewModel",
        SalarySolutionListViewModel: "Views/SalarySolution/SalarySolutionListViewModel",
        CollectionRequestListViewModel: "Views/CollectionRequest/CollectionRequestListViewModel",
        CollectionListViewModel: "Views/Collection/CollectionListViewModel",
        AdvanceReceiveListViewModel: "Views/AdvanceReceive/AdvanceReceiveListViewModel",
        SalaryBaseItemViewModel: "Views/SalaryBaseItem/SalaryBaseItemViewModel",
        SalaryViewModel: "Views/Salary/SalaryViewModel",
        SalaryList2RequestViewModel: "Views/Salary/SalaryList2RequestViewModel",
        SalarySlipSendViewModel: "Views/Salary/SalarySlipSendViewModel",
        PerformanceViewModel: "Views/Performance/PerformanceViewModel",
        RemainSalaryHolidayLogViewModel: "Views/RemainSalaryHolidayLog/RemainSalaryHolidayLogViewModel",
        EmpBaseSalaryViewModel: "Views/EmpBaseSalary/EmpBaseSalaryViewModel",
        WorkReportListViewModel: "Views/WorkReport/WorkReportListViewModel",
        CustomerListViewModel: "Views/Customer/CustomerListViewModel",
        ContactListViewModel: "Views/Contact/ContactListViewModel",
        QuestionListViewModel: "Views/Question/QuestionListViewModel",
        WeekPublicationListViewModel: "Views/WeekPublication/WeekPublicationListViewModel",
        AreaListViewModel: "Views/Area/AreaListViewModel",
        CountryListViewModel: "Views/Country/CountryListViewModel",
        ProvinceListViewModel: "Views/Province/ProvinceListViewModel",
        CityListViewModel: "Views/City/CityListViewModel",
        CountyListViewModel: "Views/County/CountyListViewModel",
        SourceListViewModel: "Views/Source/SourceListViewModel",
        PropertyListViewModel: "Views/Property/PropertyListViewModel",
        IndustryListViewModel: "Views/Industry/IndustryListViewModel",
        EventListViewModel: "Views/Event/EventListViewModel",
        JESettingListViewModel: "Views/JESetting/JESettingListViewModel",
        AuthorityListViewModel: "Views/Authority/AuthorityListViewModel",
        CustomerWithListViewModel: "Views/Customer/CustomerWithListViewModel",
        ReceiptInvoiceRequestListViewModel: "Views/ReceiptInvoiceRequest/ReceiptInvoiceRequestListViewModel",
        ReceiptInvoiceListViewModel: "Views/ReceiptInvoice/ReceiptInvoiceListViewModel",
        KnowladgeListViewModel: "Views/Knowladge/KnowladgeListViewModel",
        RewardListViewModel: "Views/Reward/RewardListViewModel",
        LeaveJobRequestListViewModel: "Views/LeaveJobRequest/LeaveJobRequestListViewModel",
        EveryUserDayScheduleLogListViewModel: "Views/EveryUserDayScheduleLog/EveryUserDayScheduleLogListViewModel",
        BankAccount: "Views/BankAccount/BankAccount",
        BD_AcctPeriodListViewModel: "Views/BD_AcctPeriod/BD_AcctPeriodListViewModel",
        FI_AccoListViewModel: "Views/FI_Acco/FI_AccoListViewModel",
        FI_FinModelListViewModel: "Views/FI_FinModel/FI_FinModelListViewModel",
        FI_PrjItemListViewModel: "Views/FI_PrjItem/FI_PrjItemListViewModel",
        CashListViewModel: "Views/Cash/CashListViewModel",
        AccountsPayableListViewModel: "Views/AccountsPayable/AccountsPayableListViewModel",
        PurchaseOrderListViewModel: "Views/PurchaseOrder/PurchaseOrderListViewModel",
        PurchasePaymentListViewModel: "Views/PurchasePayment/PurchasePaymentListViewModel",
        FixedAssetsListViewModel: "Views/FixedAssets/FixedAssetsListViewModel",
        DepreclationViewModel: "Views/Depreclation/DepreclationViewModel",
    }
});
define([
    'ReimbursementRequestListViewModel',
    'ReimbursementListViewModel',
    'PrepaidExpenessListViewModel',
    'BorrowRequestListViewModel',
    'BorrowListViewModel',
    'BacklogListViewModel',
    'CostTypeListViewModel',
    'VatListViewModel',
    'BusinessPartnerListViewModel',
    'ReimbursementTypeListViewModel',
    'BusinessTravelListViewModel',
    'BusinessTravelRequestListViewModel',
    'RepaymentRequestListViewModel',
    'RepaymentListViewModel',
    'VehicleManagementListViewModel',
    "MeetingRoomListViewModel",
    "BankListViewModel",
    "PettyCashListViewModel",
    "DepleteListViewModel",
    'DepleteDetailsListViewModel',
    'HolidayTypeListViewModel',
    'LeaveListViewModel',
    'TripListViewModel',
    'ExtraWorkListViewModel',
    'GooutListViewModel',
    'HolidayScheduleListViewModel',
    'WorkRecordListViewModel',
    'EmployeeListViewModel',
    'ScheduleListViewModel',
    'AccountingCompanyListViewModel',
    'HolidayDelayListViewModel',
    'StaffContractListViewModel',
    'ContractListViewModel',
    'NoticeViewModel',
    'MyNoticeListViewModel',
    'PunishListViewModel',
    'RecruitRequestListViewModel',
    'SalaryAdjustListViewModel',
    'StaffTransferListViewModel',
    'AttendanceRecordViewModel',
    'PaymentRequestListViewModel',
    'PaymentListViewModel',
    'PePrePaymentRequestListViewModel',
    'PePrePaymentListViewModel',
    'SalarySolutionListViewModel',
    'CollectionRequestListViewModel',
    'CollectionListViewModel',
    'AdvanceReceiveListViewModel',
    'SalaryBaseItemViewModel',
    'SalaryViewModel',
    'SalaryList2RequestViewModel',
    'SalarySlipSendViewModel',
    'PerformanceViewModel',
    'RemainSalaryHolidayLogViewModel',
    'EmpBaseSalaryViewModel',
    'WorkReportListViewModel',
    'CustomerListViewModel',
    'ContactListViewModel',
    'QuestionListViewModel',
    'WeekPublicationListViewModel',
    'AreaListViewModel',
    'CountryListViewModel',
    'ProvinceListViewModel',
    'CityListViewModel',
    'CountyListViewModel',
    'SourceListViewModel',
    'PropertyListViewModel',
    'IndustryListViewModel',
    'EventListViewModel',
    'JESettingListViewModel',
    'AuthorityListViewModel',
    'CustomerWithListViewModel',
    'ReceiptInvoiceRequestListViewModel',
    'ReceiptInvoiceListViewModel',
    'KnowladgeListViewModel',
    'RewardListViewModel',
    'LeaveJobRequestListViewModel',
    'EveryUserDayScheduleLogListViewModel',
    'BankAccount',
    'BD_AcctPeriodListViewModel',
    'FI_AccoListViewModel',
    'FI_FinModelListViewModel',
    'FI_PrjItemListViewModel',
    'CashListViewModel',
    'AccountsPayableListViewModel',
    'PurchaseOrderListViewModel',
    'PurchasePaymentListViewModel',
    'FixedAssetsListViewModel',
    'DepreclationViewModel',
    'Views/Common.js'
], function (
    ReimbursementRequestListViewModel,
    ReimbursementListViewModel,
    PrepaidExpenessListViewModel,
    BorrowRequestListViewModel,
    BorrowListViewModel,
    BacklogListViewModel,
    CostTypeListViewModel,
    VatListViewModel,
    BusinessPartnerListViewModel,
    ReimbursementTypeListViewModel,
    BusinessTravelListViewModel,
    BusinessTravelRequestListViewModel,
    RepaymentRequestListViewModel,
    RepaymentListViewModel,
    VehicleManagementListViewModel,
    MeetingRoomListViewModel,
    BankListViewModel,
    PettyCashListViewModel,
    DepleteListViewModel,
    DepleteDetailsListViewModel,
    HolidayTypeListViewModel,
    LeaveListViewModel,
    TripListViewModel,
    ExtraWorkListViewModel,
    GooutListViewModel,
    HolidayScheduleListViewModel,
    WorkRecordListViewModel,
    EmployeeListViewModel,
    ScheduleListViewModel,
    AccountingCompanyListViewModel,
    HolidayDelayListViewModel,
    StaffContractListViewModel,
    ContractListViewModel,
    NoticeViewModel,
    MyNoticeListViewModel,
    PunishListViewModel,
    RecruitRequestListViewModel,
    SalaryAdjustListViewModel,
    StaffTransferListViewModel,
    AttendanceRecordViewModel,
    PaymentRequestListViewModel,
    PaymentListViewModel,
    PePrePaymentRequestListViewModel,
    PePrePaymentListViewModel,
    SalarySolutionListViewModel,
    CollectionRequestListViewModel,
    CollectionListViewModel,
    AdvanceReceiveListViewModel,
    SalaryBaseItemViewModel,
    SalaryViewModel,
    SalaryList2RequestViewModel,
    SalarySlipSendViewModel,
    PerformanceViewModel,
    RemainSalaryHolidayLogViewModel,
    EmpBaseSalaryViewModel,
    WorkReportListViewModel,
    CustomerListViewModel,
    ContactListViewModel,
    QuestionListViewModel,
    WeekPublicationListViewModel,
    AreaListViewModel,
    CountryListViewModel,
    ProvinceListViewModel,
    CityListViewModel,
    CountyListViewModel,
    SourceListViewModel,
    PropertyListViewModel,
    IndustryListViewModel,
    EventListViewModel,
    JESettingListViewModel,
    AuthorityListViewModel,
    CustomerWithListViewModel,
    ReceiptInvoiceRequestListViewModel,
    ReceiptInvoiceListViewModel,
    KnowladgeListViewModel,
    RewardListViewModel,
    LeaveJobRequestListViewModel,
    EveryUserDayScheduleLogListViewModel,
    BankAccount,
    BD_AcctPeriodListViewModel,
    FI_AccoListViewModel,
    FI_FinModelListViewModel,
    FI_PrjItemListViewModel,
    CashListViewModel,
    AccountsPayableListViewModel,
    PurchaseOrderListViewModel,
    PurchasePaymentListViewModel,
    FixedAssetsListViewModel,
    DepreclationViewModel
) {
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
                case "PrepaidExpenessList":
                    //预提费用
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PrepaidExpeness/PrepaidExpenessList.html",
                        factory: PrepaidExpenessListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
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
                    //税码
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
                    //费用明细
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
                case "BusinessTravelRequestList":
                    //差旅报销申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/BusinessTravelRequest/BusinessTravelRequestList.html",
                        factory: BusinessTravelRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "BusinessTravelList":
                    //差旅报销
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/BusinessTravel/BusinessTravelList.html",
                        factory: BusinessTravelListViewModel,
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
                    //还款申请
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
                    //还款单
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
                case "PettyCashList":
                    //备用金管理
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PettyCash/PettyCashList.html",
                        factory: PettyCashListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "DepleteList":
                    //消耗管理
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Deplete/DepleteList.html",
                        factory: DepleteListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "DepleteDetailsList":
                    //消耗申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DepleteDetails/DepleteDetailsList.html",
                        factory: DepleteDetailsListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;

                case "HolidayTypeList":
                    //假期类型
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/HolidayType/HolidayTypeList.html",
                        factory: HolidayTypeListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "LeaveList":
                    //请假
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Leave/LeaveList.html",
                        factory: LeaveListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "TripList":
                    //出差
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Trip/TripList.html",
                        factory: TripListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "ExtraWorkList":
                    //加班
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ExtraWork/ExtraWorkList.html",
                        factory: ExtraWorkListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "GooutList":
                    //外出
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Goout/GooutList.html",
                        factory: GooutListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "HolidayScheduleList":
                    //公休时间表
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/HolidaySchedule/HolidayScheduleList.html",
                        factory: HolidayScheduleListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "WorkRecordList":
                    //公休时间表
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/WorkRecord/WorkRecordList.html",
                        factory: WorkRecordListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "EmployeeList":
                    //人员主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Employee/EmployeeList.html",
                        factory: EmployeeListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "ScheduleList":
                    //人员主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Schedule/ScheduleList.html",
                        factory: ScheduleListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "AccountingCompanyList":
                    //人员主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/AccountingCompany/AccountingCompanyList.html",
                        factory: AccountingCompanyListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "HolidayDelayList":
                    //年假延期
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/HolidayDelay/HolidayDelayList.html",
                        factory: HolidayDelayListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "StaffContractList":
                    //人事合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/StaffContract/StaffContractList.html",
                        factory: StaffContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "VonderContractList":
                    //合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { BaseType: function () { return "BusinessPartner"; } }
                    });
                    break;
                case "CustomerContractList":
                    //客户合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { BaseType: function () { return "Customer"; } }
                    });
                    break;
                case "NoticeList":
                    //公告/通知
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Notice/Notice.html",
                        factory: NoticeViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "MyNoticeList":
                    //公告/通知
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Notice/MyNoticeList.html",
                        factory: MyNoticeListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PunishList":
                    //处罚
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Punish/PunishList.html",
                        factory: PunishListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "RecruitRequestList":
                    //转正
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/RecruitRequest/RecruitRequestList.html",
                        factory: RecruitRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "SalaryAdjustList":
                    //薪资调整
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/SalaryAdjust/SalaryAdjustList.html",
                        factory: SalaryAdjustListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "StaffTransferList":
                    //薪资调整
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/StaffTransfer/StaffTransferList.html",
                        factory: StaffTransferListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "AttendanceRecord":
                    //考勤表
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/AttendanceRecord/AttendanceRecord.html",
                        factory: AttendanceRecordViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PaymentRequestList":
                    //付款申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PaymentRequest/PaymentRequestList.html",
                        factory: PaymentRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PaymentList":
                    //付款单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Payment/PaymentList.html",
                        factory: PaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PePrePaymentRequestList":
                    //预付款申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PePrePaymentRequest/PePrePaymentRequestList.html",
                        factory: PePrePaymentRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PePrePaymentList":
                    //预付款单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PePrePayment/PePrePaymentList.html",
                        factory: PePrePaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "SalarySolutionList":
                    //薪酬方案
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/SalarySolution/SalarySolutionList.html",
                        factory: SalarySolutionListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CollectionRequestList":
                    //收款计划
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/CollectionRequest/CollectionRequestList.html",
                        factory: CollectionRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CollectionList":
                    //收款单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Collection/CollectionList.html",
                        factory: CollectionListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "AdvanceReceiveList":
                    //收款单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/AdvanceReceive/AdvanceReceiveList.html",
                        factory: AdvanceReceiveListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "SalaryBaseItem":
                    //工资基本项目
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/SalaryBaseItem/SalaryBaseItem.html",
                        factory: SalaryBaseItemViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "Salary":
                    //工资表
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Salary/Salary.html",
                        factory: SalaryViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "Performance":
                    //业绩绩效数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Performance/Performance.html",
                        factory: PerformanceViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "EmpBaseSalary":
                    //员工基本薪资
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/EmpBaseSalary/EmpBaseSalary.html",
                        factory: EmpBaseSalaryViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "WorkReportList":
                    //汇报
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/WorkReport/WorkReportList.html",
                        factory: WorkReportListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CustomerList":
                    //客户
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Customer/CustomerList.html",
                        factory: CustomerListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "ContactList":
                    //联系人
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contact/ContactList.html",
                        factory: ContactListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "QuestionList":
                    //问题
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Question/QuestionList.html",
                        factory: QuestionListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "WeekPublicationList":
                    //周报
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/WeekPublication/WeekPublicationList.html",
                        factory: WeekPublicationListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "AreaList":
                    //地区
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Area/AreaList.html",
                        factory: AreaListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CountryList":
                    //国家
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Country/CountryList.html",
                        factory: CountryListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "ProvinceList":
                    //省份
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Province/ProvinceList.html",
                        factory: ProvinceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CityList":
                    //城市
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/City/CityList.html",
                        factory: CityListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CountyList":
                    //区县
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/County/CountyList.html",
                        factory: CountyListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "SourceList":
                    //业务伙伴-来源
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Source/SourceList.html",
                        factory: SourceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PropertyList":
                    //业务伙伴-属性
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Property/PropertyList.html",
                        factory: PropertyListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "IndustryList":
                    //业务伙伴-行业
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Industry/IndustryList.html",
                        factory: IndustryListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "EventList":
                    //事件
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Event/EventList.html",
                        factory: EventListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "JESettingList":
                    //凭证模板配置
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/JESetting/JESettingList.html",
                        factory: JESettingListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "AuthorityList":
                    //CRM数据权限
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Authority/AuthorityList.html",
                        factory: AuthorityListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CustomerWithList":
                    //指配
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Customer/CustomerWithList.html",
                        factory: CustomerWithListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "ReceiptInvoiceRequestList":
                    //收款开票申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptInvoiceRequest/ReceiptInvoiceRequestList.html",
                        factory: ReceiptInvoiceRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "ReceiptInvoiceList":
                    //收款开票
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptInvoice/ReceiptInvoiceList.html",
                        factory: ReceiptInvoiceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "KnowladgeList":
                    //知识库
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Knowladge/KnowladgeList.html",
                        factory: KnowladgeListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "TransferList":
                    //人事调动
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/StaffTransfer/StaffTransferList.html",
                        factory: StaffTransferListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "RecruitList":
                    //转正申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/RecruitRequest/RecruitRequestList.html",
                        factory: RecruitRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "RewardList":
                    //奖励
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Reward/RewardList.html",
                        factory: RewardListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "LeaveJobRequestList":
                    //离职申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/LeaveJobRequest/LeaveJobRequestList.html",
                        factory: LeaveJobRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "SalaryList2Request":
                    //薪资查询报销
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Salary/SalaryList2Request.html",
                        factory: SalaryList2RequestViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "SalarySlipSend":
                    //发送工资条
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Salary/SalarySlipSend.html",
                        factory: SalarySlipSendViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "RemainSalaryHolidayLog":
                    //剩余假期
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/RemainSalaryHolidayLog/RemainSalaryHolidayLog.html",
                        factory: RemainSalaryHolidayLogViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "EveryUserDayScheduleLog":
                    //每人每天排班日志
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/EveryUserDayScheduleLog/EveryUserDayScheduleLogList.html",
                        factory: EveryUserDayScheduleLogListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "BD_AcctPeriodList":
                    //会计期间
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/BD_AcctPeriod/BD_AcctPeriodList.html",
                        factory: BD_AcctPeriodListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;

                case "FI_AccoList":
                    //会计科目
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/FI_Acco/FI_AccoList.html",
                        factory: FI_AccoListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "FI_FinModelList":
                    //会计科目
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/FI_FinModel/FI_FinModelList.html",
                        factory: FI_FinModelListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "FI_PrjItemList":
                    //会计科目
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/FI_PrjItem/FI_PrjItemList.html",
                        factory: FI_PrjItemListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "CashList":
                    //会计科目
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Cash/CashList.html",
                        factory: CashListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                    break; 
                case "BankAccount":
                    //银行对账表
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/BankAccount/BankAccount.html",
                        factory: BankAccount,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "AccountsPayableList":
                    //应付款单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/AccountsPayable/AccountsPayableList.html",
                        factory: AccountsPayableListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PurchaseOrderList":
                    //采购申请单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PurchaseOrder/PurchaseOrderList.html",
                        factory: PurchaseOrderListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "PurchasePaymentList":
                    //采购付款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PurchasePayment/PurchasePaymentList.html",
                        factory: PurchasePaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "FixedAssetsList":
                    //固定资产
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/FixedAssets/FixedAssetsList.html",
                        factory:FixedAssetsListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                case "Depreclation":
                    //折旧运行
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Depreclation/Depreclation.html",
                        factory: DepreclationViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    break;
                default:
                    app.message("正在建设中……");
                    return;
            }
        };
    };
});
