using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务类型
    /// </summary>
    public interface IV_FI_FinModel : IBusinessObjectBase , IDocument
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
        /// 所属公司Id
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
        /// 原单据类型
        /// </summary>
        Enumerator.emBusinessObject  BaseType { get; set; }
        
        /// <summary>
        /// 模板编号
        /// </summary>
        System.Int32  TempId { get; set; }
        
        /// <summary>
        /// 模板名称
        /// </summary>
        System.String  TempName { get; set; }
        
        /// <summary>
        /// 模板分组
        /// </summary>
        System.String  TempGroup { get; set; }
        
        /// <summary>
        /// 凭证类型
        /// </summary>
        System.String  JeType { get; set; }
        
        /// <summary>
        /// 凭证类型名称
        /// </summary>
        System.String  JeTypeName { get; set; }
        
        /// <summary>
        /// 凭证扩展分类
        /// </summary>
        Enumerator.emJeExtType  JeExtType { get; set; }
        
        /// <summary>
        /// 入账期依据
        /// </summary>
        System.String  PostingBy { get; set; }

        /// <summary>
        /// 入账期依据名称
        /// </summary>
        System.String PostingByName { get; set; }

        /// <summary>
        /// 摘要
        /// </summary>
        System.String  Abstract { get; set; }
        
        /// <summary>
        /// 摘要取数公式
        /// </summary>
        System.String  AbstractForm { get; set; }
        /// <summary>
        /// 摘要展示
        /// </summary>
        System.String AbstractView { get; set; }
        
        /// <summary>
        /// 附件数
        /// </summary>
        System.String  JeBills { get; set; }
        
        /// <summary>
        /// 附件数取数公式
        /// </summary>
        System.String  JeBillsForm { get; set; }
        
        /// <summary>
        /// 科目编码
        /// </summary>
        System.String  ActCode { get; set; }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        System.String  ActName { get; set; }
        
        /// <summary>
        /// 参考1
        /// </summary>
        System.String  Ref1 { get; set; }
        
        /// <summary>
        /// 参考2
        /// </summary>
        System.String  Ref2 { get; set; }
        
        /// <summary>
        /// 参考3
        /// </summary>
        System.String  Ref3 { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 财务类型-过账规则集合
        /// </summary>
        IV_FI_FinModel_Postings FI_FinModel_Postings { get; }
		
        #endregion
    }
}