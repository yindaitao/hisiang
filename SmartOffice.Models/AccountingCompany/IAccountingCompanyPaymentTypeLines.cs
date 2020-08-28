using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 支付方式明细集合
    /// </summary>
    public interface IAccountingCompanyPaymentTypeLines : IBusinessObjectListBaseT<AccountingCompanyPaymentTypeLine>
    {
    }
}