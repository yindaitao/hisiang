using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲收款单集合
    /// </summary>
    public interface IReimbursementRequestCollectionLines : IBusinessObjectListBaseT<ReimbursementRequestCollectionLine>
    {
    }
}