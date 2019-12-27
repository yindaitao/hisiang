using System;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批阶段-行
    /// </summary>
    public interface IAlertLine : IBusinessObjectBase , IMasterDataLine
    {
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 用户Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 用户名称
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 微信
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isWechat { get; set; }
        
        /// <summary>
        /// 邮件
        /// </summary>
        MagicBoxEnumerator.emYesOrNo  isEmail { get; set; }
        
        /// <summary>
        /// 邮件地址（多个请用逗号分隔）
        /// </summary>
        System.String  EmailAddress { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}