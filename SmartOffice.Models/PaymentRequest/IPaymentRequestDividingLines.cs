using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款申请分摊指定明细集合
    /// </summary>
    public interface IPaymentRequestDividingLines : IBusinessObjectListBaseT<PaymentRequestDividingLine>
    {
    }
}