/**********************************************************************************
    业务对象枚举值
**********************************************************************************/
define();
//绑定到下拉列表框
var Enumerator = {


    //字段类型
    emFieldType: ko.observableArray([
        { Code: "String", Name: "字符串", },
        { Code: "Decimal", Name: "数值", },
        { Code: "DateTime", Name: "日期", },
    ]),

    //类型
    emSalaryItemType: ko.observableArray([
        { Code: "A", Name: "员工主数据", },
        { Code: "B", Name: "员工薪资数据", },
        { Code: "C", Name: "记件/记时数据", },
        { Code: "D", Name: "上月结存数据", },
        { Code: "E", Name: "考勤数据", },
        { Code: "F", Name: "公式", },
    ]),

    //调整方式
    emAdjustMethod: ko.observableArray([
        { Code: "Rise", Name: "加薪", },
        { Code: "Down", Name: "降薪", },
    ]),

    //处罚类型
    emPunishType: ko.observableArray([
        { Code: "WARN", Name: "警告", },
        { Code: "DEMERIT", Name: "记过", },
        { Code: "FINE", Name: "罚款", },
        { Code: "SALARY", Name: "罚月薪", },
        { Code: "REWARD", Name: "罚奖金", },
    ]),

    //执行方式
    emExecuteMonthd: ko.observableArray([
        { Code: "ONCE", Name: "一次罚", },
        { Code: "TIMES", Name: "分期罚", },
    ]),

    //执行时间
    emExecuteTime: ko.observableArray([
        { Code: "NOW", Name: "当前", },
        { Code: "NEXTMONTH", Name: "次月", },
    ]),

    //罚奖金的处罚方式
    emBonusType: ko.observableArray([
        { Code: "SCALE", Name: "按比例", },
        { Code: "AMOUNT", Name: "按金额", },
    ]),

    //使用范围
    emLimit: ko.observableArray([
        { Code: "All", Name: "全部", },
        { Code: "Part", Name: "指定人员", },
    ]),

    //合同状态
    emContractStatus: ko.observableArray([
        { Code: "Draft", Name: "草稿", },
        { Code: "Run", Name: "履约中", },
        { Code: "Stop", Name: "已到期", },
        { Code: "Invaild", Name: "作废", },
    ]),

    //
    emYesOrNo: ko.observableArray([
        { Code: "Yes", Name: "是", },
        { Code: "No", Name: "否", },
    ]),

    //业务伙伴类型
    emBPType: ko.observableArray([
        { Code: "BranchOffice", Name: "内部", },
        { Code: "OtherOffice", Name: "往来", },
    ]),

    //账单单据状态
    emDocStatus: ko.observableArray([
        { Code: "Open", Name: "未清", },
        { Code: "Close", Name: "已清", },
    ]),

    //审批类型
    emApproveStatus: ko.observableArray([
        { Code: "Pending", Name: "待审核", },
        { Code: "Approved", Name: "已批准", },
        { Code: "Rejected", Name: "已拒绝", },
    ]),

    //选择类型
    emChooseType: ko.observableArray([
        { Code: "Single", Name: "单选", },
        { Code: "Multiple", Name: "多选", },
    ]),

    //可选值类型
    emSelectValueType: ko.observableArray([
        { Code: "Sequence", Name: "序列", },
        { Code: "Reference", Name: "参考值", },
    ]),

    emYesOrNo: ko.observableArray([
        { Code: "Yes", Name: "是", },
        { Code: "No", Name: "否", },
    ]),

    //性别
    emSex: ko.observableArray([
        { Code: "Male", Name: "男", },
        { Code: "Female", Name: "女", },
    ]),

    //户口性质
    emRegistStatus: ko.observableArray([
        { Code: "BDCZ", Name: "本地城镇", },
        { Code: "BDNC", Name: "本地农村", },
        { Code: "WBCZ", Name: "外埠城镇", },
        { Code: "WBNY", Name: "外埠农业", },
        { Code: "BSZD", Name: "本市征地", },
        { Code: "GATRY", Name: "港澳台人员", },
        { Code: "WJRY", Name: "外籍人员", },
    ]),

    //婚姻状况
    emMaritalStatus: ko.observableArray([
        { Code: "WH", Name: "未婚", },
        { Code: "YH", Name: "已婚", },
        { Code: "LY", Name: "离异", },
        { Code: "SO", Name: "丧偶", },
    ]),

    //员工状态
    emEmployeeStatus: ko.observableArray([
        { Code: "OnTheJobNoConfirmed", Name: "未转正", },
        { Code: "OnTheJobConfirmed", Name: "在职", },
        { Code: "LeaveJob", Name: "离职", },
        { Code: "Else", Name: "其他", },
    ]),

    //聘用形式
    emEmployType: ko.observableArray([
        { Code: "LD", Name: "劳动", },
        { Code: "LWJZ", Name: "劳务（兼职）", },
        { Code: "LWTX", Name: "劳务（退休）", },
        { Code: "SXXY", Name: "实习协议", },
    ]),

    //单据还款状态
    emItemStatus: ko.observableArray([
        { Code: "Open", Name: "未清", },
        { Code: "Close", Name: "已清", },
    ]),

    //金额数量管理
    emAdvanceType: ko.observableArray([
        { Code: "Amount", Name: "金额", },
        { Code: "Quantity", Name: "数量", },
    ]),

    //使用范围
    emUsedLimit: ko.observableArray([
        { Code: "Public", Name: "公用", },
        { Code: "Department", Name: "指定部门", },
        { Code: "User", Name: "指定人员", },
    ]),

    //车辆归属
    emVehicleBelong: ko.observableArray([
        { Code: "Private", Name: "私有车辆", },
        { Code: "Common", Name: "公有车辆", },
    ]),

    //支付方式
    emShareType: ko.observableArray([
        { Code: "All", Name: "全员分摊", },
        { Code: "Part", Name: "指定分摊", },
    ]),

    //交通工具类型
    emTrafficType: ko.observableArray([
        { Code: "Aircraft", Name: "飞机", },
        { Code: "Gaotie", Name: "高铁", },
        { Code: "Huoche", Name: "火车", },
        { Code: "Bus", Name: "客车", },
        { Code: "Ship", Name: "轮船", },
        { Code: "Taxi", Name: "出租车", },
        { Code: "PublicBus", Name: "公交车", },
        { Code: "Zuche", Name: "自驾租赁", },
        { Code: "Myself", Name: "自驾私车", },
        { Code: "Common", Name: "自驾公车", },
        { Code: "Other", Name: "其他工具", },
    ]),

    //费用类型
    emDetailType: ko.observableArray([
        { Code: "Traffic", Name: "交通费用", },
        { Code: "Other", Name: "其他费用", },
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
        { Code: "Vehicle", Name: "车辆费用", },
        { Code: "Traffic", Name: "差旅费用", },
    ]),

    //报销类型
    emReimbursementType: ko.observableArray([
        { Code: "Person", Name: "私人费用", },
        { Code: "Share", Name: "分摊费用", },
        { Code: "Other", Name: "部门费用", },
        { Code: "Internal", Name: "内部往来费用", },
        { Code: "Union", Name: "工会会费", },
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

    //记账类型（财务费用发生时）
    emJEType: ko.observableArray([
        { Code: "Management", Name: "管理费用", },
        { Code: "Sale", Name: "销售费用", },
    ]),

    //任务类型
    emTaskType: ko.observableArray([
        { Code: "Outside", Name: "外部接口", },
        { Code: "Inside", Name: "内部消息", },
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
        { Code: "MoneyToUser", Name: "现金支付", },
        { Code: "Repayment", Name: "冲借款", },
        { Code: "ToUserByInvonice", Name: "按发票汇款", },
        { Code: "ToBank", Name: "银行托收", },
        { Code: "RequestCheque", Name: "申请支票", },
        { Code: "OtherMoneyPay", Name: "其他现金支付", },
        { Code: "OtherBankPay", Name: "其他银行汇款", },
        { Code: "NoPayment", Name: "无需支付", },
    ]),

    //还款方式
    emRePayType: ko.observableArray([
        { Code: "Bank", Name: "银行转账", },
        { Code: "Business", Name: "业务成本支出", },
        { Code: "Cash", Name: "现金还款", },
    ]),

    //支付方式
    emPaymentType: ko.observableArray([
        { Code: "Company", Name: "公司账户", },
        { Code: "OtherCash", Name: "备用金", },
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

    //消息类型
    emMessageType: ko.observableArray([
        { Code: "System", Name: "系统消息", },
        { Code: "Email", Name: "邮件", },
    ]),
    //==============================================//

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

    //请假单位
    emLeaveDate: ko.observableArray([
        { Code: "Hour", Name: "小时" },
        { Code: "Day", Name: "天" },
        { Code: "Week", Name: "周" },
        { Code: "Month", Name: "月" }
    ]),
    //出差时间单位
    emGooutDate: ko.observableArray([
        { Code: "Hour", Name: "小时" },
        { Code: "Day", Name: "天" },
        { Code: "Week", Name: "周" },
        { Code: "Month", Name: "月" },
        { Code: "Year", Name: "年" }
    ]),
    //加班单位
    emExtraWorkType: ko.observableArray([
        { Code: "Actucl", Name: "按实际加班时长计算" },
        { Code: "Fixed", Name: "按固定加班时长计算" }
    ]),
    //加班时间单位
    emExtraWorkDate: ko.observableArray([
        { Code: "Hour", Name: "小时" },
        { Code: "Day", Name: "天" }
    ]),
    //数据来源
    emDataFrom: ko.observableArray([
        { Code: "BackStage", Name: "管理后台", },
        { Code: "MiniProgram", Name: "小程序", },
        { Code: "Other", Name: "其他来源", },
    ]),
    //打卡类型
    emCheckType: ko.observableArray([
        { Code: "General", Name: "正常打卡" },
        { Code: "Repair", Name: "补打" }
    ]),
    //打卡类型
    emWorkType: ko.observableArray([
        { Code: "First", Name: "固定工作时间" },
        { Code: "Second", Name: "8小时工作制" },
        { Code: "Third", Name: "灵活时段制" }
    ]),
    emGooutType: ko.observableArray([
        { Code: "Goout", Name: "外出" },
        { Code: "BusinessTravel", Name: "出差" }
    ]),
    emScheduleType: ko.observable([
        { Code: "RestDay", Name: "休息日" },
        { Code: "Holiday", Name: "节假日" }
    ]),
    //打卡所按分类
    emAttendanceAccording: ko.observableArray([
        { Code: "Wifi", Name: "锁定Wifi打卡" },
        { Code: "LatLng", Name: "锁定经纬度打卡" }
    ]),
    //支付方式
    emCollectionType: ko.observableArray([
        { Code: "Company", Name: "公司账户", },
        { Code: "OtherCash", Name: "备用金", },
    ]),
}