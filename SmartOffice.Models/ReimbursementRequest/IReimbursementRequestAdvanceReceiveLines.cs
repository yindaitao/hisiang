using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲预收款明细集合
    /// </summary>
    public interface IReimbursementRequestAdvanceReceiveLines : IBusinessObjectListBaseT<ReimbursementRequestAdvanceReceiveLine>
    {
    }
}