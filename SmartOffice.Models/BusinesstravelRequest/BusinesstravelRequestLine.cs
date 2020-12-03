using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费申请明细
    /// </summary>
    public class BusinessTravelRequestLine : BusinessObjectBase, IBusinessTravelRequestLine
    {
        /// <summary>
        /// 差旅费申请明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "BusinessTravelRequestLine")]
        public override string TableName
        {
            get { return "BusinessTravelRequestLine"; }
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
        /// 费用类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DetailType", DbType = typeof(String), DefaultValue = "T")]
        public Enumerator.emDetailType DetailType
        {
            get { return this.GetPropertyValue<Enumerator.emDetailType>("DetailType"); }
            set { this.SetPropertyValue<Enumerator.emDetailType>("DetailType", value); }
        }

        /// <summary>
        /// 出发日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDateStart", DbType = typeof(DateTime))]
        public System.DateTime? DocDateStart
        {
            get { return this.GetPropertyValue<System.DateTime?>("DocDateStart"); }
            set { this.SetPropertyValue<System.DateTime?>("DocDateStart", value); }
        }

        /// <summary>
        /// 到达日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDateArrive", DbType = typeof(DateTime))]
        public System.DateTime? DocDateArrive
        {
            get { return this.GetPropertyValue<System.DateTime?>("DocDateArrive"); }
            set { this.SetPropertyValue<System.DateTime?>("DocDateArrive", value); }
        }

        /// <summary>
        /// 出发地点
        /// </summary>
        [PropertyMapping(FieldName = "StartPlace", DbType = typeof(String))]
        public System.String StartPlace
        {
            get { return this.GetPropertyValue<System.String>("StartPlace"); }
            set { this.SetPropertyValue<System.String>("StartPlace", value); }
        }

        /// <summary>
        /// 达到地点
        /// </summary>
        [PropertyMapping(FieldName = "ArrivePlace", DbType = typeof(String))]
        public System.String ArrivePlace
        {
            get { return this.GetPropertyValue<System.String>("ArrivePlace"); }
            set { this.SetPropertyValue<System.String>("ArrivePlace", value); }
        }

        /// <summary>
        /// 交通工具类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "TrafficType", DbType = typeof(String))]
        public Enumerator.emTrafficType TrafficType
        {
            get { return this.GetPropertyValue<Enumerator.emTrafficType>("TrafficType"); }
            set { this.SetPropertyValue<Enumerator.emTrafficType>("TrafficType", value); }
        }

        /// <summary>
        /// 报销类型
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeCode", DbType = typeof(String))]
        public System.String ReimbursementTypeCode
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeCode"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeCode", value); }
        }

        /// <summary>
        /// 报销类型名称
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsLink = true, LinkTable = "BusinessTravelRequest", ShowField = "CompanyId", LeftField = "DocEntry", RightField = "DocEntry")]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }

        /// <summary>
        /// 报销类型名称
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeName", DbType = typeof(String), IsLink = true, LinkTable = "ReimbursementType", ShowField = "ReimbursementTypeName", LeftField = "ReimbursementTypeCode,CompanyId", RightField = "ReimbursementTypeCode,CompanyId")]
        public System.String ReimbursementTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeName", value); }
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

        /// <summary>
        /// 单据张数
        /// </summary>
        [PropertyMapping(FieldName = "Count", DbType = typeof(Int32))]
        public System.Int32? Count
        {
            get { return this.GetPropertyValue<System.Int32?>("Count"); }
            set { this.SetPropertyValue<System.Int32?>("Count", value); }
        }

        /// <summary>
        /// 发票类型
        /// </summary>
        [PropertyMapping(FieldName = "VatCode", DbType = typeof(String), DefaultValue = "1")]
        public System.String VatCode
        {
            get { return this.GetPropertyValue<System.String>("VatCode"); }
            set { this.SetPropertyValue<System.String>("VatCode", value); }
        }

        /// <summary>
        /// 发票类型名称
        /// </summary>
        [PropertyMapping(FieldName = "VatName", DbType = typeof(String), IsLink = true, LinkTable = "Vat", ShowField = "Name", LeftField = "VatCode", RightField = "Code")]
        public System.String VatName
        {
            get { return this.GetPropertyValue<System.String>("VatName"); }
            set { this.SetPropertyValue<System.String>("VatName", value); }
        }

        /// <summary>
        /// 税率
        /// </summary>
        [PropertyMapping(FieldName = "VatRate", DbType = typeof(Decimal))]
        public System.Decimal? VatRate
        {
            get { return this.GetPropertyValue<System.Decimal?>("VatRate"); }
            set { this.SetPropertyValue<System.Decimal?>("VatRate", value); }
        }

        /// <summary>
        /// 不含税金额
        /// </summary>
        [PropertyMapping(FieldName = "AmountBeforeVat", DbType = typeof(Decimal))]
        public System.Decimal? AmountBeforeVat
        {
            get { return this.GetPropertyValue<System.Decimal?>("AmountBeforeVat"); }
            set { this.SetPropertyValue<System.Decimal?>("AmountBeforeVat", value); }
        }

        /// <summary>
        /// 税额
        /// </summary>
        [PropertyMapping(FieldName = "AmountVat", DbType = typeof(Decimal))]
        public System.Decimal? AmountVat
        {
            get { return this.GetPropertyValue<System.Decimal?>("AmountVat"); }
            set { this.SetPropertyValue<System.Decimal?>("AmountVat", value); }
        }

        /// <summary>
        /// 开票日期
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceDate", DbType = typeof(DateTime))]
        public System.DateTime? InvoiceDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("InvoiceDate"); }
            set { this.SetPropertyValue<System.DateTime?>("InvoiceDate", value); }
        }

        /// <summary>
        /// 发票代码
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceCode", DbType = typeof(String))]
        public System.String InvoiceCode
        {
            get { return this.GetPropertyValue<System.String>("InvoiceCode"); }
            set { this.SetPropertyValue<System.String>("InvoiceCode", value); }
        }

        /// <summary>
        /// 发票号码
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceNo", DbType = typeof(String))]
        public System.String InvoiceNo
        {
            get { return this.GetPropertyValue<System.String>("InvoiceNo"); }
            set { this.SetPropertyValue<System.String>("InvoiceNo", value); }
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
        /// 图片名称
        /// </summary>
        [PropertyMapping(FieldName = "ImgName", DbType = typeof(String))]
        public System.String ImgName
        {
            get { return this.GetPropertyValue<System.String>("ImgName"); }
            set { this.SetPropertyValue<System.String>("ImgName", value); }
        }

        /// <summary>
        /// 图片路径
        /// </summary>
        [PropertyMapping(FieldName = "Imgs", DbType = typeof(String))]
        public System.String Imgs
        {
            get { return this.GetPropertyValue<System.String>("Imgs"); }
            set { this.SetPropertyValue<System.String>("Imgs", value); }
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
        /// 差旅费申请明细构造函数
        /// </summary>
        public BusinessTravelRequestLine()
        {

            this.ObjectType = "BusinessTravelRequest";
        }
    }
}
