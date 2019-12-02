using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 备用金明细
    /// </summary>
    public interface IPettyCashDetails : IBusinessObjectBase , IDocument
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
        /// 基础类型
        /// </summary>
        System.String  BaseType { get; set; }

        /// <summary>
        /// 单据类型名称
        /// </summary>
        System.String BaseTypeName { get; set; }

        /// <summary>
        /// 基础单据
        /// </summary>
        System.String  BaseEntry { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  PettyCashCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  PettyCashName { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Decimal  Amount { get; set; }
        
        /// <summary>
        /// 方向
        /// </summary>
        Enumerator.emDirection  Direction { get; set; }

        /// <summary>
        /// 收付款单号
        /// </summary>
        System.String FRPEntry { get; set; }

        /// <summary>
        /// 凭证号
        /// </summary>
        System.String FRPVoucherNo { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}