using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账公司
    /// </summary>
    public interface IAccountingCompany : IBusinessObjectBase , IMasterData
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
        /// 财资系统（银行付款）
        /// </summary>
        Enumerator.emPaySystem? PaySystem { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String  ACCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  ACName { get; set; }
        
        /// <summary>
        /// 简称
        /// </summary>
        System.String  ShortName { get; set; }
        
        /// <summary>
        /// 业务伙伴编码
        /// </summary>
        System.String  BPCode { get; set; }
        
        /// <summary>
        /// 业务伙伴名称
        /// </summary>
        System.String  BPName { get; set; }
        
        /// <summary>
        /// 财务系统类型
        /// </summary>
        System.String  FSType { get; set; }
        
        /// <summary>
        /// 财务系统接口
        /// </summary>
        System.String  FSInterfase { get; set; }
        
        /// <summary>
        /// 财务系统账号
        /// </summary>
        System.String  FSUserId { get; set; }
        
        /// <summary>
        /// 财务系统密码
        /// </summary>
        System.String  FSPassword { get; set; }

        /// <summary>
        /// 顺序号
        /// </summary>
        System.Int32 VisOrder { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 支付方式明细集合
        /// </summary>
        IAccountingCompanyPaymentTypeLines AccountingCompanyPaymentTypeLines { get; }
		
        #endregion
    }
}