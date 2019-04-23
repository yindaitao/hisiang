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
        /// 请假类型
        /// </summary>
        public enum emLeaveType
        {

            [Value("A")]
            [Description("年假")]
            Annual,

            [Value("C")]
            [Description("事假")]
            Compassionate,

            [Value("S")]
            [Description("病假")]
            Sick,

            [Value("L")]
            [Description("调休")]
            Lieu,

            [Value("M")]
            [Description("产假")]
            Maternity,

            [Value("P")]
            [Description("陪产假")]
            Paternity,

            [Value("R")]
            [Description("婚假")]
            Marriage,

            [Value("O")]
            [Description("例假")]
            Official,

            [Value("F")]
            [Description("丧假")]
            Funeral,

            [Value("B")]
            [Description("哺乳假")]
            Breastfeeding,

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
        /// 支出类型
        /// </summary>
        public enum emDTExpendType
        {

            [Value("P")]
            [Description("个人类别")]
            Person,

            [Value("S")]
            [Description("分摊类别")]
            Share,

        }
        /// <summary>
        /// 报销类型
        /// </summary>
        public enum emDTReimbursementType
        {

            [Value("P")]
            [Description("个人类别")]
            Person,

            [Value("S")]
            [Description("分摊类别")]
            Share,

        }
        /// <summary>
        /// 支付方式
        /// </summary>
        public enum emPayType
        {

            [Value("A")]
            [Description("支付宝支付")]
            支付宝支付,

            [Value("W")]
            [Description("微信支付")]
            微信支付,

            [Value("B")]
            [Description("银行转账")]
            银行转账,

            [Value("C")]
            [Description("现金支付")]
            现金支付,

        }

        /// <summary>
        /// 所属类型
        /// </summary>
        public enum emDTCostType
        {

            [Value("P")]
            [Description("个人类型")]
            Person,

            [Value("S")]
            [Description("分摊类型")]
            Share,

        }

    }
}

