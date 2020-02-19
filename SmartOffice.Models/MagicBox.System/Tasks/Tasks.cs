using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 任务（一般是从监听获取数据）
    /// </summary>
    public class Tasks : BusinessObjectBase, ITasks
    {
        /// <summary>
        /// 任务（一般是从监听获取数据）
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "Tasks")]
        public override string TableName
        {
            get { return "Tasks"; }
        }
        #region properties

        /// <summary>
        /// 单据编号
        /// </summary>
        [PropertyMapping(FieldName = "DocEntry", DbType = typeof(Int32), IsPrimary = true)]
        public System.Int32 DocEntry
        {
            get { return this.GetPropertyValue<System.Int32>("DocEntry"); }
            set { this.SetPropertyValue<System.Int32>("DocEntry", value); }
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
        /// 付费的客户公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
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
        [PropertyMapping(FieldName = "BusinessType", DbType = typeof(String))]
        public System.String BusinessType
        {
            get { return this.GetPropertyValue<System.String>("BusinessType"); }
            set { this.SetPropertyValue<System.String>("BusinessType", value); }
        }

        /// <summary>
        /// 单据编号
        /// </summary>
        [PropertyMapping(FieldName = "BusinessOrderNo", DbType = typeof(String))]
        public System.String BusinessOrderNo
        {
            get { return this.GetPropertyValue<System.String>("BusinessOrderNo"); }
            set { this.SetPropertyValue<System.String>("BusinessOrderNo", value); }
        }

        /// <summary>
        /// 是否处理
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsHandle", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsHandle
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsHandle"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsHandle", value); }
        }

        /// <summary>
        /// 处理时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "HandleDate", DbType = typeof(DateTime))]
        public System.DateTime? HandleDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("HandleDate"); }
            set { this.SetPropertyValue<System.DateTime?>("HandleDate", value); }
        }

        #endregion
        #region Collection

        #endregion
        /// <summary>
        /// 任务（一般是从监听获取数据）构造函数
        /// </summary>
        public Tasks()
        {

        }
    }
}
