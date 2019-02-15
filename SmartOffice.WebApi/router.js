require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        BranchListViewModel: "Views/Branch/BranchListViewModel",
        EmployeeListViewModel: "Views/Employee/EmployeeListViewModel",
        VatGroupViewModel: "Views/VatGroup/VatGroupViewModel",
        PublishPlatformListViewModel: "Views/PublishPlatform/PublishPlatformListViewModel",
        CreationWayViewModel: "Views/ServiceWay/CreationWay/CreationWayViewModel",
        PublishWayViewModel: "Views/ServiceWay/PublishWay/PublishWayViewModel",
        PriceListViewModel: "Views/PriceList/PriceListViewModel",
        PriceListOutViewModel: "Views/PriceListOut/PriceListOutViewModel",
        CustomerListViewModel: "Views/Customer/CustomerListViewModel",
        JournalAccountListViewModel: "Views/JournalAccount/JournalAccountListViewModel",
        AccountTypeListViewModel: "Views/AccountType/AccountTypeListViewModel",
        BankAccountViewModel: "Views/BankAccount/BankAccountViewModel",
        BrandListViewModel: "Views/Brand/BrandListViewModel",
        ContractListViewModel: "Views/Contract/Contract/ContractListViewModel",
        ContractTypeViewModel: "Views/ContractType/ContractTypeViewModel",
        ProjectListViewModel: "Views/Project/ProjectListViewModel",
        AVendorListViewModel: "Views/Vendor/AVendorListViewModel",
        ResourceOutsideListViewModel: "Views/Resource/ResourceOutside/ResourceOutsideListViewModel",
        ResourceListViewModel: "Views/Resource/Resource/ResourceListViewModel",
        ResourceMonthReportViewModel: "Views/Resource/ResourceMonthReport/ResourceMonthReportViewModel",
        SalesOrderListViewModel: "Views/SalesOrder/SalesOrderListViewModel",
        PaymentOrderListViewModel: "Views/SalesOrder/PaymentOrderListViewModel",
        ReceiptPaymentListViewModel: "Views/ReceiptPayment/ReceiptPaymentListViewModel",
        ReceiptPaymentRequestListViewModel: "Views/ReceiptPaymentRequest/ReceiptPaymentRequestListViewModel",
        //PaymentListViewModel: "Views/Payment/PaymentListViewModel",
        //RefundListViewModel: "Views/Refund/RefundListViewModel",
        //ReceiveRefundListViewModel: "Views/ReceiveRefund/ReceiveRefundListViewModel",
        InvoiceItemViewModel: "Views/InvoiceItem/InvoiceItemViewModel",
        VerticalViewModel: "Views/Vertical/VerticalViewModel",

        //PaymentRequestListViewModel: "Views/PaymentRequest/PaymentRequestListViewModel",
        ResourceOperationalParametersViewModel: "Views/Resource/ResourceOperationalParameters/ResourceOperationalParametersViewModel",
        ResourceCostParametersViewModel: "Views/Resource/ResourceCostParameters/ResourceCostParametersViewModel",
        ResourceMonthReportViewModel: "Views/Resource/ResourceMonthReport/ResourceMonthReportViewModel",
        ResourceCostDataViewModel: "Views/Resource/ResourceCostData/ResourceCostDataViewModel",
        PreReceiptPaymentRequestListViewModel: "Views/PreReceiptPaymentRequest/PreReceiptPaymentRequestListViewModel",
        ReceiptInvoiceListViewModel: "Views/ReceiptInvoice/ReceiptInvoiceListViewModel",
        ReceiptInvoiceRequestListViewModel: "Views/ReceiptInvoiceRequest/ReceiptInvoiceRequestListViewModel",
        PreReceiptPaymentListViewModel: "Views/PreReceiptPayment/PreReceiptPaymentListViewModel",
        PreDisbursePaymentRequestListViewModel: "Views/PreDisbursePaymentRequest/PreDisbursePaymentRequestListViewModel",
        PreDisbursePaymentListViewModel: "Views/PreDisbursePayment/PreDisbursePaymentListViewModel",
        DisbursePaymentRequestListViewModel: "Views/DisbursePaymentRequest/DisbursePaymentRequestListViewModel",
        DisbursePaymentListViewModel: "Views/DisbursePayment/DisbursePaymentListViewModel",
        DisburseRefundListViewModel: "Views/DisburseRefund/DisburseRefundListViewModel",
        DisburseRefundRequestListViewModel: "Views/DisburseRefundRequest/DisburseRefundRequestListViewModel",
        DisburseInvoiceListViewModel: "Views/DisburseInvoice/DisburseInvoiceListViewModel",
        ReceiptRefundRequestListViewModel: "Views/ReceiptRefundRequest/ReceiptRefundRequestListViewModel",
        ReceiptRefundListViewModel: "Views/ReceiptRefund/ReceiptRefundListViewModel",
        DataDictionaryListViewModel: "Views/DataDictionary/DataDictionaryListViewModel",
        
    }
});
define([
    'BranchListViewModel',
    'EmployeeListViewModel',
    'VatGroupViewModel',
    'PublishPlatformListViewModel',
    'CreationWayViewModel',
    'PublishWayViewModel',
    'PriceListViewModel',
    'PriceListOutViewModel',
    'CustomerListViewModel',
    'JournalAccountListViewModel',
    'AccountTypeListViewModel',
    'BankAccountViewModel',
    'BrandListViewModel',
    'ContractListViewModel',
    'ContractTypeViewModel',
    'ProjectListViewModel',
    'AVendorListViewModel',
    'ResourceOutsideListViewModel',
    'ResourceListViewModel',
    'ResourceMonthReportViewModel',
    'SalesOrderListViewModel',
    'PaymentOrderListViewModel',
    'ReceiptPaymentListViewModel',
    //'PaymentListViewModel',
    //'RefundListViewModel',
    //'ReceiveRefundListViewModel',
    'InvoiceItemViewModel',
    'VerticalViewModel',
    'ReceiptPaymentRequestListViewModel',
    //'PaymentRequestListViewModel',
    'ResourceOperationalParametersViewModel',
    'ResourceCostParametersViewModel',
    'ResourceMonthReportViewModel',
    'ResourceCostDataViewModel',
    'PreReceiptPaymentRequestListViewModel',
    "ReceiptInvoiceListViewModel",
    "ReceiptInvoiceRequestListViewModel",
    "PreReceiptPaymentListViewModel",
    "PreDisbursePaymentRequestListViewModel",
    "PreDisbursePaymentListViewModel",
    "DisbursePaymentRequestListViewModel",
    "DisbursePaymentListViewModel",
    "DisburseRefundListViewModel",
    "DisburseRefundRequestListViewModel",
    "DisburseInvoiceListViewModel",
    "ReceiptRefundRequestListViewModel",
    "ReceiptRefundListViewModel",
    "DataDictionaryListViewModel",
    'Views/Common.js'
], function (
    BranchListViewModel,
    EmployeeListViewModel,
    VatGroupViewModel,
    PublishPlatformListViewModel,
    CreationWayViewModel,
    PublishWayViewModel,
    PriceListViewModel,
    PriceListOutViewModel,
    CustomerListViewModel,
    JournalAccountListViewModel,
    AccountTypeListViewModel,
    BankAccountViewModel,
    BrandListViewModel,
    ContractListViewModel,
    ContractTypeViewModel,
    ProjectListViewModel,
    AVendorListViewModel,
    ResourceOutsideListViewModel,
    ResourceListViewModel,
    ResourceMonthReportViewModel,
    SalesOrderListViewModel,
    PaymentOrderListViewModel,
    ReceiptPaymentListViewModel,
    //PaymentListViewModel,
    //RefundListViewModel,
    //ReceiveRefundListViewModel,
    InvoiceItemViewModel,
    VerticalViewModel,
    ReceiptPaymentRequestListViewModel,
    //PaymentRequestListViewModel
    ResourceOperationalParametersViewModel
    , ResourceCostParametersViewModel
    , ResourceMonthReportViewModel
    , ResourceCostDataViewModel
    , PreReceiptPaymentRequestListViewModel
    , ReceiptInvoiceListViewModel
    , ReceiptInvoiceRequestListViewModel
    , PreReceiptPaymentListViewModel
    , PreDisbursePaymentRequestListViewModel
    , PreDisbursePaymentListViewModel
    , DisbursePaymentRequestListViewModel
    , DisbursePaymentListViewModel
    , DisburseRefundListViewModel
    , DisburseRefundRequestListViewModel
    , DisburseInvoiceListViewModel
    , ReceiptRefundRequestListViewModel
    , ReceiptRefundListViewModel
    , DataDictionaryListViewModel

) {
    return new function () {
        var self = this;

        self.register = function (app, modelId, ModelCode) {
            switch (ModelCode) {
                case "BranchList":
                    //分支机构
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Branch/BranchList.html",
                        factory: BranchListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "EmployeeList":
                    //员工主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Employee/EmployeeList.html",
                        factory: EmployeeListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "VatGroup":
                    //税率组
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/VatGroup/VatGroup.html",
                        factory: VatGroupViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "PublishPlatformList":
                    //发布平台
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PublishPlatform/PublishPlatformList.html",
                        factory: PublishPlatformListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "CreationServiceList":
                    //创作形式
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ServiceWay/CreationWay/CreationWay.html",
                        factory: CreationWayViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "PublishServiceList":
                    //发布形式
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ServiceWay/PublishWay/PublishWay.html",
                        factory: PublishWayViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "PriceList":
                    //价格清单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PriceList/PriceList.html",
                        factory: PriceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "PriceListOut":
                    //外部价格清单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PriceListOut/PriceListOut.html",
                        factory: PriceListOutViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "CustomerList":
                    //客户主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Customer/CustomerList.html",
                        factory: CustomerListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "JournalAccountList":
                    //资金主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/JournalAccount/JournalAccountList.html",
                        factory: JournalAccountListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "AccountTypeList":
                    //记账类型
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/AccountType/AccountTypeList.html",
                        factory: AccountTypeListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "BankAccount":
                    //账户
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/BankAccount/BankAccount.html",
                        factory: BankAccountViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ContractType":
                    //合同类型
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ContractType/ContractType.html",
                        factory: ContractTypeViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ContractList":
                    //经纪合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ContractType: function () { return "B" } }
                    });
                    break;
                case "MediaContractList":
                    //媒介合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ContractType: function () { return "M"; } },
                    });
                    break;

                case "FrameContractList":
                    //框架合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ContractType: function () { return "F"; } },
                    });
                    break;

                case "ProjectContractList":
                    //项目合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ContractType: function () { return "P"; } },
                    });
                    break;
                case "OtherContractList":
                    //其他合同
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Contract/Contract/ContractList.html",
                        factory: ContractListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ContractType: function () { return "O"; } },
                    });
                    break;
                case "ProjectList":
                    //项目
                    app.register({
                        modelId: modelId,   
                        modelType: ModelCode,
                        htmlURL: "Views/Project/ProjectList.html",
                        factory: ProjectListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "AVendorList":
                    //供应商主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Vendor/AVendorList.html",
                        factory: AVendorListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ResourceOutsideList":
                    //外采博主
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/ResourceOutside/ResourceOutsideList.html",
                        factory: ResourceOutsideListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ResourceList":
                    //博主【资源主数据】
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/Resource/ResourceList.html",
                        factory: ResourceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ResourceType: function () { return "C"; } }
                    });
                    break;
                case "RescissionResourceList":
                    //已解约博主
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/Resource/ResourceList.html",
                        factory: ResourceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ResourceType: function () { return "T"; } }
                    });
                    break;
                case "PotentialResourceList":
                    //待签约博主主数据
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/Resource/ResourceList.html",
                        factory: ResourceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { ResourceType: function () { return "P"; } }
                    });
                    break;
                case "ResourceMonthReport":
                    //博主月报
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/ResourceMonthReport/ResourceMonthReport.html",
                        factory: ResourceMonthReportViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ResourceCostData":
                    //博主成本统计
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/ResourceCostData/ResourceCostData.html",
                        factory: ResourceCostDataViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ResourceOperationalParameters":
                    //博主运营参数
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/ResourceOperationalParameters/ResourceOperationalParameters.html",
                        factory: ResourceOperationalParametersViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ResourceOperationalCostParameters":
                    //博主运营成本参数
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Resource/ResourceCostParameters/ResourceCostParameters.html",
                        factory: ResourceCostParametersViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "BrandGroup":
                    //品牌集团
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Brand/BrandList.html",
                        factory: BrandListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { type: "Large" }
                    });
                    break;
                case "ChildBrand":
                    //子品牌
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Brand/BrandList.html",
                        factory: BrandListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { type: "Middle" }
                    });
                    break;
                case "Product":
                    //产品
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Brand/BrandList.html",
                        factory: BrandListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { type: "Small" }
                    });
                    break;
                case "SalesOrderList":
                    //销售订单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/SalesOrder/SalesOrderList.html",
                        factory: SalesOrderListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                        baseObject: { isExternal: "No" }
                    });
                    break;
                case "PaymentOrderList":
                    //外付订单
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/SalesOrder/PaymentOrderList.html",
                        factory: PaymentOrderListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ReceiptPaymentList":
                    //应收核销
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptPayment/ReceiptPaymentList.html",
                        factory: ReceiptPaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ReceiptPaymentRequestList":
                    //应收核销申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptPaymentRequest/ReceiptPaymentRequestList.html",
                        factory: ReceiptPaymentRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                //case "PaymentList":
                //    //付款经办
                //    app.register({
                //        modelId: modelId,
                //        modelType: ModelCode,
                //        htmlURL: "Views/Payment/PaymentList.html",
                //        factory: PaymentListViewModel,
                //        initialize: function (mySelf) {
                //            mySelf.initialize();
                //        },
                //    });
                //    break;
                //case "PaymentRequestList":
                //    //付款申请
                //    app.register({
                //        modelId: modelId,
                //        modelType: ModelCode,
                //        htmlURL: "Views/PaymentRequest/PaymentRequestList.html",
                //        factory: PaymentRequestListViewModel,
                //        initialize: function (mySelf) {
                //            mySelf.initialize();
                //        },
                //    });
                //    break;
                //case "RefundList":
                //    //付款退款
                //    app.register({
                //        modelId: modelId,
                //        modelType: ModelCode,
                //        htmlURL: "Views/Refund/RefundList.html",
                //        factory: RefundListViewModel,
                //        initialize: function (mySelf) {
                //            mySelf.initialize();
                //        },
                //    });
                //    break;
                //case "ReceiveRefundList":
                //    //收款退款
                //    app.register({
                //        modelId: modelId,
                //        modelType: ModelCode,
                //        htmlURL: "Views/ReceiveRefund/ReceiveRefundList.html",
                //        factory: ReceiveRefundListViewModel,
                //        initialize: function (mySelf) {
                //            mySelf.initialize();
                //        },
                //    });
                //    break;
                case "InvoiceItem":
                    //发票项目
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/InvoiceItem/InvoiceItem.html",
                        factory: InvoiceItemViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "Vertical":
                    //垂直领域
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/Vertical/Vertical.html",
                        factory: VerticalViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "PreReceiptPaymentRequestList":
                    //预收款申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PreReceiptPaymentRequest/PreReceiptPaymentRequestList.html",
                        factory: PreReceiptPaymentRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "ReceiptInvoiceList":
                    //收款开票
                    //debugger;
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptInvoice/ReceiptInvoiceList.html",
                        factory: ReceiptInvoiceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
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
                        },
                    });
                    break;

                case "PreReceiptPaymentList":
                    //预收款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PreReceiptPayment/PreReceiptPaymentList.html",
                        factory: PreReceiptPaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "PreDisbursePaymentRequestList":
                    //预付款申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PreDisbursePaymentRequest/PreDisbursePaymentRequestList.html",
                        factory: PreDisbursePaymentRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "PreDisbursePaymentList":
                    //预付款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/PreDisbursePayment/PreDisbursePaymentList.html",
                        factory: PreDisbursePaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "DisbursePaymentRequestList":
                    //付款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DisbursePaymentRequest/DisbursePaymentRequestList.html",
                        factory: DisbursePaymentRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "DisbursePaymentList":
                    //付款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DisbursePayment/DisbursePaymentList.html",
                        factory: DisbursePaymentListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "DisburseRefundList":
                    //付款退款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DisburseRefund/DisburseRefundList.html",
                        factory: DisburseRefundListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                    
                case "DisburseRefundRequestList":
                    //付款退款申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DisburseRefundRequest/DisburseRefundRequestList.html",
                        factory: DisburseRefundRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "DisburseInvoiceList":
                    //付款发票核销
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DisburseInvoice/DisburseInvoiceList.html",
                        factory: DisburseInvoiceListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "ReceiptRefundRequestList":
                    //收款退款申请
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptRefundRequest/ReceiptRefundRequestList.html",
                        factory: ReceiptRefundRequestListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                case "ReceiptRefundList":
                    //收款退款
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/ReceiptRefund/ReceiptRefundList.html",
                        factory: ReceiptRefundListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;
                case "DataDictionaryList":
                    //数据字典
                    app.register({
                        modelId: modelId,
                        modelType: ModelCode,
                        htmlURL: "Views/DataDictionary/DataDictionaryList.html",
                        factory: DataDictionaryListViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        },
                    });
                    break;

                default:
                    app.message("正在建设中……");
                    return;
            };
        };
    }
});