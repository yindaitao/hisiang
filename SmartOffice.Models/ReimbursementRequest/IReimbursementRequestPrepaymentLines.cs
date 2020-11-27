using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲预付款集合
    /// </summary>
    public interface IReimbursementRequestPrepaymentLines : IBusinessObjectListBaseT<ReimbursementRequestPrepaymentLine>
    {
    }
}