using MagicBox.Common.Attribute;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox
{
    public class MagicBoxEnumerator : MagicBox.Core.Data.Enumerator
    {
        /// <summary>
        /// 
        /// </summary>
        public enum emDocType
        {

            [Value("I")]
            [Description("内部单据")]
            Interal,

            [Value("E")]
            [Description("外部单据")]
            External,

        }

        /// <summary>
        /// 处理类型
        /// </summary>
        public enum emAlertType
        {

            [Value("O")]
            [Description("操作")]
            Option,

            [Value("A")]
            [Description("提醒")]
            Alert,

        }

        /// <summary>
        /// 展示方式
        /// </summary>
        public enum emShowType
        {

            [Value("M")]
            [Description("二维表")]
            Matrix,

            [Value("T")]
            [Description("文本内容")]
            Text,

        }

        /// <summary>
        /// 提醒人员方式(展示方式为二维表时有效)
        /// </summary>
        public enum emAlertUserType
        {

            [Value("S")]
            [Description("指定人员")]
            BySpecify,

            [Value("M")]
            [Description("按表格指定人员发邮件")]
            ByMatrix,

            [Value("E")]
            [Description("对外发邮件")]
            ByEmail,

            [Value("W")]
            [Description("按表格指定人员发微信")]
            ByMatrixSendWeChat,

        }

        /// <summary>
        /// 频率类型
        /// </summary>
        public enum emFrequencyType
        {

            [Value("Y")]
            [Description("每年")]
            Year,

            [Value("M")]
            [Description("每月")]
            Month,

            [Value("W")]
            [Description("每周")]
            Week,

            [Value("D")]
            [Description("每日")]
            Day,

            [Value("I")]
            [Description("间隔")]
            Interval,

        }

        /// <summary>
        /// 间隔时间（当频率类型为间隔时有效）
        /// </summary>
        public enum emIntervalType
        {

            [Value("H")]
            [Description("时")]
            Hour,

            [Value("M")]
            [Description("分")]
            Minute,

            [Value("S")]
            [Description("秒")]
            Second,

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
        /// 用户类型
        /// </summary>
        public enum emUserType
        {

            [Value("MA")]
            [Description("超级账号")]
            Manager,

            [Value("OM")]
            [Description("运营商管理员")]
            OPManager,

            [Value("OU")]
            [Description("运营商账号")]
            OPUser,

            [Value("UM")]
            [Description("用户管理员")]
            UserManager,

            [Value("UR")]
            [Description("用户账号")]
            User,

        }

        /// <summary>
        /// 菜单类型
        /// </summary>
        public enum emMenuType
        {

            [Value("S")]
            [Description("系统")]
            System,

            [Value("U")]
            [Description("自定义")]
            User,

        }

        /// <summary>
        /// 菜单数据类型
        /// </summary>
        public enum emMenuDataType
        {

            [Value("C")]
            [Description("集合菜单")]
            Collection,

            [Value("M")]
            [Description("功能菜单")]
            Menu,

            [Value("O")]
            [Description("单据对象")]
            Object,

            [Value("R")]
            [Description("报表")]
            Report,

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
        /// 权限类型
        /// </summary>
        public enum emAuthType
        {

            [Value("M")]
            [Description("菜单")]
            Menu,

            [Value("D")]
            [Description("单据")]
            Document,

            [Value("R")]
            [Description("报表")]
            Report,

        }

        /// <summary>
        /// 组织类型
        /// </summary>
        public enum emOrganizationType
        {

            [Value("B")]
            [Description("分支机构")]
            Branch,

            [Value("D")]
            [Description("部门")]
            Department,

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

        }

        /// <summary>
        /// 消息类型
        /// </summary>
        public enum emMessageType
        {

            [Value("S")]
            [Description("系统消息")]
            System,

            [Value("E")]
            [Description("邮件")]
            Email,

            [Value("W")]
            [Description("微信")]
            WeChat,

            [Value("D")]
            [Description("钉钉")]
            DingDing,

            [Value("M")]
            [Description("短信")]
            SMS,
        }


        /// <summary>
        /// 选择类型
        /// </summary>
        public enum emChooseType
        {

            [Value("S")]
            [Description("单选")]
            Single,

            [Value("M")]
            [Description("多选")]
            Multiple,

        }

        /// <summary>
        /// 参数类型
        /// </summary>
        public enum emParameterType
        {

            [Value("A")]
            [Description("任何值")]
            AnyValue,

            [Value("N")]
            [Description("数值")]
            Numeric,

            [Value("D")]
            [Description("日期")]
            Datatime,

            [Value("S")]
            [Description("序列")]
            Sequence,

            [Value("R")]
            [Description("参考值")]
            Reference,

        }

        /// <summary>
        /// 审批单据类型
        /// </summary>
        public enum emApproveType
        {

            [Value("1")]
            [Description("内部单据")]
            Internal,

            [Value("2")]
            [Description("外部单据")]
            External,

            [Value("G")]
            [Description("其他现金支付")]
            OtherMoneyPay,

            [Value("H")]
            [Description("其他银行汇款")]
            OtherBankPay,

        }
        /// <summary>
        /// 内容类型
        /// </summary>
        public enum emContentType
        {

            [Value("1")]
            [Description("文本")]
            Text,

            [Value("2")]
            [Description("HTML片段")]
            HTML,

            [Value("3")]
            [Description("HTML链接片段")]
            HTMLLink,

            [Value("4")]
            [Description("链接")]
            Link,

        }

        /// <summary>
        /// 数据权限范围
        /// </summary>
        public enum emDataPermissionRange
        {

            [Value("A")]
            [Description("所有数据")]
            ALL,

            [Value("C")]
            [Description("付费公司内数据")]
            Company,

            [Value("I")]
            [Description("记账公司内数据")]
            InvCompany,

            [Value("D")]
            [Description("部门内数据")]
            Department,

            [Value("S")]
            [Description("本人数据")]
            Self,

            [Value("B")]
            [Description("薪酬方案员工")]
            SalarySolutionLine,
        }
    }
}
