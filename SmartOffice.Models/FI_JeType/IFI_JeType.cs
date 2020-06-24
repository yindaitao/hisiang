using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证类型
    /// </summary>
    public interface IFI_JeType : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 凭证属性
        /// </summary>
        Enumerator.emJE_property  JE_property { get; set; }
        
        /// <summary>
        /// 借方必有科目
        /// </summary>
        System.String  De_have { get; set; }
        
        /// <summary>
        /// 贷方必有科目
        /// </summary>
        System.String  Cr_have { get; set; }
        
        /// <summary>
        /// 凭证必有科目
        /// </summary>
        System.String  JE_have { get; set; }
        
        /// <summary>
        /// 借方必无科目
        /// </summary>
        System.String  De_nhave { get; set; }
        
        /// <summary>
        /// 贷方必无科目
        /// </summary>
        System.String  Cr_nhave { get; set; }
        
        /// <summary>
        /// 凭证必无科目
        /// </summary>
        System.String  JE_nhave { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}