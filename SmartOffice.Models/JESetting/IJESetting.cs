using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板
    /// </summary>
    public interface IJESetting : IBusinessObjectBase , IMasterData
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
        /// 编码
        /// </summary>
        System.String  JECode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  JEName { get; set; }
        
        /// <summary>
        /// 记账公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 费用类型Code
        /// </summary>
        System.String  CostTypeCode { get; set; }
        
        /// <summary>
        /// 费用类型名称
        /// </summary>
        System.String  CostTypeName { get; set; }
        
        /// <summary>
        /// 费用类型类型
        /// </summary>
        System.String  CostTypeType { get; set; }
        
        /// <summary>
        /// 进项税科目代码
        /// </summary>
        System.String  JAcctCode { get; set; }
        
        /// <summary>
        /// 进项税科目名称
        /// </summary>
        System.String  JAcctName { get; set; }
        
        /// <summary>
        /// 销项税科目代码
        /// </summary>
        System.String  XAcctCode { get; set; }
        
        /// <summary>
        /// 销项税科目名称
        /// </summary>
        System.String  XAcctName { get; set; }
        
        /// <summary>
        /// 手续费科目代码
        /// </summary>
        System.String  CAcctCode { get; set; }
        
        /// <summary>
        /// 手续费科目名称
        /// </summary>
        System.String  CAcctName { get; set; }
        
        /// <summary>
        /// 记账科目代码
        /// </summary>
        System.String  AcctCode { get; set; }
        
        /// <summary>
        /// 记账科目名称
        /// </summary>
        System.String  AcctName { get; set; }
        
        /// <summary>
        /// 启用现金流
        /// </summary>
        Enumerator.emYesOrNo?  isCashFlow { get; set; }
        
        /// <summary>
        /// 启用业务伙伴核算
        /// </summary>
        Enumerator.emYesOrNo?  isBusinessPartner { get; set; }
        
        /// <summary>
        /// 启用部门核算
        /// </summary>
        Enumerator.emYesOrNo?  isDepartment { get; set; }
        
        /// <summary>
        /// 启用人员核算
        /// </summary>
        Enumerator.emYesOrNo?  isPerson { get; set; }
        
        /// <summary>
        /// 启用项目核算
        /// </summary>
        Enumerator.emYesOrNo?  isProject { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 凭证模板行集合
        /// </summary>
        IJESettingLines JESettingLines { get; }
		
        #endregion
    }
}