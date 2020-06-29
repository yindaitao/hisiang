using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行对账单行集合
    /// </summary>
    public interface IBankAccountLines : IBusinessObjectListBaseT<BankAccountLine>
    {
    }
}