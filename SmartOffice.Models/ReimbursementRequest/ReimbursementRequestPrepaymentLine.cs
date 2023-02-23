using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 普通报销冲预付款
    /// </summary>
    public class ReimbursementRequestPrepaymentLine : BusinessObjectBase, IReimbursementRequestPrepaymentLine
    {
        /// <summary>
        /// 普通报销冲预付款
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ReimbursementRequestPrepaymentLine")]
        public override string TableName
        {
            get { return "ReimbursementRequestPrepaymentLine"; }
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
        /// 基础单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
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
        /// 还款金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }

        /// <summary>
        ///预付款DocNum
        /// </summary>
        [PropertyMapping(FieldName = "BaseNum", DbType = typeof(Decimal), IsLink = true, LinkTable = "PePrePayment", ShowField = "DocNum", LeftField = "BaseType,BaseEntry", RightField = "ObjType,DocEntry")]
        public System.String BaseNum
        {
            get { return this.GetPropertyValue<System.String>("BaseNum"); }
            set { this.SetPropertyValue<System.String>("BaseNum", value); }
        }

        /// <summary>
        ///预付款凭证号
        /// </summary>
        [PropertyMapping(FieldName = "BaseVoucherNo", DbType = typeof(Decimal), IsLink = true, LinkTable = "PePrePayment", ShowField = "VoucherNo", LeftField = "BaseType,BaseEntry", RightField = "ObjType,DocEntry")]
        public System.String BaseVoucherNo
        {
            get { return this.GetPropertyValue<System.String>("BaseVoucherNo"); }
            set { this.SetPropertyValue<System.String>("BaseVoucherNo", value); }
        }


        /// <summary>
        ///上次余额（是指的本次冲销之前这笔预付款的余额）
        /// </summary>
        [PropertyMapping(FieldName = "OpenAmount", DbType = typeof(Decimal), IsLink = true, LinkTable = "PePrePayment", ShowField = "OpenCollAmount", LeftField = "BaseType,BaseEntry", RightField = "ObjType,DocEntry")]
        public System.Decimal OpenAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("OpenAmount"); }
            set { this.SetPropertyValue<System.Decimal>("OpenAmount", value); }
        }

        /// <summary>
        /// 预付款总额
        /// </summary>
        [PropertyMapping(FieldName = "TotalAmount", DbType = typeof(Decimal), IsLink = true, LinkTable = "PePrePayment", ShowField = "Amount", LeftField = "BaseType,BaseEntry", RightField = "ObjType,DocEntry")]
        public System.Decimal TotalAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("TotalAmount"); }
            set { this.SetPropertyValue<System.Decimal>("TotalAmount", value); }
        }
        
        /// <summary>
        /// 付款日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "PrepaymentDate", DbType = typeof(DateTime), IsLink = true, LinkTable = "PePrePayment", ShowField = "CreateDate", LeftField = "BaseType,BaseEntry", RightField = "ObjType,DocEntry")]
        public System.DateTime PrepaymentDate
        {
            get { return this.GetPropertyValue<System.DateTime>("PrepaymentDate"); }
            set { this.SetPropertyValue<System.DateTime>("PrepaymentDate", value); }
        }
        
        /// <summary>
        /// 预付款原因
        /// </summary>
        [PropertyMapping(FieldName = "PrepaymentReason", DbType = typeof(String), IsLink = true, LinkTable = "PePrePayment", ShowField = "Remarks", LeftField = "BaseType,BaseEntry", RightField = "ObjType,DocEntry")]
        public System.String PrepaymentReason
        {
            get { return this.GetPropertyValue<System.String>("PrepaymentReason"); }
            set { this.SetPropertyValue<System.String>("PrepaymentReason", value); }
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
        /// 普通报销冲预付款构造函数
        /// </summary>
        public ReimbursementRequestPrepaymentLine()
        {
            
            this.ObjectType = "ReimbursementRequest";
        }
    }
}
