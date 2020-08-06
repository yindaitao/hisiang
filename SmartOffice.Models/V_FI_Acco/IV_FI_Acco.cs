using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 会计科目
    /// </summary>
    public interface IV_FI_Acco : IBusinessObjectBase , IMasterData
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
        /// 记账公司Id
        /// </summary>
        System.String  InvCompanyId { get; set; }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        System.String  InvCompanyName { get; set; }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        System.String  InvOrganizationCode { get; set; }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        System.String  InvOrganizationName { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 外方科目代码
        /// </summary>
        System.String  ActCodeF { get; set; }
        
        /// <summary>
        /// 外方科目名称
        /// </summary>
        System.String  ActNameF { get; set; }
        
        /// <summary>
        /// 科目描述
        /// </summary>
        System.String  ActDesc { get; set; }
        
        /// <summary>
        /// 科目分类
        /// </summary>
        Enumerator.emActType  ActType { get; set; }
        
        /// <summary>
        /// 父级编码
        /// </summary>
        System.String  FatherCode { get; set; }
        
        /// <summary>
        /// 父级名称
        /// </summary>
        System.String  FatherName { get; set; }
        
        /// <summary>
        /// 科目层级
        /// </summary>
        System.Int32  ActLevel { get; set; }
        
        /// <summary>
        /// 是否末级
        /// </summary>
        Enumerator.emYesOrNo  Final { get; set; }
        
        /// <summary>
        /// 科目特征
        /// </summary>
        Enumerator.emActFeat  ActFeat { get; set; }
        
        /// <summary>
        /// 余额方向
        /// </summary>
        Enumerator.emBalaDire  BalaDire { get; set; }
        
        /// <summary>
        /// 科目简码
        /// </summary>
        System.String  ActSico { get; set; }
        
        /// <summary>
        /// 科目币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 计量单位
        /// </summary>
        System.String  ActQtUnit { get; set; }
        
        /// <summary>
        /// 计量规格
        /// </summary>
        System.String  ActQtSpec { get; set; }
        
        /// <summary>
        /// 部门核算
        /// </summary>
        Enumerator.emYesOrNo  ActDept { get; set; }
        
        /// <summary>
        /// 辅助项核算
        /// </summary>
        Enumerator.emYesOrNo  ActProj { get; set; }
        
        /// <summary>
        /// 允许总账录入
        /// </summary>
        Enumerator.emYesOrNo  AllowJE { get; set; }
        
        /// <summary>
        /// 启用往来核销
        /// </summary>
        Enumerator.emYesOrNo  EnaBpRec { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}