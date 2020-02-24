using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板现金流
    /// </summary>
    public interface IJESettingCashFlow : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 基础单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础单据编码
        /// </summary>
        System.String  BaseJECode { get; set; }
        
        /// <summary>
        /// 基础单据行号
        /// </summary>
        System.Int32  BaseLineNum { get; set; }
        
        /// <summary>
        /// 现金流编码
        /// </summary>
        System.String  CashItem { get; set; }
        
        /// <summary>
        /// 现金流描述
        /// </summary>
        System.String  CashConten { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}