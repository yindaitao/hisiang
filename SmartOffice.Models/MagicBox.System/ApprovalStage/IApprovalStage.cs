using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批阶段
    /// </summary>
    public interface IApprovalStage : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 审批数量
        /// </summary>
        System.Int32  ApprovalQty { get; set; }
        
        /// <summary>
        /// 拒绝数量
        /// </summary>
        System.Int32  RejectionQty { get; set; }
        
        /// <summary>
        /// 查询名称
        /// </summary>
        System.String  QueryString { get; set; }

        /// <summary>
        /// 是否传回外部
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsPostBackExternal { get; set; }

        /// <summary>
        /// 是否验证
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsVerify { get; set; }


        /// <summary>
        /// 查询名称
        /// </summary>
        System.String VerifyQueryString { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 审批阶段-行集合
        /// </summary>
        IApprovalStageLines ApprovalStageLines { get; }
		
        #endregion
    }
}