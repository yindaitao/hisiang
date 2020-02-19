using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.ExternalApproveServices
{
    public interface IApproveService
    {
        void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus);
    }
}
