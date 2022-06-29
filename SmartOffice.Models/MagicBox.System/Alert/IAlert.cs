using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 警报提醒
    /// </summary>
    public interface IAlert : IBusinessObjectBase, IMasterData
    {
        #region properties

        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String Creator { get; set; }

        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String Updator { get; set; }

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String CompanyId { get; set; }

        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String CompanyName { get; set; }

        /// <summary>
        /// 编码
        /// </summary>
        System.String Code { get; set; }

        /// <summary>
        /// 名称
        /// </summary>
        System.String Name { get; set; }

        /// <summary>
        /// 查询语句
        /// </summary>
        System.String QueryString { get; set; }

        /// <summary>
        /// 邮件内容
        /// </summary>
        System.String EmailContent { get; set; }

        /// <summary>
        /// 处理类型
        /// </summary>
        MagicBoxEnumerator.emAlertType AlertType { get; set; }

        /// <summary>
        /// 展示方式（处理类型为提醒时有效）
        /// </summary>
        MagicBoxEnumerator.emShowType? ShowType { get; set; }

        /// <summary>
        /// 提醒人员方式(展示方式为二维表时有效)
        /// </summary>
        MagicBoxEnumerator.emAlertUserType? AlertUserType { get; set; }

        /// <summary>
        /// 人员列名
        /// </summary>
        System.String ColNameForUser { get; set; }

        /// <summary>
        /// 内容列名
        /// </summary>
        System.String ColNameForContent { get; set; }

        /// <summary>
        /// 邮件列名
        /// </summary>
        System.String ColNameForEmail { get; set; }

        /// <summary>
        /// 频率类型
        /// </summary>
        MagicBoxEnumerator.emFrequencyType FrequencyType { get; set; }

        /// <summary>
        /// 间隔时间（当频率类型为间隔时有效）
        /// </summary>
        MagicBoxEnumerator.emIntervalType? IntervalType { get; set; }

        /// <summary>
        /// 频率值
        /// </summary>
        System.String Frequency { get; set; }

        /// <summary>
        /// 是否正在运行
        /// </summary>
        MagicBoxEnumerator.emYesOrNo isRunning { get; set; }

        /// <summary>
        /// 是否动态邮件地址
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsDynaEAddr { get; set; }
        
        /// <summary>
        /// 邮件地址（多个请用分号分隔）
        /// </summary>
        System.String EmailAddress { get; set; }

        /// <summary>
        /// 是否动态发件人信息
        /// </summary>
        MagicBoxEnumerator.emYesOrNo IsDynaEAddrInfo { get; set; }

        /// <summary>
        /// 发件人信息SQL
        /// </summary>
        System.String EAddrInfoSQL { get; set; }

        #endregion
        #region Collection

        /// <summary>
        /// 审批阶段-行集合
        /// </summary>
        IAlertLines AlertLines { get; }

        #endregion
    }
}