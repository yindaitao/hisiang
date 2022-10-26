using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 客户附件
    /// </summary>
    public interface ICustomerUpload : IBusinessObjectBase , IMasterDataLine
    {
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 客户编码
        /// </summary>
        System.String  CustCode { get; set; }
        
        /// <summary>
        /// 文件类型
        /// </summary>
        System.String  UploadType { get; set; }
        
        /// <summary>
        /// 文件名称
        /// </summary>
        System.String  UploadName { get; set; }
        
        /// <summary>
        /// 文件路径
        /// </summary>
        System.String  UploadRoute { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}