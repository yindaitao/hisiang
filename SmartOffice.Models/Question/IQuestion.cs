using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// Question
    /// </summary>
    public interface IQuestion : IBusinessObjectBase , IDocument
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
        /// 项目代码
        /// </summary>
        System.String  ProjectCode { get; set; }

        /// <summary>
        /// 项目名称
        /// </summary>
        System.String  ProjectName { get; set; }
        
        /// <summary>
        /// 紧急等级
        /// </summary>
        System.Int32?  EmergencyRating { get; set; }
        
        /// <summary>
        /// 问题类型
        /// </summary>
        System.String  QuestionType { get; set; }
        
        /// <summary>
        /// 标题
        /// </summary>
        System.String  Caption { get; set; }
        
        /// <summary>
        /// 问题描述
        /// </summary>
        System.String  Description { get; set; }
        
        /// <summary>
        /// 提出人
        /// </summary>
        System.String  DiscovererId { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 实际解决人Id
        /// </summary>
        System.Int32?  SolverSureId { get; set; }
        
        /// <summary>
        /// 实际解决人名称
        /// </summary>
        System.String  SolverSureName { get; set; }
        
        /// <summary>
        /// 发现时间
        /// </summary>
        System.DateTime?  StartWorkDatetime { get; set; }
        
        /// <summary>
        /// 发现时间
        /// </summary>
        System.DateTime?  DiscoverDatetime { get; set; }
        
        /// <summary>
        /// 确认人
        /// </summary>
        System.Int32?  ConfirmorId { get; set; }
        
        /// <summary>
        /// 确认人名称
        /// </summary>
        System.String  ConfirmorName { get; set; }
        
        /// <summary>
        /// 确认时间
        /// </summary>
        System.DateTime?  ConfirmDatetime { get; set; }
        
        /// <summary>
        /// 预计解决时间
        /// </summary>
        System.DateTime?  EstimateDatetime { get; set; }
        
        /// <summary>
        /// 解决方案
        /// </summary>
        System.String  Solution { get; set; }
        
        /// <summary>
        /// 解决人
        /// </summary>
        System.Int32?  SolverId { get; set; }
        
        /// <summary>
        /// 解决人名称
        /// </summary>
        System.String  SolverName { get; set; }
        
        /// <summary>
        /// 解决时间
        /// </summary>
        System.DateTime?  SolveDatetime { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}