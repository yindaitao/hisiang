using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 初始化
    /// </summary>
    public class Initialize : BusinessObjectBase, IInitialize
    {
        /// <summary>
        /// 初始化
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "Initialize")]
        public override string TableName
        {
            get { return "Initialize"; }
        }
        #region properties

        /// <summary>
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String), IsPrimary = true)]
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
        /// 公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }

        /// <summary>
        /// 每天标准工时
        /// </summary>
        [PropertyMapping(FieldName = "Day", DbType = typeof(Int32), DefaultValue = "8")]
        public System.Int32 Day
        {
            get { return this.GetPropertyValue<System.Int32>("Day"); }
            set { this.SetPropertyValue<System.Int32>("Day", value); }
        }

        /// <summary>
        /// 每周工作时间
        /// </summary>
        [PropertyMapping(FieldName = "Week", DbType = typeof(Int32), DefaultValue = "5")]
        public System.Int32 Week
        {
            get { return this.GetPropertyValue<System.Int32>("Week"); }
            set { this.SetPropertyValue<System.Int32>("Week", value); }
        }

        /// <summary>
        /// 每月工作时间
        /// </summary>
        [PropertyMapping(FieldName = "Month", DbType = typeof(Int32), DefaultValue = "21.75")]
        public System.Int32 Month
        {
            get { return this.GetPropertyValue<System.Int32>("Month"); }
            set { this.SetPropertyValue<System.Int32>("Month", value); }
        }

        /// <summary>
        /// 计薪开始日期
        /// </summary>
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(Int32), DefaultValue = "25")]
        public System.Int32 StartDate
        {
            get { return this.GetPropertyValue<System.Int32>("StartDate"); }
            set { this.SetPropertyValue<System.Int32>("StartDate", value); }
        }

        /// <summary>
        /// 计薪结束日期
        /// </summary>
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(Int32), DefaultValue = "26")]
        public System.Int32 EndDate
        {
            get { return this.GetPropertyValue<System.Int32>("EndDate"); }
            set { this.SetPropertyValue<System.Int32>("EndDate", value); }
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
        /// 公司名称
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String))]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
        }

        /// <summary>
        /// 系统货币
        /// </summary>
        [PropertyMapping(FieldName = "Currency", DbType = typeof(String))]
        public System.String Currency
        {
            get { return this.GetPropertyValue<System.String>("Currency"); }
            set { this.SetPropertyValue<System.String>("Currency", value); }
        }

        /// <summary>
        /// 数量小数位数
        /// </summary>
        [PropertyMapping(FieldName = "QuantitySize", DbType = typeof(Int32))]
        public System.Int32? QuantitySize
        {
            get { return this.GetPropertyValue<System.Int32?>("QuantitySize"); }
            set { this.SetPropertyValue<System.Int32?>("QuantitySize", value); }
        }

        /// <summary>
        /// 价格小数位数
        /// </summary>
        [PropertyMapping(FieldName = "PriceSize", DbType = typeof(Int32))]
        public System.Int32? PriceSize
        {
            get { return this.GetPropertyValue<System.Int32?>("PriceSize"); }
            set { this.SetPropertyValue<System.Int32?>("PriceSize", value); }
        }

        /// <summary>
        /// 金额小数位数
        /// </summary>
        [PropertyMapping(FieldName = "BalanceSize", DbType = typeof(Int32))]
        public System.Int32? BalanceSize
        {
            get { return this.GetPropertyValue<System.Int32?>("BalanceSize"); }
            set { this.SetPropertyValue<System.Int32?>("BalanceSize", value); }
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
        /// 初始化构造函数
        /// </summary>
        public Initialize()
        {

            this.ObjectType = "Initialize";
        }
    }
}
