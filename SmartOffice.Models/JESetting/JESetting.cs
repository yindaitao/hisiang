using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板
    /// </summary>
    public class JESetting : BusinessObjectBase, IJESetting
    {
        /// <summary>
        /// 凭证模板
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "JESetting")]
        public override string TableName
        {
            get { return "JESetting"; }
        }
        #region properties
        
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
        /// 可用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Activated", value); }
        }
        
        /// <summary>
        /// 创建人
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
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "JECode", DbType = typeof(String), IsPrimary = true)]
        public System.String JECode
        {
            get { return this.GetPropertyValue<System.String>("JECode"); }
            set { this.SetPropertyValue<System.String>("JECode", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "JEName", DbType = typeof(String))]
        public System.String JEName
        {
            get { return this.GetPropertyValue<System.String>("JEName"); }
            set { this.SetPropertyValue<System.String>("JEName", value); }
        }
        
        /// <summary>
        /// 记账公司Id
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
        /// 进项税科目代码
        /// </summary>
        [PropertyMapping(FieldName = "JAcctCode", DbType = typeof(String))]
        public System.String JAcctCode
        {
            get { return this.GetPropertyValue<System.String>("JAcctCode"); }
            set { this.SetPropertyValue<System.String>("JAcctCode", value); }
        }
        
        /// <summary>
        /// 进项税科目名称
        /// </summary>
        [PropertyMapping(FieldName = "JAcctName", DbType = typeof(String))]
        public System.String JAcctName
        {
            get { return this.GetPropertyValue<System.String>("JAcctName"); }
            set { this.SetPropertyValue<System.String>("JAcctName", value); }
        }
        
        /// <summary>
        /// 销项税科目代码
        /// </summary>
        [PropertyMapping(FieldName = "XAcctCode", DbType = typeof(String))]
        public System.String XAcctCode
        {
            get { return this.GetPropertyValue<System.String>("XAcctCode"); }
            set { this.SetPropertyValue<System.String>("XAcctCode", value); }
        }
        
        /// <summary>
        /// 销项税科目名称
        /// </summary>
        [PropertyMapping(FieldName = "XAcctName", DbType = typeof(String))]
        public System.String XAcctName
        {
            get { return this.GetPropertyValue<System.String>("XAcctName"); }
            set { this.SetPropertyValue<System.String>("XAcctName", value); }
        }
        
        /// <summary>
        /// 手续费科目代码
        /// </summary>
        [PropertyMapping(FieldName = "CAcctCode", DbType = typeof(String))]
        public System.String CAcctCode
        {
            get { return this.GetPropertyValue<System.String>("CAcctCode"); }
            set { this.SetPropertyValue<System.String>("CAcctCode", value); }
        }
        
        /// <summary>
        /// 手续费科目名称
        /// </summary>
        [PropertyMapping(FieldName = "CAcctName", DbType = typeof(String))]
        public System.String CAcctName
        {
            get { return this.GetPropertyValue<System.String>("CAcctName"); }
            set { this.SetPropertyValue<System.String>("CAcctName", value); }
        }
        
        /// <summary>
        /// 记账科目代码
        /// </summary>
        [PropertyMapping(FieldName = "AcctCode", DbType = typeof(String))]
        public System.String AcctCode
        {
            get { return this.GetPropertyValue<System.String>("AcctCode"); }
            set { this.SetPropertyValue<System.String>("AcctCode", value); }
        }
        
        /// <summary>
        /// 记账科目名称
        /// </summary>
        [PropertyMapping(FieldName = "AcctName", DbType = typeof(String))]
        public System.String AcctName
        {
            get { return this.GetPropertyValue<System.String>("AcctName"); }
            set { this.SetPropertyValue<System.String>("AcctName", value); }
        }
        
        /// <summary>
        /// 启用现金流
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isCashFlow", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isCashFlow
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isCashFlow"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isCashFlow", value); }
        }
        
        /// <summary>
        /// 启用业务伙伴核算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isBusinessPartner", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isBusinessPartner
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isBusinessPartner"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isBusinessPartner", value); }
        }
        
        /// <summary>
        /// 启用部门核算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isDepartment", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isDepartment
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isDepartment"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isDepartment", value); }
        }
        
        /// <summary>
        /// 启用人员核算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isPerson", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isPerson
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isPerson"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isPerson", value); }
        }
        
        /// <summary>
        /// 启用项目核算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isProject", DbType = typeof(String))]
        public Enumerator.emYesOrNo? isProject
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("isProject"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("isProject", value); }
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
        /// 凭证模板行集合
        /// </summary>
        private IJESettingLines _JESettingLines;
        /// <summary>
        /// 凭证模板行集合
        /// </summary>
        public IJESettingLines JESettingLines { get { return _JESettingLines; } }
        
        #endregion
        /// <summary>
        /// 凭证模板构造函数
        /// </summary>
        public JESetting()
        {
            
            _JESettingLines = new JESettingLines(this);            
            base.SetPropertyValue<IJESettingLines>("JESettingLines", _JESettingLines);
            
            this.ObjectType = "JESetting";
        }
    }
}
