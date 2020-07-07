using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用类型
    /// </summary>
    public interface ICostType : IBusinessObjectBase , IMasterData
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
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 费用类型
        /// </summary>
        Enumerator.emCostType  Type { get; set; }

        /// <summary>
        /// 分摊类型
        /// </summary>
        Enumerator.emShareType? ShareType { get; set; }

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