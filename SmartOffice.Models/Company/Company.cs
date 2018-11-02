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
    /// 公司
    /// </summary>
    public class Company : BusinessObjectBase, ICompany
    {
        /// <summary>
        /// 公司
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Company")]
        public override string TableName
        {
            get { return "Company"; }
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
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsPrimary = true)]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String))]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
        }
        
        /// <summary>
        /// 简称
        /// </summary>
        [PropertyMapping(FieldName = "ShortName", DbType = typeof(String))]
        public System.String ShortName
        {
            get { return this.GetPropertyValue<System.String>("ShortName"); }
            set { this.SetPropertyValue<System.String>("ShortName", value); }
        }
        
        /// <summary>
        /// 公司注册日期
        /// </summary>
        [PropertyMapping(FieldName = "RegiesterDate", DbType = typeof(String))]
        public System.String RegiesterDate
        {
            get { return this.GetPropertyValue<System.String>("RegiesterDate"); }
            set { this.SetPropertyValue<System.String>("RegiesterDate", value); }
        }
        
        /// <summary>
        /// 公司法人
        /// </summary>
        [PropertyMapping(FieldName = "Corporation", DbType = typeof(String))]
        public System.String Corporation
        {
            get { return this.GetPropertyValue<System.String>("Corporation"); }
            set { this.SetPropertyValue<System.String>("Corporation", value); }
        }
        
        /// <summary>
        /// 公司概述
        /// </summary>
        [PropertyMapping(FieldName = "Summary", DbType = typeof(String))]
        public System.String Summary
        {
            get { return this.GetPropertyValue<System.String>("Summary"); }
            set { this.SetPropertyValue<System.String>("Summary", value); }
        }
        
        #endregion
        #region Collection
        
        #endregion
        /// <summary>
        /// 公司构造函数
        /// </summary>
        public Company()
        {
            
            this.ObjectType = "Company";
        }
    }
}
