/**********************************************************************************
    业务对象枚举值
**********************************************************************************/
define();
//绑定到下拉列表框
var Enumerator = {
    //车辆类型
    emDTVehicleManagement: ko.observableArray([
        { Code: "Private", Name: "私有车辆", },
        { Code: "Common", Name: "公有车辆", },
    ]),    

    //是否冲借款
    emIsRepaymentBorrow: ko.observableArray([
        { Code: "Yes", Name: "是", },
        { Code: "No", Name: "否", },
    ]),
    //支付方式
    emFenTanType: ko.observableArray([
        { Code: "全员分摊", Name: "全员分摊", },
        { Code: "指定分摊", Name: "指定分摊", },
    ]),

    //交通工具类型
    emTrafficType: ko.observableArray([
        { Code: "飞机", Name: "飞机", },
        { Code: "高铁", Name: "高铁", },
        { Code: "火车", Name: "火车", },
        { Code: "客车", Name: "客车", },
        { Code: "轮船", Name: "轮船", },
        { Code: "出租车", Name: "出租车", },
        { Code: "公交车", Name: "公交车", },
        { Code: "自驾租赁", Name: "自驾租赁", },
        { Code: "自驾私车", Name: "自驾私车", },
        { Code: "自驾公车", Name: "自驾公车", },
        { Code: "其他工具", Name: "其他工具", },
    ]),
    //
    emYesOrNo: ko.observableArray([
        { Code: "Yes", Name: "是", },
        { Code: "No", Name: "否", },
    ]),

    //
    emInvoiceType: ko.observableArray([
        { Code: "Dedicated", Name: "专用发票", },
        { Code: "Common", Name: "普通发票", },
    ]),

    //
    emVatCategory: ko.observableArray([
        { Code: "Income", Name: "收入", },
        { Code: "Spending", Name: "支出", },
        { Code: "Common", Name: "公共项", },
    ]),

    //费用类型
    emCostType: ko.observableArray([
        { Code: "Person", Name: "私人费用", },
        { Code: "Share", Name: "分摊费用", },
        { Code: "Other", Name: "部门费用", },
        { Code: "Internal", Name: "内部往来费用", },
        { Code: "BackupCash", Name: "备用金", },
    ]),

    //支出类型
    emDTExpendType: ko.observableArray([
        { Code: "Person", Name: "私人费用", },
        { Code: "Share", Name: "分摊费用", },
        { Code: "Other", Name: "部门费用", },
        { Code: "Internal", Name: "内部往来费用", },
    ]),

    //报销类型
    emDTReimbursementType: ko.observableArray([
        { Code: "Person", Name: "私人费用", },
        { Code: "Share", Name: "分摊费用", },
        { Code: "Other", Name: "部门费用", },
        { Code: "Internal", Name: "内部往来费用", },
    ]),

    //报销类型
    emItemType: ko.observableArray([
        { Code: "Person", Name: "私人费用", },
        { Code: "Share", Name: "分摊费用", },
        { Code: "Other", Name: "部门费用", },
        { Code: "Internal", Name: "内部往来费用", },
    ]),

    //用户类型
    emUserType: ko.observableArray([
        { Code: "Manager", Name: "超级账号", },
        { Code: "OPManager", Name: "运营商管理员", },
        { Code: "OPUser", Name: "运营商账号", },
        { Code: "UserManager", Name: "用户管理员", },
        { Code: "User", Name: "用户账号", },
    ]),

    //权限类型
    emAuthType: ko.observableArray([
        { Code: "Menu", Name: "菜单", },
        { Code: "Document", Name: "单据", },
        { Code: "Report", Name: "报表", },
    ]),

    //菜单类型
    emMenuType: ko.observableArray([
        { Code: "System", Name: "系统", },
        { Code: "User", Name: "自定义", },
    ]),

    //菜单数据类型
    emMenuDataType: ko.observableArray([
        { Code: "Collection", Name: "集合菜单", },
        { Code: "Menu", Name: "功能菜单", },
        { Code: "Object", Name: "数据对象", },
        { Code: "Report", Name: "报表", },
    ]),

    //
    emOrganizationType: ko.observableArray([
        { Code: "Branch", Name: "分支机构", },
        { Code: "Department", Name: "部门", },
    ]),

    //任务类型
    emTaskType: ko.observableArray([
        { Code: "Outside", Name: "外部接口", },
        { Code: "Inside", Name: "内部消息", },
    ]),

    //业务单据状态
    emBusinessOrderStatus: ko.observableArray([
        { Code: "New", Name: "新增", },
        { Code: "Update", Name: "更新", },
        { Code: "Delete", Name: "删除", },
    ]),

    //单据状态
    emStatus: ko.observableArray([
        { Code: "Open", Name: "执行中", },
        { Code: "Close", Name: "执行完毕", },
    ]),

    //审批类型
    emApproveStatus: ko.observableArray([
        { Code: "Pending", Name: "待审核", },
        { Code: "Approved", Name: "已批准", },
        { Code: "Rejected", Name: "已拒绝", },
        { Code: "SApproving", Name: "审批中", },
        { Code: "Draftsaving", Name: "草    稿", },
    ]),

    emApproveStatus4Note: ko.observableArray([
        { Code: "Pending", Name: "待审核", },
        { Code: "Approved", Name: "已批准", },
        { Code: "Rejected", Name: "已拒绝", },
    ]),
    
    //支付方式
    emPayType: ko.observableArray([
        { Code: "ToRequestUser", Name: "转账给申请人", },
        { Code: "ToThirdUser", Name: "转账给第三人(需备注)", },
        { Code: "BankToUser", Name: "银行转账(需备注)", },
        { Code: "MoneyToUser", Name: "现金支付给申请人", },
        { Code: "ToUserByInvonice", Name: "按发票汇款", },
        { Code: "ToBank", Name: "银行托收", },
        { Code: "RequestCheque", Name: "申请支票", },
        { Code: "OtherMoneyPay", Name: "其他现金支付", },
        { Code: "OtherBankPay", Name: "其他银行汇款", },
    ]),

    //还款方式
    emRePayType: ko.observableArray([
        { Code: "支付宝还款", Name: "支付宝还款", },
        { Code: "微信还款", Name: "微信还款", },
        { Code: "银行转账", Name: "银行转账", },
        { Code: "现金还款", Name: "现金还款", },
        { Code: "薪资抵扣", Name: "薪资抵扣", },
        { Code: "奖金抵扣", Name: "奖金抵扣", },
    ]),

    //支付方式
    emPaymentType: ko.observableArray([
        { Code: "Company", Name: "公司账户", },
        { Code: "OtherCash", Name: "备用金-现金", },
        { Code: "OtherBank", Name: "备用金-银行", },
    ]),

    //余额方向
    emDirection: ko.observableArray([
        { Code: "Out", Name: "出", },
        { Code: "In", Name: "入", },
    ]),

    //报表参数类型
    emParameterType: ko.observableArray([
        { Code: "AnyValue", Name: "任何值", },
        { Code: "Numeric", Name: "数值", },
        { Code: "Datatime", Name: "日期", },
        { Code: "Sequence", Name: "序列", },
        { Code: "Reference", Name: "参考值", },
    ]),

    //报表类型
    emReportType: ko.observableArray([
        { Code: "Document", Name: "单据", },
        { Code: "Report", Name: "报表", },
    ]),

    //单据状态
    emDocStatus: ko.observableArray([
        { Code: "New", Name: "新增", },
        { Code: "Cancel", Name: "取消", },
        { Code: "Close", Name: "关闭", },
    ]),

    //审批类型
    emApproveStatus: ko.observableArray([
        { Code: "Pending", Name: "待审核", },
        { Code: "Approved", Name: "已批准", },
        { Code: "Rejected", Name: "拒绝", },
        { Code: "SApproving", Name: "审批中", },
        { Code: "Draftsaving", Name: "草    稿", },
    ]),

    //消息类型
    emMessageType: ko.observableArray([
        { Code: "System", Name: "系统消息", },
        { Code: "Email", Name: "邮件", },
    ]),
    //==============================================//

    //供应商类别
    emVendorType: ko.observableArray([
        { Code: "VendorType1", Name: "KOL资源外采", },
        { Code: "VendorType2", Name: "广告数据维护", },
        { Code: "VendorType3", Name: "微信任务充值", },
        { Code: "VendorType4", Name: "其他平台充值", },
        { Code: "VendorType5", Name: "博主互推奖金支付", },
        { Code: "VendorType6", Name: "账号外包服务支出", },
        { Code: "VendorType7", Name: "创意外部制作", },
        { Code: "VendorType8", Name: "线下活动执行", },
        { Code: "VendorType9", Name: "博主资源补贴支付", },
    ]),

    //

    //性别
    emSex: ko.observableArray([
        { Code: "Male", Name: "男", },
        { Code: "Female", Name: "女", },
    ]),

    //订单类型
    emItemType2: ko.observableArray([
        { Code: "General", Name: "普通物料", },
        { Code: "Serial", Name: "序列号管理", },
        { Code: "Batch", Name: "批次管理", },
        { Code: "BatchSerial", Name: "批次和序列号管理", },
    ]),

    //订单类型
    emOrderType: ko.observableArray([
        { Code: "Out", Name: "出", },
        { Code: "In", Name: "入", },
    ]),

    //项目形式
    emProjectFormat: ko.observableArray([
        { Code: "Advert", Name: "广告对接", },
        { Code: "Resource", Name: "资源对接", },
        { Code: "Activity", Name: "活动对接", },
        { Code: "Copyright", Name: "版权及IP", },
        { Code: "Other", Name: "其他", },
    ]),

    //收款账号
    emCollectionAccount: ko.observableArray([
        { Code: "Huoerguosi", Name: "霍尔果斯", },
        { Code: "BeiJing", Name: "北京", },
        { Code: "Si", Name: "私", },
    ]),

    //无合同
    emNoContract: ko.observableArray([
        { Code: "TextContract", Name: "邮件确认合同全文", },
        { Code: "RightsCommitment", Name: "邮件确认权利承诺条款", },
        { Code: "CopyrightClause", Name: "（版权条款）", },
        { Code: "NoRiskConfirmation", Name: "无任何风险确认", },
    ]),

    //审批类型
    emApproveStatus: ko.observableArray([
        { Code: "Pending", Name: "待审核", },
        { Code: "Approved", Name: "已批准", },
        { Code: "Rejected", Name: "已拒绝", },
        { Code: "SApproving", Name: "审批中", },
        { Code: "Draftsaving", Name: "草    稿", },
    ]),

    //单据还款状态
    emItemStatus: ko.observableArray([
        { Code: "Open", Name: "未清", },
        { Code: "Close", Name: "已清", },
    ]),

    //单据状态
    emDocStatus: ko.observableArray([
        { Code: "Open", Name: "未清", },
        { Code: "Close", Name: "已清", },
    ]),

    //最终状态类型
    emFinalState: ko.observableArray([
        { Code: "Waitting", Name: "未完结", },
        { Code: "Finish", Name: "已完结", },
        { Code: "Delete", Name: "已作废", },
    ]),

    //单据状态
    emLineStatus: ko.observableArray([
        { Code: "Open", Name: "未清", },
        { Code: "Close", Name: "已清", },
    ]),

    //订单类型
    emItemType1: ko.observableArray([
        { Code: "General", Name: "普通物料", },
        { Code: "Serial", Name: "序列号管理", },
        { Code: "Batch", Name: "批次管理", },
        { Code: "BatchSerial", Name: "批次和序列号管理", },
    ]),

    //角色
    emRole: ko.observableArray([
        { Code: "Management", Name: "管理层", },
        { Code: "NoManagement", Name: "非管理层", },
    ]),

    //状态
    emEmployeeStatus: ko.observableArray([
        { Code: "OnTheJob", Name: "在职未转正", },
        { Code: "OnTheJobConfirmed", Name: "在职已转正", },
        { Code: "LeaveJob", Name: "离职", },
        { Code: "Else", Name: "其他", },
    ]),

    //专票/普票/无
    emInvoice: ko.observableArray([
        { Code: "Undesired", Name: "无", },
        { Code: "Special", Name: "专票", },
        { Code: "General", Name: "普票", },
        { Code: "advert", Name: "广告费发票", },
        { Code: "ValueAddedTax", Name: "增值税专用发票", },
    ]),

    //税码类型
    emVatType: ko.observableArray([
        { Code: "Out", Name: "销项税", },
        { Code: "In", Name: "进项税", },
    ]),

    //方向
    emDirection: ko.observableArray([
        { Code: "Out", Name: "出", },
        { Code: "In", Name: "入", },
    ]),


    //出入库类型
    emTransType: ko.observableArray([
        { Code: "Out", Name: "出", },
        { Code: "In", Name: "入", },
    ]),

    //审批类型
    emApproveStatus: ko.observableArray([
        { Code: "Pending", Name: "待审核", },
        { Code: "Approved", Name: "已批准", },
        { Code: "Rejected", Name: "拒绝", },
        { Code: "SApproving", Name: "审批中", },
        { Code: "Draftsaving", Name: "草    稿", },
    ]),

    //价格标准
    emPriceType: ko.observableArray([
        { Code: "Special", Name: "刊例", },
        { Code: "Standard", Name: "标准", },
    ]),

    //博主类型
    emResourceType: ko.observableArray([
        { Code: "Potential", Name: "待签约博主", },
        { Code: "Contract", Name: "签约博主", },
        { Code: "Terminate", Name: "解约博主", },
    ]),

    //签约类型
    emContractedType: ko.observableArray([
        { Code: "ContractedAll", Name: "全约", },
        { Code: "ContractedPartial", Name: "半约", },
        { Code: "ContractedDiscount", Name: "最低折扣", },
    ]),

    //资金类型
    emAccountType: ko.observableArray([
        { Code: "In", Name: "收入", },
        { Code: "Out", Name: "支出", },
    ]),

    //回款状态
    emCollectedStatus: ko.observableArray([
        { Code: "All", Name: "已回款", },
        { Code: "Part", Name: "部分回款", },
        { Code: "None", Name: "未回款", },
    ]),

    //客户类型
    emCustomerType: ko.observableArray([
        { Code: "FirstParty", Name: "甲方", },
        { Code: "SecondParty", Name: "乙方", },
        { Code: "Scattered", Name: "散客", },
    ]),

    //借/贷
    emDebitorCredit: ko.observableArray([
        { Code: "DebitAccount", Name: "借方", },
        { Code: "CreditAccount", Name: "贷方", },
    ]),

    //来源
    emDataSource: ko.observableArray([
        { Code: "Recommendation", Name: "博主自荐", },
        { Code: "Excavate", Name: "经纪挖掘", },
        { Code: "InsideRecommendation", Name: "内部推荐", },
        { Code: "PlatformRecommendation", Name: "平台推荐", },
    ]),

    //等级
    emLevel: ko.observableArray([
        { Code: "Top", Name: "顶级博主", },
        { Code: "Senior", Name: "高级博主", },
        { Code: "Intermediate", Name: "中级博主", },
        { Code: "Unknown", Name: "暂时无法预判", },
    ]),

    //合同类别
    emContractType: ko.observableArray([
        { Code: "Broker", Name: "经纪合同", },
        { Code: "Media", Name: "媒介合同", },
        { Code: "Framework", Name: "框架合同", },
        { Code: "Project", Name: "项目合同", },
        { Code: "Other", Name: "其他合同", },
    ]),

    //合同跟进状态
    emContractStatus: ko.observableArray([
        { Code: "ContractStatus1", Name: "给到模板（牙仙/客户提供）", },
        { Code: "ContractStatus2", Name: "审批", },
        { Code: "ContractStatus3", Name: "定稿", },
        { Code: "ContractStatus4", Name: "打印盖章", },
        { Code: "ContractStatus5", Name: "邮寄", },
        { Code: "ContractStatus6", Name: "归档", },
    ]),

    //对方性质
    emPartyNature: ko.observableArray([
        { Code: "Company", Name: "公司", },
        { Code: "Person", Name: "个人", },
    ]),

    //签约类型
    emSignType: ko.observableArray([
        { Code: "SignType1", Name: "全约-独家个人经纪", },
        { Code: "SignType2", Name: "全约-独家团体经纪(与公司合作)", },
        { Code: "SignType3", Name: "全约-独家广告与版权代理（老版合同）", },
        { Code: "SignType4", Name: "半约-独家全平台广告代理", },
        { Code: "SignType5", Name: "半约-独家单一平台广告与版权代理", },
        { Code: "SignType6", Name: "半约-独家单一平台广告代理", },
        { Code: "SignType7", Name: "合作-非独家最低折扣和广告代理", },
        { Code: "SignType8", Name: "合作-非独家最低折扣和广告代理(公司)", },
        { Code: "SignType9", Name: "无合同-邮件确认合作细节", },
    ]),

    //
    emInvoiceTP: ko.observableArray([
        { Code: "Ticket", Name: "先票后款", },
        { Code: "Payment", Name: "先款后票", },
    ]),

    //
    emBeforeAfter: ko.observableArray([
        { Code: "Before", Name: "前", },
        { Code: "After", Name: "后", },
    ]),

    //动态
    emDynamic: ko.observableArray([
        { Code: "Early", Name: "初期融洽", },
        { Code: "Signing", Name: "签约意识强", },
        { Code: "Ready", Name: "准备签约", },
        { Code: "NoSigning", Name: "暂无签约意向", },
    ]),

    //付款方式
    emPaymentMethod: ko.observableArray([
        { Code: "FirstRefund", Name: "先款后票", },
        { Code: "FirstTicket", Name: "先票后款", },
        { Code: "Private", Name: "私户", },
    ]),

    //业务描述
    emBusinessDescription: ko.observableArray([
        { Code: "Medium", Name: "媒介资源采购", },
        { Code: "Originality", Name: "创意设计制作", },
        { Code: "Plan", Name: "策划", },
        { Code: "Writing", Name: "文案撰写", },
        { Code: "Technology", Name: "技术开发", },
        { Code: "OffLine", Name: "线下活动", },
        { Code: "Else", Name: "其他", },
    ]),

    //出版物
    emIsPublication: ko.observableArray([
        { Code: "Have", Name: "已有", },
        { Code: "No", Name: "暂无", },
        { Code: "HaveIntention", Name: "有出版意向", },
        { Code: "NoIntention", Name: "无出版意向", },
    ]),

    //合作博主
    emCooperateResource: ko.observableArray([
        { Code: "Company", Name: "公司名义博主", },
        { Code: "Personal", Name: "个人名义博主", },
    ]),

    //对方
    emOtherParty: ko.observableArray([
        { Code: "Company", Name: "公司", },
        { Code: "Personal", Name: "个人", },
    ]),

    //签约类型
    emSigningType: ko.observableArray([
        { Code: "FullCovenant", Name: "全约", },
        { Code: "SemiCovenant", Name: "半约", },
        { Code: "MinimumDiscount", Name: "最低折扣", },
        { Code: "Termination", Name: "解约", },
        { Code: "CopyrightAuthorization", Name: "版权授权", },
        { Code: "Brand", Name: "商标", },
        { Code: "Copyright", Name: "版权", },
    ]),

    //优惠政策
    emPreferential: ko.observableArray([
        { Code: "Uniform", Name: "统一折扣", },
        { Code: "Step", Name: "阶梯返现", },
    ]),

    //单据状态
    emDocStatusTicket: ko.observableArray([
        { Code: "NoInvoiced", Name: "未开票未收款", },
        { Code: "NoCollected", Name: "已开票未收款", },
        { Code: "YesCollected", Name: "未开票已收款", },
        { Code: "YesInvoiced", Name: "已开票已收款", },
    ]),

    //付款方式
    emMoneyMethod: ko.observableArray([
        { Code: "PublicationPayment", Name: "刊前付款", },
        { Code: "InstallmentPayment", Name: "账期付款", },
    ]),

    //发票信息
    emInformation: ko.observableArray([
        { Code: "IBeijing", Name: "发票-北京", },
        { Code: "IHuoerguosi", Name: "发票-霍尔果斯", },
        { Code: "INo", Name: "不需要发票", },
    ]),

    //订单类型
    emOrdersType: ko.observableArray([
        { Code: "Brokers", Name: "经纪", },
        { Code: "Medium", Name: "媒介", },
        { Code: "Projects", Name: "项目", },
    ]),

    //项目进度
    emProjectProgress: ko.observableArray([
        { Code: "IsApproved", Name: "已立项", },
        { Code: "AdvancePayment", Name: "已收预付款待执行", },
        { Code: "OutstandingAdvancePayment", Name: "已执行未收预付款", },
        { Code: "Executed", Name: "未收款已执行", },
        { Code: "PaidBack", Name: "已回款", },
        { Code: "AfterExecution", Name: "执行完毕待回款", },
        { Code: "DragForOneMonth", Name: "拖款1个月", },
        { Code: "DragForThreeMonth", Name: "拖款3个月", },
        { Code: "DragForSixMonth", Name: "拖款6个月", },
    ]),

    //折扣政策
    emDiscountPolicy: ko.observableArray([
        { Code: "Framework", Name: "框架政策", },
        { Code: "Discount", Name: "折扣政策", },
        { Code: "Payment", Name: "账期等", },
    ]),

    //外付明细
    emPaymentDetails: ko.observableArray([
        { Code: "AccountPurchase", Name: "账号采购", },
        { Code: "DailyOperation", Name: "日常运营", },
        { Code: "CreativeProduction", Name: "创意制作", },
        { Code: "PublicRelationsCommunication", Name: "公关传播", },
    ]),

    //发起审批
    emIsApproval: ko.observableArray([
        { Code: "Agree", Name: "同意", },
        { Code: "Disagree", Name: "不同意", },
    ]),

    //合同进度
    emContractSpeed: ko.observableArray([
        { Code: "Submission", Name: "已提交模板", },
        { Code: "Review", Name: "合同审阅中", },
        { Code: "SendOutTheSeal", Name: "合同已盖章寄出", },
        { Code: "SentBack", Name: "合同己寄回", },
    ]),

    //服务类型
    emServiceType: ko.observableArray([
        { Code: "Publish", Name: "发布形式", },
        { Code: "Creation", Name: "创作形式", },
    ]),
    //选择类型
    emChooseType: ko.observableArray([
        { Code: "Single", Name: "单选", },
        { Code: "Multiple", Name: "多选", },
    ]),

    //参数类型
    //emParameterType: ko.observableArray([
    //    { Code: "AnyValue", Name: "任何值", },
    //    { Code: "Numeric", Name: "数值", },
    //    { Code: "Datatime", Name: "日期", },
    //]),

    //可选值类型
    emSelectValueType: ko.observableArray([
        { Code: "Sequence", Name: "序列", },
        { Code: "Reference", Name: "参考值", },
    ]),

    //运营类型
    emOperationalType: ko.observableArray([
        { Code: "Platform", Name: "平台", },
        { Code: "Operational", Name: "运营", },
    ]),


    //成本参数类型
    emCostParameterType: ko.observableArray([
        { Code: null, Name: null, },
        { Code: "Operational", Name: "运营工作", },
        { Code: "Cash", Name: "现金支出", },
        { Code: "Weibo", Name: "微博资源", },
        { Code: "Advert", Name: "广告表现", },
        { Code: "Broker", Name: "经纪工作", },
        { Code: "Other", Name: "其他", },
    ]),
    //应收发票状态
    emInvoiceStatus: ko.observableArray([
        { Code: "Imperfect", Name: "操作中", },
        { Code: "Approval", Name: "已审核", },
        { Code: "Ongoing", Name: "开票中", },
        { Code: "Finished", Name: "已开票", },
        { Code: "Payment", Name: "已收款", },
        { Code: "Canceled", Name: "作废", },
    ]),
    //开票类别
    emCreateType: ko.observableArray([
        { Code: "Automatic", Name: "自动", },
        { Code: "Hand", Name: "手动", },
    ]),
    //退款原因
    emRefundType: ko.observableArray([
        { Code: "Blogger", Name: "博主原因", },
        { Code: "Customer", Name: "客户原因", },
        { Code: "Rebate", Name: "返点原因", },
        { Code: "Other", Name: "其他原因", },
    ]),
    //数据字典分类
    emDictionaryType: ko.observableArray([
        { Code: "Sys", Name: "系统", },
        { Code: "Business", Name: "业务", },
    ]),

    //指定使用范围
    emAdvanceUseLimitType: ko.observableArray([
        { Code: "Common", Name: "公用", },
        { Code: "SomeOrganization", Name: "指定部门", },
        { Code: "SomePeople", Name: "指定人员", },
    ]),

    //明细分类
    emAdvancePayDetailType: ko.observableArray([
        { Code: "ByCount", Name: "按数量消耗", },
        { Code: "ByAmount", Name: "按金额消耗", },
    ]),

    //参与方式
    emMeetingType: ko.observableArray([
        { Code: "Live", Name: "现场", },
        { Code: "Video", Name: "视频", },
        { Code: "Audio", Name: "电话", },
    ]),

}