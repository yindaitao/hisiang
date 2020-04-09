using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批单据状态-审批步骤-审批人记录表集合
    /// </summary>
    public interface IApprovalOrderUserLines : IBusinessObjectListBaseT<ApprovalOrderUserLine>
    {
    }
}