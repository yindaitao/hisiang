using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 警报提醒
    /// </summary>
    public interface IAlert : IBusinessObjectBase , IMasterData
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
        /// 查询语句
        /// </summary>
        System.String  QueryString { get; set; }
        
        /// <summary>
        /// 处理类型
        /// </summary>
        MagicBoxEnumerator.emAlertType  AlertType { get; set; }
        
        /// <summary>
        /// 展示方式
        /// </summary>
        MagicBoxEnumerator.emShowType?  ShowType { get; set; }
        
        /// <summary>
        /// 频率类型
        /// </summary>
        MagicBoxEnumerator.emFrequencyType  FrequencyType { get; set; }
        
        /// <summary>
        /// 间隔时间（当频率类型为间隔时有效）
        /// </summary>
        MagicBoxEnumerator.emIntervalType?  IntervalType { get; set; }
        
        /// <summary>
        /// 频率值
        /// </summary>
        System.String  Frequency { get; set; }
        
        /// <summary>
        /// 是否正在运行
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isRunning { get; set; }
        
        /// <summary>
        /// 启动时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 停止时间
        /// </summary>
        System.DateTime?  StopDate { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 审批阶段-行集合
        /// </summary>
        IAlertLines AlertLines { get; }
		
        #endregion
    }
}