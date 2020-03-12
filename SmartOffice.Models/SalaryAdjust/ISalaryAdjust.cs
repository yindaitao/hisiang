using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪资调整
    /// </summary>
    public interface ISalaryAdjust : IBusinessObjectBase , IDocument, IApprove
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
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 调整时间
        /// </summary>
        System.DateTime  TransferDate { get; set; }
        
        /// <summary>
        /// 工号
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 姓名
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        /// <summary>
        /// 英文名
        /// </summary>
        System.String  ForeignName { get; set; }
        
        /// <summary>
        /// 移动电话1
        /// </summary>
        System.String  Mobile1 { get; set; }
        
        /// <summary>
        /// 移动电话2
        /// </summary>
        System.String  Mobile2 { get; set; }
        
        /// <summary>
        /// 角色/岗位
        /// </summary>
        System.String  RoleId { get; set; }
        
        /// <summary>
        /// 岗位
        /// </summary>
        System.String  JobTitle { get; set; }
        
        /// <summary>
        /// 事由
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 调整方式
        /// </summary>
        Enumerator.emAdjustMethod  AdjustMethod { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }

        /// <summary>
        /// 合同文件
        /// </summary>
        System.String FilePath { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}