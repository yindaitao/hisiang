using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Common.Attribute;

namespace SmartOffice
{
    public class Enumerator : MagicBox.Core.Data.Enumerator
    {

        /// <summary>
        /// 收款账户类型
        /// </summary>
        public enum emRecAccType
        {

            [Value("C")]
            [Description("对公")]
            Company,

            [Value("P")]
            [Description("个人")]
            Person,

        }

        /// <summary>
        /// 客户阶段
        /// </summary>
        public enum emMilestone
        {

            [Value("M01")]
            [Description("线索")]
            M01,

            [Value("M02")]
            [Description("意向")]
            M02,

            [Value("M03")]
            [Description("拜访")]
            M03,

            [Value("M04")]
            [Description("方案")]
            M04,

            [Value("M05")]
            [Description("报价")]
            M05,

            [Value("M06")]
            [Description("合同")]
            M06,

            [Value("M07")]
            [Description("成交")]
            M07,

        }

        public enum emSex
        {

            [Value("M")]
            [Description("男")]
            Male,

            [Value("F")]
            [Description("女")]
            Female,

        }

        /// <summary>
        /// 银行及科目
        /// </summary>
        public enum emAccountCode
        {
            [Value("100201")]
            [Description("北京西恩嘉 宁波银行（人民币）(100201)")]
            NBCNYXEJ,

            [Value("100202")]
            [Description("北京西恩嘉 宁波银行（美元）(100202)")]
            NBUSDXEJ,

            [Value("100210")]
            [Description("海翔 宁波银行（人民币）(100210)")]
            NBCNY,

            [Value("100202")]
            [Description("嘉恒翔 宁波银行（人民币）(100202)")]
            NBCNYJHX,

            [Value("100202")]
            [Description("竟成 宁波银行（人民币）(100202)")]
            NBCNYJC,

            [Value("100206")]
            [Description("思捷 宁波银行（人民币）(100206)")]
            NBCNYSJ,

            [Value("100206")]
            [Description("上海 宁波银行（人民币）(100206)")]
            NBCNYSH,

            [Value("100211")]
            [Description("海翔 宁波银行（美元）(100211)")]
            NBUSD,

            [Value("100203")]
            [Description("嘉恒翔 宁波银行（美元）(100203)")]
            NBUSDJHX,

            [Value("100203")]
            [Description("竟成 宁波银行（美元）(100203)")]
            NBUSDJC,

            [Value("100207")]
            [Description("思捷 宁波银行（美元）(100207)")]
            NBUSDSJ,

            [Value("100207")]
            [Description("恺韦翔 工商（人民币）(100207)")]
            GHCNYKWX,

            [Value("100213")]
            [Description("海翔 宁波银行（欧元）(100213)")]
            NBEUR,

            [Value("100204")]
            [Description("嘉恒翔 宁波银行（欧元）(100204)")]
            NBEURJHX,

            [Value("100204")]
            [Description("竟成 宁波银行（欧元）(100204)")]
            NBEURJC,

            [Value("100209")]
            [Description("思捷 宁波银行（欧元）(100209)")]
            NBEURSJ,

            [Value("100201")]
            [Description("交行（人民币）(100201)(除嘉恒翔)")]
            JTCNY,

            [Value("100202")]
            [Description("交行（外币）(100202)(海翔,思捷,武汉)")]
            JTUSD,

            [Value("100205")]
            [Description("广州 交行（人民币）(100205)")]
            JTCNYGZ,

            [Value("100206")]
            [Description("广州 交行（外币）(100206)")]
            JTUSDGZ,

            [Value("100205")]
            [Description("海翔 交行（欧元）(100205)")]
            JTEUR,

            [Value("100204")]
            [Description("思捷 交通银行（欧元）(100204)")]
            JTEURSJ,

            [Value("100205")]
            [Description("思捷 工行（人民币）(100205)")]
            GSCNYJSJ,

            [Value("100201")]
            [Description("嘉恒翔 工行（人民币）(100201)")]
            GSCNYJHX,

            [Value("100202")]
            [Description("上海 工行人民广场支行(100202)")]
            GSCNYSH1,

            [Value("100203")]
            [Description("上海 工行第一支行(100203)")]
            GSCNYSH2,

            [Value("100201")]
            [Description("恺韦翔 建行（人民币）(100201)")]
            GSCNYKWX,

            [Value("100204")]
            [Description("恺韦翔 宁波银行（人民币）(100204)")]
            NBCNYKWX,

            [Value("100215")]
            [Description("海翔 浙商银行（人民币）(100215)")]
            ZSCNYHX,

            [Value("100216")]
            [Description("海翔 浙商银行（美元）(100216)")]
            ZSUSDHX,

            [Value("100217")]
            [Description("海翔 浙商银行（欧元）(100217)")]
            ZSEURHX,
        }


        /// <summary>
        /// 户口性质
        /// </summary>
        public enum emRegistStatus
        {

            [Value("1")]
            [Description("本地城镇")]
            BDCZ,

            [Value("2")]
            [Description("本地农村")]
            BDNC,

            [Value("3")]
            [Description("外埠城镇")]
            WBCZ,

            [Value("4")]
            [Description("外埠农业")]
            WBNY,

            [Value("5")]
            [Description("本市征地")]
            BSZD,

            [Value("6")]
            [Description("港澳台人员")]
            GATRY,

            [Value("7")]
            [Description("外籍人员")]
            WJRY,

        }

        /// <summary>
        /// 婚姻状况
        /// </summary>
        public enum emMaritalStatus
        {

            [Value("1")]
            [Description("未婚")]
            WH,

            [Value("2")]
            [Description("已婚")]
            YH,

            [Value("3")]
            [Description("离异")]
            LY,

            [Value("4")]
            [Description("丧偶")]
            SO,

        }

        /// <summary>
        /// 员工状态
        /// </summary>
        public enum emEmployeeStatus
        {

            //[Value("N")]
            //[Description("新入职")]
            //NewEntry,

            //[Value("O")]
            //[Description("未转正")]
            //OnTheJobNoConfirmed,

            [Value("C")]
            [Description("在职")]
            OnTheJobConfirmed,

            [Value("L")]
            [Description("离职")]
            LeaveJob,

            [Value("W")]
            [Description("离职待薪")]
            LeaveJobWaitSalary,

            //[Value("E")]
            //[Description("其他")]
            //Else,

        }

        /// <summary>
        /// 聘用形式
        /// </summary>
        public enum emEmployType
        {

            [Value("1")]
            [Description("劳动合同")]
            LD,

            [Value("2")]
            [Description("劳务合同")]
            LWJZ,

            [Value("3")]
            [Description("项目合同")]
            LWTX,

            [Value("4")]
            [Description("实习协议")]
            SXXY,

            [Value("5")]
            [Description("兼职协议")]
            JZXY,

            [Value("6")]
            [Description("培训协议")]
            PXXY,

            [Value("7")]
            [Description("其他形式")]
            QTXS,

        }

        /// <summary>
        /// 合同类型
        /// </summary>
        public enum emContractType
        {

            [Value("LD")]
            [Description("劳动合同")]
            LD,

            [Value("LWJZ")]
            [Description("劳务合同")]
            LWJZ,

            [Value("LWTX")]
            [Description("项目合同")]
            LWTX,

            [Value("SXXY")]
            [Description("实习协议")]
            SXXY,

            [Value("JZXY")]
            [Description("兼职协议")]
            JZXY,

            [Value("PXXY")]
            [Description("培训协议")]
            PXXY,

            [Value("QTXS")]
            [Description("其他形式")]
            QTXS,

        }

        /// <summary>
        /// 权限类型
        /// </summary>
        public enum emAuthType
        {

            [Value("V")]
            [Description("私有的")]
            Private,

            [Value("A")]
            [Description("按权限组")]
            Authority,

            [Value("P")]
            [Description("公开的")]
            Public,

        }

        /// <summary>
        /// 知识类型
        /// </summary>
        public enum emKnowladgeType
        {

            [Value("D")]
            [Description("文档资料")]
            Documents,

            [Value("S")]
            [Description("解决方案")]
            Solutions,

            [Value("V")]
            [Description("视频资料")]
            Video,

        }

        /// <summary>
        /// 事件/活动类型
        /// </summary>
        public enum emEventType
        {

            [Value("V")]
            [Description("拜访")]
            Visit,

            [Value("C")]
            [Description("电话")]
            Call,

            [Value("M")]
            [Description("信息")]
            Message,

            [Value("E")]
            [Description("邮件")]
            Email,

        }

        /// <summary>
        /// 汇报类型
        /// </summary>
        public enum emReportTypes
        {

            [Value("D")]
            [Description("日报")]
            Daily,

            [Value("W")]
            [Description("周报")]
            Weekly,

            [Value("M")]
            [Description("月报")]
            Monthly,

        }

        /// <summary>
        /// 公司类型
        /// </summary>
        public enum emCustomerType
        {

            [Value("S")]
            [Description("国企")]
            Soes,

            [Value("F")]
            [Description("外企")]
            Foreign,

            [Value("J")]
            [Description("合资")]
            Joint,

            [Value("P")]
            [Description("私企")]
            Private,

        }

        /// <summary>
        /// 薪资项目类型
        /// </summary>
        public enum emSalaryType
        {

            [Value("S")]
            [Description("薪资项目")]
            Salary,

            [Value("I")]
            [Description("社保或公积金")]
            Insure,

        }

        /// <summary>
        /// 类型
        /// </summary>
        public enum emSalaryItemType
        {

            [Value("1")]
            [Description("手工输入数据")]
            A,

            [Value("2")]
            [Description("员工薪资数据")]
            B,

            [Value("3")]
            [Description("记件/记时数据")]
            C,

            [Value("4")]
            [Description("上月结存数据")]
            D,

            [Value("5")]
            [Description("考勤数据")]
            E,

            [Value("6")]
            [Description("公式")]
            F,

            [Value("7")]
            [Description("固定值")]
            G,

        }

        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        public enum emJEType
        {

            [Value("M")]
            [Description("管理")]
            Management,

            [Value("S")]
            [Description("销售")]
            Sale,

            [Value("P")]
            [Description("按比例")]
            Proportion,

        }

        /// <summary>
        /// 调整方式
        /// </summary>
        public enum emAdjustMethod
        {

            [Value("R")]
            [Description("加薪")]
            Rise,

            [Value("D")]
            [Description("降薪")]
            Down,

        }
        /// <summary>
        /// 处罚类型
        /// </summary>
        public enum emPunishType
        {

            [Value("1")]
            [Description("警告")]
            WARN,

            [Value("2")]
            [Description("记过")]
            DEMERIT,

            [Value("3")]
            [Description("罚款")]
            FINE,

            [Value("4")]
            [Description("罚月薪")]
            SALARY,

            [Value("5")]
            [Description("罚奖金")]
            REWARD,

        }

        /// <summary>
        /// 执行方式
        /// </summary>
        public enum emExecuteMonthd
        {

            [Value("1")]
            [Description("一次罚")]
            ONCE,

            [Value("2")]
            [Description("分期罚")]
            TIMES,

        }

        /// <summary>
        /// 执行时间
        /// </summary>
        public enum emExecuteTime
        {

            [Value("1")]
            [Description("当前")]
            NOW,

            [Value("2")]
            [Description("次月")]
            NEXTMONTH,

        }

        /// <summary>
        /// 罚奖金的处罚方式
        /// </summary>
        public enum emBonusType
        {

            [Value("1")]
            [Description("按比例")]
            SCALE,

            [Value("2")]
            [Description("按金额")]
            AMOUNT,

        }
        /// <summary>
        /// 使用范围
        /// </summary>
        public enum emLimit
        {

            [Value("A")]
            [Description("全部")]
            All,

            [Value("P")]
            [Description("指定人员")]
            Part,

        }
        /// <summary>
        /// 合同状态
        /// </summary>
        public enum emContractStatus
        {

            [Value("D")]
            [Description("草稿")]
            Draft,

            [Value("R")]
            [Description("履约中")]
            Run,

            [Value("S")]
            [Description("已到期")]
            Stop,

            [Value("C")]
            [Description("已解除")]
            CancelContract,

            [Value("T")]
            [Description("已终止")]
            TerminationOfcontract,

            [Value("V")]
            [Description("已辞职")]
            VoluntaryResignation,

            [Value("I")]
            [Description("作废")]
            Invaild,

        }

        /// <summary>
        /// 金额数量管理
        /// </summary>
        public enum emAdvanceType
        {

            [Value("A")]
            [Description("金额")]
            Amount,

            [Value("Q")]
            [Description("数量")]
            Quantity,

        }

        /// <summary>
        /// 使用范围
        /// </summary>
        public enum emUsedLimit
        {

            [Value("P")]
            [Description("公用")]
            Public,

            [Value("D")]
            [Description("指定部门")]
            Department,

            [Value("U")]
            [Description("指定人员")]
            User,

        }

        /// <summary>
        /// 车辆归属
        /// </summary>
        public enum emVehicleBelong
        {

            [Value("P")]
            [Description("私有车辆")]
            Private,

            [Value("C")]
            [Description("公有车辆")]
            Common,

        }

        /// <summary>
        /// 支付方式
        /// </summary>
        public enum emPaymentType
        {

            [Value("C")]
            [Description("公司账户")]
            Company,

            [Value("OC")]
            [Description("备用金")]
            OtherCash,

            [Value("NP")]
            [Description("无需支付")]
            NoNeedPay,

        }

        /// <summary>
        /// 收款支付方式
        /// </summary>
        public enum emCollectionType
        {

            [Value("C")]
            [Description("公司账户")]
            Company,

            [Value("OC")]
            [Description("备用金")]
            OtherCash,

            [Value("NP")]
            [Description("无需支付")]
            NoNeedPay,

        }

        /// <summary>
        /// 余额方向
        /// </summary>
        public enum emDirection
        {

            [Value("O")]
            [Description("出")]
            Out,

            [Value("I")]
            [Description("入")]
            In,

        }

        /// <summary>
        /// 分摊方式
        /// </summary>
        public enum emShareType
        {

            [Value("A")]
            [Description("全员分摊")]
            All,

            [Value("G")]
            [Description("指定分摊")]
            Part,

        }

        /// <summary>
        /// 单据还款状态
        /// </summary>
        public enum emItemStatus
        {

            [Value("O")]
            [Description("未清")]
            Open,

            [Value("C")]
            [Description("已清")]
            Close,

        }

        /// <summary>
        /// UI对象状态
        /// </summary>
        public enum emUIStatus
        {
            /// <summary>
            /// 原对象
            /// </summary>
            Original,
            /// <summary>
            /// 新对象
            /// </summary>
            New,
            /// <summary>
            /// 修改的对象
            /// </summary>
            Modify,
            /// <summary>
            /// 删除的对象
            /// </summary>
            Delete,
        }

        /// <summary>
        /// 最终状态类型
        /// </summary>
        public enum emFinalState
        {

            [Value("W")]
            [Description("未完结")]
            Waitting,

            [Value("F")]
            [Description("已完结")]
            Finish,

            [Value("D")]
            [Description("已作废")]
            Delete,

        }

        /// <summary>
        /// 支付方式
        /// </summary>
        public enum emPayType
        {

            [Value("I")]
            [Description("银行转入(收款)")]
            BankToIn,

            [Value("A")]
            [Description("转账给申请人")]
            ToRequestUser,

            [Value("W")]
            [Description("转账给第三人(需备注)")]
            ToThirdUser,

            [Value("B")]
            [Description("银行转账(需备注)")]
            BankToUser,

            [Value("C")]
            [Description("现金支付")]
            MoneyToUser,

            [Value("P")]
            [Description("冲借款")]
            Repayment,

            [Value("D")]
            [Description("按发票汇款")]
            ToUserByInvonice,

            [Value("E")]
            [Description("银行托收")]
            ToBank,

            [Value("F")]
            [Description("申请支票")]
            RequestCheque,

            [Value("G")]
            [Description("其他现金支付")]
            OtherMoneyPay,

            [Value("H")]
            [Description("其他银行汇款")]
            OtherBankPay,

            [Value("N")]
            [Description("无需支付")]
            NoPayment,
        }

        /// <summary>
        /// 还款方式
        /// </summary>
        public enum emRePayType
        {

            [Value("B")]
            [Description("银行转账")]
            Bank,

            [Value("D")]
            [Description("业务成本支出")]
            Business,

            [Value("C")]
            [Description("现金还款")]
            Cash,

        }

        /// <summary>
        /// 报销类型
        /// </summary>
        public enum emReimbursementType
        {

            [Value("P")]
            [Description("私人费用")]
            Person,

            [Value("S")]
            [Description("公司费用")]
            Share,

            [Value("O")]
            [Description("部门费用")]
            Other,

            [Value("T")]
            [Description("内部往来费用")]
            Internal,

            [Value("U")]
            [Description("工会会费")]
            Union,
        }

        /// <summary>
        /// 报销类型
        /// </summary>
        public enum emReimbursementTypeNew
        {

            [Value("P")]
            [Description("私人费用")]
            Person,

            [Value("S")]
            [Description("公司费用")]
            Share,

            [Value("T")]
            [Description("内部往来费用")]
            Internal,
        }

        /// <summary>
        /// 费用类型
        /// </summary>
        public enum emCostType
        {

            [Value("P")]
            [Description("私人费用")]
            Person,

            [Value("S")]
            [Description("分摊费用")]
            Share,

            [Value("O")]
            [Description("部门费用")]
            Other,

            [Value("T")]
            [Description("内部往来费用")]
            Internal,

            [Value("B")]
            [Description("备用金")]
            BackupCash,

            [Value("V")]
            [Description("车辆费用")]
            Vehicle,

            [Value("F")]
            [Description("差旅费用")]
            Traffic,

            [Value("A")]
            [Description("薪资费用")]
            Salary,
        }

        /// <summary>
        /// 
        /// </summary>
        public enum emInvoiceType
        {

            [Value("D")]
            [Description("专用发票")]
            Dedicated,

            [Value("C")]
            [Description("普通发票")]
            Common,

        }

        /// <summary>
        /// 
        /// </summary>
        public enum emVatCategory
        {

            [Value("I")]
            [Description("收入")]
            Income,

            [Value("S")]
            [Description("支出")]
            Spending,

            [Value("C")]
            [Description("公共项")]
            Common,

        }

        /// <summary>
        /// 费用类型
        /// </summary>
        public enum emDetailType
        {

            [Value("T")]
            [Description("交通费用")]
            Traffic,

            [Value("O")]
            [Description("其他费用")]
            Other,

        }

        /// <summary>
        /// 交通工具类型
        /// </summary>
        public enum emTrafficType
        {

            [Value("A")]
            [Description("飞机")]
            Aircraft,

            [Value("G")]
            [Description("高铁")]
            Gaotie,

            [Value("H")]
            [Description("火车")]
            Huoche,

            [Value("B")]
            [Description("客车")]
            Bus,

            [Value("S")]
            [Description("轮船")]
            Ship,

            [Value("T")]
            [Description("出租车")]
            Taxi,

            [Value("P")]
            [Description("公交车")]
            PublicBus,

            [Value("Z")]
            [Description("自驾租赁")]
            Zuche,

            [Value("M")]
            [Description("自驾私车")]
            Myself,

            [Value("C")]
            [Description("自驾公车")]
            Common,

            [Value("O")]
            [Description("其他工具")]
            Other,

        }

        /// <summary>
        /// 明细分类
        /// </summary>
        public enum emAdvancePayDetailType
        {

            [Value("C")]
            [Description("按数量消耗")]
            ByCount,

            [Value("A")]
            [Description("按金额消耗")]
            ByAmount,

        }

        /// <summary>
        /// 加班类型
        /// </summary>
        public enum emExtraWorkType
        {

            [Value("A")]
            [Description("按实际加班时长计算")]
            Actucl,

            [Value("F")]
            [Description("按固定加班时长计算")]
            Fixed,

        }

        /// <summary>
        /// 加班类型
        /// </summary>
        public enum emCompensate
        {

            [Value("O")]
            [Description("加班费")]
            Overtime,

            [Value("R")]
            [Description("倒休")]
            Rest,

        }

        /// <summary>
        /// 
        /// </summary>
        public enum emWorkType
        {

            [Value("1")]
            [Description("固定工作时间")]
            First,

            [Value("2")]
            [Description("8小时工作制")]
            Second,

            [Value("3")]
            [Description("灵活时段制")]
            Third,

        }

        /// <summary>
        /// 打卡类型
        /// </summary>
        public enum emCheckType
        {

            [Value("G")]
            [Description("正常打卡")]
            General,

            [Value("R")]
            [Description("补打")]
            Repair,

        }

        /// <summary>
        /// 参与方式
        /// </summary>
        public enum emMeetingType
        {

            [Value("L")]
            [Description("现场")]
            Live,

            [Value("V")]
            [Description("视频")]
            Video,

            [Value("A")]
            [Description("电话")]
            Audio,

        }


        /// <summary>
        /// 请假单位
        /// </summary>
        public enum emLeaveDate
        {

            [Value("H")]
            [Description("小时")]
            Hour,

            [Value("D")]
            [Description("天")]
            Day,

            [Value("W")]
            [Description("周")]
            Week,

            [Value("M")]
            [Description("月")]
            Month
        }

        /// <summary>
        /// 数据来源
        /// </summary>
        public enum emDataFrom
        {

            [Value("S")]
            [Description("管理后台")]
            BackStage,

            [Value("M")]
            [Description("小程序")]
            MiniProgram,

            [Value("O")]
            [Description("其他来源")]
            Other,

        }

        /// <summary>
        /// 类型描述
        /// </summary>
        public enum emGooutType
        {

            [Value("G")]
            [Description("外出")]
            Goout,

            [Value("B")]
            [Description("出差")]
            BusinessTravel,

        }
        /// <summary>
        /// 报表类型
        /// </summary>
        public enum emReportType
        {

            [Value("D")]
            [Description("单据")]
            Document,

            [Value("R")]
            [Description("报表")]
            Report,

        }

        /// <summary>
        /// 公休类型
        /// </summary>
        public enum emScheduleType
        {
            [Value("R")]
            [Description("休息日")]
            RestDay,

            [Value("H")]
            [Description("节假日")]
            Holiday,

        }

        /// <summary>
        /// 外出时间
        /// </summary>
        public enum emGooutDate
        {

            [Value("H")]
            [Description("小时")]
            Hour,

            [Value("D")]
            [Description("天")]
            Day,

            [Value("W")]
            [Description("周")]
            Week,

            [Value("M")]
            [Description("月")]
            Month,

            [Value("Y")]
            [Description("年")]
            Year
        }

        /// <summary>
        /// 
        /// </summary>
        public enum emAttendanceAccording
        {

            [Value("W")]
            [Description("锁定Wifi打卡")]
            Wifi,

            [Value("L")]
            [Description("锁定经纬度打卡")]
            LatLng,

        }
        /// <summary>
        /// 加班时间
        /// </summary>
        public enum emExtraWorkDate
        {

            [Value("H")]
            [Description("小时")]
            Hour,

            [Value("D")]
            [Description("天")]
            Day
        }
        /// <summary>
        /// 业务伙伴类型
        /// </summary>
        public enum emBPType
        {

            [Value("B")]
            [Description("内部")]
            BranchOffice,

            [Value("O")]
            [Description("往来")]
            OtherOffice
        }
        /// <summary>
        /// 数据来源
        /// </summary>
        public enum emDataSourceFrom
        {

            [Value("A")]
            [Description("考勤系统")]
            A,

            [Value("B")]
            [Description("第三方系统（钉钉，微信等）")]
            B,

            [Value("C")]
            [Description("线下导入数据")]
            C

        }
        /// <summary>
        /// 
        /// </summary>
        public enum emAttendanceMode
        {

            [Value("N")]
            [Description("按自然月")]
            NaturalMonth,

            [Value("A")]
            [Description("灵活配置")]
            Agile,

        }

        /// <summary>
        /// 
        /// </summary>
        public enum emEndDateBelong
        {

            [Value("L")]
            [Description("归属上一月")]
            LastMonth,

            [Value("N")]
            [Description("归属下一月")]
            NextMonth,

        }

        /// <summary>
        /// 直接数据来源类型
        /// </summary>
        public enum emDirectDataFromType
        {

            [Value("P")]
            [Description("代缴个税")]
            Personal,

            [Value("C")]
            [Description("公积金费用")]
            Accumulation,

            [Value("O")]
            [Description("社保费用")]
            Social,

            [Value("A")]
            [Description("薪资费用")]
            Salary,

        }

        /// <summary>
        /// 加班补偿方式
        /// </summary>
        public enum emExtraWorkCompensationType
        {

            [Value("O")]
            [Description("加班费补偿")]
            OvertimePay,

            [Value("C")]
            [Description("换班倒休")]
            ChangeShifts,

        }

        /// <summary>
        /// 开票状态
        /// </summary>
        public enum emInvoiceStatus
        {

            [Value("I")]
            [Description("操作中")]
            Imperfect,

            [Value("A")]
            [Description("已审核")]
            Approval,

            [Value("O")]
            [Description("开票中")]
            Ongoing,

            [Value("F")]
            [Description("已开票")]
            Finished,

            [Value("P")]
            [Description("已收款")]
            Payment,

            [Value("C")]
            [Description("作废")]
            Canceled,
        }

        /// <summary>
        /// 开票类型
        /// </summary>
        public enum emInvoiceTP
        {

            [Value("T")]
            [Description("先票后款")]
            Ticket,

            [Value("P")]
            [Description("先款后票")]
            Payment,

        }

        /// <summary>
        /// 发票类型
        /// </summary>
        public enum emInvoice
        {

            [Value("U")]
            [Description("无")]
            Undesired,

            [Value("S")]
            [Description("专票")]
            Special,

            [Value("G")]
            [Description("普票")]
            General,
        }

        /// <summary>
        /// 客户类型
        /// </summary>
        public enum emCustType
        {

            [Value("B")]
            [Description("内部往来")]
            BranchOffice,

            [Value("O")]
            [Description("客户")]
            OtherOffice,

        }

        /// <summary>
        /// 工资条发送方式
        /// </summary>
        public enum emSendType
        {

            [Value("UA")]
            [Description("不可查看")]
            Unavailable,

            [Value("PA")]
            [Description("永久可查")]
            PermanentAvailable,

            [Value("RC")]
            [Description("阅后即焚")]
            ReadedClose,

            [Value("RL")]
            [Description("阅后延时焚毁")]
            ReadedLimitTimeClose,

            [Value("LA")]
            [Description("规定时间内有效")]
            LimitTimeAvailable,

        }

        /// <summary>
        /// 时间类型
        /// </summary>
        public enum emLimitTimeType
        {

            [Value("Y")]
            [Description("年")]
            Year,

            [Value("M")]
            [Description("月")]
            Month,

            [Value("D")]
            [Description("日")]
            Day,

            [Value("H")]
            [Description("时")]
            Hour,

            [Value("S")]
            [Description("分")]
            Second,

        }

        /// <summary>
        /// 周期
        /// </summary>
        public enum emPeriod
        {
            [Value("W")]
            [Description("每周")]
            Week,

            [Value("M")]
            [Description("每月")]
            Month,

            [Value("Q")]
            [Description("每季")]
            Quarter,

            [Value("Y")]
            [Description("每年")]
            Year,
        }

        /// <summary>
        /// 奖励方式
        /// </summary>
        public enum emRewardType
        {

            [Value("1")]
            [Description("表扬")]
            Praise,

            [Value("2")]
            [Description("现金")]
            Cash,

            [Value("3")]
            [Description("带薪假期")]
            Holiday,

        }

        /// <summary>
        /// 计量单位
        /// </summary>
        public enum emUnitText
        {

            [Value("H")]
            [Description("小时")]
            Hour,

            [Value("D")]
            [Description("天")]
            Day,

        }

        /// <summary>
        /// 银行及科目
        /// </summary>
        public enum emBankAccount
        {

            [Value("111")]
            [Description("宁波银行")]
            Hour,

            [Value("D")]
            [Description("天")]
            Day,

            [Value("W")]
            [Description("周")]
            Week,

            [Value("M")]
            [Description("月")]
            Month
        }
        /// <summary>
        /// 科目分类
        /// </summary>
        public enum emActType
        {

            [Value("P")]
            [Description("资产")]
            Property,

            [Value("L")]
            [Description("负债")]
            Liabilities,

            [Value("C")]
            [Description("共同类")]
            Common,

            [Value("O")]
            [Description("所有者权益")]
            OwnersEquity,

            [Value("S")]
            [Description("成本")]
            Cost,

            [Value("G")]
            [Description("损益")]
            GainOrLoss,

            [Value("B")]
            [Description("表外")]
            OffBalanceSheet,

        }

        /// <summary>
        /// 科目特征
        /// </summary>
        public enum emActFeat
        {

            [Value("B")]
            [Description("现金银行")]
            CashBank,

            [Value("Q")]
            [Description("数量")]
            Quantity,

            [Value("C")]
            [Description("客户")]
            Client,

            [Value("S")]
            [Description("供应商")]
            Supplier,

            [Value("P")]
            [Description("个人")]
            Person,

            [Value("G")]
            [Description("一般")]
            General,

        }

        /// <summary>
        /// 余额方向
        /// </summary>
        public enum emBalaDire
        {

            [Value("B")]
            [Description("两性")]
            Both,

            [Value("D")]
            [Description("借方")]
            Debit,

            [Value("C")]
            [Description("贷方")]
            Credit,

        }
        /// <summary>
        /// 凭证扩展分类
        /// </summary>
        public enum emJeExtType
        {

            [Value("G")]
            [Description("普通凭证")]
            GeneralJE,

            [Value("L")]
            [Description("损益结转")]
            GainOrLoss,

        }

        /// <summary>
        /// 入账期依据
        /// </summary>
        public enum emPostingBy
        {

            [Value("B")]
            [Description("业务日期")]
            Business,

            [Value("F")]
            [Description("财务日期s")]
            Finance,

        }

        /// <summary>
        /// 借贷方向
        /// </summary>
        public enum emDeCr
        {

            [Value("D")]
            [Description("借方")]
            Debit,

            [Value("C")]
            [Description("贷方")]
            Credit,

        }
        /// <summary>
        /// 业务单据类型
        /// </summary>
        public enum emBusinessObject
        {

            [Value("Borrow")]
            [Description("借款单")]
            Borrow,

            [Value("BusinessTravel")]
            [Description("差旅报销")]
            BusinessTravel,

            [Value("Reimbursement")]
            [Description("费用报销")]
            Reimbursement,

            [Value("Payment")]
            [Description("付款单")]
            Payment,

            [Value("Cash")]
            [Description("出纳单")]
            Cash,

            [Value("PettyCash")]
            [Description("备用金")]
            PettyCash,

            [Value("Repayment")]
            [Description("还款单")]
            Repayment,

            [Value("Collection")]
            [Description("收款单")]
            Collection,

            [Value("PePrePayment")]
            [Description("预付款单")]
            PePrePayment,

            [Value("AdvanceReceive")]
            [Description("预收款单")]
            AdvanceReceive,

            [Value("AccountsPayable")]
            [Description("应付款单")]
            AccountsPayable,
        }
        /// <summary>
        /// 凭证属性
        /// </summary>
        public enum emJE_property
        {

            [Value("N")]
            [Description("无")]
            Nothing,

            [Value("R")]
            [Description("收款")]
            Receive,

            [Value("D")]
            [Description("付款")]
            Disburse,

        }
        /// <summary>
        /// 函数类型
        /// </summary>
        public enum emFxType
        {

            [Value("Am")]
            [Description("金额公式")]
            Amount,

            [Value("Qt")]
            [Description("数量公式")]
            Quantity,

            [Value("Dp")]
            [Description("部门公式")]
            Department,

            [Value("Pj")]
            [Description("辅助项公式")]
            Prj,

            [Value("Ct")]
            [Description("客户公式")]
            Customer,

            [Value("Vd")]
            [Description("供应商公式")]
            Vendor,

            [Value("Id")]
            [Description("个人公式")]
            Indivi,

            [Value("Ac")]
            [Description("科目公式")]
            Account,

            [Value("Dt")]
            [Description("日期公式")]
            Date,

            [Value("FC")]
            [Description("外币公式")]
            ForeignCurrency,

            [Value("Pb")]
            [Description("公用公式")]
            Public,

        }
        /// <summary>
        /// 数据源
        /// </summary>
        public enum emDataSource
        {

            [Value("I")]
            [Description("内部")]
            In,

            [Value("O")]
            [Description("外部")]
            Out,

        }
        /// <summary>
        /// 凭证冲销类型
        /// </summary>
        public enum emJeRecType
        {

            [Value("G")]
            [Description("普通凭证")]
            General,

            [Value("A")]
            [Description("冲销凭证")]
            Against,

            [Value("V")]
            [Description("核销凭证")]
            Verification,

        }
        /// <summary>
        /// 发票类型
        /// </summary>
        public enum emInvType
        {

            [Value("S")]
            [Description("增值税专用发票")]
            Special,

            [Value("N")]
            [Description("增值税普通发票")]
            Normal,

            [Value("M")]
            [Description("结算单")]
            Statement,

            [Value("T")]
            [Description("代垫、暂支单")]
            Temporary,

            [Value("O")]
            [Description("其他")]
            Other,

        }

        /// <summary>
        /// 离职原因
        /// </summary>
        public enum emTermReason
        {

            [Value("1")]
            [Description("个人原因")]
            GRYY,

            [Value("2")]
            [Description("解除合同")]
            JCHT,

            [Value("3")]
            [Description("公司辞退")]
            GSCT,

            [Value("4")]
            [Description("试用不合格")]
            SYBHG,

            [Value("5")]
            [Description("协商离职")]
            XSLZ,

            [Value("6")]
            [Description("其他")]
            QT,

        }

        /// <summary>
        ///重新流水
        /// </summary>
        public enum emRefreshBy
        {
            [Value("Y")]
            [Description("年份")]
            Year,

            [Value("M")]
            [Description("月份")]
            Month,
        }
        /// <summary>
        /// 付款单类型
        /// </summary>
        public enum emPaymentOrderType
        {

            [Value("P")]
            [Description("付款单")]
            Payment,

            [Value("C")]
            [Description("出纳")]
            Cash,

        }

        /// <summary>
        /// 出差类型（国内，国外）
        /// </summary>
        public enum emTripType
        {

            [Value("I")]
            [Description("国内出差")]
            Internal,

            [Value("E")]
            [Description("国外出差")]
            External,

        }

        /// <summary>
        /// 财资系统（银行付款）
        /// </summary>
        public enum emPaySystem
        {

            [Value("H")]
            [Description("海翔")]
            HX,

            [Value("J")]
            [Description("嘉恒翔")]
            JHX
        }

        /// <summary>
        /// 资产类别
        /// </summary>
        public enum emAssetType
        {
            [Value("C")]
            [Description("公司费用")]
            CompanyExpenses,

            [Value("A")]
            [Description("挂靠费用")]
            AffiliationFees,

            [Value("H")]
            [Description("房屋费用")]
            HousingExpenses
        }
    }
}

