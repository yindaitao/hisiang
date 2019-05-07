using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 费用报销申请明细
    /// </summary>
    public class RepaymentBorrowDetailLine : BusinessObjectBase, IRepaymentBorrowDetailLine
    {
        /// <summary>
        /// 费用报销申请明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "RepaymentBorrowDetailLine")]
        public override string TableName
        {
            get { return "RepaymentBorrowDetailLine"; }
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
        /// 明细单据编号
        /// </summary>
        [PropertyMapping(FieldName = "ADocEntry", DbType = typeof(Int32))]
        public System.Int32? ADocEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("ADocEntry"); }
            set { this.SetPropertyValue<System.Int32?>("ADocEntry", value); }
        }
        
        /// <summary>
        /// 明细单据行号
        /// </summary>
        [PropertyMapping(FieldName = "ALineNum", DbType = typeof(Int32))]
        public System.Int32? ALineNum
        {
            get { return this.GetPropertyValue<System.Int32?>("ALineNum"); }
            set { this.SetPropertyValue<System.Int32?>("ALineNum", value); }
        }
        
        /// <summary>
        /// 报销单单据日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "BCreateDate", DbType = typeof(DateTime))]
        public System.DateTime? BCreateDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("BCreateDate"); }
            set { this.SetPropertyValue<System.DateTime?>("BCreateDate", value); }
        }
        
        /// <summary>
        /// 明细偿还金额
        /// </summary>
        [PropertyMapping(FieldName = "ARepaymentAmount", DbType = typeof(Decimal))]
        public System.Decimal ARepaymentAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("ARepaymentAmount"); }
            set { this.SetPropertyValue<System.Decimal>("ARepaymentAmount", value); }
        }
        
        /// <summary>
        /// 报销单单号
        /// </summary>
        [PropertyMapping(FieldName = "BDocEntry", DbType = typeof(Int32))]
        public System.Int32? BDocEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("BDocEntry"); }
            set { this.SetPropertyValue<System.Int32?>("BDocEntry", value); }
        }
        
        /// <summary>
        /// 报销单单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BObjType", DbType = typeof(String))]
        public System.String BObjType
        {
            get { return this.GetPropertyValue<System.String>("BObjType"); }
            set { this.SetPropertyValue<System.String>("BObjType", value); }
        }
        
        /// <summary>
        /// 报销单单据类型名称
        /// </summary>
        [PropertyMapping(FieldName = "BObjTypeName", DbType = typeof(String))]
        public System.String BObjTypeName
        {
            get { return this.GetPropertyValue<System.String>("BObjTypeName"); }
            set { this.SetPropertyValue<System.String>("BObjTypeName", value); }
        }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "BFinalState", DbType = typeof(String), DefaultValue = "W")]
        public Enumerator.emFinalState BFinalState
        {
            get { return this.GetPropertyValue<Enumerator.emFinalState>("BFinalState"); }
            set { this.SetPropertyValue<Enumerator.emFinalState>("BFinalState", value); }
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
        /// 费用报销申请明细构造函数
        /// </summary>
        public RepaymentBorrowDetailLine()
        {
            
            this.ObjectType = "RepaymentBorrowDetailLine";
        }
    }
}
