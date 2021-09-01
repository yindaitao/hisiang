using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 销售步骤
    /// </summary>
    public interface ICaseStage : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 销售方案编码
        /// </summary>
        System.String  SolutionCode { get; set; }
        
        /// <summary>
        /// 步骤
        /// </summary>
        System.String  Stage { get; set; }
        
        /// <summary>
        /// 分值
        /// </summary>
        System.Int32  Rate { get; set; }
        
        #endregion
        #region Collection
		
        /// <summary>
        /// 商机内容集合
        /// </summary>
        ICaseContents CaseContents { get; }
		
        #endregion
    }
}