using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 车辆管理
    /// </summary>
    public interface IVehicleManagement : IBusinessObjectBase , IMasterData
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
        /// 已使用
        /// </summary>
        Enumerator.emYesOrNo  Used { get; set; }
        
        /// <summary>
        /// 代码
        /// </summary>
        System.String  Code { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  Name { get; set; }
        
        /// <summary>
        /// 车牌号
        /// </summary>
        System.String  PlateNumber { get; set; }
        
        /// <summary>
        /// 车型
        /// </summary>
        System.String  VehicleType { get; set; }
        
        /// <summary>
        /// 加油卡号
        /// </summary>
        System.String  GasolineCardNum { get; set; }
        
        /// <summary>
        /// 所属人Id
        /// </summary>
        System.Int32  BelongToUserId { get; set; }
        
        /// <summary>
        /// 所属人名称
        /// </summary>
        System.String  BelongToUserName { get; set; }
        
        /// <summary>
        /// 类型
        /// </summary>
        Enumerator.emDTVehicleManagement  DataType { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}