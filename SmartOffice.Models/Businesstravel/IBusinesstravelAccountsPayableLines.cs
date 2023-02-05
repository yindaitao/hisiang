using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅报销冲应付款明细集合
    /// </summary>
    public interface IBusinessTravelAccountsPayableLines : IBusinessObjectListBaseT<BusinessTravelAccountsPayableLine>
    {
    }
}