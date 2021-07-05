using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class Account
    {
        //公司编码
        private string invCompanyId;
        //公司名称
        private string invCompanyName;
        //银行及科目
        private string accountCode;

        public string InvCompanyId
        {
            get
            {
                return invCompanyId;
            }

            set
            {
                invCompanyId = value;
            }
        }

        public string InvCompanyName
        {
            get
            {
                return invCompanyName;
            }

            set
            {
                invCompanyName = value;
            }
        }

        public string AccountCode
        {
            get
            {
                return accountCode;
            }

            set
            {
                accountCode = value;
            }
        }
    }
}
