using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 待办事项
    /// </summary>
    public interface IBacklog : IBusinessObjectBase , ISimple
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 单据类型名称
        /// </summary>
        System.String  BaseTypeName { get; set; }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.String  DocEntry { get; set; }
        
        /// <summary>
        /// 单据日期
        /// </summary>
        System.DateTime?  CreateDate { get; set; }
        
        /// <summary>
        /// 创建人Id
        /// </summary>
        System.Int32  CreatorId { get; set; }
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }

        /// <summary>
        /// 是否复核
        /// </summary>
        String IsInspectAgain { get; set; }

        /// <summary>
        /// 最终状态
        /// </summary>
        String FinalState { get; set; }

        /// <summary>
        /// 是否首席财务官
        /// </summary>
        String IsCFO { get; set; }

        /// <summary>
        /// 申请单号
        /// </summary>
        System.String FirstDocEntry { get; set; }

        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal AllAmount { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}