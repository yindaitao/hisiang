using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销财务费用确认
    /// </summary>
    public class JESimulationData : BusinessObjectBase, IJESimulationData
    {
        /// <summary>
        /// 报销财务费用确认
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "JESimulationData")]
        public override string TableName
        {
            get { return "JESimulationData"; }
        }
        #region properties

        /// <summary>
        /// 付费的客户公司Id
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsPrimary = true)]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }

        /// <summary>
        /// 所属公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String), IsUnionKey = true)]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }

        /// <summary>
        /// 单据类型
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String), IsUnionKey = true)]
        public System.String ObjType
        {
            get { return this.GetPropertyValue<System.String>("ObjType"); }
            set { this.SetPropertyValue<System.String>("ObjType", value); }
        }

        /// <summary>
        /// 单据号
        /// </summary>
        [PropertyMapping(FieldName = "DocEntry", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 DocEntry
        {
            get { return this.GetPropertyValue<System.Int32>("DocEntry"); }
            set { this.SetPropertyValue<System.Int32>("DocEntry", value); }
        }

        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "AcctCode", DbType = typeof(String))]
        public System.String AcctCode
        {
            get { return this.GetPropertyValue<System.String>("AcctCode"); }
            set { this.SetPropertyValue<System.String>("AcctCode", value); }
        }

        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "AcctName", DbType = typeof(String))]
        public System.String AcctName
        {
            get { return this.GetPropertyValue<System.String>("AcctName"); }
            set { this.SetPropertyValue<System.String>("AcctName", value); }
        }

        /// <summary>
        /// 金额
        /// </summary>
        [PropertyMapping(FieldName = "Debit", DbType = typeof(Decimal))]
        public System.Decimal? Debit
        {
            get { return this.GetPropertyValue<System.Decimal?>("Debit"); }
            set { this.SetPropertyValue<System.Decimal?>("Debit", value); }
        }

        /// <summary>
        /// 金额
        /// </summary>
        [PropertyMapping(FieldName = "Credit", DbType = typeof(Decimal))]
        public System.Decimal? Credit
        {
            get { return this.GetPropertyValue<System.Decimal?>("Credit"); }
            set { this.SetPropertyValue<System.Decimal?>("Credit", value); }
        }

        /// <summary>
        /// 现金流
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CashFlow", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo CashFlow
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("CashFlow"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("CashFlow", value); }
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
        /// 报销财务费用确认构造函数
        /// </summary>
        public JESimulationData()
        {

        }
    }
}
