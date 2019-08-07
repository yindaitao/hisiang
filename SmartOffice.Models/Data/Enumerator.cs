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
        /// 车辆类型
        /// </summary>
        public enum emDTVehicleManagement
        {

            [Value("P")]
            [Description("私有车辆")]
            Private,

            [Value("C")]
            [Description("公有车辆")]
            Common,

        }

        /// <summary>
        /// 是否冲借款
        /// </summary>
        public enum emIsRepaymentBorrow
        {

            [Value("Y")]
            [Description("是")]
            Yes,

            [Value("N")]
            [Description("否")]
            No,

        }

        /// <summary>
        /// 支付方式
        /// </summary>
        public enum emFenTanType
        {

            [Value("A")]
            [Description("全员分摊")]
            全员分摊,

            [Value("G")]
            [Description("指定分摊")]
            指定分摊,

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
            [Description("私人费用")]
            Person,

            [Value("S")]
            [Description("分摊费用")]
            Share,

            [Value("O")]
            [Description("部门费用")]
            Other,

        }
        /// <summary>
        /// 报销类型
        /// </summary>
        public enum emDTReimbursementType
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
        /// <summary>
        /// 明细分类
        /// </summary>
        public enum emDetailType
        {

            [Value("T")]
            [Description("交通费用")]
            交通费用,

            [Value("O")]
            [Description("其他费用")]
            其他费用,

        }
        /// <summary>
        /// 报销类型
        /// </summary>
        public enum emItemType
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

        }

        /// <summary>
        /// 所属类型
        /// </summary>
        public enum emDTCostType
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
        /// 交通工具类型
        /// </summary>
        public enum emTrafficType
        {

            [Value("A")]
            [Description("飞机-aircraft")]
            飞机,

            [Value("G")]
            [Description("高铁-gaotie")]
            高铁,

            [Value("H")]
            [Description("火车-huoche")]
            火车,

            [Value("B")]
            [Description("客车-bus")]
            客车,

            [Value("S")]
            [Description("轮船-ship")]
            轮船,

            [Value("T")]
            [Description("出租车-taxi")]
            出租车,

            [Value("P")]
            [Description("公交车-public")]
            公交车,

            [Value("Z")]
            [Description("自驾租赁-zuche")]
            自驾租赁,

            [Value("M")]
            [Description("自驾私车-myself")]
            自驾私车,

            [Value("C")]
            [Description("自驾公车-common")]
            自驾公车,

            [Value("O")]
            [Description("其他工具-other")]
            其他工具,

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
        /// 
        /// </summary>
        public enum emAdvanceUseLimitType
        {

            [Value("C")]
            [Description("公用")]
            Common,

            [Value("O")]
            [Description("指定部门")]
            SomeOrganization,

            [Value("P")]
            [Description("指定人员")]
            SomePeople,

        }
    }
}

