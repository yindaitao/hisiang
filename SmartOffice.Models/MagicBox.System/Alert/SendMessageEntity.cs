using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.Models
{
    /// <summary>
    /// 外部发送消息的实体
    /// </summary>
    public class SendMessageEntity
    {
        /// <summary>
        /// 接收人
        /// </summary>
        public int? toUser { get; set; }

        /// <summary>
        /// 邮件地址，此字段有内容则需要发送邮件
        /// </summary>
        public string toMailAddress { get; set; }

        /// <summary>
        /// 主题
        /// </summary>
        public string subject { get; set; }

        /// <summary>
        /// 内容
        /// </summary>
        public string content { get; set; }

        /// <summary>
        /// 微信显示的日期，此字段有内容则表示需要给微信推送消息
        /// </summary>
        public string WechatCurrentDate { get; set; }

        /// <summary>
        /// 邮件内要显示的表格数据
        /// </summary>
        public DataTable dtForEmail { get; set; }

        /// <summary>
        /// 上游单据
        /// </summary>
        public int? targetentry { get; set; }

        /// <summary>
        /// IsAction
        /// </summary>
        public MagicBoxEnumerator.emYesOrNo IsAction { get; set; }

        /// <summary>
        /// 操作模块
        /// </summary>
        public string ActionModel { get; set; }

        /// <summary>
        /// 发件人信息
        /// </summary>
        public AddresserInfo AddresserInfo { get; set; }
    }

}
