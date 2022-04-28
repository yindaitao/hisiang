using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目里程碑
    /// </summary>
    public interface IProjectMilestone : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 代码
        /// </summary>
        System.String  PrjCode { get; set; }
        
        /// <summary>
        /// 责任人Id
        /// </summary>
        System.Int32?  OwnerId { get; set; }
        
        /// <summary>
        /// 责任人姓名
        /// </summary>
        System.String  OwnerName { get; set; }
        
        /// <summary>
        /// 节点主题
        /// </summary>
        System.String  Subject { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  content { get; set; }
        
        /// <summary>
        /// 预计启动日期
        /// </summary>
        System.DateTime?  EstartDate { get; set; }
        
        /// <summary>
        /// 要求结束时间
        /// </summary>
        System.DateTime?  EEndDate { get; set; }
        
        /// <summary>
        /// 实际启动日期
        /// </summary>
        System.DateTime?  AStartDate { get; set; }
        
        /// <summary>
        /// 实际结束时间
        /// </summary>
        System.DateTime?  AEndDate { get; set; }
        
        /// <summary>
        /// 项目状态
        /// </summary>
        Enumerator.emNodeStatus?  NodeStatus { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}