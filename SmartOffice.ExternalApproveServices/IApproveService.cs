using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.ExternalApproveServices
{
    public interface IApproveService
    {
        //void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus, string ApprovalComments = null, MemoryStream fileStream = null);
        void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus, Boolean last, string path, string Approver, string ApprovalComments = null);
    }
}
