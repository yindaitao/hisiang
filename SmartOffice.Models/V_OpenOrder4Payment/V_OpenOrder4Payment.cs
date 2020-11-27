using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 未清需要付款的单据
    /// </summary>
    public class V_OpenOrder4Payment : BusinessObjectBase, IV_OpenOrder4Payment
    {
        /// <summary>
        /// 未清需要付款的单据
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "V_OpenOrder4Payment")]
        public override string TableName
        {
            get { return "V_OpenOrder4Payment"; }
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
        /// 单据编号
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
        public System.String ObjType
        {
            get { return this.GetPropertyValue<System.String>("ObjType"); }
            set { this.SetPropertyValue<System.String>("ObjType", value); }
        }

        /// <summary>
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjectTypeName", DbType = typeof(String))]
        public System.String ObjectTypeName
        {
            get { return this.GetPropertyValue<System.String>("ObjectTypeName"); }
            set { this.SetPropertyValue<System.String>("ObjectTypeName", value); }
        }

        /// <summary>
        /// 费用编码
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeCode", DbType = typeof(String))]
        public System.String ReimbursementTypeCode
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeCode"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeCode", value); }
        }

        /// <summary>
        /// 费用名称
        /// </summary>
        [PropertyMapping(FieldName = "ReimbursementTypeName", DbType = typeof(String))]
        public System.String ReimbursementTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeName", value); }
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
        [PropertyMapping(FieldName = "Creator", DbType = typeof(String))]
        public System.String Creator
        {
            get { return this.GetPropertyValue<System.String>("Creator"); }
            set { this.SetPropertyValue<System.String>("Creator", value); }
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
        /// 记账公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String))]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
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
        /// 收款公司编码
        /// </summary>
        [PropertyMapping(FieldName = "BPCode", DbType = typeof(String))]
        public System.String BPCode
        {
            get { return this.GetPropertyValue<System.String>("BPCode"); }
            set { this.SetPropertyValue<System.String>("BPCode", value); }
        }

        /// <summary>
        /// 收款公司名称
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
        /// 凭单备注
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

        #endregion
        #region Collection

        #endregion
        /// <summary>
        /// 未清需要付款的单据构造函数
        /// </summary>
        public V_OpenOrder4Payment()
        {
            
        }
    }
}
