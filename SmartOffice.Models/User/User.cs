using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core.BusinessObject.Base;
using MagicBox.Core.BusinessObject.Mapping;

namespace SmartOffice.Models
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
        public Enumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Activated", value); }
        }
        
        /// <summary>
        /// 创建人
        /// </summary>
        [PropertyMapping(FieldName = "Creator", DbType = typeof(Int32))]
        public System.Int32 Creator
        {
            get { return this.GetPropertyValue<System.Int32>("Creator"); }
            set { this.SetPropertyValue<System.Int32>("Creator", value); }
        }
        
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
        [PropertyMapping(FieldName = "Updator", DbType = typeof(Int32))]
        public System.Int32? Updator
        {
            get { return this.GetPropertyValue<System.Int32?>("Updator"); }
            set { this.SetPropertyValue<System.Int32?>("Updator", value); }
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
        /// 超级用户
        /// </summary>
        [PropertyMapping(FieldName = "SuperUser", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo SuperUser
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("SuperUser"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("SuperUser", value); }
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
