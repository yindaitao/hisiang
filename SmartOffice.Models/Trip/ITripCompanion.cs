using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出差同行人
    /// </summary>
    public interface ITripCompanion : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 同行人Id
        /// </summary>
        System.Int32?  UserId { get; set; }
        
        /// <summary>
        /// 同行人名称
        /// </summary>
        System.String  UserName { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}