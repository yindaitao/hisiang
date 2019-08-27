using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支申请
    /// </summary>
    public class AdvancePay : BusinessObjectBase, IAdvancePay
    {
        /// <summary>
        /// 预支申请
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AdvancePay")]
        public override string TableName
        {
            get { return "AdvancePay"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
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
        /// 预支支付方式
        /// </summary>
        [PropertyMapping(FieldName = "AdvancePayType", DbType = typeof(String))]
        public System.String AdvancePayType
        {
            get { return this.GetPropertyValue<System.String>("AdvancePayType"); }
            set { this.SetPropertyValue<System.String>("AdvancePayType", value); }
        }
        
        /// <summary>
        /// 预支支付方式名称
        /// </summary>
        [PropertyMapping(FieldName = "AdvancePayTypeName", DbType = typeof(String), IsLink = true, LinkTable = "Base_DataDictionaryDetail", ShowField = "FullName", LeftField = "AdvancePayType", RightField = "Code")]
        public System.String AdvancePayTypeName
        {
            get { return this.GetPropertyValue<System.String>("AdvancePayTypeName"); }
            set { this.SetPropertyValue<System.String>("AdvancePayTypeName", value); }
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
        /// 单据审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
        }
        
        /// <summary>
        /// 预支日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDate", DbType = typeof(DateTime))]
        public System.DateTime DocDate
        {
            get { return this.GetPropertyValue<System.DateTime>("DocDate"); }
            set { this.SetPropertyValue<System.DateTime>("DocDate", value); }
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
        /// 预支时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AdvancePayDate", DbType = typeof(DateTime))]
        public System.DateTime? AdvancePayDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AdvancePayDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AdvancePayDate", value); }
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
        /// 预支单据状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ItemStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emItemStatus ItemStatus
        {
            get { return this.GetPropertyValue<Enumerator.emItemStatus>("ItemStatus"); }
            set { this.SetPropertyValue<Enumerator.emItemStatus>("ItemStatus", value); }
        }
        
        /// <summary>
        /// 剩余金额
        /// </summary>
        [PropertyMapping(FieldName = "OpenAmount", DbType = typeof(Decimal))]
        public System.Decimal OpenAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("OpenAmount"); }
            set { this.SetPropertyValue<System.Decimal>("OpenAmount", value); }
        }
        
        /// <summary>
        /// 消耗金额
        /// </summary>
        [PropertyMapping(FieldName = "CloseAmount", DbType = typeof(Decimal))]
        public System.Decimal CloseAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("CloseAmount"); }
            set { this.SetPropertyValue<System.Decimal>("CloseAmount", value); }
        }
        
        /// <summary>
        /// 剩余数量
        /// </summary>
        [PropertyMapping(FieldName = "OpenCount", DbType = typeof(Decimal))]
        public System.Decimal OpenCount
        {
            get { return this.GetPropertyValue<System.Decimal>("OpenCount"); }
            set { this.SetPropertyValue<System.Decimal>("OpenCount", value); }
        }
        
        /// <summary>
        /// 消耗数量
        /// </summary>
        [PropertyMapping(FieldName = "CloseCount", DbType = typeof(Decimal))]
        public System.Decimal CloseCount
        {
            get { return this.GetPropertyValue<System.Decimal>("CloseCount"); }
            set { this.SetPropertyValue<System.Decimal>("CloseCount", value); }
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
        /// 是否付款
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isPay", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo isPay
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("isPay"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("isPay", value); }
        }
        
        /// <summary>
        /// 用途说明
        /// </summary>
        [PropertyMapping(FieldName = "Instructions", DbType = typeof(String))]
        public System.String Instructions
        {
            get { return this.GetPropertyValue<System.String>("Instructions"); }
            set { this.SetPropertyValue<System.String>("Instructions", value); }
        }
        
        /// <summary>
        /// 指定使用范围
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AdvanceUseLimitType", DbType = typeof(String), DefaultValue = "C")]
        public Enumerator.emAdvanceUseLimitType AdvanceUseLimitType
        {
            get { return this.GetPropertyValue<Enumerator.emAdvanceUseLimitType>("AdvanceUseLimitType"); }
            set { this.SetPropertyValue<Enumerator.emAdvanceUseLimitType>("AdvanceUseLimitType", value); }
        }
        
        /// <summary>
        /// 预支使用范围
        /// </summary>
        [PropertyMapping(FieldName = "AdvanceUseLimit", DbType = typeof(String))]
        public System.String AdvanceUseLimit
        {
            get { return this.GetPropertyValue<System.String>("AdvanceUseLimit"); }
            set { this.SetPropertyValue<System.String>("AdvanceUseLimit", value); }
        }
        
        /// <summary>
        /// 预支使用范围名称
        /// </summary>
        [PropertyMapping(FieldName = "AdvanceUseLimitName", DbType = typeof(String), IsLink = true, LinkTable = "Base_DataDictionaryDetail", ShowField = "FullName", LeftField = "AdvanceUseLimit", RightField = "Code")]
        public System.String AdvanceUseLimitName
        {
            get { return this.GetPropertyValue<System.String>("AdvanceUseLimitName"); }
            set { this.SetPropertyValue<System.String>("AdvanceUseLimitName", value); }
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
        public System.Decimal VatRate
        {
            get { return this.GetPropertyValue<System.Decimal>("VatRate"); }
            set { this.SetPropertyValue<System.Decimal>("VatRate", value); }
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
        /// 凭证号
        /// </summary>
        [PropertyMapping(FieldName = "VoucherNo", DbType = typeof(String))]
        public System.String VoucherNo
        {
            get { return this.GetPropertyValue<System.String>("VoucherNo"); }
            set { this.SetPropertyValue<System.String>("VoucherNo", value); }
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
        /// 预支申请-权限用户集合
        /// </summary>
        private IAdvancePayOriginators _AdvancePayOriginators;
        /// <summary>
        /// 预支申请-权限用户集合
        /// </summary>
        public IAdvancePayOriginators AdvancePayOriginators { get { return _AdvancePayOriginators; } }
        
        /// <summary>
        /// 预支申请明细集合
        /// </summary>
        private IAdvancePayLines _AdvancePayLines;
        /// <summary>
        /// 预支申请明细集合
        /// </summary>
        public IAdvancePayLines AdvancePayLines { get { return _AdvancePayLines; } }
        
        #endregion
        /// <summary>
        /// 预支申请构造函数
        /// </summary>
        public AdvancePay()
        {
            
            _AdvancePayOriginators = new AdvancePayOriginators(this);            
            base.SetPropertyValue<IAdvancePayOriginators>("AdvancePayOriginators", _AdvancePayOriginators);
            
            _AdvancePayLines = new AdvancePayLines(this);            
            base.SetPropertyValue<IAdvancePayLines>("AdvancePayLines", _AdvancePayLines);
            
            this.ObjectType = "AdvancePay";
        }
    }
}
