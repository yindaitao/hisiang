using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 线索机会
    /// </summary>
    public interface IChance : IBusinessObjectBase , IDocument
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
        /// 基础对象(客户/联系人)
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 基础对象编码
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 线索名称
        /// </summary>
        System.String  ChanceName { get; set; }
        
        /// <summary>
        /// 线索状态
        /// </summary>
        Enumerator.emChanceStatus  ChanceStatus { get; set; }
        
        /// <summary>
        /// 线索来源
        /// </summary>
        System.String  SourceCode { get; set; }
        
        /// <summary>
        /// 线索来源
        /// </summary>
        System.String  SourceName { get; set; }
        
        /// <summary>
        /// 项目跟单人
        /// </summary>
        System.Int32?  DirectorId { get; set; }
        
        /// <summary>
        /// 项目跟单人名称
        /// </summary>
        System.String  DirectorName { get; set; }
        
        /// <summary>
        /// 线索描述
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 客户内部是否立项
        /// </summary>
        Enumerator.emYesOrNo?  IsConfirm { get; set; }
        
        /// <summary>
        /// 是否有预算
        /// </summary>
        Enumerator.emYesOrNo?  IsBudget { get; set; }
        
        /// <summary>
        /// 预算金额
        /// </summary>
        System.Decimal?  Budget { get; set; }
        
        /// <summary>
        /// 预计采购时间
        /// </summary>
        Enumerator.emPurTime?  PurTime { get; set; }
        
        /// <summary>
        /// 联系人
        /// </summary>
        System.String  Contract { get; set; }
        
        /// <summary>
        /// 联系人职务
        /// </summary>
        System.String  Postion { get; set; }
        
        /// <summary>
        /// 联系电话
        /// </summary>
        System.String  CntTel { get; set; }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 文件路径
        /// </summary>
        System.String  FilePath { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}