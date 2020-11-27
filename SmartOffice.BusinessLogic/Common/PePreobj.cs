using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class PePreobj
    {
        //记账公司
        private string InvCompany;
        //收款公司
        private string bPCode;
        public string InvCompanyId
        {
            get
            {
                return InvCompany;
            }

            set
            {
                InvCompany = value;
            }
        }

        public string BPCode
        {
            get
            {
                return bPCode;
            }

            set
            {
                bPCode = value;
            }
        }
    }
}
