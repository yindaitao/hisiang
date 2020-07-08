using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 辅助项
    /// </summary>
    public interface IFI_PrjItem : IBusinessObjectBase , IMasterData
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
        /// 辅助项类别
        /// </summary>
        System.String  PrjClass { get; set; }
        
        /// <summary>
        /// 辅助项类别名称
        /// </summary>
        System.String  PrjClassName { get; set; }
        
        /// <summary>
        /// 余额方向
        /// </summary>
        Enumerator.emBalaDire  BalaDire { get; set; }
        
        /// <summary>
        /// 父级编码
        /// </summary>
        System.String  FatherCode { get; set; }
        
        /// <summary>
        /// 父级名称
        /// </summary>
        System.String  FatherName { get; set; }
        
        /// <summary>
        /// 项目层级
        /// </summary>
        System.Int32  PrjLevel { get; set; }
        
        /// <summary>
        /// 是否末级
        /// </summary>
        Enumerator.emYesOrNo  Final { get; set; }
        
        /// <summary>
        /// 辅助项简码
        /// </summary>
        System.String  PrjSico { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}