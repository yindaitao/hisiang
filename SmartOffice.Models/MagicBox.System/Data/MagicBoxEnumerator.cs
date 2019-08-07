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
        /// 可选值类型
        /// </summary>
        public enum emSelectValueType
        {

            [Value("S")]
            [Description("序列")]
            Sequence,

            [Value("R")]
            [Description("参考值")]
            Reference,

        }
        /// <summary>
        /// 
        /// </summary>
        public enum emManOrWoman
        {

            [Value("M")]
            [Description("男")]
            Man,

            [Value("W")]
            [Description("女")]
            Woman,

        }
        /// <summary>
        /// 支付方式
        /// </summary>
        public enum emPayType
        {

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
            [Description("现金支付给申请人")]
            MoneyToUser,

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

        }

        /// <summary>
        /// 还款方式
        /// </summary>
        public enum emRePayType
        {

            [Value("A")]
            [Description("支付宝还款")]
            支付宝转账,

            [Value("W")]
            [Description("微信还款")]
            微信还款,

            [Value("B")]
            [Description("银行转账")]
            银行转账,

            [Value("C")]
            [Description("现金还款")]
            现金还款,

            [Value("X")]
            [Description("薪资抵扣")]
            薪资抵扣,

            [Value("J")]
            [Description("奖金抵扣")]
            奖金抵扣,

        }
    }
}
