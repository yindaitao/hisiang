using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 文件管理明细
    /// </summary>
    public interface IBusinessTravelRequestAttLine : IBusinessObjectBase , IDocumentLine
    {
        #region properties
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 上传时间
        /// </summary>
        System.DateTime?  UploadDate { get; set; }
        
        /// <summary>
        /// 上传人Id
        /// </summary>
        System.Int32  UploadUserId { get; set; }
        
        /// <summary>
        /// 上传人名称
        /// </summary>
        System.String  UploadUser { get; set; }
        
        /// <summary>
        /// 附件名称
        /// </summary>
        System.String  ImgName { get; set; }
        
        /// <summary>
        /// 附件路径
        /// </summary>
        System.String  Imgs { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}