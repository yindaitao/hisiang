using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费报销冲销借款明细
    /// </summary>
    public class BusinesstravelRequestRepaymentLine : BusinessObjectBase, IBusinesstravelRequestRepaymentLine
    {
        /// <summary>
        /// 差旅费报销冲销借款明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "BusinesstravelRequestRepaymentLine")]
        public override string TableName
        {
            get { return "BusinesstravelRequestRepaymentLine"; }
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
        /// 冲销金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }
        
        /// <summary>
        /// 借款总额
        /// </summary>
        [PropertyMapping(FieldName = "TotalAmount", DbType = typeof(Decimal))]
        public System.Decimal TotalAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("TotalAmount"); }
            set { this.SetPropertyValue<System.Decimal>("TotalAmount", value); }
        }
        
        /// <summary>
        /// 偿还金额
        /// </summary>
        [PropertyMapping(FieldName = "RepaymentAmount", DbType = typeof(Decimal))]
        public System.Decimal RepaymentAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("RepaymentAmount"); }
            set { this.SetPropertyValue<System.Decimal>("RepaymentAmount", value); }
        }
        
        /// <summary>
        /// 剩余未还
        /// </summary>
        [PropertyMapping(FieldName = "LastAmount", DbType = typeof(Decimal))]
        public System.Decimal LastAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("LastAmount"); }
            set { this.SetPropertyValue<System.Decimal>("LastAmount", value); }
        }
        
        /// <summary>
        /// 借款日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "BorrowDate", DbType = typeof(DateTime))]
        public System.DateTime BorrowDate
        {
            get { return this.GetPropertyValue<System.DateTime>("BorrowDate"); }
            set { this.SetPropertyValue<System.DateTime>("BorrowDate", value); }
        }
        
        /// <summary>
        /// 借款单据编号
        /// </summary>
        [PropertyMapping(FieldName = "BorrowRequestDocEntry", DbType = typeof(String))]
        public System.String BorrowRequestDocEntry
        {
            get { return this.GetPropertyValue<System.String>("BorrowRequestDocEntry"); }
            set { this.SetPropertyValue<System.String>("BorrowRequestDocEntry", value); }
        }
        
        /// <summary>
        /// 借款用途
        /// </summary>
        [PropertyMapping(FieldName = "BorrowReason", DbType = typeof(String))]
        public System.String BorrowReason
        {
            get { return this.GetPropertyValue<System.String>("BorrowReason"); }
            set { this.SetPropertyValue<System.String>("BorrowReason", value); }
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
        /// 差旅费报销冲销借款明细构造函数
        /// </summary>
        public BusinesstravelRequestRepaymentLine()
        {
            
            this.ObjectType = "BusinesstravelRequest";
        }
    }
}
