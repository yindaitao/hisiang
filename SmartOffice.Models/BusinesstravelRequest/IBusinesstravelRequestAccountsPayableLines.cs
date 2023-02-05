using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费报销冲销借款明细集合
    /// </summary>
    public interface IBusinessTravelRequestAccountsPayableLines : IBusinessObjectListBaseT<BusinessTravelRequestAccountsPayableLine>
    {
    }
}