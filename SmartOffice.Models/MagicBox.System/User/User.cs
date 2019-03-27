using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;
using static MagicBox.MagicBoxEnumerator;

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

        ///// <summary>
        ///// 创建人名称
        ///// </summary>
        //[PropertyMapping(FieldName = "Creator", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "CreatorId", RightField = "UserId")]
        //public System.String Creator
        //{
        //    get { return this.GetPropertyValue<System.String>("Creator"); }
        //    set { this.SetPropertyValue<System.String>("Creator", value); }
        //}
        /// <summary>
        /// 创建时间
        /// </summary>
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
        [PropertyMapping(FieldName = "Organization", DbType = typeof(String))]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }

        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "Organization", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
        }

        /// <summary>
        /// 超级用户
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "SuperUser", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo SuperUser
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("SuperUser"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("SuperUser", value); }
        }

        /// <summary>
        /// 公司编码
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }

        /// <summary>
        /// 公司名称
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Company", ShowField = "CompanyName", LeftField = "CompanyId", RightField = "CompanyId")]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
        }

        /// <summary>
        /// 性别
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Sex", DbType = typeof(String), DefaultValue = "M")]
        public MagicBoxEnumerator.emManOrWoman Sex
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emManOrWoman>("Sex"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emManOrWoman>("Sex", value); }
        }

        /// <summary>
        /// 角色
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "RoleType", DbType = typeof(String), DefaultValue = "Ordinary")]
        public RoleType RoleType
        {
            get { return this.GetPropertyValue<RoleType>("RoleType"); }
            set { this.SetPropertyValue<RoleType>("RoleType", value); }
        }

        /// <summary>
        /// 电话
        /// </summary>
        [PropertyMapping(FieldName = "Tel1", DbType = typeof(String))]
        public System.String Tel1
        {
            get { return this.GetPropertyValue<System.String>("Tel1"); }
            set { this.SetPropertyValue<System.String>("Tel1", value); }
        }

        /// <summary>
        /// 电话
        /// </summary>
        [PropertyMapping(FieldName = "Tel2", DbType = typeof(String))]
        public System.String Tel2
        {
            get { return this.GetPropertyValue<System.String>("Tel2"); }
            set { this.SetPropertyValue<System.String>("Tel2", value); }
        }

        /// <summary>
        /// 生日
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "Birthday", DbType = typeof(DateTime))]
        public System.DateTime? Birthday
        {
            get { return this.GetPropertyValue<System.DateTime?>("Birthday"); }
            set { this.SetPropertyValue<System.DateTime?>("Birthday", value); }
        }

        /// <summary>
        /// 地区选择索引
        /// </summary>
        [PropertyMapping(FieldName = "AreaIndex", DbType = typeof(String))]
        public System.String AreaIndex
        {
            get { return this.GetPropertyValue<System.String>("AreaIndex"); }
            set { this.SetPropertyValue<System.String>("AreaIndex", value); }
        }

        /// <summary>
        /// 省代码
        /// </summary>
        [PropertyMapping(FieldName = "ProvinceCode", DbType = typeof(String))]
        public System.String ProvinceCode
        {
            get { return this.GetPropertyValue<System.String>("ProvinceCode"); }
            set { this.SetPropertyValue<System.String>("ProvinceCode", value); }
        }

        /// <summary>
        /// 省名称
        /// </summary>
        [PropertyMapping(FieldName = "Province", DbType = typeof(String))]
        public System.String Province
        {
            get { return this.GetPropertyValue<System.String>("Province"); }
            set { this.SetPropertyValue<System.String>("Province", value); }
        }

        /// <summary>
        /// 地市代码
        /// </summary>
        [PropertyMapping(FieldName = "CityCode", DbType = typeof(String))]
        public System.String CityCode
        {
            get { return this.GetPropertyValue<System.String>("CityCode"); }
            set { this.SetPropertyValue<System.String>("CityCode", value); }
        }

        /// <summary>
        /// 地市名称
        /// </summary>
        [PropertyMapping(FieldName = "City", DbType = typeof(String))]
        public System.String City
        {
            get { return this.GetPropertyValue<System.String>("City"); }
            set { this.SetPropertyValue<System.String>("City", value); }
        }

        /// <summary>
        /// 区县代码
        /// </summary>
        [PropertyMapping(FieldName = "DistrictCode", DbType = typeof(String))]
        public System.String DistrictCode
        {
            get { return this.GetPropertyValue<System.String>("DistrictCode"); }
            set { this.SetPropertyValue<System.String>("DistrictCode", value); }
        }

        /// <summary>
        /// 区县名称
        /// </summary>
        [PropertyMapping(FieldName = "District", DbType = typeof(String))]
        public System.String District
        {
            get { return this.GetPropertyValue<System.String>("District"); }
            set { this.SetPropertyValue<System.String>("District", value); }
        }

        /// <summary>
        /// 地址
        /// </summary>
        [PropertyMapping(FieldName = "Address", DbType = typeof(String))]
        public System.String Address
        {
            get { return this.GetPropertyValue<System.String>("Address"); }
            set { this.SetPropertyValue<System.String>("Address", value); }
        }

        /// <summary>
        /// 邮箱
        /// </summary>
        [PropertyMapping(FieldName = "eMail", DbType = typeof(String))]
        public System.String eMail
        {
            get { return this.GetPropertyValue<System.String>("eMail"); }
            set { this.SetPropertyValue<System.String>("eMail", value); }
        }

        /// <summary>
        /// 头像
        /// </summary>
        [PropertyMapping(FieldName = "ProfilePhoto", DbType = typeof(String))]
        public System.String ProfilePhoto
        {
            get { return this.GetPropertyValue<System.String>("ProfilePhoto"); }
            set { this.SetPropertyValue<System.String>("ProfilePhoto", value); }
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
