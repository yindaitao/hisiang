using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务类型
    /// </summary>
    public class V_FI_FinModel : BusinessObjectBase, IV_FI_FinModel
    {
        /// <summary>
        /// 财务类型
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "V_FI_FinModel")]
        public override string TableName
        {
            get { return "V_FI_FinModel"; }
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
        /// 原单据类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String), DefaultValue = "Reimbursement")]
        public Enumerator.emBusinessObject BaseType
        {
            get { return this.GetPropertyValue<Enumerator.emBusinessObject>("BaseType"); }
            set { this.SetPropertyValue<Enumerator.emBusinessObject>("BaseType", value); }
        }
        
        /// <summary>
        /// 模板名称
        /// </summary>
        [PropertyMapping(FieldName = "TempName", DbType = typeof(String))]
        public System.String TempName
        {
            get { return this.GetPropertyValue<System.String>("TempName"); }
            set { this.SetPropertyValue<System.String>("TempName", value); }
        }
        
        /// <summary>
        /// 模板分组
        /// </summary>
        [PropertyMapping(FieldName = "TempGroup", DbType = typeof(String))]
        public System.String TempGroup
        {
            get { return this.GetPropertyValue<System.String>("TempGroup"); }
            set { this.SetPropertyValue<System.String>("TempGroup", value); }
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
        /// 入账期依据
        /// </summary>
        [PropertyMapping(FieldName = "PostingBy", DbType = typeof(String))]
        public System.String PostingBy
        {
            get { return this.GetPropertyValue<System.String>("PostingBy"); }
            set { this.SetPropertyValue<System.String>("PostingBy", value); }
        }

        /// <summary>
        /// 入账期依据名称
        /// </summary>
        [PropertyMapping(FieldName = "PostingByName", DbType = typeof(String))]
        public System.String PostingByName
        {
            get { return this.GetPropertyValue<System.String>("PostingByName"); }
            set { this.SetPropertyValue<System.String>("PostingByName", value); }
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
        /// 摘要取数公式
        /// </summary>
        [PropertyMapping(FieldName = "AbstractForm", DbType = typeof(String))]
        public System.String AbstractForm
        {
            get { return this.GetPropertyValue<System.String>("AbstractForm"); }
            set { this.SetPropertyValue<System.String>("AbstractForm", value); }
        }

        /// <summary>
        /// 摘要展示
        /// </summary>
        [PropertyMapping(FieldName = "AbstractView", DbType = typeof(String))]
        public System.String AbstractView
        {
            get { return this.GetPropertyValue<System.String>("AbstractView"); }
            set { this.SetPropertyValue<System.String>("AbstractView", value); }
        }

        /// <summary>
        /// 附件数
        /// </summary>
        [PropertyMapping(FieldName = "JeBills", DbType = typeof(String))]
        public System.String JeBills
        {
            get { return this.GetPropertyValue<System.String>("JeBills"); }
            set { this.SetPropertyValue<System.String>("JeBills", value); }
        }
        
        /// <summary>
        /// 附件数取数公式
        /// </summary>
        [PropertyMapping(FieldName = "JeBillsForm", DbType = typeof(String))]
        public System.String JeBillsForm
        {
            get { return this.GetPropertyValue<System.String>("JeBillsForm"); }
            set { this.SetPropertyValue<System.String>("JeBillsForm", value); }
        }
        
        /// <summary>
        /// 科目编码
        /// </summary>
        [PropertyMapping(FieldName = "ActCode", DbType = typeof(String))]
        public System.String ActCode
        {
            get { return this.GetPropertyValue<System.String>("ActCode"); }
            set { this.SetPropertyValue<System.String>("ActCode", value); }
        }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        [PropertyMapping(FieldName = "ActName", DbType = typeof(String))]
        public System.String ActName
        {
            get { return this.GetPropertyValue<System.String>("ActName"); }
            set { this.SetPropertyValue<System.String>("ActName", value); }
        }

        /// <summary>
        /// 科目名称
        /// </summary>
        [PropertyMapping(FieldName = "ActFullName", DbType = typeof(String))]
        public System.String ActFullName
        {
            get { return this.GetPropertyValue<System.String>("ActFullName"); }
            set { this.SetPropertyValue<System.String>("ActFullName", value); }
        }

        /// <summary>
        /// 参考1
        /// </summary>
        [PropertyMapping(FieldName = "Ref1", DbType = typeof(String))]
        public System.String Ref1
        {
            get { return this.GetPropertyValue<System.String>("Ref1"); }
            set { this.SetPropertyValue<System.String>("Ref1", value); }
        }
        
        /// <summary>
        /// 参考2
        /// </summary>
        [PropertyMapping(FieldName = "Ref2", DbType = typeof(String))]
        public System.String Ref2
        {
            get { return this.GetPropertyValue<System.String>("Ref2"); }
            set { this.SetPropertyValue<System.String>("Ref2", value); }
        }
        
        /// <summary>
        /// 参考3
        /// </summary>
        [PropertyMapping(FieldName = "Ref3", DbType = typeof(String))]
        public System.String Ref3
        {
            get { return this.GetPropertyValue<System.String>("Ref3"); }
            set { this.SetPropertyValue<System.String>("Ref3", value); }
        }

        /// <summary>
        /// 是否薪酬费用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsSalary", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsSalary
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsSalary"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsSalary", value); }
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
        /// 财务类型-过账规则集合
        /// </summary>
        private IV_FI_FinModel_Postings _FI_FinModel_Postings;
        /// <summary>
        /// 财务类型-过账规则集合
        /// </summary>
        public IV_FI_FinModel_Postings FI_FinModel_Postings { get { return _FI_FinModel_Postings; } }
        
        #endregion
        /// <summary>
        /// 财务类型构造函数
        /// </summary>
        public V_FI_FinModel()
        {
            
            _FI_FinModel_Postings = new V_FI_FinModel_Postings(this);            
            base.SetPropertyValue<IV_FI_FinModel_Postings>("FI_FinModel_Postings", _FI_FinModel_Postings);
            
            this.ObjectType = "V_FI_FinModel";
        }
    }
}
