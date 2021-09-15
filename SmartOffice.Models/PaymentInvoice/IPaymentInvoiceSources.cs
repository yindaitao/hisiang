using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款开票行 - 来源单据集合
    /// </summary>
    public interface IPaymentInvoiceSources : IBusinessObjectListBaseT<PaymentInvoiceSource>
    {
    }
}