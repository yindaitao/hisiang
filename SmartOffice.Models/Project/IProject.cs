using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目
    /// </summary>
    public interface IProject : IBusinessObjectBase , IMasterData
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
        /// 代码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// ref1
        /// </summary>
        System.String  ref1 { get; set; }
        
        /// <summary>
        /// ref2
        /// </summary>
        System.String  ref2 { get; set; }
        
        /// <summary>
        /// ref3
        /// </summary>
        System.String  ref3 { get; set; }
        
        /// <summary>
        /// 代码
        /// </summary>
        System.String  PrjCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  PrjName { get; set; }
        
        /// <summary>
        /// 项目类型
        /// </summary>
        Enumerator.emPrjType  ProjectType { get; set; }
        
        /// <summary>
        /// 商务对接人Id
        /// </summary>
        System.Int32?  SalesId { get; set; }
        
        /// <summary>
        /// 商务对接人
        /// </summary>
        System.String  SalesName { get; set; }
        
        /// <summary>
        /// 签约时间
        /// </summary>
        System.DateTime?  SignDate { get; set; }
        
        /// <summary>
        /// 项目工作内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 特殊事项说明
        /// </summary>
        System.String  SpecialContent { get; set; }
        
        /// <summary>
        /// 工作任务书附件
        /// </summary>
        System.String  Attachments { get; set; }
        
        /// <summary>
        /// 预计启动日期
        /// </summary>
        System.DateTime?  EstartDate { get; set; }
        
        /// <summary>
        /// 要求结束时间
        /// </summary>
        System.DateTime?  EEndDate { get; set; }
        
        /// <summary>
        /// 项目担当Id
        /// </summary>
        System.Int32?  ManagerId { get; set; }
        
        /// <summary>
        /// 项目担当
        /// </summary>
        System.String  ManagerName { get; set; }
        
        /// <summary>
        /// 实际启动日期
        /// </summary>
        System.DateTime?  AStartDate { get; set; }
        
        /// <summary>
        /// 实际结束时间
        /// </summary>
        System.DateTime?  AEndDate { get; set; }
        
        /// <summary>
        /// 计划人天
        /// </summary>
        System.Int32  Duration { get; set; }
        
        /// <summary>
        /// 项目费用
        /// </summary>
        System.Decimal?  Cost { get; set; }
        
        /// <summary>
        /// 项目奖金池
        /// </summary>
        System.Decimal?  Bonus { get; set; }
        
        /// <summary>
        /// 项目状态
        /// </summary>
        Enumerator.emProjectStatus?  ProjectStatus { get; set; }
        
        /// <summary>
        /// 项目状态描述
        /// </summary>
        System.String  StatusContent { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 项目成员集合
        /// </summary>
        IProjectTeams ProjectTeams { get; }
		
        /// <summary>
        /// 项目里程碑集合
        /// </summary>
        IProjectMilestones ProjectMilestones { get; }
		
        #endregion
    }
}