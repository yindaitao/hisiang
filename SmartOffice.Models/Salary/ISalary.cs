using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资明细表
    /// </summary>
    public interface ISalary : IBusinessObjectBase , IDocument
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
        /// 同行人Id
        /// </summary>
        System.String  EmployeeId { get; set; }
        
        /// <summary>
        /// 同行人名称
        /// </summary>
        System.String  EmployeeName { get; set; }
        
        /// <summary>
        /// 方案编码
        /// </summary>
        System.Int32  SolutionId { get; set; }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        System.String  SolutionName { get; set; }
        
        /// <summary>
        /// 薪资类型
        /// </summary>
        System.String  SalaryType { get; set; }
        
        /// <summary>
        /// 是否发送工资条
        /// </summary>
        Enumerator.emYesOrNo  IsSendSS { get; set; }
        
        /// <summary>
        /// 发送次数
        /// </summary>
        System.Int32  SendSSTimes { get; set; }
        
        /// <summary>
        /// 工资条发送方式
        /// </summary>
        Enumerator.emSendType  SendType { get; set; }
        
        /// <summary>
        /// 时间类型
        /// </summary>
        Enumerator.emLimitTimeType?  LimitTimeType { get; set; }
        
        /// <summary>
        /// 限制时长
        /// </summary>
        System.Int32?  LimitTime { get; set; }
        
        /// <summary>
        /// 发送时间
        /// </summary>
        System.DateTime?  SendDate { get; set; }
        
        /// <summary>
        /// 第一次查看时间
        /// </summary>
        System.DateTime?  FirstReadDate { get; set; }
        
        /// <summary>
        /// 阅读次数
        /// </summary>
        System.Int32  ReadTimes { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 工资表-员工集合
        /// </summary>
        ISalaryLines SalaryLines { get; }
		
        #endregion
    }
}