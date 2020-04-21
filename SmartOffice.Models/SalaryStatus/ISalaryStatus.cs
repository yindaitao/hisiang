using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资表
    /// </summary>
    public interface ISalaryStatus : IBusinessObjectBase , IDocument, IApprove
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
        /// 年度
        /// </summary>
        System.String  Year { get; set; }
        
        /// <summary>
        /// 月份
        /// </summary>
        System.String  Month { get; set; }
        
        /// <summary>
        /// 方案编码
        /// </summary>
        System.Int32  SolutionId { get; set; }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        System.String  SolutionName { get; set; }
        
        /// <summary>
        /// 记账公司编码
        /// </summary>
        System.Int32?  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司名称
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 薪资费用单据编码
        /// </summary>
        System.Int32?  SalaryRequestDocEntry { get; set; }
        
        /// <summary>
        /// 社保费用单据编码
        /// </summary>
        System.Int32?  SocialRequestDocEntry { get; set; }
        
        /// <summary>
        /// 公积金单据编码
        /// </summary>
        System.Int32?  AccumulationRequestDocEntry { get; set; }
        
        /// <summary>
        /// 代缴个税单据编码
        /// </summary>
        System.Int32?  PersonalRequestDocEntry { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}