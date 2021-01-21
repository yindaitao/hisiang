using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 明细
    /// </summary>
    public interface IWeekPublicationLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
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
        /// 公司编码
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 公司名称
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