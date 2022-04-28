using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目成员
    /// </summary>
    public interface IProjectTeam : IBusinessObjectBase , IMasterDataLine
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
        /// 担当类型
        /// </summary>
        Enumerator.emYesOrNo?  IsManager { get; set; }
        
        /// <summary>
        /// 成员Id
        /// </summary>
        System.Int32?  MemberId { get; set; }
        
        /// <summary>
        /// 成员姓名
        /// </summary>
        System.String  MemberName { get; set; }
        
        /// <summary>
        /// 系数
        /// </summary>
        System.Int32?  Factor { get; set; }
        
        /// <summary>
        /// 进入时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 离开时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}