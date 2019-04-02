using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销明细集合
    /// </summary>
    public interface IReimbursementLines : IBusinessObjectListBaseT<ReimbursementLine>
    {
    }
}