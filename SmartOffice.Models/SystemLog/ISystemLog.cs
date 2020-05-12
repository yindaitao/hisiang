using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 系统日志
    /// </summary>
    public interface ISystemLog : IBusinessObjectBase , IMasterData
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
        /// 模块名称
        /// </summary>
        System.String  ObjectCode { get; set; }
        
        /// <summary>
        /// 日志类型
        /// </summary>
        System.String  LogType { get; set; }
        
        /// <summary>
        /// 操作IP
        /// </summary>
        System.String  IPAddress { get; set; }
        
        /// <summary>
        /// IP地址所在地址
        /// </summary>
        System.String  IPAddressName { get; set; }
        
        /// <summary>
        /// 队列名称
        /// </summary>
        System.String  QueueName { get; set; }
        
        /// <summary>
        /// 浏览器
        /// </summary>
        System.String  Browser { get; set; }
        
        /// <summary>
        /// 执行结果状态
        /// </summary>
        System.String  ExecuteResult { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}