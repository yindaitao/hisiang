using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 发票明细集合
    /// </summary>
    public interface IReceiptInvoiceLines : IBusinessObjectListBaseT<ReceiptInvoiceLine>
    {
    }
}