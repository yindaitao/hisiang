using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models.Models
{
    /// <summary>
    /// 收款开票申请
    /// </summary>
    public class ReceiptInvoiceRequest : BusinessObjectBase, IReceiptInvoiceRequest
    {
        /// <summary>
        /// 收款开票申请
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ReceiptInvoiceRequest")]
        public override string TableName
        {
            get { return "ReceiptInvoiceRequest"; }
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
        /// 单据编码
        /// </summary>
        [PropertyMapping(FieldName = "DocNum", DbType = typeof(String))]
        public System.String DocNum
        {
            get { return this.GetPropertyValue<System.String>("DocNum"); }
            set { this.SetPropertyValue<System.String>("DocNum", value); }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 单据状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
        }
        
        /// <summary>
        /// 审批
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Approve", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Approve
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Approve"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Approve", value); }
        }
        
        /// <summary>
        /// 审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ApproveStatus", DbType = typeof(String))]
        public Enumerator.emApproveStatus? ApproveStatus
        {
            get { return this.GetPropertyValue<Enumerator.emApproveStatus?>("ApproveStatus"); }
            set { this.SetPropertyValue<Enumerator.emApproveStatus?>("ApproveStatus", value); }
        }
        
        /// <summary>
        /// 审批意见
        /// </summary>
        [PropertyMapping(FieldName = "ApproveComments", DbType = typeof(String))]
        public System.String ApproveComments
        {
            get { return this.GetPropertyValue<System.String>("ApproveComments"); }
            set { this.SetPropertyValue<System.String>("ApproveComments", value); }
        }
        
        /// <summary>
        /// 审批流水号
        /// </summary>
        [PropertyMapping(FieldName = "ApproveNoteEntry", DbType = typeof(Int32))]
        public System.Int32? ApproveNoteEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("ApproveNoteEntry"); }
            set { this.SetPropertyValue<System.Int32?>("ApproveNoteEntry", value); }
        }
        
        /// <summary>
        /// 开票状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "InvoiceStatus", DbType = typeof(String), DefaultValue = "I")]
        public Enumerator.emInvoiceStatus InvoiceStatus
        {
            get { return this.GetPropertyValue<Enumerator.emInvoiceStatus>("InvoiceStatus"); }
            set { this.SetPropertyValue<Enumerator.emInvoiceStatus>("InvoiceStatus", value); }
        }
        
        /// <summary>
        /// 开票类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isFirstMoney", DbType = typeof(String))]
        public Enumerator.emInvoiceTP? isFirstMoney
        {
            get { return this.GetPropertyValue<Enumerator.emInvoiceTP?>("isFirstMoney"); }
            set { this.SetPropertyValue<Enumerator.emInvoiceTP?>("isFirstMoney", value); }
        }
        
        /// <summary>
        /// 客户编码
        /// </summary>
        [PropertyMapping(FieldName = "BPCode", DbType = typeof(String))]
        public System.String BPCode
        {
            get { return this.GetPropertyValue<System.String>("BPCode"); }
            set { this.SetPropertyValue<System.String>("BPCode", value); }
        }
        
        /// <summary>
        /// 客户编码名称
        /// </summary>
        [PropertyMapping(FieldName = "BPName", DbType = typeof(String), IsLink = true, LinkTable = "ICustomer", ShowField = "CustomerName", LeftField = "BPCode", RightField = "CustomerId")]
        public System.String BPName
        {
            get { return this.GetPropertyValue<System.String>("BPName"); }
            set { this.SetPropertyValue<System.String>("BPName", value); }
        }
        
        /// <summary>
        /// 总计
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }
        
        /// <summary>
        /// 未清金额
        /// </summary>
        [PropertyMapping(FieldName = "OpenAmount", DbType = typeof(Decimal))]
        public System.Decimal OpenAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("OpenAmount"); }
            set { this.SetPropertyValue<System.Decimal>("OpenAmount", value); }
        }
        
        /// <summary>
        /// 开票公司
        /// </summary>
        [PropertyMapping(FieldName = "BranchId", DbType = typeof(String))]
        public System.String BranchId
        {
            get { return this.GetPropertyValue<System.String>("BranchId"); }
            set { this.SetPropertyValue<System.String>("BranchId", value); }
        }
        
        /// <summary>
        /// 开票公司名称
        /// </summary>
        [PropertyMapping(FieldName = "BranchName", DbType = typeof(String), IsLink = true, LinkTable = "IBranch", ShowField = "BranchName", LeftField = "BranchId", RightField = "BranchId")]
        public System.String BranchName
        {
            get { return this.GetPropertyValue<System.String>("BranchName"); }
            set { this.SetPropertyValue<System.String>("BranchName", value); }
        }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        [PropertyMapping(FieldName = "VatType", DbType = typeof(String))]
        public System.String VatType
        {
            get { return this.GetPropertyValue<System.String>("VatType"); }
            set { this.SetPropertyValue<System.String>("VatType", value); }
        }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        [PropertyMapping(FieldName = "VatTypeName", DbType = typeof(String), IsLink = true, LinkTable = "IVatGroup", ShowField = "VatName", LeftField = "VatType", RightField = "VatCode")]
        public System.String VatTypeName
        {
            get { return this.GetPropertyValue<System.String>("VatTypeName"); }
            set { this.SetPropertyValue<System.String>("VatTypeName", value); }
        }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "InvoiceType", DbType = typeof(String), DefaultValue = "S")]
        public Enumerator.emInvoice InvoiceType
        {
            get { return this.GetPropertyValue<Enumerator.emInvoice>("InvoiceType"); }
            set { this.SetPropertyValue<Enumerator.emInvoice>("InvoiceType", value); }
        }
        
        /// <summary>
        /// 税率
        /// </summary>
        [PropertyMapping(FieldName = "VatRate", DbType = typeof(Decimal))]
        public System.Decimal VatRate
        {
            get { return this.GetPropertyValue<System.Decimal>("VatRate"); }
            set { this.SetPropertyValue<System.Decimal>("VatRate", value); }
        }
        
        /// <summary>
        /// 开票日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "InvoiceDate", DbType = typeof(DateTime))]
        public System.DateTime? InvoiceDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("InvoiceDate"); }
            set { this.SetPropertyValue<System.DateTime?>("InvoiceDate", value); }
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
        /// 发票抬头
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceTitle", DbType = typeof(String))]
        public System.String InvoiceTitle
        {
            get { return this.GetPropertyValue<System.String>("InvoiceTitle"); }
            set { this.SetPropertyValue<System.String>("InvoiceTitle", value); }
        }
        
        /// <summary>
        /// 纳税人识别号
        /// </summary>
        [PropertyMapping(FieldName = "TaxNo", DbType = typeof(String))]
        public System.String TaxNo
        {
            get { return this.GetPropertyValue<System.String>("TaxNo"); }
            set { this.SetPropertyValue<System.String>("TaxNo", value); }
        }
        
        /// <summary>
        /// 注册地址
        /// </summary>
        [PropertyMapping(FieldName = "AddressTel", DbType = typeof(String))]
        public System.String AddressTel
        {
            get { return this.GetPropertyValue<System.String>("AddressTel"); }
            set { this.SetPropertyValue<System.String>("AddressTel", value); }
        }
        
        /// <summary>
        /// 开户行
        /// </summary>
        [PropertyMapping(FieldName = "Bank", DbType = typeof(String))]
        public System.String Bank
        {
            get { return this.GetPropertyValue<System.String>("Bank"); }
            set { this.SetPropertyValue<System.String>("Bank", value); }
        }
        
        /// <summary>
        /// 账号
        /// </summary>
        [PropertyMapping(FieldName = "CardNo", DbType = typeof(String))]
        public System.String CardNo
        {
            get { return this.GetPropertyValue<System.String>("CardNo"); }
            set { this.SetPropertyValue<System.String>("CardNo", value); }
        }
        
        /// <summary>
        /// 发票备注
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceRemarks", DbType = typeof(String))]
        public System.String InvoiceRemarks
        {
            get { return this.GetPropertyValue<System.String>("InvoiceRemarks"); }
            set { this.SetPropertyValue<System.String>("InvoiceRemarks", value); }
        }
        
        /// <summary>
        /// 快递单号
        /// </summary>
        [PropertyMapping(FieldName = "ExpressNo", DbType = typeof(String))]
        public System.String ExpressNo
        {
            get { return this.GetPropertyValue<System.String>("ExpressNo"); }
            set { this.SetPropertyValue<System.String>("ExpressNo", value); }
        }
        
        /// <summary>
        /// 快递地址
        /// </summary>
        [PropertyMapping(FieldName = "ExpressAddress", DbType = typeof(String))]
        public System.String ExpressAddress
        {
            get { return this.GetPropertyValue<System.String>("ExpressAddress"); }
            set { this.SetPropertyValue<System.String>("ExpressAddress", value); }
        }
        
        /// <summary>
        /// 联系人
        /// </summary>
        [PropertyMapping(FieldName = "ExpressContact", DbType = typeof(String))]
        public System.String ExpressContact
        {
            get { return this.GetPropertyValue<System.String>("ExpressContact"); }
            set { this.SetPropertyValue<System.String>("ExpressContact", value); }
        }
        
        /// <summary>
        /// 电话
        /// </summary>
        [PropertyMapping(FieldName = "ExpressTel", DbType = typeof(String))]
        public System.String ExpressTel
        {
            get { return this.GetPropertyValue<System.String>("ExpressTel"); }
            set { this.SetPropertyValue<System.String>("ExpressTel", value); }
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
        
        /// <summary>
        /// 收款发票 - 发票明细集合
        /// </summary>
        private IReceiptInvoiceRequestLines _ReceiptInvoiceRequestLines;
        /// <summary>
        /// 收款发票 - 发票明细集合
        /// </summary>
        public IReceiptInvoiceRequestLines ReceiptInvoiceRequestLines { get { return _ReceiptInvoiceRequestLines; } }
        
        #endregion
        /// <summary>
        /// 收款开票申请构造函数
        /// </summary>
        public ReceiptInvoiceRequest()
        {
            
            _ReceiptInvoiceRequestLines = new ReceiptInvoiceRequestLines(this);            
            base.SetPropertyValue<IReceiptInvoiceRequestLines>("ReceiptInvoiceRequestLines", _ReceiptInvoiceRequestLines);
            
            this.ObjectType = "ReceiptInvoiceRequest";
        }
    }
}
