using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 参会人员
    /// </summary>
    public interface IMeetingLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 参会人员Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 参会人员名称
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 是否参会
        /// </summary>
        Enumerator.emYesOrNo?  isChecked { get; set; }
        
        /// <summary>
        /// 不能参加原因
        /// </summary>
        System.String  Reason { get; set; }
        
        /// <summary>
        /// 参与方式
        /// </summary>
        Enumerator.emMeetingType?  MeetingType { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}