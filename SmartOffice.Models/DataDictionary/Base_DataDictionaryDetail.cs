using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 字典分类明细
    /// </summary>
    public class Base_DataDictionaryDetail : BusinessObjectBase, IBase_DataDictionaryDetail
    {
        /// <summary>
        /// 字典分类明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Base_DataDictionaryDetail")]
        public override string TableName
        {
            get { return "Base_DataDictionaryDetail"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 主键
        /// </summary>
        [PropertyMapping(FieldName = "DataDictionaryDetailId", DbType = typeof(String), IsPrimary = true)]
        public System.String DataDictionaryDetailId
        {
            get { return this.GetPropertyValue<System.String>("DataDictionaryDetailId"); }
            set { this.SetPropertyValue<System.String>("DataDictionaryDetailId", value); }
        }
        
        /// <summary>
        /// 数据字典主键
        /// </summary>
        [PropertyMapping(FieldName = "DataDictionaryId", DbType = typeof(String))]
        public System.String DataDictionaryId
        {
            get { return this.GetPropertyValue<System.String>("DataDictionaryId"); }
            set { this.SetPropertyValue<System.String>("DataDictionaryId", value); }
        }
        
        /// <summary>
        /// 上级主键
        /// </summary>
        [PropertyMapping(FieldName = "ParentId", DbType = typeof(String))]
        public System.String ParentId
        {
            get { return this.GetPropertyValue<System.String>("ParentId"); }
            set { this.SetPropertyValue<System.String>("ParentId", value); }
        }
        
        /// <summary>
        /// 是否树形
        /// </summary>
        [PropertyMapping(FieldName = "IsTree", DbType = typeof(Int32))]
        public System.Int32? IsTree
        {
            get { return this.GetPropertyValue<System.Int32?>("IsTree"); }
            set { this.SetPropertyValue<System.Int32?>("IsTree", value); }
        }
        
        /// <summary>
        /// 类别
        /// </summary>
        [PropertyMapping(FieldName = "Category", DbType = typeof(String))]
        public System.String Category
        {
            get { return this.GetPropertyValue<System.String>("Category"); }
            set { this.SetPropertyValue<System.String>("Category", value); }
        }
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String))]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }
        
        /// <summary>
        /// 全称
        /// </summary>
        [PropertyMapping(FieldName = "FullName", DbType = typeof(String))]
        public System.String FullName
        {
            get { return this.GetPropertyValue<System.String>("FullName"); }
            set { this.SetPropertyValue<System.String>("FullName", value); }
        }
        
        /// <summary>
        /// 备注1
        /// </summary>
        [PropertyMapping(FieldName = "Remark", DbType = typeof(String))]
        public System.String Remark
        {
            get { return this.GetPropertyValue<System.String>("Remark"); }
            set { this.SetPropertyValue<System.String>("Remark", value); }
        }
        
        /// <summary>
        /// 是否可用
        /// </summary>
        [PropertyMapping(FieldName = "Enabled", DbType = typeof(Int32))]
        public System.Int32? Enabled
        {
            get { return this.GetPropertyValue<System.Int32?>("Enabled"); }
            set { this.SetPropertyValue<System.Int32?>("Enabled", value); }
        }
        
        /// <summary>
        /// 排序码
        /// </summary>
        [PropertyMapping(FieldName = "SortCode", DbType = typeof(Int32))]
        public System.Int32? SortCode
        {
            get { return this.GetPropertyValue<System.Int32?>("SortCode"); }
            set { this.SetPropertyValue<System.Int32?>("SortCode", value); }
        }
        
        /// <summary>
        /// 删除标记
        /// </summary>
        [PropertyMapping(FieldName = "DeleteMark", DbType = typeof(Int32))]
        public System.Int32? DeleteMark
        {
            get { return this.GetPropertyValue<System.Int32?>("DeleteMark"); }
            set { this.SetPropertyValue<System.Int32?>("DeleteMark", value); }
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
        /// 字典分类明细构造函数
        /// </summary>
        public Base_DataDictionaryDetail()
        {
            
            this.ObjectType = "Base_DataDictionaryDetail";
        }
    }
}
