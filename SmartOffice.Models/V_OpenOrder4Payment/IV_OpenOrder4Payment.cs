using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 未清需要付款的单据
    /// </summary>
    public interface IV_OpenOrder4Payment : IBusinessObjectBase
    {
        #region properties

        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32 DocEntry { get; set; }

        /// <summary>
        /// 单据编号
        /// </summary>
        System.String DocNum { get; set; }

        /// <summary>
        /// 单据类型
        /// </summary>
        System.String ObjType { get; set; }

        /// <summary>
        /// 单据名称
        /// </summary>
        System.String ObjectTypeName { get; set; }

        /// <summary>
        /// 费用编码
        /// </summary>
        System.String ReimbursementTypeCode { get; set; }

        /// <summary>
        /// 费用名称
        /// </summary>
        System.String ReimbursementTypeName { get; set; }
        

        /// <summary>
        /// 创建人Id
        /// </summary>
        System.String  CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.Int32 CreatorId { get; set; }

        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 付款金额
        /// </summary>
        System.Decimal Amount { get; set; }

        /// <summary>
        /// 是否记过账
        /// </summary>
        Enumerator.emYesOrNo IsJE { get; set; }

        /// <summary>
        /// 收款公司编码
        /// </summary>
        System.String BPCode { get; set; }

        /// <summary>
        /// 收款公司名称
        /// </summary>
        System.String BPName { get; set; }

        /// <summary>
        /// 开户银行
        /// </summary>
        System.String Bank { get; set; }

        /// <summary>
        /// 开户名
        /// </summary>
        System.String AccountName { get; set; }

        /// <summary>
        /// 账号
        /// </summary>
        System.String AccountCode { get; set; }

        /// <summary>
        /// 币种
        /// </summary>
        System.String Currency { get; set; }

        /// <summary>
        /// 凭单备注
        /// </summary>
        System.String Remarks { get; set; }

        /// <summary>
        /// 其他提示
        /// </summary>
        System.String OtherTip { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}