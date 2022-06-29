using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.Models
{
    //发件人信息
    public class AddresserInfo
    {
        public string Host { get; set; }
        public int Port { get; set; }
        public string MailAccount { get; set; }
        public string MailPass { get; set; }
        public bool isSsl { get; set; }

        public AddresserInfo()
        {
            isSsl = true;
        }
    }
}
