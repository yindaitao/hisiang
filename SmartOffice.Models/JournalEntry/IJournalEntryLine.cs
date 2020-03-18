using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账凭证行
    /// </summary>
    public interface IJournalEntryLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 摘要
        /// </summary>
        System.String  AbstractContent { get; set; }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        System.String  AcctCode { get; set; }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        System.String  AcctName { get; set; }
        
        /// <summary>
        /// 借方金额
        /// </summary>
        System.Decimal?  Debit { get; set; }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        System.Decimal?  Credit { get; set; }
        
        /// <summary>
        /// 结算方式,在科目是银行或往来时，可以填写此项
        /// </summary>
        System.String  Settlement { get; set; }
        
        /// <summary>
        /// 票据号，在科目是银行或往来时，可以填写此项
        /// </summary>
        System.String  DocumentNo { get; set; }
        
        /// <summary>
        /// 票据日期，在科目是银行或往来时，可以填写此项
        /// </summary>
        System.DateTime?  DocumentDate { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 单价,在科目有数量核算时，填写此项
        /// </summary>
        System.Decimal?  Price { get; set; }
        
        /// <summary>
        /// 汇率 主辅币核算时使用
        /// </summary>
        System.Decimal?  ExchangeRate { get; set; }
        
        /// <summary>
        /// 借方数量,在科目有数量核算时，填写此项
        /// </summary>
        System.Decimal?  Quantity { get; set; }
        
        /// <summary>
        /// 部门		*科目有部门核算时不能为空
        /// </summary>
        System.String  dept_id { get; set; }
        
        /// <summary>
        /// 人员		*科目有个人核算时不能为空
        /// </summary>
        System.String  cperson_id { get; set; }
        
        /// <summary>
        /// 客户		*科目有客户核算时不能为空
        /// </summary>
        System.String  ccus_id { get; set; }
        
        /// <summary>
        /// 供应商		*科目有供应商核算时不能为空
        /// </summary>
        System.String  csup_id { get; set; }
        
        /// <summary>
        /// 项目大类	*科目有项目核算时不能为空
        /// </summary>
        System.String  item_class { get; set; }
        
        /// <summary>
        /// 项目档案	*科目有项目核算时不能为空
        /// </summary>
        System.String  citem_id { get; set; }
        
        /// <summary>
        /// 业务员
        /// </summary>
        System.String  SaleName { get; set; }
        
        /// <summary>
        /// 现金流
        /// </summary>
        Enumerator.emYesOrNo  CashFlow { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 记账凭证行-现金流集合
        /// </summary>
        IJournalEntryLineCashFlows JournalEntryLineCashFlows { get; }
		
        #endregion
    }
}