using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 会计科目
    /// </summary>
    public class V_FI_Acco : BusinessObjectBase, IV_FI_Acco
    {
        /// <summary>
        /// 会计科目
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "V_FI_Acco")]
        public override string TableName
        {
            get { return "V_FI_Acco"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 记账公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String), IsUnionKey = true)]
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
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String), IsPrimary = true)]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }

        /// <summary>
        /// 全名
        /// </summary>
        [PropertyMapping(FieldName = "FullName", DbType = typeof(String))]
        public System.String FullName
        {
            get { return this.GetPropertyValue<System.String>("FullName"); }
            set { this.SetPropertyValue<System.String>("FullName", value); }
        }

        /// <summary>
        /// 外方科目代码
        /// </summary>
        [PropertyMapping(FieldName = "ActCodeF", DbType = typeof(String))]
        public System.String ActCodeF
        {
            get { return this.GetPropertyValue<System.String>("ActCodeF"); }
            set { this.SetPropertyValue<System.String>("ActCodeF", value); }
        }
        
        /// <summary>
        /// 外方科目名称
        /// </summary>
        [PropertyMapping(FieldName = "ActNameF", DbType = typeof(String))]
        public System.String ActNameF
        {
            get { return this.GetPropertyValue<System.String>("ActNameF"); }
            set { this.SetPropertyValue<System.String>("ActNameF", value); }
        }
        
        /// <summary>
        /// 科目描述
        /// </summary>
        [PropertyMapping(FieldName = "ActDesc", DbType = typeof(String))]
        public System.String ActDesc
        {
            get { return this.GetPropertyValue<System.String>("ActDesc"); }
            set { this.SetPropertyValue<System.String>("ActDesc", value); }
        }
        
        /// <summary>
        /// 科目分类
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ActType", DbType = typeof(String), DefaultValue = "P")]
        public Enumerator.emActType ActType
        {
            get { return this.GetPropertyValue<Enumerator.emActType>("ActType"); }
            set { this.SetPropertyValue<Enumerator.emActType>("ActType", value); }
        }
        
        /// <summary>
        /// 父级编码
        /// </summary>
        [PropertyMapping(FieldName = "FatherCode", DbType = typeof(String))]
        public System.String FatherCode
        {
            get { return this.GetPropertyValue<System.String>("FatherCode"); }
            set { this.SetPropertyValue<System.String>("FatherCode", value); }
        }
        
        /// <summary>
        /// 父级名称
        /// </summary>
        [PropertyMapping(FieldName = "FatherName", DbType = typeof(String), IsLink = true, LinkTable = "FI_Acco", ShowField = "Name", LeftField = "FatherCode,InvCompanyId,CompanyId", RightField = "Code,InvCompanyId,CompanyId")]
        public System.String FatherName
        {
            get { return this.GetPropertyValue<System.String>("FatherName"); }
            set { this.SetPropertyValue<System.String>("FatherName", value); }
        }
        
        /// <summary>
        /// 科目层级
        /// </summary>
        [PropertyMapping(FieldName = "ActLevel", DbType = typeof(Int32))]
        public System.Int32 ActLevel
        {
            get { return this.GetPropertyValue<System.Int32>("ActLevel"); }
            set { this.SetPropertyValue<System.Int32>("ActLevel", value); }
        }
        
        /// <summary>
        /// 是否末级
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Final", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Final
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Final"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Final", value); }
        }
        
        /// <summary>
        /// 科目特征
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ActFeat", DbType = typeof(String), DefaultValue = "B")]
        public Enumerator.emActFeat ActFeat
        {
            get { return this.GetPropertyValue<Enumerator.emActFeat>("ActFeat"); }
            set { this.SetPropertyValue<Enumerator.emActFeat>("ActFeat", value); }
        }
        
        /// <summary>
        /// 余额方向
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "BalaDire", DbType = typeof(String), DefaultValue = "B")]
        public Enumerator.emBalaDire BalaDire
        {
            get { return this.GetPropertyValue<Enumerator.emBalaDire>("BalaDire"); }
            set { this.SetPropertyValue<Enumerator.emBalaDire>("BalaDire", value); }
        }
        
        /// <summary>
        /// 科目简码
        /// </summary>
        [PropertyMapping(FieldName = "ActSico", DbType = typeof(String))]
        public System.String ActSico
        {
            get { return this.GetPropertyValue<System.String>("ActSico"); }
            set { this.SetPropertyValue<System.String>("ActSico", value); }
        }
        
        /// <summary>
        /// 科目币种
        /// </summary>
        [PropertyMapping(FieldName = "Currency", DbType = typeof(String))]
        public System.String Currency
        {
            get { return this.GetPropertyValue<System.String>("Currency"); }
            set { this.SetPropertyValue<System.String>("Currency", value); }
        }
        
        /// <summary>
        /// 计量单位
        /// </summary>
        [PropertyMapping(FieldName = "ActQtUnit", DbType = typeof(String))]
        public System.String ActQtUnit
        {
            get { return this.GetPropertyValue<System.String>("ActQtUnit"); }
            set { this.SetPropertyValue<System.String>("ActQtUnit", value); }
        }
        
        /// <summary>
        /// 计量规格
        /// </summary>
        [PropertyMapping(FieldName = "ActQtSpec", DbType = typeof(String))]
        public System.String ActQtSpec
        {
            get { return this.GetPropertyValue<System.String>("ActQtSpec"); }
            set { this.SetPropertyValue<System.String>("ActQtSpec", value); }
        }
        
        /// <summary>
        /// 部门核算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ActDept", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo ActDept
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("ActDept"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("ActDept", value); }
        }
        
        /// <summary>
        /// 辅助项核算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ActProj", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo ActProj
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("ActProj"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("ActProj", value); }
        }
        
        /// <summary>
        /// 允许总账录入
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AllowJE", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo AllowJE
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("AllowJE"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("AllowJE", value); }
        }
        
        /// <summary>
        /// 启用往来核销
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "EnaBpRec", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo EnaBpRec
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("EnaBpRec"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("EnaBpRec", value); }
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
        /// 会计科目构造函数
        /// </summary>
        public V_FI_Acco()
        {
            
            this.ObjectType = "FI_Acco";
        }
    }
}
