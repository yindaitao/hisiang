using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪资计算方案状态视图
    /// </summary>
    public interface ISalaryComputeView : IBusinessObjectBase , ISimple
    {
        #region properties
        
        /// <summary>
        /// 单据编号
        /// </summary>
        System.Int32  DocEntry { get; set; }
        
        /// <summary>
        /// 单据编码
        /// </summary>
        System.String  DocNum { get; set; }
        
        /// <summary>
        /// 创建人Id
        /// </summary>
        System.Int32  CreatorId { get; set; }
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 创建时间
        /// </summary>
        System.DateTime  CreateDate { get; set; }
        
        /// <summary>
        /// 更新人Id
        /// </summary>
        System.Int32?  UpdatorId { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        System.DateTime?  UpdateDate { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 取消
        /// </summary>
        Enumerator.emYesOrNo  Canceled { get; set; }
        
        /// <summary>
        /// 关闭
        /// </summary>
        Enumerator.emYesOrNo  Closed { get; set; }
        
        /// <summary>
        /// 单据状态
        /// </summary>
        Enumerator.emDocStatus  DocStatus { get; set; }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        System.String  SolutionName { get; set; }
        
        /// <summary>
        /// 薪资类型
        /// </summary>
        Enumerator.emSalaryType  SalaryType { get; set; }
        
        /// <summary>
        /// 是否生成本月薪资
        /// </summary>
        Enumerator.emYesOrNo  IsMake { get; set; }
        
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
        //System.Int32?  ApproveNoteEntry { get; set; }
        
        /// <summary>
        /// 备注
        /// </summary>
        System.String  STRemarks { get; set; }
        
        /// <summary>
        /// 年度
        /// </summary>
        System.String  Year { get; set; }
        
        /// <summary>
        /// 月份
        /// </summary>
        System.String  Month { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}