using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支申请明细
    /// </summary>
    public class AdvancePayLine : BusinessObjectBase, IAdvancePayLine
    {
        /// <summary>
        /// 预支申请明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AdvancePayLine")]
        public override string TableName
        {
            get { return "AdvancePayLine"; }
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
        /// 是否复核
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsInspectAgain", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emIsRepaymentBorrow IsInspectAgain
        {
            get { return this.GetPropertyValue<Enumerator.emIsRepaymentBorrow>("IsInspectAgain"); }
            set { this.SetPropertyValue<Enumerator.emIsRepaymentBorrow>("IsInspectAgain", value); }
        }
        
        /// <summary>
        /// 复核人Id
        /// </summary>
        [PropertyMapping(FieldName = "InspectUserId", DbType = typeof(Int32))]
        public System.Int32? InspectUserId
        {
            get { return this.GetPropertyValue<System.Int32?>("InspectUserId"); }
            set { this.SetPropertyValue<System.Int32?>("InspectUserId", value); }
        }
        
        /// <summary>
        /// 复核人名称
        /// </summary>
        [PropertyMapping(FieldName = "InspectUserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "InspectUserId", RightField = "UserId")]
        public System.String InspectUserName
        {
            get { return this.GetPropertyValue<System.String>("InspectUserName"); }
            set { this.SetPropertyValue<System.String>("InspectUserName", value); }
        }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "FinalState", DbType = typeof(String), DefaultValue = "W")]
        public Enumerator.emFinalState FinalState
        {
            get { return this.GetPropertyValue<Enumerator.emFinalState>("FinalState"); }
            set { this.SetPropertyValue<Enumerator.emFinalState>("FinalState", value); }
        }
        
        /// <summary>
        /// 明细分类
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DetailType", DbType = typeof(String), DefaultValue = "A")]
        public Enumerator.emAdvancePayDetailType DetailType
        {
            get { return this.GetPropertyValue<Enumerator.emAdvancePayDetailType>("DetailType"); }
            set { this.SetPropertyValue<Enumerator.emAdvancePayDetailType>("DetailType", value); }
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
        /// 单价
        /// </summary>
        [PropertyMapping(FieldName = "UnitPrice", DbType = typeof(Decimal))]
        public System.Decimal UnitPrice
        {
            get { return this.GetPropertyValue<System.Decimal>("UnitPrice"); }
            set { this.SetPropertyValue<System.Decimal>("UnitPrice", value); }
        }
        
        /// <summary>
        /// 花费金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }
        
        /// <summary>
        /// 可消耗金额
        /// </summary>
        [PropertyMapping(FieldName = "TotalAmount", DbType = typeof(Decimal))]
        public System.Decimal TotalAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("TotalAmount"); }
            set { this.SetPropertyValue<System.Decimal>("TotalAmount", value); }
        }
        
        /// <summary>
        /// 剩余可消耗金额
        /// </summary>
        [PropertyMapping(FieldName = "OpenTotalAmount", DbType = typeof(Decimal))]
        public System.Decimal OpenTotalAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("OpenTotalAmount"); }
            set { this.SetPropertyValue<System.Decimal>("OpenTotalAmount", value); }
        }
        
        /// <summary>
        /// 数量
        /// </summary>
        [PropertyMapping(FieldName = "Count", DbType = typeof(Decimal), DefaultValue = "1")]
        public System.Decimal Count
        {
            get { return this.GetPropertyValue<System.Decimal>("Count"); }
            set { this.SetPropertyValue<System.Decimal>("Count", value); }
        }
        
        /// <summary>
        /// 可消耗数量
        /// </summary>
        [PropertyMapping(FieldName = "TotalCount", DbType = typeof(Decimal))]
        public System.Decimal TotalCount
        {
            get { return this.GetPropertyValue<System.Decimal>("TotalCount"); }
            set { this.SetPropertyValue<System.Decimal>("TotalCount", value); }
        }
        
        /// <summary>
        /// 剩余可消耗数量
        /// </summary>
        [PropertyMapping(FieldName = "OpenTotalCount", DbType = typeof(Decimal))]
        public System.Decimal OpenTotalCount
        {
            get { return this.GetPropertyValue<System.Decimal>("OpenTotalCount"); }
            set { this.SetPropertyValue<System.Decimal>("OpenTotalCount", value); }
        }
        
        /// <summary>
        /// 单项名称
        /// </summary>
        [PropertyMapping(FieldName = "ItemName", DbType = typeof(String))]
        public System.String ItemName
        {
            get { return this.GetPropertyValue<System.String>("ItemName"); }
            set { this.SetPropertyValue<System.String>("ItemName", value); }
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
        /// 预支申请明细构造函数
        /// </summary>
        public AdvancePayLine()
        {
            
            this.ObjectType = "AdvancePay";
        }
    }
}
