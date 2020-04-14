using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 人事调动
    /// </summary>
    public interface IStaffTransfer : IBusinessObjectBase , IDocument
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
        /// 审批
        /// </summary>
        Enumerator.emYesOrNo  Approve { get; set; }
        
        /// <summary>
        /// 审批状态
        /// </summary>
        Enumerator.emApproveStatus?  ApproveStatus { get; set; }
        
        /// <summary>
        /// 审批意见
        /// </summary>
        System.String  ApproveComments { get; set; }
        
        /// <summary>
        /// 审批流水号
        /// </summary>
        System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 调动时间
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
        /// 岗位(手填)
        /// </summary>
        System.String  WriteJobTitle { get; set; }
        
        /// <summary>
        /// 人事调动事由
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 新角色/岗位
        /// </summary>
        System.String  NewRoleId { get; set; }
        
        /// <summary>
        /// 新岗位
        /// </summary>
        System.String  NewJobTitle { get; set; }
        
        /// <summary>
        /// 新岗位(手填)
        /// </summary>
        System.String  NewWriteJobTitle { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        /// <summary>
        /// 附件名称
        /// </summary>
        System.String  AttachmentName { get; set; }
        
        /// <summary>
        /// 合同文件
        /// </summary>
        System.String  FilePath { get; set; }
        
        /// <summary>
        /// 合同文件名称
        /// </summary>
        System.String  FileName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}