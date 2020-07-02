using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 辅助项
    /// </summary>
    public class FI_PrjItem : BusinessObjectBase, IFI_PrjItem
    {
        /// <summary>
        /// 辅助项
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "FI_PrjItem")]
        public override string TableName
        {
            get { return "FI_PrjItem"; }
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
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "Y")]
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
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String), IsPrimary = true)]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }
        
        /// <summary>
        /// 辅助项类别
        /// </summary>
        [PropertyMapping(FieldName = "PrjClass", DbType = typeof(String))]
        public System.String PrjClass
        {
            get { return this.GetPropertyValue<System.String>("PrjClass"); }
            set { this.SetPropertyValue<System.String>("PrjClass", value); }
        }
        
        /// <summary>
        /// 辅助项类别名称
        /// </summary>
        [PropertyMapping(FieldName = "PrjClassName", DbType = typeof(String), IsLink = true, LinkTable = "FI_PrjClass", ShowField = "Name", LeftField = "PrjClass", RightField = "Code")]
        public System.String PrjClassName
        {
            get { return this.GetPropertyValue<System.String>("PrjClassName"); }
            set { this.SetPropertyValue<System.String>("PrjClassName", value); }
        }
        
        /// <summary>
        /// 余额方向
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "BalaDire", DbType = typeof(String), DefaultValue = "B")]
        public Enumerator.emBalaDire BalaDire
        {
            get { return this.GetPropertyValue<Enumerator.emBalaDire>("BalaDire"); }
            set { this.SetPropertyValue<Enumerator.emBalaDire>("BalaDire", value); }
        }
        
        /// <summary>
        /// 父级编码
        /// </summary>
        [PropertyMapping(FieldName = "FatherCode", DbType = typeof(String))]
        public System.String FatherCode
        {
            get { return this.GetPropertyValue<System.String>("FatherCode"); }
            set { this.SetPropertyValue<System.String>("FatherCode", value); }
        }
        
        /// <summary>
        /// 父级名称
        /// </summary>
        [PropertyMapping(FieldName = "FatherName", DbType = typeof(String), IsLink = true, LinkTable = "FI_PrjItem", ShowField = "Name", LeftField = "FatherCode", RightField = "Code")]
        public System.String FatherName
        {
            get { return this.GetPropertyValue<System.String>("FatherName"); }
            set { this.SetPropertyValue<System.String>("FatherName", value); }
        }
        
        /// <summary>
        /// 项目层级
        /// </summary>
        [PropertyMapping(FieldName = "PrjLevel", DbType = typeof(Int32))]
        public System.Int32 PrjLevel
        {
            get { return this.GetPropertyValue<System.Int32>("PrjLevel"); }
            set { this.SetPropertyValue<System.Int32>("PrjLevel", value); }
        }
        
        /// <summary>
        /// 是否末级
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Final", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Final
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Final"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Final", value); }
        }
        
        /// <summary>
        /// 辅助项简码
        /// </summary>
        [PropertyMapping(FieldName = "PrjSico", DbType = typeof(String))]
        public System.String PrjSico
        {
            get { return this.GetPropertyValue<System.String>("PrjSico"); }
            set { this.SetPropertyValue<System.String>("PrjSico", value); }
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
        /// 辅助项构造函数
        /// </summary>
        public FI_PrjItem()
        {
            
            this.ObjectType = "FI_PrjItem";
        }
    }
}
