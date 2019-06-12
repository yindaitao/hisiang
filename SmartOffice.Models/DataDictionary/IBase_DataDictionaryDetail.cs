using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 字典分类明细
    /// </summary>
    public interface IBase_DataDictionaryDetail : IBusinessObjectBase , IMasterData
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
        /// 主键
        /// </summary>
        System.String  DataDictionaryDetailId { get; set; }
        
        /// <summary>
        /// 数据字典主键
        /// </summary>
        System.String  DataDictionaryId { get; set; }
        
        /// <summary>
        /// 上级主键
        /// </summary>
        System.String  ParentId { get; set; }
        
        /// <summary>
        /// 是否树形
        /// </summary>
        System.Int32?  IsTree { get; set; }
        
        /// <summary>
        /// 类别
        /// </summary>
        System.String  Category { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 全称
        /// </summary>
        System.String  FullName { get; set; }
        
        /// <summary>
        /// 备注1
        /// </summary>
        System.String  Remark { get; set; }
        
        /// <summary>
        /// 是否可用
        /// </summary>
        System.Int32?  Enabled { get; set; }
        
        /// <summary>
        /// 排序码
        /// </summary>
        System.Int32?  SortCode { get; set; }
        
        /// <summary>
        /// 删除标记
        /// </summary>
        System.Int32?  DeleteMark { get; set; }
        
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