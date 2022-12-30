using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 联系人
    /// </summary>
    public class Contact : BusinessObjectBase, IContact
    {
        /// <summary>
        /// 联系人
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Contact")]
        public override string TableName
        {
            get { return "Contact"; }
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
        /// 已使用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Used", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Used
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Used"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Used", value); }
        }
        
        /// <summary>
        /// 负责人/负责团队
        /// </summary>
        [PropertyMapping(FieldName = "OwnerId", DbType = typeof(Int32))]
        public System.Int32? OwnerId
        {
            get { return this.GetPropertyValue<System.Int32?>("OwnerId"); }
            set { this.SetPropertyValue<System.Int32?>("OwnerId", value); }
        }
        
        /// <summary>
        /// 负责人/负责团队名称
        /// </summary>
        [PropertyMapping(FieldName = "Owner", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "OwnerId", RightField = "UserId")]
        public System.String Owner
        {
            get { return this.GetPropertyValue<System.String>("Owner"); }
            set { this.SetPropertyValue<System.String>("Owner", value); }
        }
        
        /// <summary>
        /// 指派时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AssignDate", DbType = typeof(DateTime))]
        public System.DateTime? AssignDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AssignDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AssignDate", value); }
        }
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "ContactCode", DbType = typeof(String), IsPrimary = true, IsAutoCode = true)]
        public System.String ContactCode
        {
            get { return this.GetPropertyValue<System.String>("ContactCode"); }
            set { this.SetPropertyValue<System.String>("ContactCode", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "ContactName", DbType = typeof(String))]
        public System.String ContactName
        {
            get { return this.GetPropertyValue<System.String>("ContactName"); }
            set { this.SetPropertyValue<System.String>("ContactName", value); }
        }
        
        /// <summary>
        /// 英文名
        /// </summary>
        [PropertyMapping(FieldName = "Foreign", DbType = typeof(String))]
        public System.String Foreign
        {
            get { return this.GetPropertyValue<System.String>("Foreign"); }
            set { this.SetPropertyValue<System.String>("Foreign", value); }
        }
        
        /// <summary>
        /// 称谓
        /// </summary>
        [PropertyMapping(FieldName = "ByName", DbType = typeof(String))]
        public System.String ByName
        {
            get { return this.GetPropertyValue<System.String>("ByName"); }
            set { this.SetPropertyValue<System.String>("ByName", value); }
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
        /// 信息来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceCode", DbType = typeof(String))]
        public System.String SourceCode
        {
            get { return this.GetPropertyValue<System.String>("SourceCode"); }
            set { this.SetPropertyValue<System.String>("SourceCode", value); }
        }
        
        /// <summary>
        /// 信息来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceName", DbType = typeof(String), IsLink = true, LinkTable = "Source", ShowField = "Name", LeftField = "SourceCode", RightField = "Code")]
        public System.String SourceName
        {
            get { return this.GetPropertyValue<System.String>("SourceName"); }
            set { this.SetPropertyValue<System.String>("SourceName", value); }
        }
        
        /// <summary>
        /// 客户编码
        /// </summary>
        [PropertyMapping(FieldName = "CustCode", DbType = typeof(String))]
        public System.String CustCode
        {
            get { return this.GetPropertyValue<System.String>("CustCode"); }
            set { this.SetPropertyValue<System.String>("CustCode", value); }
        }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        [PropertyMapping(FieldName = "CustName", DbType = typeof(String), IsLink = true, LinkTable = "Customer", ShowField = "CustName", LeftField = "CustCode", RightField = "CustCode")]
        public System.String CustName
        {
            get { return this.GetPropertyValue<System.String>("CustName"); }
            set { this.SetPropertyValue<System.String>("CustName", value); }
        }
        
        /// <summary>
        /// 部门
        /// </summary>
        [PropertyMapping(FieldName = "Department", DbType = typeof(String))]
        public System.String Department
        {
            get { return this.GetPropertyValue<System.String>("Department"); }
            set { this.SetPropertyValue<System.String>("Department", value); }
        }
        
        /// <summary>
        /// 职位
        /// </summary>
        [PropertyMapping(FieldName = "JobTitle", DbType = typeof(String))]
        public System.String JobTitle
        {
            get { return this.GetPropertyValue<System.String>("JobTitle"); }
            set { this.SetPropertyValue<System.String>("JobTitle", value); }
        }
        
        /// <summary>
        /// 头衔
        /// </summary>
        [PropertyMapping(FieldName = "Title", DbType = typeof(String))]
        public System.String Title
        {
            get { return this.GetPropertyValue<System.String>("Title"); }
            set { this.SetPropertyValue<System.String>("Title", value); }
        }
        
        /// <summary>
        /// 电话1
        /// </summary>
        [PropertyMapping(FieldName = "Phone1", DbType = typeof(String))]
        public System.String Phone1
        {
            get { return this.GetPropertyValue<System.String>("Phone1"); }
            set { this.SetPropertyValue<System.String>("Phone1", value); }
        }
        
        /// <summary>
        /// 电话2
        /// </summary>
        [PropertyMapping(FieldName = "Phone2", DbType = typeof(String))]
        public System.String Phone2
        {
            get { return this.GetPropertyValue<System.String>("Phone2"); }
            set { this.SetPropertyValue<System.String>("Phone2", value); }
        }
        
        /// <summary>
        /// 传真
        /// </summary>
        [PropertyMapping(FieldName = "Fax", DbType = typeof(String))]
        public System.String Fax
        {
            get { return this.GetPropertyValue<System.String>("Fax"); }
            set { this.SetPropertyValue<System.String>("Fax", value); }
        }
        
        /// <summary>
        /// 企业邮箱
        /// </summary>
        [PropertyMapping(FieldName = "Email1", DbType = typeof(String))]
        public System.String Email1
        {
            get { return this.GetPropertyValue<System.String>("Email1"); }
            set { this.SetPropertyValue<System.String>("Email1", value); }
        }
        
        /// <summary>
        /// 个人邮箱
        /// </summary>
        [PropertyMapping(FieldName = "Email2", DbType = typeof(String))]
        public System.String Email2
        {
            get { return this.GetPropertyValue<System.String>("Email2"); }
            set { this.SetPropertyValue<System.String>("Email2", value); }
        }
        
        /// <summary>
        /// IM1
        /// </summary>
        [PropertyMapping(FieldName = "IM1", DbType = typeof(String))]
        public System.String IM1
        {
            get { return this.GetPropertyValue<System.String>("IM1"); }
            set { this.SetPropertyValue<System.String>("IM1", value); }
        }
        
        /// <summary>
        /// IM2
        /// </summary>
        [PropertyMapping(FieldName = "IM2", DbType = typeof(String))]
        public System.String IM2
        {
            get { return this.GetPropertyValue<System.String>("IM2"); }
            set { this.SetPropertyValue<System.String>("IM2", value); }
        }
        
        /// <summary>
        /// IM3
        /// </summary>
        [PropertyMapping(FieldName = "IM3", DbType = typeof(String))]
        public System.String IM3
        {
            get { return this.GetPropertyValue<System.String>("IM3"); }
            set { this.SetPropertyValue<System.String>("IM3", value); }
        }
        
        /// <summary>
        /// 地址1
        /// </summary>
        [PropertyMapping(FieldName = "Address1", DbType = typeof(String))]
        public System.String Address1
        {
            get { return this.GetPropertyValue<System.String>("Address1"); }
            set { this.SetPropertyValue<System.String>("Address1", value); }
        }
        
        /// <summary>
        /// 地址2
        /// </summary>
        [PropertyMapping(FieldName = "Address2", DbType = typeof(String))]
        public System.String Address2
        {
            get { return this.GetPropertyValue<System.String>("Address2"); }
            set { this.SetPropertyValue<System.String>("Address2", value); }
        }
        
        /// <summary>
        /// 爱好
        /// </summary>
        [PropertyMapping(FieldName = "Hobbies", DbType = typeof(String))]
        public System.String Hobbies
        {
            get { return this.GetPropertyValue<System.String>("Hobbies"); }
            set { this.SetPropertyValue<System.String>("Hobbies", value); }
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
        
        #endregion
        /// <summary>
        /// 联系人构造函数
        /// </summary>
        public Contact()
        {
            
            this.ObjectType = "Contact";
        }
    }
}
