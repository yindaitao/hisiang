using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 付款单
    /// </summary>
    public class Payment : BusinessObjectBase, IPayment
    {
        /// <summary>
        /// 付款单
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Payment")]
        public override string TableName
        {
            get { return "Payment"; }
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
        /// 审批次数
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalCount", DbType = typeof(Int32))]
        public System.Int32? ApprovalCount
        {
            get { return this.GetPropertyValue<System.Int32?>("ApprovalCount"); }
            set { this.SetPropertyValue<System.Int32?>("ApprovalCount", value); }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 其他提示
        /// </summary>
        [PropertyMapping(FieldName = "OtherTip", DbType = typeof(String))]
        public System.String OtherTip
        {
            get { return this.GetPropertyValue<System.String>("OtherTip"); }
            set { this.SetPropertyValue<System.String>("OtherTip", value); }
        }


        /// <summary>
        /// 是否冲应付款
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsRepaymentAccountsPayable", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsRepaymentAccountsPayable
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsRepaymentAccountsPayable"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsRepaymentAccountsPayable", value); }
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
        /// 最晚付款日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDate", DbType = typeof(DateTime))]
        public System.DateTime DocDate
        {
            get { return this.GetPropertyValue<System.DateTime>("DocDate"); }
            set { this.SetPropertyValue<System.DateTime>("DocDate", value); }
        }
        
        /// <summary>
        /// 业务伙伴编码
        /// </summary>
        [PropertyMapping(FieldName = "BPCode", DbType = typeof(String))]
        public System.String BPCode
        {
            get { return this.GetPropertyValue<System.String>("BPCode"); }
            set { this.SetPropertyValue<System.String>("BPCode", value); }
        }
        
        /// <summary>
        /// 业务伙伴名称
        /// </summary>
        [PropertyMapping(FieldName = "BPName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BPName", LeftField = "BPCode", RightField = "BPCode")]
        public System.String BPName
        {
            get { return this.GetPropertyValue<System.String>("BPName"); }
            set { this.SetPropertyValue<System.String>("BPName", value); }
        }
        
        /// <summary>
        /// 开户银行
        /// </summary>
        [PropertyMapping(FieldName = "Bank", DbType = typeof(String))]
        public System.String Bank
        {
            get { return this.GetPropertyValue<System.String>("Bank"); }
            set { this.SetPropertyValue<System.String>("Bank", value); }
        }
        
        /// <summary>
        /// 开户名
        /// </summary>
        [PropertyMapping(FieldName = "AccountName", DbType = typeof(String))]
        public System.String AccountName
        {
            get { return this.GetPropertyValue<System.String>("AccountName"); }
            set { this.SetPropertyValue<System.String>("AccountName", value); }
        }
        
        /// <summary>
        /// 账号
        /// </summary>
        [PropertyMapping(FieldName = "AccountCode", DbType = typeof(String))]
        public System.String AccountCode
        {
            get { return this.GetPropertyValue<System.String>("AccountCode"); }
            set { this.SetPropertyValue<System.String>("AccountCode", value); }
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
        /// 费用类型Code
        /// </summary>
        [PropertyMapping(FieldName = "CostTypeCode", DbType = typeof(String))]
        public System.String CostTypeCode
        {
            get { return this.GetPropertyValue<System.String>("CostTypeCode"); }
            set { this.SetPropertyValue<System.String>("CostTypeCode", value); }
        }

        /// <summary>
        /// 费用类型名称
        /// </summary>
        [PropertyMapping(FieldName = "CostTypeName", DbType = typeof(String), IsLink = true, LinkTable = "CostType", ShowField = "Name", LeftField = "CostTypeCode,CompanyId", RightField = "Code,CompanyId")]
        public System.String CostTypeName
        {
            get { return this.GetPropertyValue<System.String>("CostTypeName"); }
            set { this.SetPropertyValue<System.String>("CostTypeName", value); }
        }

        /// <summary>
        /// 费用类型类型
        /// </summary>
        [PropertyMapping(FieldName = "CostTypeType", DbType = typeof(String), IsLink = true, LinkTable = "CostType", ShowField = "Type", LeftField = "CostTypeCode,CompanyId", RightField = "Code,CompanyId")]
        public System.String CostTypeType
        {
            get { return this.GetPropertyValue<System.String>("CostTypeType"); }
            set { this.SetPropertyValue<System.String>("CostTypeType", value); }
        }
        
        /// <summary>
        /// 合同Id
        /// </summary>
        [PropertyMapping(FieldName = "ContractEntry", DbType = typeof(Int32))]
        public System.Int32? ContractEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("ContractEntry"); }
            set { this.SetPropertyValue<System.Int32?>("ContractEntry", value); }
        }
        
        /// <summary>
        /// 合同编码
        /// </summary>
        [PropertyMapping(FieldName = "ContractCode", DbType = typeof(String), IsLink = true, LinkTable = "Contract", ShowField = "ContractCode", LeftField = "ContractEntry", RightField = "DocEntry")]
        public System.String ContractCode
        {
            get { return this.GetPropertyValue<System.String>("ContractCode"); }
            set { this.SetPropertyValue<System.String>("ContractCode", value); }
        }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        [PropertyMapping(FieldName = "ContractName", DbType = typeof(String), IsLink = true, LinkTable = "Contract", ShowField = "ContractName", LeftField = "ContractEntry", RightField = "DocEntry")]
        public System.String ContractName
        {
            get { return this.GetPropertyValue<System.String>("ContractName"); }
            set { this.SetPropertyValue<System.String>("ContractName", value); }
        }
        
        /// <summary>
        /// 合同条款
        /// </summary>
        [PropertyMapping(FieldName = "ContractTerm", DbType = typeof(String), IsLink = true, LinkTable = "Contract", ShowField = "ContractTerm", LeftField = "ContractEntry", RightField = "DocEntry")]
        public System.String ContractTerm
        {
            get { return this.GetPropertyValue<System.String>("ContractTerm"); }
            set { this.SetPropertyValue<System.String>("ContractTerm", value); }
        }
        
        /// <summary>
        /// 类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ReimbursementType", DbType = typeof(String))]
        public Enumerator.emReimbursementType? ReimbursementType
        {
            get { return this.GetPropertyValue<Enumerator.emReimbursementType?>("ReimbursementType"); }
            set { this.SetPropertyValue<Enumerator.emReimbursementType?>("ReimbursementType", value); }
        }
        
        /// <summary>
        /// 分摊类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ShareType", DbType = typeof(String))]
        public Enumerator.emShareType? ShareType
        {
            get { return this.GetPropertyValue<Enumerator.emShareType?>("ShareType"); }
            set { this.SetPropertyValue<Enumerator.emShareType?>("ShareType", value); }
        }
        
        /// <summary>
        /// 支付方式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PayType", DbType = typeof(String), DefaultValue = "B")]
        public Enumerator.emPayType PayType
        {
            get { return this.GetPropertyValue<Enumerator.emPayType>("PayType"); }
            set { this.SetPropertyValue<Enumerator.emPayType>("PayType", value); }
        }
        
        /// <summary>
        /// 支付方式代码
        /// </summary>
        [PropertyMapping(FieldName = "PaymentTypeCode", DbType = typeof(String))]
        public System.String PaymentTypeCode
        {
            get { return this.GetPropertyValue<System.String>("PaymentTypeCode"); }
            set { this.SetPropertyValue<System.String>("PaymentTypeCode", value); }
        }
        
        /// <summary>
        /// 支付方式名称
        /// </summary>
        [PropertyMapping(FieldName = "PaymentTypeName", DbType = typeof(String))]
        public System.String PaymentTypeName
        {
            get { return this.GetPropertyValue<System.String>("PaymentTypeName"); }
            set { this.SetPropertyValue<System.String>("PaymentTypeName", value); }
        }
        
        /// <summary>
        /// 是否需要开票
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Invoice", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Invoice
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Invoice"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Invoice", value); }
        }
        
        /// <summary>
        /// 是否先票后款
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "InvoiceFirst", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo InvoiceFirst
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("InvoiceFirst"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("InvoiceFirst", value); }
        }
        
        /// <summary>
        /// 需支付金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }

        /// <summary>
        /// 原币金额
        /// </summary>
        [PropertyMapping(FieldName = "FcMoney", DbType = typeof(Decimal))]
        public System.Decimal FcMoney
        {
            get { return this.GetPropertyValue<System.Decimal>("FcMoney"); }
            set { this.SetPropertyValue<System.Decimal>("FcMoney", value); }
        }

        /// <summary>
        /// 币种
        /// </summary>
        [PropertyMapping(FieldName = "FcCurrency", DbType = typeof(String))]
        public System.String FcCurrency
        {
            get { return this.GetPropertyValue<System.String>("FcCurrency"); }
            set { this.SetPropertyValue<System.String>("FcCurrency", value); }
        }

        /// <summary>
        /// 兑换汇率
        /// </summary>
        [PropertyMapping(FieldName = "ExchRate", DbType = typeof(Decimal))]
        public System.Decimal ExchRate
        {
            get { return this.GetPropertyValue<System.Decimal>("ExchRate"); }
            set { this.SetPropertyValue<System.Decimal>("ExchRate", value); }
        }

        /// <summary>
        /// 汇兑损益
        /// </summary>
        [PropertyMapping(FieldName = "ExchangeLoss", DbType = typeof(Decimal))]
        public System.Decimal ExchangeLoss
        {
            get { return this.GetPropertyValue<System.Decimal>("ExchangeLoss"); }
            set { this.SetPropertyValue<System.Decimal>("ExchangeLoss", value); }
        }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String))]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }
        
        /// <summary>
        /// 记账公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ACName", LeftField = "InvCompanyId", RightField = "ACCode")]
        public System.String InvCompanyName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyName", value); }
        }
        
        /// <summary>
        /// 所属部门Id
        /// </summary>
        [PropertyMapping(FieldName = "InvOrganizationCode", DbType = typeof(String))]
        public System.String InvOrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationCode"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationCode", value); }
        }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        [PropertyMapping(FieldName = "InvOrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "InvOrganizationCode", RightField = "Code")]
        public System.String InvOrganizationName
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationName"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationName", value); }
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
        [PropertyMapping(FieldName = "BaseTypeName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessObject", ShowField = "ObjectName", LeftField = "BaseType,CompanyId", RightField = "ObjectCode,CompanyId")]
        public System.String BaseTypeName
        {
            get { return this.GetPropertyValue<System.String>("BaseTypeName"); }
            set { this.SetPropertyValue<System.String>("BaseTypeName", value); }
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
        /// 付款日期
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
        public System.Decimal? Commiession
        {
            get { return this.GetPropertyValue<System.Decimal?>("Commiession"); }
            set { this.SetPropertyValue<System.Decimal?>("Commiession", value); }
        }
        
        /// <summary>
        /// 支付水单
        /// </summary>
        [PropertyMapping(FieldName = "Attachments", DbType = typeof(String))]
        public System.String Attachments
        {
            get { return this.GetPropertyValue<System.String>("Attachments"); }
            set { this.SetPropertyValue<System.String>("Attachments", value); }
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
        /// 发票类型
        /// </summary>
        [PropertyMapping(FieldName = "VatCode", DbType = typeof(String))]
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
        /// 发票日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "InvoiceDate", DbType = typeof(DateTime))]
        public System.DateTime? InvoiceDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("InvoiceDate"); }
            set { this.SetPropertyValue<System.DateTime?>("InvoiceDate", value); }
        }
        
        /// <summary>
        /// 发票号
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceNo", DbType = typeof(String))]
        public System.String InvoiceNo
        {
            get { return this.GetPropertyValue<System.String>("InvoiceNo"); }
            set { this.SetPropertyValue<System.String>("InvoiceNo", value); }
        }
        
        /// <summary>
        /// 单据张数
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceQty", DbType = typeof(Int32), DefaultValue = "1")]
        public System.Int32 InvoiceQty
        {
            get { return this.GetPropertyValue<System.Int32>("InvoiceQty"); }
            set { this.SetPropertyValue<System.Int32>("InvoiceQty", value); }
        }
        
        /// <summary>
        /// 附件
        /// </summary>
        [PropertyMapping(FieldName = "Enclosure", DbType = typeof(String))]
        public System.String Enclosure
        {
            get { return this.GetPropertyValue<System.String>("Enclosure"); }
            set { this.SetPropertyValue<System.String>("Enclosure", value); }
        }
        
        /// <summary>
        /// 发票附件名称
        /// </summary>
        [PropertyMapping(FieldName = "EnclosureName", DbType = typeof(String))]
        public System.String EnclosureName
        {
            get { return this.GetPropertyValue<System.String>("EnclosureName"); }
            set { this.SetPropertyValue<System.String>("EnclosureName", value); }
        }
        
        /// <summary>
        /// 后补发票
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsWaitInvoice", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsWaitInvoice
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsWaitInvoice"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsWaitInvoice", value); }
        }

        /// <summary>
        /// 财务类型号
        /// </summary>
        [PropertyMapping(FieldName = "FinModelEntry", DbType = typeof(Int32))]
        public System.Int32? FinModelEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("FinModelEntry"); }
            set { this.SetPropertyValue<System.Int32?>("FinModelEntry", value); }
        }

        /// <summary>
        /// 私人费用人Id
        /// </summary>
        [PropertyMapping(FieldName = "EmployeePersonId", DbType = typeof(String))]
        public System.String EmployeePersonId
        {
            get { return this.GetPropertyValue<System.String>("EmployeePersonId"); }
            set { this.SetPropertyValue<System.String>("EmployeePersonId", value); }
        }

        /// <summary>
        /// 私人费用人名称
        /// </summary>
        [PropertyMapping(FieldName = "EmployeePersonName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeName", LeftField = "EmployeePersonId", RightField = "EmployeeId")]
        public System.String EmployeePersonName
        {
            get { return this.GetPropertyValue<System.String>("EmployeePersonName"); }
            set { this.SetPropertyValue<System.String>("EmployeePersonName", value); }
        }

        /// <summary>
        /// 往来科目
        /// </summary>
        [PropertyMapping(FieldName = "CurrentAco", DbType = typeof(String))]
        public System.String CurrentAco
        {
            get { return this.GetPropertyValue<System.String>("CurrentAco"); }
            set { this.SetPropertyValue<System.String>("CurrentAco", value); }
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
        /// 付款单明细集合
        /// </summary>
        private IPaymentDetailLines _PaymentDetailLines;
        /// <summary>
        /// 付款单明细集合
        /// </summary>
        public IPaymentDetailLines PaymentDetailLines { get { return _PaymentDetailLines; } }
        
        /// <summary>
        /// 付款申请分摊指定明细集合
        /// </summary>
        private IPaymentDividingLines _PaymentDividingLines;
        /// <summary>
        /// 付款申请分摊指定明细集合
        /// </summary>
        public IPaymentDividingLines PaymentDividingLines { get { return _PaymentDividingLines; } }
        
        /// <summary>
        /// 文件管理明细集合
        /// </summary>
        private IPaymentAttLines _PaymentAttLines;
        /// <summary>
        /// 文件管理明细集合
        /// </summary>
        public IPaymentAttLines PaymentAttLines { get { return _PaymentAttLines; } }


        /// <summary>
        /// 冲应付款明细集合
        /// </summary>
        private IPaymentAccountsPayableLines _PaymentAccountsPayableLines;
        /// <summary>
        /// 冲应付款明细集合
        /// </summary>
        public IPaymentAccountsPayableLines PaymentAccountsPayableLines { get { return _PaymentAccountsPayableLines; } }

        #endregion
        /// <summary>
        /// 付款单构造函数
        /// </summary>
        public Payment()
        {
            
            _PaymentDetailLines = new PaymentDetailLines(this);            
            base.SetPropertyValue<IPaymentDetailLines>("PaymentDetailLines", _PaymentDetailLines);
            
            _PaymentDividingLines = new PaymentDividingLines(this);            
            base.SetPropertyValue<IPaymentDividingLines>("PaymentDividingLines", _PaymentDividingLines);
            
            _PaymentAttLines = new PaymentAttLines(this);            
            base.SetPropertyValue<IPaymentAttLines>("PaymentAttLines", _PaymentAttLines);


            _PaymentAccountsPayableLines = new PaymentAccountsPayableLines(this);
            base.SetPropertyValue<IPaymentAccountsPayableLines>("PaymentAccountsPayableLines", _PaymentAccountsPayableLines);

            this.ObjectType = "Payment";
        }
    }
}
