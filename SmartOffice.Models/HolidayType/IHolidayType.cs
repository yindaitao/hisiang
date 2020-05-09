using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 假期类型
    /// </summary>
    public interface IHolidayType : IBusinessObjectBase , IMasterData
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
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 是否带薪
        /// </summary>
        Enumerator.emYesOrNo  isSalary { get; set; }
        
        /// <summary>
        /// 按等级
        /// </summary>
        Enumerator.emYesOrNo  isLevel { get; set; }
        
        /// <summary>
        /// 天数
        /// </summary>
        System.Int32?  Qty { get; set; }
        
        /// <summary>
        /// 周期
        /// </summary>
        Enumerator.emPeriod?  Period { get; set; }
        
        /// <summary>
        /// 周期期是否末清零
        /// </summary>
        Enumerator.emYesOrNo  IsPeriodEndClear { get; set; }
        
        /// <summary>
        /// 延期至
        /// </summary>
        System.String  ExtendsTo { get; set; }
        
        /// <summary>
        /// 最后延期期限
        /// </summary>
        System.String  LastDoDate { get; set; }
        
        /// <summary>
        /// 是否上传附件
        /// </summary>
        Enumerator.emYesOrNo  IsUploadFiles { get; set; }
        
        /// <summary>
        /// 是否折算
        /// </summary>
        Enumerator.emYesOrNo  IsConversion { get; set; }
        
        /// <summary>
        /// 是否限制最低司龄
        /// </summary>
        Enumerator.emYesOrNo  IsLimitMinCompanyAge { get; set; }
        
        /// <summary>
        /// 最小司龄
        /// </summary>
        System.Int32?  MinCompanyAge { get; set; }
        
        /// <summary>
        /// 最小司龄单位
        /// </summary>
        Enumerator.emLimitTimeType?  MinCompanyAgeUnit { get; set; }
        
        /// <summary>
        /// 是否启用最小请假时长限制
        /// </summary>
        Enumerator.emYesOrNo  IsEnableMinLimit { get; set; }
        
        /// <summary>
        /// 最小请假时长
        /// </summary>
        System.Decimal?  MinQty { get; set; }
        
        /// <summary>
        /// 最小请假时长单位
        /// </summary>
        Enumerator.emLimitTimeType?  MinQtyUnit { get; set; }
        
        /// <summary>
        /// 是否启用最大请假时长限制
        /// </summary>
        Enumerator.emYesOrNo  IsEnableMaxLimit { get; set; }
        
        /// <summary>
        /// 最大请假时长
        /// </summary>
        System.Decimal?  MaxQty { get; set; }
        
        /// <summary>
        /// 最大请假时长单位
        /// </summary>
        Enumerator.emLimitTimeType?  MaxQtyUnit { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 职位福利待遇集合
        /// </summary>
        IHolidayTypeLines HolidayTypeLines { get; }
		
        #endregion
    }
}