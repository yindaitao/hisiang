using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 合同
    /// </summary>
    public class Contract : BusinessObjectBase, IContract
    {
        /// <summary>
        /// 合同
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Contract")]
        public override string TableName
        {
            get { return "Contract"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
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
        /// 业务类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(String))]
        public System.String BaseEntry
        {
            get { return this.GetPropertyValue<System.String>("BaseEntry"); }
            set { this.SetPropertyValue<System.String>("BaseEntry", value); }
        }
        
        /// <summary>
        /// 简码
        /// </summary>
        [PropertyMapping(FieldName = "CustShortName", DbType = typeof(String), IsLink = true, LinkTable = "Customer", ShowField = "ShortName", LeftField = "BaseEntry", RightField = "CustCode")]
        public System.String CustShortName
        {
            get { return this.GetPropertyValue<System.String>("CustShortName"); }
            set { this.SetPropertyValue<System.String>("CustShortName", value); }
        }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        [PropertyMapping(FieldName = "CustName", DbType = typeof(String), IsLink = true, LinkTable = "Customer", ShowField = "CustName", LeftField = "BaseEntry", RightField = "CustCode")]
        public System.String CustName
        {
            get { return this.GetPropertyValue<System.String>("CustName"); }
            set { this.SetPropertyValue<System.String>("CustName", value); }
        }
        
        /// <summary>
        /// 简码
        /// </summary>
        [PropertyMapping(FieldName = "ShortName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "ShortName", LeftField = "BaseEntry", RightField = "BPCode")]
        public System.String ShortName
        {
            get { return this.GetPropertyValue<System.String>("ShortName"); }
            set { this.SetPropertyValue<System.String>("ShortName", value); }
        }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        [PropertyMapping(FieldName = "BPName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BPName", LeftField = "BaseEntry", RightField = "BPCode")]
        public System.String BPName
        {
            get { return this.GetPropertyValue<System.String>("BPName"); }
            set { this.SetPropertyValue<System.String>("BPName", value); }
        }
        
        /// <summary>
        /// 总金额
        /// </summary>
        [PropertyMapping(FieldName = "SumAmount", DbType = typeof(Decimal))]
        public System.Decimal SumAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("SumAmount"); }
            set { this.SetPropertyValue<System.Decimal>("SumAmount", value); }
        }
        
        /// <summary>
        /// 税率类型
        /// </summary>
        [PropertyMapping(FieldName = "VatCode", DbType = typeof(String), DefaultValue = "1")]
        public System.String VatCode
        {
            get { return this.GetPropertyValue<System.String>("VatCode"); }
            set { this.SetPropertyValue<System.String>("VatCode", value); }
        }
        
        /// <summary>
        /// 税率类型名称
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
        /// 合同编号
        /// </summary>
        [PropertyMapping(FieldName = "ContractCode", DbType = typeof(String))]
        public System.String ContractCode
        {
            get { return this.GetPropertyValue<System.String>("ContractCode"); }
            set { this.SetPropertyValue<System.String>("ContractCode", value); }
        }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        [PropertyMapping(FieldName = "ContractName", DbType = typeof(String))]
        public System.String ContractName
        {
            get { return this.GetPropertyValue<System.String>("ContractName"); }
            set { this.SetPropertyValue<System.String>("ContractName", value); }
        }
        
        /// <summary>
        /// 合同签订时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "RegDate", DbType = typeof(DateTime))]
        public System.DateTime? RegDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("RegDate"); }
            set { this.SetPropertyValue<System.DateTime?>("RegDate", value); }
        }
        
        /// <summary>
        /// 合同类型
        /// </summary>
        [PropertyMapping(FieldName = "ContractType", DbType = typeof(String))]
        public System.String ContractType
        {
            get { return this.GetPropertyValue<System.String>("ContractType"); }
            set { this.SetPropertyValue<System.String>("ContractType", value); }
        }
        
        /// <summary>
        /// 合同状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ContractStatus", DbType = typeof(String))]
        public Enumerator.emContractStatus? ContractStatus
        {
            get { return this.GetPropertyValue<Enumerator.emContractStatus?>("ContractStatus"); }
            set { this.SetPropertyValue<Enumerator.emContractStatus?>("ContractStatus", value); }
        }
        
        /// <summary>
        /// 合同开始时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime))]
        public System.DateTime? StartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartDate", value); }
        }
        
        /// <summary>
        /// 合同结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(DateTime))]
        public System.DateTime? EndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EndDate", value); }
        }
        
        /// <summary>
        /// 合同期限
        /// </summary>
        [PropertyMapping(FieldName = "ContractLenght", DbType = typeof(String))]
        public System.String ContractLenght
        {
            get { return this.GetPropertyValue<System.String>("ContractLenght"); }
            set { this.SetPropertyValue<System.String>("ContractLenght", value); }
        }
        
        /// <summary>
        /// 甲方名称
        /// </summary>
        [PropertyMapping(FieldName = "First", DbType = typeof(String))]
        public System.String First
        {
            get { return this.GetPropertyValue<System.String>("First"); }
            set { this.SetPropertyValue<System.String>("First", value); }
        }
        
        /// <summary>
        /// 甲方签人信息
        /// </summary>
        [PropertyMapping(FieldName = "FirstContent", DbType = typeof(String))]
        public System.String FirstContent
        {
            get { return this.GetPropertyValue<System.String>("FirstContent"); }
            set { this.SetPropertyValue<System.String>("FirstContent", value); }
        }
        
        /// <summary>
        /// 乙方名称
        /// </summary>
        [PropertyMapping(FieldName = "Second", DbType = typeof(String))]
        public System.String Second
        {
            get { return this.GetPropertyValue<System.String>("Second"); }
            set { this.SetPropertyValue<System.String>("Second", value); }
        }
        
        /// <summary>
        /// 乙方签约人信息
        /// </summary>
        [PropertyMapping(FieldName = "SecondContent", DbType = typeof(String))]
        public System.String SecondContent
        {
            get { return this.GetPropertyValue<System.String>("SecondContent"); }
            set { this.SetPropertyValue<System.String>("SecondContent", value); }
        }
        
        /// <summary>
        /// 合同条款
        /// </summary>
        [PropertyMapping(FieldName = "ContractTerm", DbType = typeof(String))]
        public System.String ContractTerm
        {
            get { return this.GetPropertyValue<System.String>("ContractTerm"); }
            set { this.SetPropertyValue<System.String>("ContractTerm", value); }
        }
        
        /// <summary>
        /// 合同文件路径
        /// </summary>
        [PropertyMapping(FieldName = "FilePath", DbType = typeof(String))]
        public System.String FilePath
        {
            get { return this.GetPropertyValue<System.String>("FilePath"); }
            set { this.SetPropertyValue<System.String>("FilePath", value); }
        }
        
        /// <summary>
        /// 附件
        /// </summary>
        [PropertyMapping(FieldName = "Attachment", DbType = typeof(String))]
        public System.String Attachment
        {
            get { return this.GetPropertyValue<System.String>("Attachment"); }
            set { this.SetPropertyValue<System.String>("Attachment", value); }
        }

        /// <summary>
        /// 负责人Id
        /// </summary>
        [PropertyMapping(FieldName = "ChargeUserId", DbType = typeof(Int32))]
        public System.Int32 ChargeUserId
        {
            get { return this.GetPropertyValue<System.Int32>("ChargeUserId"); }
            set { this.SetPropertyValue<System.Int32>("ChargeUserId", value); }
        }
        /// <summary>
        /// 负责人名称
        /// </summary>
        [PropertyMapping(FieldName = "ChargeUserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "ChargeUserId", RightField = "UserId")]
        public String ChargeUserName
        {
            get { return this.GetPropertyValue<System.String>("ChargeUserName"); }
            set { this.SetPropertyValue<System.String>("ChargeUserName", value); }
        }

        /// <summary>
        /// 是否已收到消息
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsRcvMsg", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsRcvMsg
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsRcvMsg"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsRcvMsg", value); }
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
        /// 合同付款条款集合
        /// </summary>
        private IContractPaymentTerms _ContractPaymentTerms;
        /// <summary>
        /// 合同付款条款集合
        /// </summary>
        public IContractPaymentTerms ContractPaymentTerms { get { return _ContractPaymentTerms; } }
        
        #endregion
        /// <summary>
        /// 合同构造函数
        /// </summary>
        public Contract()
        {
            
            _ContractPaymentTerms = new ContractPaymentTerms(this);            
            base.SetPropertyValue<IContractPaymentTerms>("ContractPaymentTerms", _ContractPaymentTerms);
            
            this.ObjectType = "Contract";
        }
    }
}
