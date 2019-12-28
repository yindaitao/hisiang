using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.Models
{
    /// <summary>
    /// 外部发送消息的实体
    /// </summary>
    public class SendMessageEntity
    {
        public int toUser { get; set; }
        public string toMailAddress { get; set; }
        public string subject { get; set; }
        //public string keyword1 { get; set; }
        public string content { get; set; }
        public string currentDate { get; set; }
    }

}
