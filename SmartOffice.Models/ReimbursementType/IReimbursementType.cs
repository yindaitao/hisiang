using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销类型
    /// </summary>
    public interface IReimbursementType : IBusinessObjectBase , IMasterData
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
        /// 代码
        /// </summary>
        System.String  ReimbursementTypeCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  ReimbursementTypeName { get; set; }
        
        /// <summary>
        /// 类型
        /// </summary>
        Enumerator.emReimbursementType  DataType { get; set; }
        
        /// <summary>
        /// 费用类型
        /// </summary>
        Enumerator.emCostType?  Type { get; set; }
        
        /// <summary>
        /// 直接数据来源类型
        /// </summary>
        Enumerator.emDirectDataFromType?  DirectDataFromType { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}