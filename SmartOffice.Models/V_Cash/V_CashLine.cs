using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 未清需要付款的单据
    /// </summary>
    public class V_CashLine : BusinessObjectBase, IV_CashLine
    {
        /// <summary>
        /// 出纳单子表视图
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "V_CashLine")]
        public override string TableName
        {
            get { return "V_CashLine"; }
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
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
        }

        /// <summary>
        /// 基础单据
        /// </summary>
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(String))]
        public System.String BaseEntry
        {
            get { return this.GetPropertyValue<System.String>("BaseEntry"); }
            set { this.SetPropertyValue<System.String>("BaseEntry", value); }
        }

        /// <summary>
        /// 来源单据编号
        /// </summary>
        [PropertyMapping(FieldName = "BaseNum", DbType = typeof(String))]
        public System.String BaseNum
        {
            get { return this.GetPropertyValue<System.String>("BaseNum"); }
            set { this.SetPropertyValue<System.String>("BaseNum", value); }
        }

        /// <summary>
        /// 基础单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }

        /// <summary>
        /// 基础单据类型名称
        /// </summary>
        [PropertyMapping(FieldName = "BaseTypeName", DbType = typeof(String))]
        public System.String BaseTypeName
        {
            get { return this.GetPropertyValue<System.String>("BaseTypeName"); }
            set { this.SetPropertyValue<System.String>("BaseTypeName", value); }
        }

        /// <summary>
        /// 费用编码
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeCode", DbType = typeof(String))]
        public System.String ReimbursementTypeCode
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeCode"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeCode", value); }
        }

        /// <summary>
        /// 费用名称
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeName", DbType = typeof(String))]
        public System.String ReimbursementTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeName", value); }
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
        [PropertyMapping(FieldName = "Creator", DbType = typeof(String))]
        public System.String Creator
        {
            get { return this.GetPropertyValue<System.String>("Creator"); }
            set { this.SetPropertyValue<System.String>("Creator", value); }
        }

        /// <summary>
        /// 金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }

        #endregion
        #region Collection

        #endregion
        /// <summary>
        /// 出纳单行构造函数
        /// </summary>
        public V_CashLine()
        {
            
        }
    }
}
