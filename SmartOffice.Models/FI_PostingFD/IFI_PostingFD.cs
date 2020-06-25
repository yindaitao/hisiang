using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 过账函数库
    /// </summary>
    public interface IFI_PostingFD : IBusinessObjectBase , IDocument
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
        /// 排序号
        /// </summary>
        System.Decimal?  OrderId { get; set; }
        
        /// <summary>
        /// 原单据类型
        /// </summary>
        System.String  BaseType { get; set; }
        
        /// <summary>
        /// 单据类型名称
        /// </summary>
        System.String  BaseTypeName { get; set; }
        
        /// <summary>
        /// 函数类型
        /// </summary>
        Enumerator.emFxType  FxType { get; set; }
        
        /// <summary>
        /// 函数标识
        /// </summary>
        System.String  FxCode { get; set; }
        
        /// <summary>
        /// 函数名称
        /// </summary>
        System.String  FxName { get; set; }
        
        /// <summary>
        /// 逻辑说明
        /// </summary>
        System.String  FxDesc { get; set; }
        
        /// <summary>
        /// 取数优先级
        /// </summary>
        System.Int32?  CallSeq { get; set; }
        
        /// <summary>
        /// 取数参数分析
        /// </summary>
        System.String  CallDesc { get; set; }
        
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
		
        #endregion
    }
}