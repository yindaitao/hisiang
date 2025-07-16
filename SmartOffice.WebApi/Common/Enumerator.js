define();
//绑定到下拉列表框
var Enumerator = {

    //银行及科目
    emAccountCode: ko.observableArray([
        { Code: "NBCNYXEJ", Value: "100201", Name: "北京西恩嘉 宁波银行（人民币）(100201)" },
        { Code: "NBUSDXEJ", Value: "100202", Name: "北京西恩嘉 宁波银行（美元）(100202)" },

        { Code: "NBCNY", Value: "100210", Name: "海翔 宁波银行（人民币）(100210)" },
        { Code: "NBCNYJHX", Value: "100202", Name: "嘉恒翔 宁波银行（人民币）(100202)" },
        { Code: "NBCNYJC", Value: "100202", Name: "竟成 宁波银行（人民币）(100202)" },
        { Code: "NBCNYSJ", Value: "100206", Name: "思捷 宁波银行（人民币）(100206)" },
        //{ Code: "NBCNYSH", Value: "100206", Name: "上海 宁波银行（人民币）(100206)" },
        { Code: "NBUSD", Value: "100211", Name: "海翔 宁波银行（美元）(100211)" },
        { Code: "NBUSDJHX", Value: "100203", Name: "嘉恒翔 宁波银行（美元）(100203)" },
        { Code: "NBUSDJC", Value: "100203", Name: "竟成 宁波银行（美元）(100203)" },
        { Code: "NBUSDSJ", Value: "100207", Name: "思捷 宁波银行（美元）(100207)" },
        { Code: "NBEUR", Value: "100213", Name: "海翔 宁波银行（欧元）(100213)" },
        { Code: "NBEURJHX", Value: "100204", Name: "嘉恒翔 宁波银行（欧元）(100204)" },
        { Code: "NBEURJC", Value: "100204", Name: "竟成 宁波银行（欧元）(100204)" },
        { Code: "NBEURSJ", Value: "100209", Name: "思捷 宁波银行（欧元）(100209)" },
        { Code: "JTCNY", Value: "100201", Name: "交行（人民币）(100201)(除嘉恒翔)" },
        { Code: "JTUSD", Value: "100202", Name: "交行（外币）(100202)(海翔,思捷,武汉)" },
        //{ Code: "JTCNYGZ", Value: "100205", Name: "广州 交行（人民币）(100205)" },
        //{ Code: "JTUSDGZ", Value: "100206", Name: "广州 交行（外币）(100206)" },
        { Code: "JTEUR", Value: "100205", Name: "海翔 交行（欧元）(100205)" },
        { Code: "JTEURSJ", Value: "100204", Name: "思捷 交行（欧元）(100204)" },
        { Code: "GSCNYJSJ", Value: "100205", Name: "思捷 工行（人民币）(100205)" },
        { Code: "GSCNYJHX", Value: "100201", Name: "嘉恒翔 工行（人民币）(100201)" },
        //{ Code: "GSCNYSH1", Value: "100202", Name: "上海 工行人民广场支行(100202)" },
        //{ Code: "GSCNYSH2", Value: "100203", Name: "上海 工行第一支行(100203)" },

        { Code: "GHCNYKWX", Value: "100207", Name: "恺韦翔 工商（人民币）(100207)" },
        { Code: "GSCNYKWX", Value: "100201", Name: "恺韦翔 建行（人民币）(100201)" },
        { Code: "NBCNYKWX", Value: "100204", Name: "恺韦翔 宁波银行（人民币）(100204)" },

        //浙商银行  海翔
        { Code: "ZSCNYHX", Value: "100215", Name: "海翔 浙商银行（人民币）(100215)" },
        { Code: "ZSUSDHX", Value: "100216", Name: "海翔 浙商银行（美元）(100216)" },
        { Code: "ZSEURHX", Value: "100217", Name: "海翔 浙商银行（欧元）(100217)" },
    ]),

    //收款账户类型
    emRecAccType: ko.observableArray([
        { Code: "Company", Value: "C", Name: "对公", },
        { Code: "Person", Value: "P", Name: "个人", },
    ]),

    //客户阶段
    emMilestone: ko.observableArray([
        { Code: "M01", Value: "M01", Name: "线索", },
        { Code: "M02", Value: "M02", Name: "意向", },
        { Code: "M03", Value: "M03", Name: "拜访", },
        { Code: "M04", Value: "M04", Name: "方案", },
        { Code: "M05", Value: "M05", Name: "报价", },
        { Code: "M06", Value: "M06", Name: "合同", },
        { Code: "M07", Value: "M07", Name: "成交", },
    ]),

    //执行方式
    emExecuteMonthd: ko.observableArray([
        { Code: "ONCE", Value: "1", Name: "一次罚", },
        { Code: "TIMES", Value: "2", Name: "分期罚", },
    ]),

    //执行时间
    emExecuteTime: ko.observableArray([
        { Code: "NOW", Value: "1", Name: "当前", },
        { Code: "NEXTMONTH", Value: "2", Name: "次月", },
    ]),

    //罚奖金的处罚方式
    emBonusType: ko.observableArray([
        { Code: "SCALE", Value: "1", Name: "按比例", },
        { Code: "AMOUNT", Value: "2", Name: "按金额", },
    ]),

    //处罚类型
    emPunishType: ko.observableArray([
        { Code: "WARN", Value: "1", Name: "警告", },
        { Code: "DEMERIT", Value: "2", Name: "记过", },
        { Code: "FINE", Value: "3", Name: "罚款", },
        { Code: "SALARY", Value: "4", Name: "罚月薪", },
        { Code: "REWARD", Value: "5", Name: "罚奖金", },
    ]),

    //内外部类型
    emDocType: ko.observableArray([
        { Code: "Interal", Value: "I", Name: "内部单据", },
        { Code: "External", Value: "E", Name: "外部单据", },
    ]),

    //权限类型
    emAuthType: ko.observableArray([
        { Code: "Private", Value: "V", Name: "私有的", },
        { Code: "Authority", Value: "A", Name: "按权限组", },
        { Code: "Public", Value: "P", Name: "公开的", },
    ]),

    //知识类型
    emKnowladgeType: ko.observableArray([
        { Code: "Documents", Value: "D", Name: "文档资料", },
        { Code: "Solutions", Value: "S", Name: "解决方案", },
        { Code: "Video", Value: "V", Name: "视频资料", },
    ]),

    //事件/活动类型
    emEventType: ko.observableArray([
        { Code: "Visit", Value: "V", Name: "拜访", },
        { Code: "Call", Value: "C", Name: "电话", },
        { Code: "Message", Value: "M", Name: "信息", },
        { Code: "Email", Value: "E", Name: "邮件", },
    ]),

    //公司类型
    emCustomerType: ko.observableArray([
        { Code: "Soes", Value: "S", Name: "国企", },
        { Code: "Foreign", Value: "F", Name: "外企", },
        { Code: "Joint", Value: "J", Name: "合资", },
        { Code: "Private", Value: "P", Name: "私企", },
    ]),

    //汇报类型
    emReportTypes: ko.observableArray([
        { Code: "Daily", Value: "D", Name: "日报", },
        { Code: "Weekly", Value: "W", Name: "周报", },
        { Code: "Monthly", Value: "M", Name: "月报", },
    ]),

    //薪资类型
    emSalaryType: ko.observableArray([
        { Code: "Salary", Value: "S", Name: "薪资项目", },
        { Code: "Insure", Value: "I", Name: "社保或公积金", },
    ]),

    //处理类型
    emAlertType: ko.observableArray([
        { Code: "Option", Value: "O", Name: "操作", },
        { Code: "Alert", Value: "A", Name: "提醒", },
    ]),

    //展示方式
    emShowType: ko.observableArray([
        { Code: "Matrix", Value: "M", Name: "二维表", },
        { Code: "Text", Value: "T", Name: "文本内容", },
    ]),

    //提醒人员方式
    emAlertUserType: ko.observableArray([
        { Code: "BySpecify", Value: "S", Name: "指定人员", },
        { Code: "ByMatrix", Value: "M", Name: "按表格指定人员发邮件", },
        { Code: "ByEmail", Value: "E", Name: "对外发邮件", },
        { Code: "ByMatrixSendWeChat", Value: "W", Name: "按表格指定人员发微信", },
    ]),

    //提醒人员方式(展示方式为二维表时有效)
    emAlertUserTypeOnlyMatrix: ko.observableArray([
        { Code: "BySpecify", Value: "S", Name: "指定人员", },
        { Code: "ByMatrix", Value: "M", Name: "按表格指定人员发邮件", },
        { Code: "ByEmail", Value: "E", Name: "对外发邮件", },
        { Code: "ByMatrixSendWeChat", Value: "W", Name: "按表格指定人员发微信", },
    ]),

    //提醒人员方式(展示方式为文本内容时有效)
    emAlertUserTypeOnlyText: ko.observableArray([
        { Code: "BySpecify", Value: "S", Name: "指定人员", },
        { Code: "ByEmail", Value: "E", Name: "对外发邮件", },
    ]),

    //频率类型
    emFrequencyType: ko.observableArray([
        { Code: "Year", Value: "Y", Name: "每年", },
        { Code: "Month", Value: "M", Name: "每月", },
        { Code: "Week", Value: "W", Name: "每周", },
        { Code: "Day", Value: "D", Name: "每日", },
        { Code: "Interval", Value: "I", Name: "间隔", },
    ]),

    //间隔时间（当频率类型为间隔时有效）
    emIntervalType: ko.observableArray([
        { Code: "Hour", Value: "H", Name: "时", },
        { Code: "Minute", Value: "M", Name: "分", },
        { Code: "Second", Value: "S", Name: "秒", },
    ]),

    //
    emYesOrNo: ko.observableArray([
        { Code: "Yes", Value: "Y", Name: "是", },
        { Code: "No", Value: "N", Name: "否", },
    ]),
    //
    emNoOrYes: ko.observableArray([
        { Code: "No", Value: "N", Name: "否", },
        { Code: "Yes", Value: "Y", Name: "是", },
    ]),

    //展示方式
    emMessageType: ko.observableArray([
        { Code: "System", Value: "S", Name: "系统消息", },
        { Code: "Email", Value: "E", Name: "邮件", },
        { Code: "WeChat", Value: "W", Name: "微信", },
        { Code: "DingDing", Value: "D", Name: "钉钉", },
        { Code: "SMS", Value: "M", Name: "短信", },
    ]),

    //单据状态
    emDocStatus: ko.observableArray([
        { Code: "Open", Value: "O", Name: "未清", },
        { Code: "Close", Value: "C", Name: "已清", },
    ]),

    //审批类型
    emApproveStatus: ko.observableArray([
        { Code: "Pending", Value: "P", Name: "待审核", },
        { Code: "Approved", Value: "A", Name: "已批准", },
        { Code: "Rejected", Value: "R", Name: "拒绝", },
    ]),

    //审批类型
    emApproveType: ko.observableArray([
        { Code: "Internal", Value: "1", Name: "内部单据", },
        { Code: "External", Value: "2", Name: "外部单据", },
    ]),

    //内容类型
    emContentType: ko.observableArray([
        { Code: "Text", Value: "1", Name: "文本", },
        { Code: "HTML", Value: "2", Name: "HTML片段", },
        { Code: "HTMLLink", Value: "3", Name: "HTML链接片段", },
        { Code: "Link", Value: "4", Name: "链接", },
    ]),

    //单据状态
    emLineStatus: ko.observableArray([
        { Code: "Open", Value: "O", Name: "未清", },
        { Code: "Close", Value: "C", Name: "已清", },
    ]),

    ////权限类型
    //emAuthType: ko.observableArray([
    //    { Code: "Menu", Value: "M", Name: "菜单", },
    //    { Code: "Document", Value: "D", Name: "单据", },
    //    { Code: "Report", Value: "R", Name: "报表", },
    //]),

    //支付方式
    emPayType: ko.observableArray([
        { Code: "BankToIn", Value: "I", Name: "银行转入(收款)", },
        { Code: "ToRequestUser", Value: "A", Name: "转账给申请人", },
        { Code: "ToThirdUser", Value: "W", Name: "转账给第三人(需备注)", },
        { Code: "BankToUser", Value: "B", Name: "银行转账(需备注)", },
        { Code: "MoneyToUser", Value: "C", Name: "现金支付", },
        { Code: "Repayment", Value: "P", Name: "冲借款", },
        { Code: "ToUserByInvonice", Value: "D", Name: "按发票汇款", },
        { Code: "ToBank", Value: "E", Name: "银行托收", },
        { Code: "RequestCheque", Value: "F", Name: "申请支票", },
        { Code: "OtherMoneyPay", Value: "G", Name: "其他现金支付", },
        { Code: "OtherBankPay", Value: "H", Name: "其他银行汇款", },
        { Code: "NoPayment", Value: "N", Name: "无需支付", },
    ]),

    //最终状态类型
    emFinalState: ko.observableArray([
        { Code: "Waitting", Value: "W", Name: "未完结", },
        { Code: "Finish", Value: "F", Name: "已完结", },
        { Code: "Delete", Value: "D", Name: "已作废", },
    ]),

    //支付方式
    emPaymentType: ko.observableArray([
        { Code: "Company", Value: "C", Name: "公司账户", },
        { Code: "OtherCash", Value: "OC", Name: "备用金", },
        { Code: "NoNeedPay", Value: "NP", Name: "无需支付", }
    ]),

    //单据还款状态
    emItemStatus: ko.observableArray([
        { Code: "Open", Value: "O", Name: "未清", },
        { Code: "Close", Value: "C", Name: "已清", },
    ]),

    //
    emBPType: ko.observableArray([
        { Code: "OtherOffice", Value: "O", Name: "往来", },
        { Code: "BranchOffice", Value: "B", Name: "内部", },
    ]),

    //报销类型
    emReimbursementType: ko.observableArray([
        { Code: "Person", Value: "P", Name: "私人费用", },
        { Code: "Share", Value: "S", Name: "分摊费用", },
        { Code: "Other", Value: "O", Name: "部门费用", },
        { Code: "Internal", Value: "T", Name: "内部往来费用", },
        { Code: "Union", Value: "U", Name: "工会会费", },
    ]),

    //报销类型 调整后
    emReimbursementTypeNew: ko.observableArray([
        { Code: "Share", Value: "S", Name: "公司费用", },
        { Code: "Internal", Value: "T", Name: "内部往来费用", },
        { Code: "Person", Value: "P", Name: "私人费用", },
    ]),

    //分摊类型
    emShareType: ko.observableArray([
        { Code: "All", Value: "A", Name: "全员分摊", },
        { Code: "Part", Value: "G", Name: "指定分摊", },
    ]),

    //费用类型
    emDetailType: ko.observableArray([
        { Code: "Traffic", Value: "T", Name: "交通费用", },
        { Code: "Other", Value: "O", Name: "其他费用", },
    ]),

    //交通工具类型
    emTrafficType: ko.observableArray([
        { Code: "Aircraft", Value: "A", Name: "飞机", },
        { Code: "Gaotie", Value: "G", Name: "高铁", },
        { Code: "Huoche", Value: "H", Name: "火车", },
        { Code: "Bus", Value: "B", Name: "客车", },
        { Code: "Ship", Value: "S", Name: "轮船", },
        { Code: "Taxi", Value: "T", Name: "出租车", },
        { Code: "PublicBus", Value: "P", Name: "公交车", },
        { Code: "Zuche", Value: "Z", Name: "自驾租赁", },
        { Code: "Myself", Value: "M", Name: "自驾私车", },
        { Code: "Common", Value: "C", Name: "自驾公车", },
        { Code: "Other", Value: "O", Name: "其他工具", },
    ]),

    //支付方式
    emCollectionType: ko.observableArray([
        { Code: "Company", Value: "C", Name: "公司账户", },
        { Code: "OtherCash", Value: "OC", Name: "备用金", },
        { Code: "NoNeedPay", Value: "NP", Name: "无需支付", }
    ]),

    //借款和还款中的支付方式
    emBorrowPayType: ko.observableArray([
        { Code: "Company", Value: "C", Name: "公司账户", },
        { Code: "OtherCash", Value: "OC", Name: "备用金", }
    ]),

    //费用类型
    emCostType: ko.observableArray([
        { Code: "Person", Value: "P", Name: "个人费用", },
        { Code: "Share", Value: "S", Name: "分摊费用", },
        { Code: "Other", Value: "O", Name: "部门费用", },
        { Code: "Internal", Value: "T", Name: "内部往来费用", },
        { Code: "BackupCash", Value: "B", Name: "备用金", },
        { Code: "Vehicle", Value: "V", Name: "车辆费用", },
        { Code: "Traffic", Value: "F", Name: "差旅费用", },
        { Code: "Salary", Value: "A", Name: "薪资费用", },
    ]),

    //金额数量管理
    emAdvanceType: ko.observableArray([
        { Code: "Amount", Value: "A", Name: "金额", },
        { Code: "Quantity", Value: "Q", Name: "数量", },
    ]),

    //使用范围
    emUsedLimit: ko.observableArray([
        { Code: "Public", Value: "P", Name: "公用", },
        { Code: "Department", Value: "D", Name: "指定部门", },
        { Code: "User", Value: "U", Name: "指定人员", },
    ]),

    //性别
    emSex: ko.observableArray([
        { Code: "Male", Value: "M", Name: "男", },
        { Code: "Female", Value: "F", Name: "女", },
    ]),

    //户口性质
    emRegistStatus: ko.observableArray([
        { Code: "BDCZ", Value: "1", Name: "本地城镇", },
        { Code: "BDNC", Value: "2", Name: "本地农村", },
        { Code: "WBCZ", Value: "3", Name: "外埠城镇", },
        { Code: "WBNY", Value: "4", Name: "外埠农业", },
        { Code: "BSZD", Value: "5", Name: "本市征地", },
        { Code: "GATRY", Value: "6", Name: "港澳台人员", },
        { Code: "WJRY", Value: "7", Name: "外籍人员", },
    ]),

    //婚姻状况
    emMaritalStatus: ko.observableArray([
        { Code: "WH", Value: "1", Name: "未婚", },
        { Code: "YH", Value: "2", Name: "已婚", },
        { Code: "LY", Value: "3", Name: "离异", },
        { Code: "SO", Value: "4", Name: "丧偶", },
    ]),

    //员工状态
    emEmployeeStatus: ko.observableArray([
        //{ Code: "NewEntry", Value: "N", Name: "新入职", },
        //{ Code: "OnTheJobNoConfirmed", Value: "O", Name: "未转正", },
        { Code: "OnTheJobConfirmed", Value: "C", Name: "在职", },
        { Code: "LeaveJob", Value: "L", Name: "离职", },
        { Code: "LeaveJobWaitSalary", Value: "W", Name: "离职待薪", },
        //{ Code: "Else", Value: "E", Name: "其他", },
    ]),

    //合同类型
    emContractType: ko.observableArray([
        { Code: "LD", Value: "LD", Name: "劳动合同", },
        { Code: "LWJZ", Value: "LWJZ", Name: "劳务合同", },
        { Code: "LWTX", Value: "LWTX", Name: "项目合同", },
        { Code: "SXXY", Value: "SXXY", Name: "实习协议", },
        { Code: "JZXY", Value: "JZXY", Name: "兼职协议", },
        { Code: "PXXY", Value: "PXXY", Name: "培训协议", },
        { Code: "QTXS", Value: "QTXS7", Name: "其他形式", },

    ]),

    //聘用形式
    emEmployType: ko.observableArray([
        { Code: "LD", Value: "1", Name: "劳动合同", },
        { Code: "LWJZ", Value: "2", Name: "劳务合同", },
        { Code: "LWTX", Value: "3", Name: "项目合同", },
        { Code: "SXXY", Value: "4", Name: "实习协议", },
        { Code: "JZXY", Value: "5", Name: "兼职协议", },
        { Code: "PXXY", Value: "6", Name: "培训协议", },
        { Code: "QTXS", Value: "7", Name: "其他形式", },
    ]),

    //加班类型
    emExtraWorkType: ko.observableArray([
        { Code: "Actucl", Value: "A", Name: "按实际加班时长计算", },
        { Code: "Fixed", Value: "F", Name: "按固定加班时长计算", },
    ]),

    //加班补偿
    emCompensate: ko.observableArray([
        { Code: "Overtime", Value: "O", Name: "加班费", },
        { Code: "Rest", Value: "R", Name: "倒休", },
    ]),

    //加班时长单位
    emExtraWorkDate: ko.observableArray([
        { Code: "Hour", Value: "H", Name: "小时", },
        { Code: "Day", Value: "D", Name: "天", },
    ]),

    //外出类型
    emGooutType: ko.observableArray([
        { Code: "Goout", Value: "G", Name: "外出", },
        { Code: "BusinessTravel", Value: "B", Name: "出差", },
    ]),

    //外出单位
    emGooutDate: ko.observableArray([
        { Code: "Hour", Value: "H", Name: "小时", },
        { Code: "Day", Value: "D", Name: "天", },
        { Code: "Week", Value: "W", Name: "周", },
        { Code: "Month", Value: "M", Name: "月", },
    ]),

    //
    emScheduleType: ko.observableArray([
        { Code: "RestDay", Value: "R", Name: "休息日", },
        { Code: "Holiday", Value: "H", Name: "节假日", },
    ]),

    //
    emAttendanceMode: ko.observableArray([
        { Code: "NaturalMonth", Value: "N", Name: "按自然月", },
        { Code: "Agile", Value: "A", Name: "灵活配置", },
    ]),

    //
    emEndDateBelong: ko.observableArray([
        { Code: "LastMonth", Value: "L", Name: "归属上一月", },
        { Code: "NextMonth", Value: "N", Name: "归属下一月", },
    ]),

    //请假单位
    emLeaveDate: ko.observableArray([
        { Code: "Hour", Value: "H", Name: "小时", },
        { Code: "Day", Value: "D", Name: "天", },
        { Code: "Week", Value: "W", Name: "周", },
        { Code: "Month", Value: "M", Name: "月", },
    ]),

    //参与方式
    emMeetingType: ko.observableArray([
        { Code: "Live", Value: "L", Name: "现场", },
        { Code: "Video", Value: "V", Name: "视频", },
        { Code: "Audio", Value: "A", Name: "电话", },
    ]),

    //菜单类型
    emMenuType: ko.observableArray([
        { Code: "System", Value: "S", Name: "系统", },
        { Code: "User", Value: "U", Name: "自定义", },
    ]),

    //菜单数据类型
    emMenuDataType: ko.observableArray([
        { Code: "Collection", Value: "C", Name: "集合菜单", },
        { Code: "Menu", Value: "M", Name: "功能菜单", },
        { Code: "Object", Value: "O", Name: "单据对象", },
        { Code: "Report", Value: "R", Name: "报表", },
    ]),

    //使用范围
    emLimit: ko.observableArray([
        { Code: "All", Value: "A", Name: "全部", },
        { Code: "Part", Value: "P", Name: "指定人员", },
    ]),

    //
    emOrganizationType: ko.observableArray([
        { Code: "Branch", Value: "B", Name: "分支机构", },
        { Code: "Department", Value: "D", Name: "部门", },
    ]),

    //记账类型（财务费用发生时）
    emJEType: ko.observableArray([
        { Code: "Management", Value: "M", Name: "管理", },
        { Code: "Sale", Value: "S", Name: "销售", },
        { Code: "Proportion", Value: "P", Name: "按比例", },
    ]),

    //余额方向
    emDirection: ko.observableArray([
        { Code: "Out", Value: "O", Name: "出", },
        { Code: "In", Value: "I", Name: "入", },
    ]),

    //报表类型
    emReportType: ko.observableArray([
        { Code: "Document", Value: "D", Name: "单据", },
        { Code: "Report", Value: "R", Name: "报表", },
    ]),

    //还款方式
    emRePayType: ko.observableArray([
        { Code: "Bank", Value: "B", Name: "银行转账", },
        { Code: "Business", Value: "D", Name: "业务成本支出", },
        { Code: "Cash", Value: "C", Name: "现金还款", },
    ]),

    //选择类型
    emChooseType: ko.observableArray([
        { Code: "Single", Value: "S", Name: "单选", },
        { Code: "Multiple", Value: "M", Name: "多选", },
    ]),

    //参数类型
    emParameterType: ko.observableArray([
        { Code: "AnyValue", Value: "A", Name: "任何值", },
        { Code: "Numeric", Value: "N", Name: "数值", },
        { Code: "Datatime", Value: "D", Name: "日期", },
        { Code: "Sequence", Value: "S", Name: "序列", },
        { Code: "Reference", Value: "R", Name: "参考值", },
    ]),

    //调整方式
    emAdjustMethod: ko.observableArray([
        { Code: "Rise", Value: "R", Name: "加薪", },
        { Code: "Down", Value: "D", Name: "降薪", },
    ]),

    //类型
    emSalaryItemType: ko.observableArray([
        { Code: "A", Value: "1", Name: "手工输入数据", },
        { Code: "B", Value: "2", Name: "员工薪资数据", },
        { Code: "C", Value: "3", Name: "记件/记时数据", },
        { Code: "D", Value: "4", Name: "上月结存数据", },
        { Code: "E", Value: "5", Name: "考勤数据", },
        { Code: "F", Value: "6", Name: "公式", },
        { Code: "G", Value: "7", Name: "固定值", },
    ]),

    //
    emWorkType: ko.observableArray([
        { Code: "First", Value: "1", Name: "固定工作时间", },
        { Code: "Second", Value: "2", Name: "8小时工作制", },
        { Code: "Third", Value: "3", Name: "灵活时段制", },
    ]),

    //
    emAttendanceAccording: ko.observableArray([
        { Code: "Wifi", Value: "W", Name: "锁定Wifi打卡", },
        { Code: "LatLng", Value: "L", Name: "锁定经纬度打卡", },
    ]),

    //合同状态
    emContractStatus: ko.observableArray([
        { Code: "Draft", Value: "D", Name: "草稿", },
        { Code: "Run", Value: "R", Name: "履约中", },
        { Code: "Stop", Value: "S", Name: "已到期", },
        { Code: "CancelContract", Value: "C", Name: "已解除", },
        { Code: "TerminationOfcontract", Value: "T", Name: "已终止", },
        { Code: "VoluntaryResignation", Value: "V", Name: "已辞职", },
        { Code: "Invaild", Value: "I", Name: "作废", },
    ]),

    //用户类型
    emUserType: ko.observableArray([
        { Code: "Manager", Value: "MA", Name: "超级账号", },
        { Code: "OPManager", Value: "OM", Name: "运营商管理员", },
        { Code: "OPUser", Value: "OU", Name: "运营商账号", },
        { Code: "UserManager", Value: "UM", Name: "用户管理员", },
        { Code: "User", Value: "UR", Name: "用户账号", },
    ]),

    //
    emInvoiceType: ko.observableArray([
        { Code: "Dedicated", Value: "D", Name: "记税", },
        { Code: "Common", Value: "C", Name: "不记税", },
    ]),

    //
    emVatCategory: ko.observableArray([
        { Code: "Income", Value: "I", Name: "收入", },
        { Code: "Spending", Value: "S", Name: "支出", },
        { Code: "Common", Value: "C", Name: "公共项", },
    ]),

    //车辆归属
    emVehicleBelong: ko.observableArray([
        { Code: "Private", Value: "P", Name: "私有车辆", },
        { Code: "Common", Value: "C", Name: "公有车辆", },
    ]),

    //数据来源
    emDataFrom: ko.observableArray([
        { Code: "BackStage", Value: "S", Name: "管理后台", },
        { Code: "MiniProgram", Value: "M", Name: "小程序", },
        { Code: "Other", Value: "O", Name: "其他来源", },
    ]),

    //打卡类型
    emCheckType: ko.observableArray([
        { Code: "General", Value: "G", Name: "正常打卡", },
        { Code: "Repair", Value: "R", Name: "补打", },
    ]),

    //数据来源
    emDataSourceFrom: ko.observableArray([
        { Code: "A", Value: "A", Name: "考勤系统" },
        { Code: "B", Value: "B", Name: "第三方系统（钉钉，微信等）" },
        { Code: "C", Value: "C", Name: "线下导入数据" }
    ]),

    //加班补偿方式
    emExtraWorkCompensationType: ko.observableArray([
        { Code: "OvertimePay", Value: "O", Name: "加班费补偿", },
        { Code: "ChangeShifts", Value: "C", Name: "换班倒休", },
    ]),

    //开票状态
    emInvoiceStatus: ko.observableArray([
        { Code: "Imperfect", Value: "I", Name: "操作中", },
        { Code: "Approval", Value: "A", Name: "已审核", },
        { Code: "Ongoing", Value: "O", Name: "开票中", },
        { Code: "Finished", Value: "F", Name: "已开票", },
        { Code: "Payment", Value: "P", Name: "已收款", },
        { Code: "Canceled", Value: "C", Name: "作废", },
    ]),

    //开票类型
    emInvoiceTP: ko.observableArray([
        { Code: "Ticket", Value: "T", Name: "先票后款", },
        { Code: "Payment", Value: "P", Name: "先款后票", },
    ]),

    //发票类型
    emInvoice: ko.observableArray([
        { Code: "Undesired", Value: "U", Name: "无", },
        { Code: "Special", Value: "S", Name: "专票", },
        { Code: "General", Value: "G", Name: "普票", },
    ]),

    //客户类型
    emCustType: ko.observableArray([
        { Code: "BranchOffice", Value: "B", Name: "内部往来", },
        { Code: "OtherOffice", Value: "O", Name: "客户", },
    ]),

    //工资条发送方式
    emSendType: ko.observableArray([
        { Code: "Unavailable", Value: "UA", Name: "不可查看", },
        { Code: "PermanentAvailable", Value: "PA", Name: "永久可查", },
        { Code: "ReadedClose", Value: "RC", Name: "阅后即焚", },
        { Code: "ReadedLimitTimeClose", Value: "RL", Name: "阅后延时焚毁", },
        { Code: "LimitTimeAvailable", Value: "LA", Name: "规定时间内有效", },
    ]),

    //时间类型
    emLimitTimeType: ko.observableArray([
        { Code: "Year", Value: "Y", Name: "年", },
        { Code: "Month", Value: "M", Name: "月", },
        { Code: "Day", Value: "D", Name: "日", },
        { Code: "Hour", Value: "H", Name: "时", },
        { Code: "Second", Value: "S", Name: "分", },
    ]),

    //周期
    emPeriod: ko.observableArray([
        { Code: "Week", Value: "W", Name: "每周", },
        { Code: "Month", Value: "M", Name: "每月", },
        { Code: "Quarter", Value: "Q", Name: "每季", },
        { Code: "Year", Value: "Y", Name: "每年", },
    ]),

    //单位筛选
    emUnitYM: ko.observableArray([
        { Code: "Month", Value: "M", Name: "月", },
        { Code: "Year", Value: "Y", Name: "年", },
    ]),

    //单位筛选
    emUnitHD: ko.observableArray([
        { Code: "Hour", Value: "H", Name: "时", },
        { Code: "Day", Value: "D", Name: "天", },
    ]),

    //数据权限范围
    emDataPermissionRange: ko.observableArray([
        { Code: "ALL", Value: "A", Name: "所有数据", },
        { Code: "Company", Value: "C", Name: "付费公司内数据", },
        { Code: "InvCompany", Value: "I", Name: "记账公司内数据", },
        { Code: "Department", Value: "D", Name: "部门内数据", },
        { Code: "Self", Value: "S", Name: "本人数据", },
    ]),

    //奖励方式
    emRewardType: ko.observableArray([
        { Code: "Praise", Value: "1", Name: "表扬", },
        { Code: "Cash", Value: "2", Name: "现金", },
        { Code: "Holiday", Value: "3", Name: "带薪假期", },
    ]),

    //计量单位
    emUnitText: ko.observableArray([
        { Code: "Hour", Value: "H", Name: "小时", },
        { Code: "Day", Value: "D", Name: "天", },
    ]),
    emActType: ko.observableArray([
        { Code: "Property", Value: "P", Name: "资产", },
        { Code: "Liabilities", Value: "L", Name: "负债", },
        { Code: "Common", Value: "C", Name: "共同类", },
        { Code: "OwnersEquity", Value: "O", Name: "所有者权益", },
        { Code: "Cost", Value: "S", Name: "成本", },
        { Code: "GainOrLoss", Value: "G", Name: "损益", },
        { Code: "OffBalanceSheet", Value: "B", Name: "表外", },
    ]),

    //科目特征
    emActFeat: ko.observableArray([
        { Code: "CashBank", Value: "B", Name: "现金银行", },
        { Code: "Quantity", Value: "Q", Name: "数量", },
        { Code: "Client", Value: "C", Name: "客户", },
        { Code: "Supplier", Value: "S", Name: "供应商", },
        { Code: "Person", Value: "P", Name: "个人", },
        { Code: "General", Value: "G", Name: "一般", },
    ]),

    //余额方向
    emBalaDire: ko.observableArray([
        { Code: "Both", Value: "B", Name: "两性", },
        { Code: "Debit", Value: "D", Name: "借方", },
        { Code: "Credit", Value: "C", Name: "贷方", },
    ]),
    //借贷方向
    emDeCr: ko.observableArray([
        { Code: "Debit", Value: "D", Name: "借方", },
        { Code: "Credit", Value: "C", Name: "贷方", },
    ]),
    //凭证扩展分类
    emJeExtType: ko.observableArray([
        { Code: "GeneralJE", Value: "G", Name: "普通凭证", },
        { Code: "GainOrLoss", Value: "L", Name: "损益结转", },
    ]),

    //入账期依据
    emPostingBy: ko.observableArray([
        { Code: "Business", Value: "B", Name: "业务日期", },
        { Code: "Finance", Value: "F", Name: "财务日期s", },
    ]),
    //业务单据类型
    emBusinessObject: ko.observableArray([
        { Code: "Borrow", Value: "Borrow", Name: "借款单", },
        { Code: "BusinessTravel", Value: "BusinessTravel", Name: "差旅报销", },
        { Code: "Reimbursement", Value: "Reimbursement", Name: "费用报销", },
        { Code: "Payment", Value: "Payment", Name: "付款单", },
        { Code: "Cash", Value: "Cash", Name: "出纳单", },
        { Code: "PettyCash", Value: "PettyCash", Name: "备用金", },
        { Code: "Repayment", Value: "Repayment", Name: "还款单", },
        { Code: "Collection", Value: "Collection", Name: "收款单", },
        { Code: "PePrePayment", Value: "PePrePayment", Name: "预付款单", },
        { Code: "AdvanceReceive", Value: "AdvanceReceive", Name: "预收款单", },
        { Code: "AccountsPayable", Value: "AccountsPayable", Name: "应付款单", },
    ]),
    //凭证冲销类型
    emJeRecType: ko.observableArray([
        { Code: "General", Value: "G", Name: "普通凭证", },
        { Code: "Against", Value: "A", Name: "冲销凭证", },
        { Code: "Verification", Value: "V", Name: "核销凭证", },
    ]),
    //数据源
    emDataSource: ko.observableArray([
        { Code: "In", Value: "I", Name: "内部", },
        { Code: "Out", Value: "O", Name: "外部", },
    ]),
    //发票类型
    emInvType: ko.observableArray([
        { Code: "Special", Value: "S", Name: "增值税专用发票", },
        { Code: "Normal", Value: "N", Name: "增值税普通发票", },
        { Code: "Statement", Value: "M", Name: "结算单", },
        { Code: "Temporary", Value: "T", Name: "代垫、暂支单", },
        { Code: "Other", Value: "O", Name: "其他", },
    ]),

    //离职原因
    emTermReason: ko.observableArray([
        { Code: "GRYY", Value: "1", Name: "个人原因", },
        { Code: "JCHT", Value: "2", Name: "解除合同", },
        { Code: "GSCT", Value: "3", Name: "公司辞退", },
        { Code: "SYBHG", Value: "4", Name: "试用不合格", },
        { Code: "XSLZ", Value: "5", Name: "协商离职", },
        { Code: "QT", Value: "6", Name: "其他", },
    ]),

    //出差类型（国内，国外）
    emTripType: ko.observableArray([
        { Code: "Internal", Value: "I", Name: "国内出差", },
        { Code: "External", Value: "E", Name: "国外出差", },
    ]),
    //记账公司
    emAccountingCompany: ko.observableArray([
        { Code: "北京海翔国际运输代理有限公司上海分公司", Value: "北京海翔国际运输代理有限公司上海分公司", Name: "上海海翔", },
        { Code: "北京海翔国际运输代理有限公司广州分公司", Value: "北京海翔国际运输代理有限公司广州分公司", Name: "广州海翔", },
        { Code: "北京思捷运通国际贸易有限公司", Value: "北京思捷运通国际贸易有限公司", Name: "北京思捷", },
        { Code: "北京嘉恒翔国际物流有限公司", Value: "北京嘉恒翔国际物流有限公司", Name: "嘉恒翔", },
        { Code: "北京市海翔运通咨询服务公司", Value: "北京市海翔运通咨询服务公司", Name: "海翔服务", },
        { Code: "北京海翔国际运输代理有限公司武汉分公司", Value: "北京海翔国际运输代理有限公司武汉分公司", Name: "武汉海翔", },
        { Code: "北京海翔国际运输代理有限公司", Value: "北京海翔国际运输代理有限公司", Name: "北京海翔", },
        { Code: "北京午夜阳光平面设计有限公司", Value: "北京午夜阳光平面设计有限公司", Name: "午夜阳光", },
        { Code: "北京竟成国际物流有限公司", Value: "北京竟成国际物流有限公司", Name: "北京竟成", },
        { Code: "上海恺韦翔供应链管理有限公司", Value: "上海恺韦翔供应链管理有限公司", Name: "上海恺韦翔", },
    ]),

    // 财资系统（银行付款）
    emPaySystem: ko.observableArray([
        { Code: "", Value: "", Name: "请选择", },
        { Code: "HX", Value: "H", Name: "海翔", },
        { Code: "JHX", Value: "J", Name: "嘉恒翔", },
    ]),

    //资产类别（公司费用，挂靠费用，房屋费用）
    emAssetType: ko.observableArray([
        { Code: "", Value: "", Name: "请选择", },
        { Code: "CompanyExpenses", Value: "C", Name: "公司费用", },
        { Code: "AffiliationFees", Value: "A", Name: "挂靠费用", },
        { Code: "HousingExpenses", Value: "H", Name: "房屋费用", }
    ]),
};

