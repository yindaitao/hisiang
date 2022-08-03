using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证
    /// </summary>
    public class V_FI_JournalEntry : BusinessObjectBase, IV_FI_JournalEntry
    {
        /// <summary>
        /// 财务凭证
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "FI_JournalEntry")]
        public override string TableName
        {
            get { return "FI_JournalEntry"; }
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
        [PropertyMapping(FieldName = "InvOrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,InvOrganizationCode", RightField = "CompanyId,Code")]
        public System.String InvOrganizationName
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationName"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationName", value); }
        }
        
        /// <summary>
        /// 数据源
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DataSource", DbType = typeof(String), DefaultValue = "I")]
        public Enumerator.emDataSource DataSource
        {
            get { return this.GetPropertyValue<Enumerator.emDataSource>("DataSource"); }
            set { this.SetPropertyValue<Enumerator.emDataSource>("DataSource", value); }
        }
        
        /// <summary>
        /// 源单据编码
        /// </summary>
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(Int32))]
        public System.Int32? BaseEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("BaseEntry"); }
            set { this.SetPropertyValue<System.Int32?>("BaseEntry", value); }
        }
        
        /// <summary>
        /// 源单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }
        
        /// <summary>
        /// 凭证类型
        /// </summary>
        [PropertyMapping(FieldName = "JeType", DbType = typeof(String))]
        public System.String JeType
        {
            get { return this.GetPropertyValue<System.String>("JeType"); }
            set { this.SetPropertyValue<System.String>("JeType", value); }
        }
        
        /// <summary>
        /// 凭证类型名称
        /// </summary>
        [PropertyMapping(FieldName = "JeTypeName", DbType = typeof(String), IsLink = true, LinkTable = "FI_JeType", ShowField = "Name", LeftField = "JeType", RightField = "Code")]
        public System.String JeTypeName
        {
            get { return this.GetPropertyValue<System.String>("JeTypeName"); }
            set { this.SetPropertyValue<System.String>("JeTypeName", value); }
        }
        
        /// <summary>
        /// 凭证编号
        /// </summary>
        [PropertyMapping(FieldName = "JeNo", DbType = typeof(String))]
        public System.String JeNo
        {
            get { return this.GetPropertyValue<System.String>("JeNo"); }
            set { this.SetPropertyValue<System.String>("JeNo", value); }
        }
        
        /// <summary>
        /// 凭证日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "JeDate", DbType = typeof(DateTime))]
        public System.DateTime JeDate
        {
            get { return this.GetPropertyValue<System.DateTime>("JeDate"); }
            set { this.SetPropertyValue<System.DateTime>("JeDate", value); }
        }
        
        /// <summary>
        /// 会计年度
        /// </summary>
        [PropertyMapping(FieldName = "AcctYear", DbType = typeof(Int32))]
        public System.Int32 AcctYear
        {
            get { return this.GetPropertyValue<System.Int32>("AcctYear"); }
            set { this.SetPropertyValue<System.Int32>("AcctYear", value); }
        }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        [PropertyMapping(FieldName = "AcctPeriod", DbType = typeof(Int32))]
        public System.Int32 AcctPeriod
        {
            get { return this.GetPropertyValue<System.Int32>("AcctPeriod"); }
            set { this.SetPropertyValue<System.Int32>("AcctPeriod", value); }
        }
        
        /// <summary>
        /// 附件数
        /// </summary>
        [PropertyMapping(FieldName = "JeBills", DbType = typeof(Int32))]
        public System.Int32? JeBills
        {
            get { return this.GetPropertyValue<System.Int32?>("JeBills"); }
            set { this.SetPropertyValue<System.Int32?>("JeBills", value); }
        }
        
        /// <summary>
        /// 凭证扩展分类
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "JeExtType", DbType = typeof(String), DefaultValue = "G")]
        public Enumerator.emJeExtType JeExtType
        {
            get { return this.GetPropertyValue<Enumerator.emJeExtType>("JeExtType"); }
            set { this.SetPropertyValue<Enumerator.emJeExtType>("JeExtType", value); }
        }
        
        /// <summary>
        /// 凭证冲销类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "JeRecType", DbType = typeof(String), DefaultValue = "G")]
        public Enumerator.emJeRecType JeRecType
        {
            get { return this.GetPropertyValue<Enumerator.emJeRecType>("JeRecType"); }
            set { this.SetPropertyValue<Enumerator.emJeRecType>("JeRecType", value); }
        }
        
        /// <summary>
        /// 打印次数
        /// </summary>
        [PropertyMapping(FieldName = "PrintedCount", DbType = typeof(Int32))]
        public System.Int32 PrintedCount
        {
            get { return this.GetPropertyValue<System.Int32>("PrintedCount"); }
            set { this.SetPropertyValue<System.Int32>("PrintedCount", value); }
        }
        
        /// <summary>
        /// 审批人ID
        /// </summary>
        [PropertyMapping(FieldName = "Approver", DbType = typeof(Int32), IsLink = true, LinkTable = "ApprovalNote", ShowField = "Approver", LeftField = "ApproveNoteEntry", RightField = "DocEntry")]
        public System.Int32? Approver
        {
            get { return this.GetPropertyValue<System.Int32?>("Approver"); }
            set { this.SetPropertyValue<System.Int32?>("Approver", value); }
        }
        
        /// <summary>
        /// 当前审批人
        /// </summary>
        [PropertyMapping(FieldName = "ApproverName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "Approver", RightField = "UserId")]
        public System.String ApproverName
        {
            get { return this.GetPropertyValue<System.String>("ApproverName"); }
            set { this.SetPropertyValue<System.String>("ApproverName", value); }
        }
        
        /// <summary>
        /// 记账人
        /// </summary>
        [PropertyMapping(FieldName = "Tallyer", DbType = typeof(Int32))]
        public System.Int32? Tallyer
        {
            get { return this.GetPropertyValue<System.Int32?>("Tallyer"); }
            set { this.SetPropertyValue<System.Int32?>("Tallyer", value); }
        }
        
        /// <summary>
        /// 记账人名称
        /// </summary>
        [PropertyMapping(FieldName = "TallyerName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "Tallyer", RightField = "UserId")]
        public System.String TallyerName
        {
            get { return this.GetPropertyValue<System.String>("TallyerName"); }
            set { this.SetPropertyValue<System.String>("TallyerName", value); }
        }
        
        /// <summary>
        /// 记账标识
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Posted", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Posted
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Posted"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Posted", value); }
        }
        
        /// <summary>
        /// 摘要
        /// </summary>
        [PropertyMapping(FieldName = "Abstract", DbType = typeof(String))]
        public System.String Abstract
        {
            get { return this.GetPropertyValue<System.String>("Abstract"); }
            set { this.SetPropertyValue<System.String>("Abstract", value); }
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
        /// 财务凭证-行表集合
        /// </summary>
        private IV_FI_JournalEntry_Lines _FI_JournalEntry_Lines;
        /// <summary>
        /// 财务凭证-行表集合
        /// </summary>
        public IV_FI_JournalEntry_Lines FI_JournalEntry_Lines { get { return _FI_JournalEntry_Lines; } }
        
        #endregion
        /// <summary>
        /// 财务凭证构造函数
        /// </summary>
        public V_FI_JournalEntry()
        {
            
            _FI_JournalEntry_Lines = new V_FI_JournalEntry_Lines(this);            
            base.SetPropertyValue<IV_FI_JournalEntry_Lines>("FI_JournalEntry_Lines", _FI_JournalEntry_Lines);
            
            this.ObjectType = "FI_JournalEntry";
        }
    }
}
