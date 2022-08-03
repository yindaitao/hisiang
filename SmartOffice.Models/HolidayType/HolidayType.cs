using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 假期类型
    /// </summary>
    public class HolidayType : BusinessObjectBase, IHolidayType
    {
        /// <summary>
        /// 假期类型
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "HolidayType")]
        public override string TableName
        {
            get { return "HolidayType"; }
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
        /// 部门代码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "OrganizationCode", LeftField = "CreatorId", RightField = "UserId")]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,OrganizationCode", RightField = "CompanyId,Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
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
        /// 是否带薪
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isSalary", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo isSalary
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("isSalary"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("isSalary", value); }
        }
        
        /// <summary>
        /// 按等级
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isLevel", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo isLevel
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("isLevel"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("isLevel", value); }
        }
        
        /// <summary>
        /// 天数
        /// </summary>
        [PropertyMapping(FieldName = "Qty", DbType = typeof(Int32))]
        public System.Int32? Qty
        {
            get { return this.GetPropertyValue<System.Int32?>("Qty"); }
            set { this.SetPropertyValue<System.Int32?>("Qty", value); }
        }
        
        /// <summary>
        /// 周期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Period", DbType = typeof(String))]
        public Enumerator.emPeriod? Period
        {
            get { return this.GetPropertyValue<Enumerator.emPeriod?>("Period"); }
            set { this.SetPropertyValue<Enumerator.emPeriod?>("Period", value); }
        }
        
        /// <summary>
        /// 周期期是否末清零
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsPeriodEndClear", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emYesOrNo IsPeriodEndClear
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsPeriodEndClear"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsPeriodEndClear", value); }
        }
        
        /// <summary>
        /// 延期至
        /// </summary>
        [PropertyMapping(FieldName = "ExtendsTo", DbType = typeof(String))]
        public System.String ExtendsTo
        {
            get { return this.GetPropertyValue<System.String>("ExtendsTo"); }
            set { this.SetPropertyValue<System.String>("ExtendsTo", value); }
        }
        
        /// <summary>
        /// 最后延期期限
        /// </summary>
        [PropertyMapping(FieldName = "LastDoDate", DbType = typeof(String))]
        public System.String LastDoDate
        {
            get { return this.GetPropertyValue<System.String>("LastDoDate"); }
            set { this.SetPropertyValue<System.String>("LastDoDate", value); }
        }
        
        /// <summary>
        /// 是否上传附件
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsUploadFiles", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsUploadFiles
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsUploadFiles"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsUploadFiles", value); }
        }
        
        /// <summary>
        /// 是否折算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsConversion", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsConversion
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsConversion"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsConversion", value); }
        }
        
        /// <summary>
        /// 是否限制最低司龄
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsLimitMinCompanyAge", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsLimitMinCompanyAge
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsLimitMinCompanyAge"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsLimitMinCompanyAge", value); }
        }
        
        /// <summary>
        /// 最小司龄
        /// </summary>
        [PropertyMapping(FieldName = "MinCompanyAge", DbType = typeof(Int32))]
        public System.Int32? MinCompanyAge
        {
            get { return this.GetPropertyValue<System.Int32?>("MinCompanyAge"); }
            set { this.SetPropertyValue<System.Int32?>("MinCompanyAge", value); }
        }
        
        /// <summary>
        /// 最小司龄单位
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MinCompanyAgeUnit", DbType = typeof(String))]
        public Enumerator.emLimitTimeType? MinCompanyAgeUnit
        {
            get { return this.GetPropertyValue<Enumerator.emLimitTimeType?>("MinCompanyAgeUnit"); }
            set { this.SetPropertyValue<Enumerator.emLimitTimeType?>("MinCompanyAgeUnit", value); }
        }
        
        /// <summary>
        /// 是否启用最小请假时长限制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsEnableMinLimit", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsEnableMinLimit
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsEnableMinLimit"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsEnableMinLimit", value); }
        }
        
        /// <summary>
        /// 最小请假时长
        /// </summary>
        [PropertyMapping(FieldName = "MinQty", DbType = typeof(Decimal))]
        public System.Decimal? MinQty
        {
            get { return this.GetPropertyValue<System.Decimal?>("MinQty"); }
            set { this.SetPropertyValue<System.Decimal?>("MinQty", value); }
        }
        
        /// <summary>
        /// 最小请假时长单位
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MinQtyUnit", DbType = typeof(String))]
        public Enumerator.emLimitTimeType? MinQtyUnit
        {
            get { return this.GetPropertyValue<Enumerator.emLimitTimeType?>("MinQtyUnit"); }
            set { this.SetPropertyValue<Enumerator.emLimitTimeType?>("MinQtyUnit", value); }
        }
        
        /// <summary>
        /// 是否启用最大请假时长限制
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsEnableMaxLimit", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsEnableMaxLimit
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsEnableMaxLimit"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsEnableMaxLimit", value); }
        }
        
        /// <summary>
        /// 最大请假时长
        /// </summary>
        [PropertyMapping(FieldName = "MaxQty", DbType = typeof(Decimal))]
        public System.Decimal? MaxQty
        {
            get { return this.GetPropertyValue<System.Decimal?>("MaxQty"); }
            set { this.SetPropertyValue<System.Decimal?>("MaxQty", value); }
        }
        
        /// <summary>
        /// 最大请假时长单位
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MaxQtyUnit", DbType = typeof(String))]
        public Enumerator.emLimitTimeType? MaxQtyUnit
        {
            get { return this.GetPropertyValue<Enumerator.emLimitTimeType?>("MaxQtyUnit"); }
            set { this.SetPropertyValue<Enumerator.emLimitTimeType?>("MaxQtyUnit", value); }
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
        /// 职位福利待遇集合
        /// </summary>
        private IHolidayTypeLines _HolidayTypeLines;
        /// <summary>
        /// 职位福利待遇集合
        /// </summary>
        public IHolidayTypeLines HolidayTypeLines { get { return _HolidayTypeLines; } }
        
        #endregion
        /// <summary>
        /// 假期类型构造函数
        /// </summary>
        public HolidayType()
        {
            
            _HolidayTypeLines = new HolidayTypeLines(this);            
            base.SetPropertyValue<IHolidayTypeLines>("HolidayTypeLines", _HolidayTypeLines);
            
            this.ObjectType = "HolidayType";
        }
    }
}
