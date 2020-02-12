using System;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 联系人
    /// </summary>
    public interface IContact : IBusinessObjectBase , IMasterData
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
        /// 负责人/负责团队
        /// </summary>
        System.Int32?  OwnerId { get; set; }
        
        /// <summary>
        /// 负责人/负责团队名称
        /// </summary>
        System.String  Owner { get; set; }
        
        /// <summary>
        /// 指派时间
        /// </summary>
        System.DateTime?  AssignDate { get; set; }
        
        /// <summary>
        /// 编码
        /// </summary>
        System.String  ContactCode { get; set; }
        
        /// <summary>
        /// 名称
        /// </summary>
        System.String  ContactName { get; set; }
        
        /// <summary>
        /// 英文名
        /// </summary>
        System.String  Foreign { get; set; }
        
        /// <summary>
        /// 称谓
        /// </summary>
        System.String  ByName { get; set; }
        
        /// <summary>
        /// 性别
        /// </summary>
        Enumerator.emSex?  Sex { get; set; }
        
        /// <summary>
        /// 出生日期
        /// </summary>
        System.DateTime?  Birthday { get; set; }
        
        /// <summary>
        /// 信息来源
        /// </summary>
        System.String  SourceCode { get; set; }
        
        /// <summary>
        /// 信息来源
        /// </summary>
        System.String  SourceName { get; set; }
        
        /// <summary>
        /// 客户编码
        /// </summary>
        System.String  CustCode { get; set; }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        System.String  CustName { get; set; }
        
        /// <summary>
        /// 部门
        /// </summary>
        System.String  Department { get; set; }
        
        /// <summary>
        /// 职位
        /// </summary>
        System.String  JobTitle { get; set; }
        
        /// <summary>
        /// 头衔
        /// </summary>
        System.String  Title { get; set; }
        
        /// <summary>
        /// 电话1
        /// </summary>
        System.String  Phone1 { get; set; }
        
        /// <summary>
        /// 电话2
        /// </summary>
        System.String  Phone2 { get; set; }
        
        /// <summary>
        /// 传真
        /// </summary>
        System.String  Fax { get; set; }
        
        /// <summary>
        /// 企业邮箱
        /// </summary>
        System.String  Email1 { get; set; }
        
        /// <summary>
        /// 个人邮箱
        /// </summary>
        System.String  Email2 { get; set; }
        
        /// <summary>
        /// IM1
        /// </summary>
        System.String  IM1 { get; set; }
        
        /// <summary>
        /// IM2
        /// </summary>
        System.String  IM2 { get; set; }
        
        /// <summary>
        /// IM3
        /// </summary>
        System.String  IM3 { get; set; }
        
        /// <summary>
        /// 地址1
        /// </summary>
        System.String  Address1 { get; set; }
        
        /// <summary>
        /// 地址2
        /// </summary>
        System.String  Address2 { get; set; }
        
        /// <summary>
        /// 爱好
        /// </summary>
        System.String  Hobbies { get; set; }
        
        #endregion
        #region Collection
		
        #endregion
    }
}