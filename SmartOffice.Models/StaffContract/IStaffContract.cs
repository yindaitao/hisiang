using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 人事合同
    /// </summary>
    public interface IStaffContract : IBusinessObjectBase , IDocument, IApprove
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
        /// 合同编号
        /// </summary>
        System.String  ContractCode { get; set; }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        System.String  ContractName { get; set; }
        
        /// <summary>
        /// 合同签订时间
        /// </summary>
        System.DateTime?  RegDate { get; set; }
        
        /// <summary>
        /// 合同类型
        /// </summary>
        System.String  ContractType { get; set; }
        
        /// <summary>
        /// 合同状态
        /// </summary>
        Enumerator.emApproveStatus?  ContractStatus { get; set; }
        
        /// <summary>
        /// 合同开始时间
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 合同结束时间
        /// </summary>
        System.DateTime?  EndDate { get; set; }
        
        /// <summary>
        /// 合同期限
        /// </summary>
        System.String  ContractLenght { get; set; }
        
        /// <summary>
        /// 签订次数
        /// </summary>
        System.Int32?  Qty { get; set; }
        
        /// <summary>
        /// 甲方名称
        /// </summary>
        System.String  First { get; set; }
        
        /// <summary>
        /// 工作地
        /// </summary>
        System.String  WorkingArea { get; set; }
        
        /// <summary>
        /// 合同文件
        /// </summary>
        System.String  FilePath { get; set; }
        
        /// <summary>
        /// 附件
        /// </summary>
        System.String  Attachment { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}