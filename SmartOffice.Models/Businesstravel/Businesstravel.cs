using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 差旅费申请
    /// </summary>
    public class Businesstravel : BusinessObjectBase, IBusinesstravel
    {
        /// <summary>
        /// 差旅费申请
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Businesstravel")]
        public override string TableName
        {
            get { return "Businesstravel"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 出差事由
        /// </summary>
        [PropertyMapping(FieldName = "Reasons", DbType = typeof(String))]
        public System.String Reasons
        {
            get { return this.GetPropertyValue<System.String>("Reasons"); }
            set { this.SetPropertyValue<System.String>("Reasons", value); }
        }
        
        /// <summary>
        /// 出差天数
        /// </summary>
        [PropertyMapping(FieldName = "Days", DbType = typeof(Decimal))]
        public System.Decimal Days
        {
            get { return this.GetPropertyValue<System.Decimal>("Days"); }
            set { this.SetPropertyValue<System.Decimal>("Days", value); }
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
        [PropertyMapping(FieldName = "ApproveNoteEntry", DbType = typeof(int))]
        public System.Int32? ApproveNoteEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("ApproveNoteEntry"); }
            set { this.SetPropertyValue<System.Int32?>("ApproveNoteEntry", value); }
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
        /// 账号
        /// </summary>
        [PropertyMapping(FieldName = "AccountNumber", DbType = typeof(String), DefaultValue = "1")]
        public System.String AccountNumber
        {
            get { return this.GetPropertyValue<System.String>("AccountNumber"); }
            set { this.SetPropertyValue<System.String>("AccountNumber", value); }
        }
        
        /// <summary>
        /// 受理单位(银行)
        /// </summary>
        [PropertyMapping(FieldName = "AcceptingUnit", DbType = typeof(String), DefaultValue = "1")]
        public System.String AcceptingUnit
        {
            get { return this.GetPropertyValue<System.String>("AcceptingUnit"); }
            set { this.SetPropertyValue<System.String>("AcceptingUnit", value); }
        }
        
        /// <summary>
        /// 是否冲借款
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsRepaymentBorrow", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emIsRepaymentBorrow IsRepaymentBorrow
        {
            get { return this.GetPropertyValue<Enumerator.emIsRepaymentBorrow>("IsRepaymentBorrow"); }
            set { this.SetPropertyValue<Enumerator.emIsRepaymentBorrow>("IsRepaymentBorrow", value); }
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
        /// 部门编码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String))]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "OrganizationCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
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
        /// 出差补贴金额
        /// </summary>
        [PropertyMapping(FieldName = "AllowanceAmount", DbType = typeof(Decimal), DefaultValue = "0")]
        public System.Decimal AllowanceAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("AllowanceAmount"); }
            set { this.SetPropertyValue<System.Decimal>("AllowanceAmount", value); }
        }

        /// <summary>
        /// 冲销总额
        /// </summary>
        [PropertyMapping(FieldName = "RepaymentAmount", DbType = typeof(Decimal))]
        public System.Decimal RepaymentAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("RepaymentAmount"); }
            set { this.SetPropertyValue<System.Decimal>("RepaymentAmount", value); }
        }
        
        /// <summary>
        /// 预借金额
        /// </summary>
        [PropertyMapping(FieldName = "BorrowAmount", DbType = typeof(Decimal))]
        public System.Decimal BorrowAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("BorrowAmount"); }
            set { this.SetPropertyValue<System.Decimal>("BorrowAmount", value); }
        }
        
        /// <summary>
        /// 补领金额
        /// </summary>
        [PropertyMapping(FieldName = "ReceiveAmount", DbType = typeof(Decimal))]
        public System.Decimal ReceiveAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("ReceiveAmount"); }
            set { this.SetPropertyValue<System.Decimal>("ReceiveAmount", value); }
        }
        
        /// <summary>
        /// 退还金额
        /// </summary>
        [PropertyMapping(FieldName = "ReturnAmount", DbType = typeof(Decimal))]
        public System.Decimal ReturnAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("ReturnAmount"); }
            set { this.SetPropertyValue<System.Decimal>("ReturnAmount", value); }
        }
        
        /// <summary>
        /// 报销类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ItemType", DbType = typeof(String), DefaultValue = "P")]
        public Enumerator.emItemType ItemType
        {
            get { return this.GetPropertyValue<Enumerator.emItemType>("ItemType"); }
            set { this.SetPropertyValue<Enumerator.emItemType>("ItemType", value); }
        }
        
        /// <summary>
        /// 分摊类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "FenTanType", DbType = typeof(String))]
        public Enumerator.emFenTanType? FenTanType
        {
            get { return this.GetPropertyValue<Enumerator.emFenTanType?>("FenTanType"); }
            set { this.SetPropertyValue<Enumerator.emFenTanType?>("FenTanType", value); }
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
        /// 报销日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDate", DbType = typeof(DateTime))]
        public System.DateTime DocDate
        {
            get { return this.GetPropertyValue<System.DateTime>("DocDate"); }
            set { this.SetPropertyValue<System.DateTime>("DocDate", value); }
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
        [PropertyMapping(FieldName = "ReimbursementTypeName", DbType = typeof(String), IsLink = true, LinkTable = "ReimbursementType", ShowField = "ReimbursementTypeName", LeftField = "ReimbursementTypeCode", RightField = "ReimbursementTypeCode")]
        public System.String ReimbursementTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeName", value); }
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
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(Int32))]
        public System.Int32? BaseEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("BaseEntry"); }
            set { this.SetPropertyValue<System.Int32?>("BaseEntry", value); }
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
        /// 审批次数
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalCount", DbType = typeof(Int32), DefaultValue = "1")]
        public System.Int32 ApprovalCount
        {
            get { return this.GetPropertyValue<System.Int32>("ApprovalCount"); }
            set { this.SetPropertyValue<System.Int32>("ApprovalCount", value); }
        }

        /// <summary>
        /// 原始单据编号
        /// </summary>
        [PropertyMapping(FieldName = "OriginalDocEntry", DbType = typeof(Int32))]
        public System.Int32? OriginalDocEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("OriginalDocEntry"); }
            set { this.SetPropertyValue<System.Int32?>("OriginalDocEntry", value); }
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
        /// 所属公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BranchName", LeftField = "InvCompanyId", RightField = "DocEntry")]
        public System.String InvCompanyName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyName", value); }
        }
        
        /// <summary>
        /// 收款公司Id
        /// </summary>
        [PropertyMapping(FieldName = "PayToCompanyId", DbType = typeof(String))]
        public System.String PayToCompanyId
        {
            get { return this.GetPropertyValue<System.String>("PayToCompanyId"); }
            set { this.SetPropertyValue<System.String>("PayToCompanyId", value); }
        }
        
        /// <summary>
        /// 收款公司
        /// </summary>
        [PropertyMapping(FieldName = "PayToCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BranchName", LeftField = "PayToCompanyId", RightField = "DocEntry")]
        public System.String PayToCompanyName
        {
            get { return this.GetPropertyValue<System.String>("PayToCompanyName"); }
            set { this.SetPropertyValue<System.String>("PayToCompanyName", value); }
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
        [PropertyMapping(FieldName = "CostTypeName", DbType = typeof(String), IsLink = true, LinkTable = "CostType", ShowField = "CostTypeName", LeftField = "CostTypeCode", RightField = "CostTypeCode")]
        public System.String CostTypeName
        {
            get { return this.GetPropertyValue<System.String>("CostTypeName"); }
            set { this.SetPropertyValue<System.String>("CostTypeName", value); }
        }
        
        /// <summary>
        /// 所属部门
        /// </summary>
        [PropertyMapping(FieldName = "InvDepartment", DbType = typeof(String))]
        public System.String InvDepartment
        {
            get { return this.GetPropertyValue<System.String>("InvDepartment"); }
            set { this.SetPropertyValue<System.String>("InvDepartment", value); }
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
        /// 支付水单
        /// </summary>
        [PropertyMapping(FieldName = "Attachments", DbType = typeof(String))]
        public System.String Attachments
        {
            get { return this.GetPropertyValue<System.String>("Attachments"); }
            set { this.SetPropertyValue<System.String>("Attachments", value); }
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
        /// 差旅费申请明细集合
        /// </summary>
        private IBusinesstravelLines _BusinesstravelLines;
        /// <summary>
        /// 差旅费申请明细集合
        /// </summary>
        public IBusinesstravelLines BusinesstravelLines { get { return _BusinesstravelLines; } }
        
        /// <summary>
        /// 差旅费报销冲销借款明细集合
        /// </summary>
        private IBusinesstravelRepaymentLines _BusinesstravelRepaymentLines;
        /// <summary>
        /// 差旅费报销冲销借款明细集合
        /// </summary>
        public IBusinesstravelRepaymentLines BusinesstravelRepaymentLines { get { return _BusinesstravelRepaymentLines; } }
        
        /// <summary>
        /// 差旅费报销分摊指定明细集合
        /// </summary>
        private IBusinesstravelDividingLines _BusinesstravelDividingLines;
        /// <summary>
        /// 差旅费报销分摊指定明细集合
        /// </summary>
        public IBusinesstravelDividingLines BusinesstravelDividingLines { get { return _BusinesstravelDividingLines; } }
        
        #endregion
        /// <summary>
        /// 差旅费申请构造函数
        /// </summary>
        public Businesstravel()
        {
            
            _BusinesstravelLines = new BusinesstravelLines(this);            
            base.SetPropertyValue<IBusinesstravelLines>("BusinesstravelLines", _BusinesstravelLines);
            
            _BusinesstravelRepaymentLines = new BusinesstravelRepaymentLines(this);            
            base.SetPropertyValue<IBusinesstravelRepaymentLines>("BusinesstravelRepaymentLines", _BusinesstravelRepaymentLines);
            
            _BusinesstravelDividingLines = new BusinesstravelDividingLines(this);            
            base.SetPropertyValue<IBusinesstravelDividingLines>("BusinesstravelDividingLines", _BusinesstravelDividingLines);
            
            this.ObjectType = "Businesstravel";
        }
    }
}
