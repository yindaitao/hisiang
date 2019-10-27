using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出勤记录（工作记录）
    /// </summary>
    public interface IWorkRecord : IBusinessObjectBase , IDocument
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
        /// 部门代码
        /// </summary>
        System.String  OrganizationCode { get; set; }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        System.String  OrganizationName { get; set; }
        
        /// <summary>
        /// 数据来源
        /// </summary>
        Enumerator.emDataFrom  DataFrom { get; set; }
        
        /// <summary>
        /// 打卡点地址
        /// </summary>
        System.String  RecordAddress { get; set; }
        
        /// <summary>
        /// 打卡备注图片
        /// </summary>
        System.String  RecordPicPath { get; set; }
        
        /// <summary>
        /// 打卡备注
        /// </summary>
        System.String  RecordRemarks { get; set; }
        
        /// <summary>
        /// 打卡用户Id
        /// </summary>
        System.Int32  UserId { get; set; }
        
        /// <summary>
        /// 打卡用户
        /// </summary>
        System.String  UserName { get; set; }
        
        /// <summary>
        /// 打卡时间（年月日时分秒）
        /// </summary>
        System.DateTime  CheckDatetime { get; set; }
        
        /// <summary>
        /// 打卡类型
        /// </summary>
        Enumerator.emCheckType  CheckType { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}