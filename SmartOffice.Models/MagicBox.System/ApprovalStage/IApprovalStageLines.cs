using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批阶段-行集合
    /// </summary>
    public interface IApprovalStageLines : IBusinessObjectListBaseT<ApprovalStageLine>
    {
    }
}