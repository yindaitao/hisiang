using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 收款开票
    /// </summary>
    public class ReceiptInvoice : BusinessObjectBase, IReceiptInvoice
    {
        /// <summary>
        /// 收款开票
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ReceiptInvoice")]
        public override string TableName
        {
            get { return "ReceiptInvoice"; }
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
        /// 审批次数
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalCount", DbType = typeof(Int32))]
        public System.Int32? ApprovalCount
        {
            get { return this.GetPropertyValue<System.Int32?>("ApprovalCount"); }
            set { this.SetPropertyValue<System.Int32?>("ApprovalCount", value); }
        }
        
        /// <summary>
        /// 标记审批中
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "_IsApproving", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo _IsApproving
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("_IsApproving"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("_IsApproving", value); }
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
        /// 申请日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDate", DbType = typeof(DateTime))]
        public System.DateTime DocDate
        {
            get { return this.GetPropertyValue<System.DateTime>("DocDate"); }
            set { this.SetPropertyValue<System.DateTime>("DocDate", value); }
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
        /// 付费的客户公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }
        
        /// <summary>
        /// 付费的客户公司
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Company", ShowField = "CompanyName", LeftField = "CompanyId", RightField = "CompanyId")]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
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
        [PropertyMapping(FieldName = "BPName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BPName", LeftField = "BPCode", RightField = "BPCode")]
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
        [PropertyMapping(FieldName = "BranchName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ACName", LeftField = "BranchId", RightField = "ACCode")]
        public System.String BranchName
        {
            get { return this.GetPropertyValue<System.String>("BranchName"); }
            set { this.SetPropertyValue<System.String>("BranchName", value); }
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
        /// 支付方式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PaymentType", DbType = typeof(String))]
        public Enumerator.emPaymentType? PaymentType
        {
            get { return this.GetPropertyValue<Enumerator.emPaymentType?>("PaymentType"); }
            set { this.SetPropertyValue<Enumerator.emPaymentType?>("PaymentType", value); }
        }
        
        /// <summary>
        /// 凭证号
        /// </summary>
        [PropertyMapping(FieldName = "VoucherNo", DbType = typeof(String))]
        public System.String VoucherNo
        {
            get { return this.GetPropertyValue<System.String>("VoucherNo"); }
            set { this.SetPropertyValue<System.String>("VoucherNo", value); }
        }
        
        /// <summary>
        /// 完结日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "PayDate", DbType = typeof(DateTime))]
        public System.DateTime? PayDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("PayDate"); }
            set { this.SetPropertyValue<System.DateTime?>("PayDate", value); }
        }
        
        /// <summary>
        /// 受理银行
        /// </summary>
        [PropertyMapping(FieldName = "BankCode", DbType = typeof(String))]
        public System.String BankCode
        {
            get { return this.GetPropertyValue<System.String>("BankCode"); }
            set { this.SetPropertyValue<System.String>("BankCode", value); }
        }
        
        /// <summary>
        /// 受理银行
        /// </summary>
        [PropertyMapping(FieldName = "BankName", DbType = typeof(String), IsLink = true, LinkTable = "Bank", ShowField = "BankName", LeftField = "BankCode", RightField = "Code")]
        public System.String BankName
        {
            get { return this.GetPropertyValue<System.String>("BankName"); }
            set { this.SetPropertyValue<System.String>("BankName", value); }
        }
        
        /// <summary>
        /// 银行账户
        /// </summary>
        [PropertyMapping(FieldName = "BankAccount", DbType = typeof(String))]
        public System.String BankAccount
        {
            get { return this.GetPropertyValue<System.String>("BankAccount"); }
            set { this.SetPropertyValue<System.String>("BankAccount", value); }
        }
        
        /// <summary>
        /// 手续费币种
        /// </summary>
        [PropertyMapping(FieldName = "CommiessionCurrency", DbType = typeof(String))]
        public System.String CommiessionCurrency
        {
            get { return this.GetPropertyValue<System.String>("CommiessionCurrency"); }
            set { this.SetPropertyValue<System.String>("CommiessionCurrency", value); }
        }
        
        /// <summary>
        /// 手续费
        /// </summary>
        [PropertyMapping(FieldName = "Commiession", DbType = typeof(Decimal))]
        public System.Decimal Commiession
        {
            get { return this.GetPropertyValue<System.Decimal>("Commiession"); }
            set { this.SetPropertyValue<System.Decimal>("Commiession", value); }
        }
        
        /// <summary>
        /// 是否记账
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsJE", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsJE
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsJE"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsJE", value); }
        }
        
        /// <summary>
        /// 财务凭证号
        /// </summary>
        [PropertyMapping(FieldName = "JournalEntry", DbType = typeof(String))]
        public System.String JournalEntry
        {
            get { return this.GetPropertyValue<System.String>("JournalEntry"); }
            set { this.SetPropertyValue<System.String>("JournalEntry", value); }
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
        /// 发票明细集合
        /// </summary>
        private IReceiptInvoiceLines _ReceiptInvoiceLines;
        /// <summary>
        /// 发票明细集合
        /// </summary>
        public IReceiptInvoiceLines ReceiptInvoiceLines { get { return _ReceiptInvoiceLines; } }
        
        /// <summary>
        /// 收款开票行 - 来源单据集合
        /// </summary>
        private IReceiptInvoiceSources _ReceiptInvoiceSources;
        /// <summary>
        /// 收款开票行 - 来源单据集合
        /// </summary>
        public IReceiptInvoiceSources ReceiptInvoiceSources { get { return _ReceiptInvoiceSources; } }
        
        /// <summary>
        /// 收款开票行 - 发票项目集合
        /// </summary>
        private IReceiptInvoiceInvoiceItems _ReceiptInvoiceInvoiceItems;
        /// <summary>
        /// 收款开票行 - 发票项目集合
        /// </summary>
        public IReceiptInvoiceInvoiceItems ReceiptInvoiceInvoiceItems { get { return _ReceiptInvoiceInvoiceItems; } }
        
        #endregion
        /// <summary>
        /// 收款开票构造函数
        /// </summary>
        public ReceiptInvoice()
        {
            
            _ReceiptInvoiceLines = new ReceiptInvoiceLines(this);            
            base.SetPropertyValue<IReceiptInvoiceLines>("ReceiptInvoiceLines", _ReceiptInvoiceLines);
            
            _ReceiptInvoiceSources = new ReceiptInvoiceSources(this);            
            base.SetPropertyValue<IReceiptInvoiceSources>("ReceiptInvoiceSources", _ReceiptInvoiceSources);
            
            _ReceiptInvoiceInvoiceItems = new ReceiptInvoiceInvoiceItems(this);            
            base.SetPropertyValue<IReceiptInvoiceInvoiceItems>("ReceiptInvoiceInvoiceItems", _ReceiptInvoiceInvoiceItems);
            
            this.ObjectType = "ReceiptInvoice";
        }
    }
}
