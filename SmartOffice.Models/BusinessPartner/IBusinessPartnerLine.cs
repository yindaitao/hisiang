using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 公司开户银行明细表
    /// </summary>
    public interface IBusinessPartnerLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 可用
        /// </summary>
        Enumerator.emYesOrNo  Activated { get; set; }
        
        /// <summary>
        /// 创建人
        /// </summary>
        System.Int32  Creator { get; set; }
        
        /// <summary>
        /// 创建时间
        /// </summary>
        System.DateTime  CreateDate { get; set; }
        
        /// <summary>
        /// 更新人
        /// </summary>
        System.Int32?  Updator { get; set; }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        System.DateTime?  UpdateDate { get; set; }
        
        /// <summary>
        /// 已使用
        /// </summary>
        Enumerator.emYesOrNo  Used { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 简码
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 银行
        /// </summary>
        System.String  BankName { get; set; }
        
        /// <summary>
        /// 账户
        /// </summary>
        System.String  Account { get; set; }
        
        /// <summary>
        /// 开户名
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 标识
        /// </summary>
        System.String  Identify { get; set; }
        
        /// <summary>
        /// 币种
        /// </summary>
        System.String  Currency { get; set; }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        System.String  SubjectCode { get; set; }
        
        /// <summary>
        /// 描述
        /// </summary>
        System.String  SubjectDescription { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}