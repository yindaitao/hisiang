using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 会议室
    /// </summary>
    public interface IMeetingRoom : IBusinessObjectBase , IMasterData
    {
        #region properties
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        System.String  Creator { get; set; }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        System.String  Updator { get; set; }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        System.String  CompanyId { get; set; }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        System.String  CompanyName { get; set; }
        
        /// <summary>
        /// 代码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 会议室容纳人数
        /// </summary>
        System.Int32?  Qty { get; set; }
        
        /// <summary>
        /// 会议室地址
        /// </summary>
        System.String  Address { get; set; }
        
        /// <summary>
        /// 会议室拥有的设备
        /// </summary>
        System.String  Devices { get; set; }
        
        /// <summary>
        /// 会议注意事项
        /// </summary>
        System.String  Notice { get; set; }

        /// <summary>
        /// 照片
        /// </summary>
        System.String Images { get; set; }

        #endregion
        #region Collection

        #endregion
    }
}