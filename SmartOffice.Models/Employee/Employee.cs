using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 员工主数据
    /// </summary>
    public class Employee : BusinessObjectBase, IEmployee
    {
        /// <summary>
        /// 员工主数据
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Employee")]
        public override string TableName
        {
            get { return "Employee"; }
        }
        #region properties
        
        /// <summary>
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjectType
        {
            get { return this.GetPropertyValue<System.String>("ObjectType"); }
            set { this.SetPropertyValue<System.String>("ObjectType", value); }
        }
        
        /// <summary>
        /// 可用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Activated", value); }
        }
        
        /// <summary>
        /// 创建人Id
        /// </summary>
        [PropertyMapping(FieldName = "CreatorId", DbType = typeof(Int32))]
        public System.Int32 CreatorId
        {
            get { return this.GetPropertyValue<System.Int32>("CreatorId"); }
            set { this.SetPropertyValue<System.Int32>("CreatorId", value); }
        }
        
        /// <summary>
        /// 创建人名称
        /// </summary>
        [PropertyMapping(FieldName = "Creator", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "CreatorId", RightField = "UserId")]
        public System.String Creator
        {
            get { return this.GetPropertyValue<System.String>("Creator"); }
            set { this.SetPropertyValue<System.String>("Creator", value); }
        }
        
        /// <summary>
        /// 创建时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "CreateDate", DbType = typeof(DateTime))]
        public System.DateTime CreateDate
        {
            get { return this.GetPropertyValue<System.DateTime>("CreateDate"); }
            set { this.SetPropertyValue<System.DateTime>("CreateDate", value); }
        }
        
        /// <summary>
        /// 更新人Id
        /// </summary>
        [PropertyMapping(FieldName = "UpdatorId", DbType = typeof(Int32))]
        public System.Int32? UpdatorId
        {
            get { return this.GetPropertyValue<System.Int32?>("UpdatorId"); }
            set { this.SetPropertyValue<System.Int32?>("UpdatorId", value); }
        }
        
        /// <summary>
        /// 更新人名称
        /// </summary>
        [PropertyMapping(FieldName = "Updator", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UpdatorId", RightField = "UserId")]
        public System.String Updator
        {
            get { return this.GetPropertyValue<System.String>("Updator"); }
            set { this.SetPropertyValue<System.String>("Updator", value); }
        }
        
        /// <summary>
        /// 更新时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "UpdateDate", DbType = typeof(DateTime))]
        public System.DateTime? UpdateDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("UpdateDate"); }
            set { this.SetPropertyValue<System.DateTime?>("UpdateDate", value); }
        }
        
        /// <summary>
        /// 数据版本
        /// </summary>
        [PropertyMapping(FieldName = "Version", DbType = typeof(Int32))]
        public System.Int32 Version
        {
            get { return this.GetPropertyValue<System.Int32>("Version"); }
            set { this.SetPropertyValue<System.Int32>("Version", value); }
        }
        
        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Company", ShowField = "CompanyName", LeftField = "CompanyId", RightField = "CompanyId")]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
        }
        
        /// <summary>
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 用户编码
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32))]
        public System.Int32? UserId
        {
            get { return this.GetPropertyValue<System.Int32?>("UserId"); }
            set { this.SetPropertyValue<System.Int32?>("UserId", value); }
        }
        
        /// <summary>
        /// 用户编码名称
        /// </summary>
        [PropertyMapping(FieldName = "UserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserCode", LeftField = "UserId", RightField = "UserId")]
        public System.String UserName
        {
            get { return this.GetPropertyValue<System.String>("UserName"); }
            set { this.SetPropertyValue<System.String>("UserName", value); }
        }

        /// <summary>
        /// 登录账户
        /// </summary>
        [PropertyMapping(FieldName = "Account", DbType = typeof(String))]
        public System.String Account
        {
            get { return this.GetPropertyValue<System.String>("Account"); }
            set { this.SetPropertyValue<System.String>("Account", value); }
        }

        /// <summary>
        /// 工号
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeId", DbType = typeof(String), IsPrimary = true)]
        public System.String EmployeeId
        {
            get { return this.GetPropertyValue<System.String>("EmployeeId"); }
            set { this.SetPropertyValue<System.String>("EmployeeId", value); }
        }
        
        /// <summary>
        /// 姓名
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeName", DbType = typeof(String))]
        public System.String EmployeeName
        {
            get { return this.GetPropertyValue<System.String>("EmployeeName"); }
            set { this.SetPropertyValue<System.String>("EmployeeName", value); }
        }
        
        /// <summary>
        /// 英文名
        /// </summary>
        [PropertyMapping(FieldName = "ForeignName", DbType = typeof(String))]
        public System.String ForeignName
        {
            get { return this.GetPropertyValue<System.String>("ForeignName"); }
            set { this.SetPropertyValue<System.String>("ForeignName", value); }
        }
        
        /// <summary>
        /// 钉钉UserID
        /// </summary>
        [PropertyMapping(FieldName = "DingDingId", DbType = typeof(String))]
        public System.String DingDingId
        {
            get { return this.GetPropertyValue<System.String>("DingDingId"); }
            set { this.SetPropertyValue<System.String>("DingDingId", value); }
        }
        
        /// <summary>
        /// 移动电话1
        /// </summary>
        [PropertyMapping(FieldName = "Mobile1", DbType = typeof(String))]
        public System.String Mobile1
        {
            get { return this.GetPropertyValue<System.String>("Mobile1"); }
            set { this.SetPropertyValue<System.String>("Mobile1", value); }
        }
        
        /// <summary>
        /// 移动电话2
        /// </summary>
        [PropertyMapping(FieldName = "Mobile2", DbType = typeof(String))]
        public System.String Mobile2
        {
            get { return this.GetPropertyValue<System.String>("Mobile2"); }
            set { this.SetPropertyValue<System.String>("Mobile2", value); }
        }
        
        /// <summary>
        /// 微信1
        /// </summary>
        [PropertyMapping(FieldName = "WeChat1", DbType = typeof(String))]
        public System.String WeChat1
        {
            get { return this.GetPropertyValue<System.String>("WeChat1"); }
            set { this.SetPropertyValue<System.String>("WeChat1", value); }
        }
        
        /// <summary>
        /// 微信2
        /// </summary>
        [PropertyMapping(FieldName = "WeChat2", DbType = typeof(String))]
        public System.String WeChat2
        {
            get { return this.GetPropertyValue<System.String>("WeChat2"); }
            set { this.SetPropertyValue<System.String>("WeChat2", value); }
        }
        
        /// <summary>
        /// QQ1
        /// </summary>
        [PropertyMapping(FieldName = "QQ1", DbType = typeof(String))]
        public System.String QQ1
        {
            get { return this.GetPropertyValue<System.String>("QQ1"); }
            set { this.SetPropertyValue<System.String>("QQ1", value); }
        }
        
        /// <summary>
        /// QQ2
        /// </summary>
        [PropertyMapping(FieldName = "QQ2", DbType = typeof(String))]
        public System.String QQ2
        {
            get { return this.GetPropertyValue<System.String>("QQ2"); }
            set { this.SetPropertyValue<System.String>("QQ2", value); }
        }
        
        /// <summary>
        /// 个人邮箱
        /// </summary>
        [PropertyMapping(FieldName = "Email", DbType = typeof(String))]
        public System.String Email
        {
            get { return this.GetPropertyValue<System.String>("Email"); }
            set { this.SetPropertyValue<System.String>("Email", value); }
        }
        
        /// <summary>
        /// 国籍
        /// </summary>
        [PropertyMapping(FieldName = "Country", DbType = typeof(String))]
        public System.String Country
        {
            get { return this.GetPropertyValue<System.String>("Country"); }
            set { this.SetPropertyValue<System.String>("Country", value); }
        }
        
        /// <summary>
        /// 性别
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Sex", DbType = typeof(String))]
        public Enumerator.emSex? Sex
        {
            get { return this.GetPropertyValue<Enumerator.emSex?>("Sex"); }
            set { this.SetPropertyValue<Enumerator.emSex?>("Sex", value); }
        }
        
        /// <summary>
        /// 证件类型
        /// </summary>
        [PropertyMapping(FieldName = "CardType", DbType = typeof(String))]
        public System.String CardType
        {
            get { return this.GetPropertyValue<System.String>("CardType"); }
            set { this.SetPropertyValue<System.String>("CardType", value); }
        }
        
        /// <summary>
        /// 证件号码
        /// </summary>
        [PropertyMapping(FieldName = "IdentityId", DbType = typeof(String))]
        public System.String IdentityId
        {
            get { return this.GetPropertyValue<System.String>("IdentityId"); }
            set { this.SetPropertyValue<System.String>("IdentityId", value); }
        }
        
        /// <summary>
        /// 证件有效期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "CardValidDate", DbType = typeof(DateTime))]
        public System.DateTime? CardValidDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("CardValidDate"); }
            set { this.SetPropertyValue<System.DateTime?>("CardValidDate", value); }
        }
        
        /// <summary>
        /// 证件附件
        /// </summary>
        [PropertyMapping(FieldName = "CardAttachment", DbType = typeof(String))]
        public System.String CardAttachment
        {
            get { return this.GetPropertyValue<System.String>("CardAttachment"); }
            set { this.SetPropertyValue<System.String>("CardAttachment", value); }
        }
        
        /// <summary>
        /// 户口性质
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "RegistStatus", DbType = typeof(String))]
        public Enumerator.emRegistStatus? RegistStatus
        {
            get { return this.GetPropertyValue<Enumerator.emRegistStatus?>("RegistStatus"); }
            set { this.SetPropertyValue<Enumerator.emRegistStatus?>("RegistStatus", value); }
        }
        
        /// <summary>
        /// 户口所在地
        /// </summary>
        [PropertyMapping(FieldName = "RegisterAddress", DbType = typeof(String))]
        public System.String RegisterAddress
        {
            get { return this.GetPropertyValue<System.String>("RegisterAddress"); }
            set { this.SetPropertyValue<System.String>("RegisterAddress", value); }
        }
        
        /// <summary>
        /// 住址
        /// </summary>
        [PropertyMapping(FieldName = "Address", DbType = typeof(String))]
        public System.String Address
        {
            get { return this.GetPropertyValue<System.String>("Address"); }
            set { this.SetPropertyValue<System.String>("Address", value); }
        }
        
        /// <summary>
        /// 出生地
        /// </summary>
        [PropertyMapping(FieldName = "NativePlace", DbType = typeof(String))]
        public System.String NativePlace
        {
            get { return this.GetPropertyValue<System.String>("NativePlace"); }
            set { this.SetPropertyValue<System.String>("NativePlace", value); }
        }
        
        /// <summary>
        /// 生育状况
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ProCreativeStatus", DbType = typeof(String))]
        public Enumerator.emYesOrNo? ProCreativeStatus
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("ProCreativeStatus"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("ProCreativeStatus", value); }
        }
        
        /// <summary>
        /// 出生日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "Birthday", DbType = typeof(DateTime))]
        public System.DateTime? Birthday
        {
            get { return this.GetPropertyValue<System.DateTime?>("Birthday"); }
            set { this.SetPropertyValue<System.DateTime?>("Birthday", value); }
        }
        
        /// <summary>
        /// 年龄
        /// </summary>
        [PropertyMapping(FieldName = "Age", DbType = typeof(Int32))]
        public System.Int32? Age
        {
            get { return this.GetPropertyValue<System.Int32?>("Age"); }
            set { this.SetPropertyValue<System.Int32?>("Age", value); }
        }
        
        /// <summary>
        /// 血型
        /// </summary>
        [PropertyMapping(FieldName = "BloodType", DbType = typeof(String))]
        public System.String BloodType
        {
            get { return this.GetPropertyValue<System.String>("BloodType"); }
            set { this.SetPropertyValue<System.String>("BloodType", value); }
        }
        
        /// <summary>
        /// 民族
        /// </summary>
        [PropertyMapping(FieldName = "Nation", DbType = typeof(String))]
        public System.String Nation
        {
            get { return this.GetPropertyValue<System.String>("Nation"); }
            set { this.SetPropertyValue<System.String>("Nation", value); }
        }

        /// <summary>
        /// 是否私人记账
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PrivateRequest", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo PrivateRequest
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("PrivateRequest"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("PrivateRequest", value); }
        }

        /// <summary>
        /// 是否私人费用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsPrivate", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsPrivate
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsPrivate"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsPrivate", value); }
        }

        /// <summary>
        /// 挂账用户编码
        /// </summary>
        [PropertyMapping(FieldName = "BelongToUserId", DbType = typeof(String))]
        public System.String BelongToUserId
        {
            get { return this.GetPropertyValue<System.String>("BelongToUserId"); }
            set { this.SetPropertyValue<System.String>("BelongToUserId", value); }
        }
        
        /// <summary>
        /// 用户编码名称
        /// </summary>
        [PropertyMapping(FieldName = "BelongToUserName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeName", LeftField = "BelongToUserId", RightField = "EmployeeId")]
        public System.String BelongToUserName
        {
            get { return this.GetPropertyValue<System.String>("BelongToUserName"); }
            set { this.SetPropertyValue<System.String>("BelongToUserName", value); }
        }
        
        /// <summary>
        /// 婚姻状况
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MaritalStatus", DbType = typeof(String))]
        public Enumerator.emMaritalStatus? MaritalStatus
        {
            get { return this.GetPropertyValue<Enumerator.emMaritalStatus?>("MaritalStatus"); }
            set { this.SetPropertyValue<Enumerator.emMaritalStatus?>("MaritalStatus", value); }
        }
        
        /// <summary>
        /// 紧急联系人1
        /// </summary>
        [PropertyMapping(FieldName = "EmergencyContact", DbType = typeof(String))]
        public System.String EmergencyContact
        {
            get { return this.GetPropertyValue<System.String>("EmergencyContact"); }
            set { this.SetPropertyValue<System.String>("EmergencyContact", value); }
        }
        
        /// <summary>
        /// 紧急联系人电话1
        /// </summary>
        [PropertyMapping(FieldName = "EmergencyPhone", DbType = typeof(String))]
        public System.String EmergencyPhone
        {
            get { return this.GetPropertyValue<System.String>("EmergencyPhone"); }
            set { this.SetPropertyValue<System.String>("EmergencyPhone", value); }
        }

        /// <summary>
        /// 紧急联系人2
        /// </summary>
        [PropertyMapping(FieldName = "EmergencyContact2", DbType = typeof(String))]
        public System.String EmergencyContact2
        {
            get { return this.GetPropertyValue<System.String>("EmergencyContact2"); }
            set { this.SetPropertyValue<System.String>("EmergencyContact2", value); }
        }

        /// <summary>
        /// 紧急联系人电话2
        /// </summary>
        [PropertyMapping(FieldName = "EmergencyPhone2", DbType = typeof(String))]
        public System.String EmergencyPhone2
        {
            get { return this.GetPropertyValue<System.String>("EmergencyPhone2"); }
            set { this.SetPropertyValue<System.String>("EmergencyPhone2", value); }
        }

        /// <summary>
        /// 招聘渠道
        /// </summary>
        [PropertyMapping(FieldName = "RecruitChannel", DbType = typeof(String))]
        public System.String RecruitChannel
        {
            get { return this.GetPropertyValue<System.String>("RecruitChannel"); }
            set { this.SetPropertyValue<System.String>("RecruitChannel", value); }
        }
        
        /// <summary>
        /// 政治面貌
        /// </summary>
        [PropertyMapping(FieldName = "PoliticalStatus", DbType = typeof(String))]
        public System.String PoliticalStatus
        {
            get { return this.GetPropertyValue<System.String>("PoliticalStatus"); }
            set { this.SetPropertyValue<System.String>("PoliticalStatus", value); }
        }
        
        /// <summary>
        /// 入党时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "PartyDate", DbType = typeof(DateTime))]
        public System.DateTime? PartyDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("PartyDate"); }
            set { this.SetPropertyValue<System.DateTime?>("PartyDate", value); }
        }
        
        /// <summary>
        /// 存档机构
        /// </summary>
        [PropertyMapping(FieldName = "Archive", DbType = typeof(String))]
        public System.String Archive
        {
            get { return this.GetPropertyValue<System.String>("Archive"); }
            set { this.SetPropertyValue<System.String>("Archive", value); }
        }
        
        /// <summary>
        /// 居住证城市
        /// </summary>
        [PropertyMapping(FieldName = "ResidentCity", DbType = typeof(String))]
        public System.String ResidentCity
        {
            get { return this.GetPropertyValue<System.String>("ResidentCity"); }
            set { this.SetPropertyValue<System.String>("ResidentCity", value); }
        }
        
        /// <summary>
        /// 居住证办理日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "ResidentStartDate", DbType = typeof(DateTime))]
        public System.DateTime? ResidentStartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("ResidentStartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("ResidentStartDate", value); }
        }
        
        /// <summary>
        /// 居住证截止日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "ResidentEndDate", DbType = typeof(DateTime))]
        public System.DateTime? ResidentEndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("ResidentEndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("ResidentEndDate", value); }
        }
        
        /// <summary>
        /// 有无违法乱纪行为
        /// </summary>
        [PropertyMapping(FieldName = "Illegality", DbType = typeof(String))]
        public System.String Illegality
        {
            get { return this.GetPropertyValue<System.String>("Illegality"); }
            set { this.SetPropertyValue<System.String>("Illegality", value); }
        }
        
        /// <summary>
        /// 有无重大病史
        /// </summary>
        [PropertyMapping(FieldName = "Hisstory", DbType = typeof(String))]
        public System.String Hisstory
        {
            get { return this.GetPropertyValue<System.String>("Hisstory"); }
            set { this.SetPropertyValue<System.String>("Hisstory", value); }
        }
        
        /// <summary>
        /// 是否残疾烈属孤老
        /// </summary>
        [PropertyMapping(FieldName = "SpecialBody", DbType = typeof(String))]
        public System.String SpecialBody
        {
            get { return this.GetPropertyValue<System.String>("SpecialBody"); }
            set { this.SetPropertyValue<System.String>("SpecialBody", value); }
        }
        
        /// <summary>
        /// 残疾烈属孤老证附件
        /// </summary>
        [PropertyMapping(FieldName = "SpecialBodyAttachment", DbType = typeof(String))]
        public System.String SpecialBodyAttachment
        {
            get { return this.GetPropertyValue<System.String>("SpecialBodyAttachment"); }
            set { this.SetPropertyValue<System.String>("SpecialBodyAttachment", value); }
        }
        
        /// <summary>
        /// 职位申请表
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isJobTable", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isJobTable
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isJobTable"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isJobTable", value); }
        }
        
        /// <summary>
        /// 职位申请表附件
        /// </summary>
        [PropertyMapping(FieldName = "JobTitleAttachment", DbType = typeof(String))]
        public System.String JobTitleAttachment
        {
            get { return this.GetPropertyValue<System.String>("JobTitleAttachment"); }
            set { this.SetPropertyValue<System.String>("JobTitleAttachment", value); }
        }
        
        /// <summary>
        /// 转正表
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isRecruit", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo isRecruit
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("isRecruit"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("isRecruit", value); }
        }
        
        /// <summary>
        /// 转正表附件
        /// </summary>
        [PropertyMapping(FieldName = "RecruitAttachment", DbType = typeof(String))]
        public System.String RecruitAttachment
        {
            get { return this.GetPropertyValue<System.String>("RecruitAttachment"); }
            set { this.SetPropertyValue<System.String>("RecruitAttachment", value); }
        }
        
        /// <summary>
        /// 背景调查表
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isCheck", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isCheck
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isCheck"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isCheck", value); }
        }
        
        /// <summary>
        /// 背景调查表附件
        /// </summary>
        [PropertyMapping(FieldName = "CheckAttachment", DbType = typeof(String))]
        public System.String CheckAttachment
        {
            get { return this.GetPropertyValue<System.String>("CheckAttachment"); }
            set { this.SetPropertyValue<System.String>("CheckAttachment", value); }
        }
        
        /// <summary>
        /// 保密协议
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isSecrecy", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isSecrecy
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isSecrecy"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isSecrecy", value); }
        }
        
        /// <summary>
        /// 保密协议附件
        /// </summary>
        [PropertyMapping(FieldName = "SecrecyAttachment", DbType = typeof(String))]
        public System.String SecrecyAttachment
        {
            get { return this.GetPropertyValue<System.String>("SecrecyAttachment"); }
            set { this.SetPropertyValue<System.String>("SecrecyAttachment", value); }
        }
        
        /// <summary>
        /// 员工资料表
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isData", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isData
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isData"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isData", value); }
        }
        
        /// <summary>
        /// 员工资料表附件
        /// </summary>
        [PropertyMapping(FieldName = "DataAttachment", DbType = typeof(String))]
        public System.String DataAttachment
        {
            get { return this.GetPropertyValue<System.String>("DataAttachment"); }
            set { this.SetPropertyValue<System.String>("DataAttachment", value); }
        }
        
        /// <summary>
        /// 体检证明
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isPhysical", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isPhysical
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isPhysical"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isPhysical", value); }
        }
        
        /// <summary>
        /// 体检证明附件
        /// </summary>
        [PropertyMapping(FieldName = "PhysicalAttachment", DbType = typeof(String))]
        public System.String PhysicalAttachment
        {
            get { return this.GetPropertyValue<System.String>("PhysicalAttachment"); }
            set { this.SetPropertyValue<System.String>("PhysicalAttachment", value); }
        }
        
        /// <summary>
        /// 员工状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "EmployeeStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emEmployeeStatus EmployeeStatus
        {
            get { return this.GetPropertyValue<Enumerator.emEmployeeStatus>("EmployeeStatus"); }
            set { this.SetPropertyValue<Enumerator.emEmployeeStatus>("EmployeeStatus", value); }
        }
        
        /// <summary>
        /// 入职日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime))]
        public System.DateTime? StartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartDate", value); }
        }
        
        /// <summary>
        /// 离职日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "TermDate", DbType = typeof(DateTime))]
        public System.DateTime? TermDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("TermDate"); }
            set { this.SetPropertyValue<System.DateTime?>("TermDate", value); }
        }
        
        /// <summary>
        /// 离职原因
        /// </summary>
        [PropertyMapping(FieldName = "TermReason", DbType = typeof(String))]
        public System.String TermReason
        {
            get { return this.GetPropertyValue<System.String>("TermReason"); }
            set { this.SetPropertyValue<System.String>("TermReason", value); }
        }
        
        /// <summary>
        /// 试用周期
        /// </summary>
        [PropertyMapping(FieldName = "TrialPeriod", DbType = typeof(String))]
        public System.String TrialPeriod
        {
            get { return this.GetPropertyValue<System.String>("TrialPeriod"); }
            set { this.SetPropertyValue<System.String>("TrialPeriod", value); }
        }
        
        /// <summary>
        /// 转证日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "OfficalStartDate", DbType = typeof(DateTime))]
        public System.DateTime? OfficalStartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("OfficalStartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("OfficalStartDate", value); }
        }
        
        /// <summary>
        /// 角色/岗位
        /// </summary>
        [PropertyMapping(FieldName = "RoleId", DbType = typeof(String))]
        public System.String RoleId
        {
            get { return this.GetPropertyValue<System.String>("RoleId"); }
            set { this.SetPropertyValue<System.String>("RoleId", value); }
        }
        
        /// <summary>
        /// 岗位
        /// </summary>
        [PropertyMapping(FieldName = "JobTitle", DbType = typeof(String), IsLink = true, LinkTable = "Role", ShowField = "Name", LeftField = "RoleId", RightField = "Code")]
        public System.String JobTitle
        {
            get { return this.GetPropertyValue<System.String>("JobTitle"); }
            set { this.SetPropertyValue<System.String>("JobTitle", value); }
        }
        
        /// <summary>
        /// 岗位(手填)
        /// </summary>
        [PropertyMapping(FieldName = "WriteJobTitle", DbType = typeof(String))]
        public System.String WriteJobTitle
        {
            get { return this.GetPropertyValue<System.String>("WriteJobTitle"); }
            set { this.SetPropertyValue<System.String>("WriteJobTitle", value); }
        }
        
        /// <summary>
        /// 工作邮箱
        /// </summary>
        [PropertyMapping(FieldName = "OfficeEmail", DbType = typeof(String))]
        public System.String OfficeEmail
        {
            get { return this.GetPropertyValue<System.String>("OfficeEmail"); }
            set { this.SetPropertyValue<System.String>("OfficeEmail", value); }
        }
        
        /// <summary>
        /// 固定电话
        /// </summary>
        [PropertyMapping(FieldName = "Phone", DbType = typeof(String))]
        public System.String Phone
        {
            get { return this.GetPropertyValue<System.String>("Phone"); }
            set { this.SetPropertyValue<System.String>("Phone", value); }
        }
        
        /// <summary>
        /// 聘用形式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "EmployType", DbType = typeof(String))]
        public Enumerator.emEmployType? EmployType
        {
            get { return this.GetPropertyValue<Enumerator.emEmployType?>("EmployType"); }
            set { this.SetPropertyValue<Enumerator.emEmployType?>("EmployType", value); }
        }
        
        /// <summary>
        /// 司龄
        /// </summary>
        [PropertyMapping(FieldName = "ComapnyAge", DbType = typeof(Decimal))]
        public System.Decimal ComapnyAge
        {
            get { return this.GetPropertyValue<System.Decimal>("ComapnyAge"); }
            set { this.SetPropertyValue<System.Decimal>("ComapnyAge", value); }
        }
        
        /// <summary>
        /// 办公地点
        /// </summary>
        [PropertyMapping(FieldName = "OfficeLocation", DbType = typeof(String))]
        public System.String OfficeLocation
        {
            get { return this.GetPropertyValue<System.String>("OfficeLocation"); }
            set { this.SetPropertyValue<System.String>("OfficeLocation", value); }
        }
        
        /// <summary>
        /// 工龄
        /// </summary>
        [PropertyMapping(FieldName = "WorkingAge", DbType = typeof(Int32))]
        public System.Int32? WorkingAge
        {
            get { return this.GetPropertyValue<System.Int32?>("WorkingAge"); }
            set { this.SetPropertyValue<System.Int32?>("WorkingAge", value); }
        }

        /// <summary>
        /// 工作地
        /// </summary>
        [PropertyMapping(FieldName = "WorkLocation", DbType = typeof(String))]
        public System.String WorkLocation
        {
            get { return this.GetPropertyValue<System.String>("WorkLocation"); }
            set { this.SetPropertyValue<System.String>("WorkLocation", value); }
        }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String))]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ACName", LeftField = "InvCompanyId", RightField = "ACCode")]
        public System.String InvCompanyName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyName", value); }
        }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String))]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "OrganizationCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
        }
        
        /// <summary>
        /// 首次参加工作时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstWorkTime", DbType = typeof(DateTime))]
        public System.DateTime? FirstWorkTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstWorkTime"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstWorkTime", value); }
        }
        
        /// <summary>
        /// 汇报对象
        /// </summary>
        [PropertyMapping(FieldName = "SuperiorId", DbType = typeof(String))]
        public System.String SuperiorId
        {
            get { return this.GetPropertyValue<System.String>("SuperiorId"); }
            set { this.SetPropertyValue<System.String>("SuperiorId", value); }
        }
        
        /// <summary>
        /// 汇报对象
        /// </summary>
        [PropertyMapping(FieldName = "SuperiorName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeName", LeftField = "SuperiorId", RightField = "EmployeeId")]
        public System.String SuperiorName
        {
            get { return this.GetPropertyValue<System.String>("SuperiorName"); }
            set { this.SetPropertyValue<System.String>("SuperiorName", value); }
        }
        
        /// <summary>
        /// 开户行
        /// </summary>
        [PropertyMapping(FieldName = "BankName", DbType = typeof(String))]
        public System.String BankName
        {
            get { return this.GetPropertyValue<System.String>("BankName"); }
            set { this.SetPropertyValue<System.String>("BankName", value); }
        }
        
        /// <summary>
        /// 卡号
        /// </summary>
        [PropertyMapping(FieldName = "BankCard", DbType = typeof(String))]
        public System.String BankCard
        {
            get { return this.GetPropertyValue<System.String>("BankCard"); }
            set { this.SetPropertyValue<System.String>("BankCard", value); }
        }
        
        /// <summary>
        /// 银行卡附件
        /// </summary>
        [PropertyMapping(FieldName = "BankCardAttachment", DbType = typeof(String))]
        public System.String BankCardAttachment
        {
            get { return this.GetPropertyValue<System.String>("BankCardAttachment"); }
            set { this.SetPropertyValue<System.String>("BankCardAttachment", value); }
        }
        
        /// <summary>
        /// UI状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public Enumerator.emUIStatus UIStatus
        {
            get
            {
                var uistatus = Enumerator.emUIStatus.Original;
                switch ((this as IBusinessObjectStatus).Status)
                {
                    case emBusinessObjectStatus.Original:
                        uistatus = Enumerator.emUIStatus.Original;
                        break;
                    case emBusinessObjectStatus.New:
                        uistatus = Enumerator.emUIStatus.New;
                        break;
                    case emBusinessObjectStatus.Update:
                        uistatus = Enumerator.emUIStatus.Modify;
                        break;
                    case emBusinessObjectStatus.Delete:
                        uistatus = Enumerator.emUIStatus.Delete;
                        break;
                }
                return uistatus;
            }
            set
            {
                switch (value)
                {
                    case Enumerator.emUIStatus.New:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.New;
                        break;
                    case Enumerator.emUIStatus.Delete:
                        (this as IBusinessObjectBase).Delete();
                        break;
                    case Enumerator.emUIStatus.Modify:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                        break;
                    case Enumerator.emUIStatus.Original:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Original;
                        break;
                }
            }
        }
        #endregion
        #region Collection
        
        /// <summary>
        /// 教育经历集合
        /// </summary>
        private IEmployeeEduLines _EmployeeEduLines;
        /// <summary>
        /// 教育经历集合
        /// </summary>
        public IEmployeeEduLines EmployeeEduLines { get { return _EmployeeEduLines; } }
        
        /// <summary>
        /// 工作经历集合
        /// </summary>
        private IEmployeeWorkingLines _EmployeeWorkingLines;
        /// <summary>
        /// 工作经历集合
        /// </summary>
        public IEmployeeWorkingLines EmployeeWorkingLines { get { return _EmployeeWorkingLines; } }
        
        /// <summary>
        /// 薪资情况集合
        /// </summary>
        private IEmployeeSalarys _EmployeeSalarys;
        /// <summary>
        /// 薪资情况集合
        /// </summary>
        public IEmployeeSalarys EmployeeSalarys { get { return _EmployeeSalarys; } }
        
        /// <summary>
        /// 薪资变动日志集合
        /// </summary>
        private IEmployeeSalaryChangeLogs _EmployeeSalaryChangeLogs;
        /// <summary>
        /// 薪资变动日志集合
        /// </summary>
        public IEmployeeSalaryChangeLogs EmployeeSalaryChangeLogs { get { return _EmployeeSalaryChangeLogs; } }
        
        #endregion
        /// <summary>
        /// 员工主数据构造函数
        /// </summary>
        public Employee()
        {
            
            _EmployeeEduLines = new EmployeeEduLines(this);            
            base.SetPropertyValue<IEmployeeEduLines>("EmployeeEduLines", _EmployeeEduLines);
            
            _EmployeeWorkingLines = new EmployeeWorkingLines(this);            
            base.SetPropertyValue<IEmployeeWorkingLines>("EmployeeWorkingLines", _EmployeeWorkingLines);
            
            _EmployeeSalarys = new EmployeeSalarys(this);            
            base.SetPropertyValue<IEmployeeSalarys>("EmployeeSalarys", _EmployeeSalarys);
            
            _EmployeeSalaryChangeLogs = new EmployeeSalaryChangeLogs(this);            
            base.SetPropertyValue<IEmployeeSalaryChangeLogs>("EmployeeSalaryChangeLogs", _EmployeeSalaryChangeLogs);
            
            this.ObjectType = "Employee";
        }
    }
}
