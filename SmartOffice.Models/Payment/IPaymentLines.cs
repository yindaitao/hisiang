using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款明细集合
    /// </summary>
    public interface IPaymentLines : IBusinessObjectListBaseT<PaymentLine>
    {
    }
}