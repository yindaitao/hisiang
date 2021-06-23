using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 销售步骤
    /// </summary>
    public interface ISalesSolutionStage : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 条款
        /// </summary>
        System.String  Stage { get; set; }
        
        /// <summary>
        /// 金额
        /// </summary>
        System.Int32  Rate { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 关注内容集合
        /// </summary>
        ISalesSolutionContents SalesSolutionContents { get; }
		
        #endregion
    }
}