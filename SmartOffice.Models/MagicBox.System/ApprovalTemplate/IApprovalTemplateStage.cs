using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批模板-阶段
    /// </summary>
    public interface IApprovalTemplateStage : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 审批阶段
        /// </summary>
        System.String  StageCode { get; set; }

        System.String StageName { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}