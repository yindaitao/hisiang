using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票申请行 - 发票项目集合
    /// </summary>
    public interface IReceiptInvoiceRequestInvoiceItems : IBusinessObjectListBaseT<ReceiptInvoiceRequestInvoiceItem>
    {
    }
}