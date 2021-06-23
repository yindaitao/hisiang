using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 关注内容
    /// </summary>
    public interface ISalesSolutionContent : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 父表行号
        /// </summary>
        System.Int32  ParentLineNum { get; set; }
        
        /// <summary>
        /// 事项
        /// </summary>
        System.String  Item { get; set; }
        
        /// <summary>
        /// 内容
        /// </summary>
        System.String  Content { get; set; }
        
        /// <summary>
        /// 是否必做
        /// </summary>
        Enumerator.emYesOrNo  IsToDo { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}