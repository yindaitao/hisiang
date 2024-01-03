using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 付款单明细集合
    /// </summary>
    public interface IPurchasePaymentLines : IBusinessObjectListBaseT<PurchasePaymentLine>
    {
    }
}