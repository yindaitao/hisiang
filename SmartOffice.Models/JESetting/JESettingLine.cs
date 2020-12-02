using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 凭证模板行
    /// </summary>
    public class JESettingLine : BusinessObjectBase, IJESettingLine
    {
        /// <summary>
        /// 凭证模板行
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "JESettingLine")]
        public override string TableName
        {
            get { return "JESettingLine"; }
        }
        #region properties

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
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
        }

        /// <summary>
        /// 顺序号
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32 VisibleOrder
        {
            get { return this.GetPropertyValue<System.Int32>("VisibleOrder"); }
            set { this.SetPropertyValue<System.Int32>("VisibleOrder", value); }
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
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsLink = true, LinkTable = "JESetting", ShowField = "CompanyId", LeftField = "JECode", RightField = "JECode")]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }

        /// <summary>
        /// 报销类型名称
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeName", DbType = typeof(String), IsLink = true, LinkTable = "ReimbursementType", ShowField = "ReimbursementTypeName", LeftField = "ReimbursementTypeCode,CompanyId", RightField = "ReimbursementTypeCode,CompanyId")]
        public System.String ReimbursementTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeName", value); }
        }

        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "JEType", DbType = typeof(String))]
        public Enumerator.emJEType? JEType
        {
            get { return this.GetPropertyValue<Enumerator.emJEType?>("JEType"); }
            set { this.SetPropertyValue<Enumerator.emJEType?>("JEType", value); }
        }

        ///// <summary>
        ///// 比例
        ///// </summary>
        //[PropertyMapping(FieldName = "Percentage", DbType = typeof(Decimal))]
        //public System.Decimal Percentage
        //{
        //    get { return this.GetPropertyValue<System.Decimal>("Percentage"); }
        //    set { this.SetPropertyValue<System.Decimal>("Percentage", value); }
        //}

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

        #endregion
        /// <summary>
        /// 凭证模板行构造函数
        /// </summary>
        public JESettingLine()
        {

            this.ObjectType = "JESetting";
        }
    }
}
