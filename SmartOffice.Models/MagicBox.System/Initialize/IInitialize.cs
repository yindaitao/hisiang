using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 初始化
    /// </summary>
    public interface IInitialize : IBusinessObjectBase , IMasterData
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
        /// 每天标准工时
        /// </summary>
        System.Int32  Day { get; set; }
        
        /// <summary>
        /// 每周工作时间
        /// </summary>
        System.Int32  Week { get; set; }
        
        /// <summary>
        /// 每月工作时间
        /// </summary>
        System.Decimal  Month { get; set; }
        
        /// <summary>
        /// 考勤统计方式
        /// </summary>
        Enumerator.emAttendanceMode  AttendanceMode { get; set; }
        
        /// <summary>
        /// 计薪开始日期
        /// </summary>
        System.Int32  StartDate { get; set; }
        
        /// <summary>
        /// 计薪结束日期
        /// </summary>
        System.Int32  EndDate { get; set; }
        
        /// <summary>
        /// 计薪结束日期归属
        /// </summary>
        Enumerator.emEndDateBelong?  EndDateBelong { get; set; }
        
        /// <summary>
        /// 病假代码
        /// </summary>
        System.String  SickLeave { get; set; }
        
        /// <summary>
        /// 事假代码
        /// </summary>
        System.String  PersonalLeave { get; set; }
        
        /// <summary>
        /// 年假代码
        /// </summary>
        System.String  Annualeave { get; set; }
        
        /// <summary>
        /// 亲情假代码
        /// </summary>
        System.String  Familyleave { get; set; }
        
        /// <summary>
        /// 关于我们链接
        /// </summary>
        System.String  AboutUs { get; set; }
        
        /// <summary>
        /// 年假延长至日期
        /// </summary>
        System.String  ExtendToDate { get; set; }
        
        /// <summary>
        /// 累计是否清除
        /// </summary>
        Enumerator.emYesOrNo  CumulIsClear { get; set; }
        
        /// <summary>
        /// 累计清除月份
        /// </summary>
        System.String  CumulClearMonth { get; set; }
        
        /// <summary>
        /// 薪资报销单默认部门编码
        /// </summary>
        System.String  SRDefaultOrgCode { get; set; }
        
        /// <summary>
        /// 薪资报销单默认部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 收款单默认部门编码
        /// </summary>
        System.String  CollDefaultOrgCode { get; set; }
        
        /// <summary>
        /// 收款单默认部门名称
        /// </summary>
        System.String  CollDefaultOrgName { get; set; }
        
        /// <summary>
        /// 每月加班倒休次数
        /// </summary>
        System.Int32  ChangeShiftsCountEveryMonth { get; set; }
        
        /// <summary>
        /// 加班倒休延长使用月份
        /// </summary>
        System.Int32  ChangeShiftsExtendUseMonth { get; set; }
        
        /// <summary>
        /// 付款功能只用于内部结算
        /// </summary>
        Enumerator.emYesOrNo  PaymentInnerSettle { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}