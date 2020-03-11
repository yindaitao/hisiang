using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 收款发票 - 发票明细集合
    /// </summary>
    public interface IReceiptInvoiceRequestLines : IBusinessObjectListBaseT<ReceiptInvoiceRequestLine>
    {
    }
}