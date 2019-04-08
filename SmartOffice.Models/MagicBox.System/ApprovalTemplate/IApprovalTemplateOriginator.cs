using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批模板-创建者
    /// </summary>
    public interface IApprovalTemplateOriginator : IBusinessObjectBase , IMasterDataLine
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

        String UserName { get; set; }
        System.String OrganizationCode { get; set; }
        System.String OrganizationName { get; set; }


        #endregion
        #region Collection

        #endregion
    }
}