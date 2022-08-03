using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 用户
    /// </summary>
    public class User : BusinessObjectBase, IUser
    {
        /// <summary>
        /// 用户
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "User")]
        public override string TableName
        {
            get { return "User"; }
        }
        #region properties
        
        /// <summary>
        /// 用户ID
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32), IsPrimary = true)]
        public System.Int32 UserId
        {
            get { return this.GetPropertyValue<System.Int32>("UserId"); }
            set { this.SetPropertyValue<System.Int32>("UserId", value); }
        }
        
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
        public MagicBoxEnumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated", value); }
        }
        
        /// <summary>
        /// 创建人
        /// </summary>
        [PropertyMapping(FieldName = "CreatorId", DbType = typeof(Int32))]
        public System.Int32 CreatorId
        {
            get { return this.GetPropertyValue<System.Int32>("CreatorId"); }
            set { this.SetPropertyValue<System.Int32>("CreatorId", value); }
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
        /// 更新人
        /// </summary>
        [PropertyMapping(FieldName = "UpdatorId", DbType = typeof(Int32))]
        public System.Int32? UpdatorId
        {
            get { return this.GetPropertyValue<System.Int32?>("UpdatorId"); }
            set { this.SetPropertyValue<System.Int32?>("UpdatorId", value); }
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
        [PropertyMapping(FieldName = "UserCode", DbType = typeof(String))]
        public System.String UserCode
        {
            get { return this.GetPropertyValue<System.String>("UserCode"); }
            set { this.SetPropertyValue<System.String>("UserCode", value); }
        }
        
        /// <summary>
        /// 用户名
        /// </summary>
        [PropertyMapping(FieldName = "UserName", DbType = typeof(String))]
        public System.String UserName
        {
            get { return this.GetPropertyValue<System.String>("UserName"); }
            set { this.SetPropertyValue<System.String>("UserName", value); }
        }
        
        /// <summary>
        /// 密码
        /// </summary>
        [PropertyMapping(FieldName = "Password", DbType = typeof(String))]
        public System.String Password
        {
            get { return this.GetPropertyValue<System.String>("Password"); }
            set { this.SetPropertyValue<System.String>("Password", value); }
        }
        
        /// <summary>
        /// 微信ID
        /// </summary>
        [PropertyMapping(FieldName = "WechatOpenID", DbType = typeof(String))]
        public System.String WechatOpenID
        {
            get { return this.GetPropertyValue<System.String>("WechatOpenID"); }
            set { this.SetPropertyValue<System.String>("WechatOpenID", value); }
        }
        
        /// <summary>
        /// 微信小程序ID
        /// </summary>
        [PropertyMapping(FieldName = "WechatOpenID_MP", DbType = typeof(String))]
        public System.String WechatOpenID_MP
        {
            get { return this.GetPropertyValue<System.String>("WechatOpenID_MP"); }
            set { this.SetPropertyValue<System.String>("WechatOpenID_MP", value); }
        }
        
        /// <summary>
        /// 组织机构
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String))]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 组织机构名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,OrganizationCode", RightField = "CompanyId,Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
        }
        
        /// <summary>
        /// 用户类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "UserType", DbType = typeof(String))]
        public MagicBoxEnumerator.emUserType UserType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emUserType>("UserType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emUserType>("UserType", value); }
        }

        /// <summary>
        /// 是否首席财务官/总监
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsCFO", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsCFO
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsCFO"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsCFO", value); }
        }

        /// <summary>
        /// 是否财务经理/主管
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsFinanceManager", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsFinanceManager
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsFinanceManager"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsFinanceManager", value); }
        }

        /// <summary>
        /// 是否财务人员
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsFinance", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsFinance
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsFinance"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsFinance", value); }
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
        /// 头像
        /// </summary>
        [PropertyMapping(FieldName = "Avatar", DbType = typeof(String))]
        public System.String Avatar
        {
            get { return this.GetPropertyValue<System.String>("Avatar"); }
            set { this.SetPropertyValue<System.String>("Avatar", value); }
        }
        
        /// <summary>
        /// UI状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public MagicBoxEnumerator.emUIStatus UIStatus
        {
            get
            {
                var uistatus = MagicBoxEnumerator.emUIStatus.Original;
                switch ((this as IBusinessObjectStatus).Status)
                {
                    case emBusinessObjectStatus.Original:
                        uistatus = MagicBoxEnumerator.emUIStatus.Original;
                        break;
                    case emBusinessObjectStatus.New:
                        uistatus = MagicBoxEnumerator.emUIStatus.New;
                        break;
                    case emBusinessObjectStatus.Update:
                        uistatus = MagicBoxEnumerator.emUIStatus.Modify;
                        break;
                    case emBusinessObjectStatus.Delete:
                        uistatus = MagicBoxEnumerator.emUIStatus.Delete;
                        break;
                }
                return uistatus;
            }
            set
            {
                switch (value)
                {
                    case MagicBoxEnumerator.emUIStatus.New:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.New;
                        break;
                    case MagicBoxEnumerator.emUIStatus.Delete:
                        (this as IBusinessObjectBase).Delete();
                        break;
                    case MagicBoxEnumerator.emUIStatus.Modify:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                        break;
                    case MagicBoxEnumerator.emUIStatus.Original:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Original;
                        break;
                }
            }
        }
        #endregion
        #region Collection
        
        #endregion
        /// <summary>
        /// 用户构造函数
        /// </summary>
        public User()
        {
            
            this.ObjectType = "User";
        }
    }
}
