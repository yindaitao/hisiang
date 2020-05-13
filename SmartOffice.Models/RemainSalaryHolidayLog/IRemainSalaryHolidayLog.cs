using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 剩余带薪假记录
    /// </summary>
    public interface IRemainSalaryHolidayLog : IBusinessObjectBase , IDocument
    {
        #region properties
        
        /// <summary>
        /// 可用
        /// </summary>
        Enumerator.emYesOrNo  Activated { get; set; }
        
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
        /// 员工Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 员工
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 员工状态
        /// </summary>
        System.String  EmployeeStatus { get; set; }
        
        /// <summary>
        /// 入职日期
        /// </summary>
        System.DateTime?  StartDate { get; set; }
        
        /// <summary>
        /// 年度
        /// </summary>
        System.String  Year { get; set; }
        
        /// <summary>
        /// 月份
        /// </summary>
        System.String  Month { get; set; }
        
        /// <summary>
        /// 请假类型
        /// </summary>
        System.String  HolidayType { get; set; }
        
        /// <summary>
        /// 请假类型描述
        /// </summary>
        System.String  HolidayTypeName { get; set; }
        
        /// <summary>
        /// 总数量
        /// </summary>
        System.Decimal  TotalNum { get; set; }
        
        /// <summary>
        /// 剩余数量
        /// </summary>
        System.Decimal  RemainNum { get; set; }
        
        /// <summary>
        /// 启用开始时间
        /// </summary>
        System.DateTime?  EnabledSdt { get; set; }
        
        /// <summary>
        /// 启用结束时间
        /// </summary>
        System.DateTime?  EnabledEdt { get; set; }
        
        /// <summary>
        /// 是否允许累加使用
        /// </summary>
        Enumerator.emYesOrNo  CanSplitUse { get; set; }
        
        /// <summary>
        /// 计量单位
        /// </summary>
        Enumerator.emUnitText  UnitText { get; set; }
        
        /// <summary>
        /// 是否循环计算扩展
        /// </summary>
        Enumerator.emYesOrNo  IsCCExtend { get; set; }
        
        /// <summary>
        /// 循环计算扩展备注
        /// </summary>
        System.String  CCERemarks { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}