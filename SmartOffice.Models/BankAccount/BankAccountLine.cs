using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 银行对账单行
    /// </summary>
    public class BankAccountLine : BusinessObjectBase, IBankAccountLine
    {
        /// <summary>
        /// 银行对账单行
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "BankAccountLine")]
        public override string TableName
        {
            get { return "BankAccountLine"; }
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
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjectType
        {
            get { return this.GetPropertyValue<System.String>("ObjectType"); }
            set { this.SetPropertyValue<System.String>("ObjectType", value); }
        }
        
        /// <summary>
        /// 顺序号
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32 VisibleOrder
        {
            get { return this.GetPropertyValue<System.Int32>("VisibleOrder"); }
            set { this.SetPropertyValue<System.Int32>("VisibleOrder", value); }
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
        /// 行状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "LineStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emLineStatus LineStatus
        {
            get { return this.GetPropertyValue<Enumerator.emLineStatus>("LineStatus"); }
            set { this.SetPropertyValue<Enumerator.emLineStatus>("LineStatus", value); }
        }
        
        /// <summary>
        /// 关闭
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Closed", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Closed
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Closed"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Closed", value); }
        }
        
        /// <summary>
        /// 取消
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Canceled", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Canceled
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Canceled"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Canceled", value); }
        }
        
        /// <summary>
        /// 流水号
        /// </summary>
        [PropertyMapping(FieldName = "SerialNum", DbType = typeof(String))]
        public System.String SerialNum
        {
            get { return this.GetPropertyValue<System.String>("SerialNum"); }
            set { this.SetPropertyValue<System.String>("SerialNum", value); }
        }
        
        /// <summary>
        /// 交易日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "BusinessDate", DbType = typeof(DateTime))]
        public System.DateTime? BusinessDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("BusinessDate"); }
            set { this.SetPropertyValue<System.DateTime?>("BusinessDate", value); }
        }
        
        /// <summary>
        /// 交易时间
        /// </summary>
        [PropertyMapping(FieldName = "BusinessTime", DbType = typeof(String))]
        public System.String BusinessTime
        {
            get { return this.GetPropertyValue<System.String>("BusinessTime"); }
            set { this.SetPropertyValue<System.String>("BusinessTime", value); }
        }
        
        /// <summary>
        /// 对方账号
        /// </summary>
        [PropertyMapping(FieldName = "OtherAccont", DbType = typeof(String))]
        public System.String OtherAccont
        {
            get { return this.GetPropertyValue<System.String>("OtherAccont"); }
            set { this.SetPropertyValue<System.String>("OtherAccont", value); }
        }
        
        /// <summary>
        /// 对方户名
        /// </summary>
        [PropertyMapping(FieldName = "OtherAccontName", DbType = typeof(String))]
        public System.String OtherAccontName
        {
            get { return this.GetPropertyValue<System.String>("OtherAccontName"); }
            set { this.SetPropertyValue<System.String>("OtherAccontName", value); }
        }
        
        /// <summary>
        /// 摘要
        /// </summary>
        [PropertyMapping(FieldName = "AbstractContent", DbType = typeof(String))]
        public System.String AbstractContent
        {
            get { return this.GetPropertyValue<System.String>("AbstractContent"); }
            set { this.SetPropertyValue<System.String>("AbstractContent", value); }
        }
        
        /// <summary>
        /// 借方金额
        /// </summary>
        [PropertyMapping(FieldName = "Debit", DbType = typeof(Decimal))]
        public System.Decimal? Debit
        {
            get { return this.GetPropertyValue<System.Decimal?>("Debit"); }
            set { this.SetPropertyValue<System.Decimal?>("Debit", value); }
        }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        [PropertyMapping(FieldName = "Credit", DbType = typeof(Decimal))]
        public System.Decimal? Credit
        {
            get { return this.GetPropertyValue<System.Decimal?>("Credit"); }
            set { this.SetPropertyValue<System.Decimal?>("Credit", value); }
        }
        
        /// <summary>
        /// 余额
        /// </summary>
        [PropertyMapping(FieldName = "Balance", DbType = typeof(Decimal))]
        public System.Decimal? Balance
        {
            get { return this.GetPropertyValue<System.Decimal?>("Balance"); }
            set { this.SetPropertyValue<System.Decimal?>("Balance", value); }
        }

        /// <summary>
        /// 币种
        /// </summary>
        [PropertyMapping(FieldName = "Currency", DbType = typeof(String))]
        public System.String Currency
        {
            get { return this.GetPropertyValue<System.String>("Currency"); }
            set { this.SetPropertyValue<System.String>("Currency", value); }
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
        /// 银行对账单行构造函数
        /// </summary>
        public BankAccountLine()
        {
            
            this.ObjectType = "BankAccount";
        }
    }
}
