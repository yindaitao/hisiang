using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批阶段-行
    /// </summary>
    public interface IAlertLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 用户Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}