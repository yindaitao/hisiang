using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 序列号
    /// </summary>
    public class SerialNumber : BusinessObjectBase, ISerialNumber
    {
        /// <summary>
        /// 序列号
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "SerialNumber")]
        public override string TableName
        {
            get { return "SerialNumber"; }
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
        /// 创建人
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
        /// 业务类型
        /// </summary>
        [PropertyMapping(FieldName = "BusinessType", DbType = typeof(String), IsPrimary = true)]
        public System.String BusinessType
        {
            get { return this.GetPropertyValue<System.String>("BusinessType"); }
            set { this.SetPropertyValue<System.String>("BusinessType", value); }
        }

        /// <summary>
        /// 年份
        /// </summary>
        [PropertyMapping(FieldName = "Year", DbType = typeof(String))]
        public System.String Year
        {
            get { return this.GetPropertyValue<System.String>("Year"); }
            set { this.SetPropertyValue<System.String>("Year", value); }
        }

        /// <summary>
        /// 月份
        /// </summary>
        [PropertyMapping(FieldName = "Month", DbType = typeof(String))]
        public System.String Month
        {
            get { return this.GetPropertyValue<System.String>("Month"); }
            set { this.SetPropertyValue<System.String>("Month", value); }
        }

        /// <summary>
        /// 序号
        /// </summary>
        [PropertyMapping(FieldName = "SerialNo", DbType = typeof(String))]
        public System.String SerialNo
        {
            get { return this.GetPropertyValue<System.String>("SerialNo"); }
            set { this.SetPropertyValue<System.String>("SerialNo", value); }
        }

        /// <summary>
        /// 业务对象
        /// </summary>
        [PropertyMapping(FieldName = "BusinessObjType", DbType = typeof(String), IsPrimary = true)]
        public System.String BusinessObjType
        {
            get { return this.GetPropertyValue<System.String>("BusinessObjType"); }
            set { this.SetPropertyValue<System.String>("BusinessObjType", value); }
        }

        /// <summary>
        /// 重新流水
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "RefreshBy", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emRefreshBy RefreshBy
        {
            get { return this.GetPropertyValue<Enumerator.emRefreshBy>("RefreshBy"); }
            set { this.SetPropertyValue<Enumerator.emRefreshBy>("RefreshBy", value); }
        }

        /// <summary>
        /// 序号位数
        /// </summary>
        [PropertyMapping(FieldName = "FormatCount", DbType = typeof(Int32))]
        public System.Int32 FormatCount
        {
            get { return this.GetPropertyValue<System.Int32>("FormatCount"); }
            set { this.SetPropertyValue<System.Int32>("FormatCount", value); }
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
        /// 序列号构造函数
        /// </summary>
        public SerialNumber()
        {

            this.ObjectType = "SerialNumber";
        }
    }
}
