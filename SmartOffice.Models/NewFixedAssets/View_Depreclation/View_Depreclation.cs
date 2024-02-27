using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 折旧运行明细
    /// </summary>
    public class View_Depreclation : BusinessObjectBase, IView_Depreclation
    {
        /// <summary>
        /// 折旧运行明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "View_Depreclation")]
        public override string TableName
        {
            get { return "View_Depreclation"; }
        }
        #region properties
        
        /// <summary>
        /// 资产代码
        /// </summary>
        [PropertyMapping(FieldName = "ItemCode", DbType = typeof(String), IsPrimary = true)]
        public System.String ItemCode
        {
            get { return this.GetPropertyValue<System.String>("ItemCode"); }
            set { this.SetPropertyValue<System.String>("ItemCode", value); }
        }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        [PropertyMapping(FieldName = "ItemName", DbType = typeof(String))]
        public System.String ItemName
        {
            get { return this.GetPropertyValue<System.String>("ItemName"); }
            set { this.SetPropertyValue<System.String>("ItemName", value); }
        }

        /// <summary>
        /// 资产类别
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AssetTypeCode", DbType = typeof(String))]
        public Enumerator.emAssetType AssetTypeCode
        {
            get { return this.GetPropertyValue<Enumerator.emAssetType>("AssetTypeCode"); }
            set { this.SetPropertyValue<Enumerator.emAssetType>("AssetTypeCode", value); }
        }

        /// <summary>
        /// 费用名称
        /// </summary>
        [PropertyMapping(FieldName = "CostTypeCode", DbType = typeof(String))]
        public System.String CostTypeCode
        {
            get { return this.GetPropertyValue<System.String>("CostTypeCode"); }
            set { this.SetPropertyValue<System.String>("CostTypeCode", value); }
        }

        /// <summary>
        /// 费用名称
        /// </summary>
        [PropertyMapping(FieldName = "CostTypeName", DbType = typeof(String))]
        public System.String CostTypeName
        {
            get { return this.GetPropertyValue<System.String>("CostTypeName"); }
            set { this.SetPropertyValue<System.String>("CostTypeName", value); }
        }

        /// <summary>
        /// 原值
        /// </summary>
        [PropertyMapping(FieldName = "APC", DbType = typeof(Decimal))]
        public System.Decimal APC
        {
            get { return this.GetPropertyValue<System.Decimal>("APC"); }
            set { this.SetPropertyValue<System.Decimal>("APC", value); }
        }
        
        /// <summary>
        /// 折旧
        /// </summary>
        [PropertyMapping(FieldName = "OrDpAcc", DbType = typeof(Decimal))]
        public System.Decimal OrDpAcc
        {
            get { return this.GetPropertyValue<System.Decimal>("OrDpAcc"); }
            set { this.SetPropertyValue<System.Decimal>("OrDpAcc", value); }
        }
        
        /// <summary>
        /// 残值
        /// </summary>
        [PropertyMapping(FieldName = "SalvageVal", DbType = typeof(Decimal))]
        public System.Decimal SalvageVal
        {
            get { return this.GetPropertyValue<System.Decimal>("SalvageVal"); }
            set { this.SetPropertyValue<System.Decimal>("SalvageVal", value); }
        }
        
        /// <summary>
        /// 折旧开始日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DprStartData", DbType = typeof(DateTime))]
        public System.DateTime? DprStartData
        {
            get { return this.GetPropertyValue<System.DateTime?>("DprStartData"); }
            set { this.SetPropertyValue<System.DateTime?>("DprStartData", value); }
        }
        
        /// <summary>
        /// 折旧结束日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DprEndData", DbType = typeof(DateTime))]
        public System.DateTime? DprEndData
        {
            get { return this.GetPropertyValue<System.DateTime?>("DprEndData"); }
            set { this.SetPropertyValue<System.DateTime?>("DprEndData", value); }
        }
        
        /// <summary>
        /// 使用年限
        /// </summary>
        [PropertyMapping(FieldName = "UsefulLife", DbType = typeof(Int32))]
        public System.Int32? UsefulLife
        {
            get { return this.GetPropertyValue<System.Int32?>("UsefulLife"); }
            set { this.SetPropertyValue<System.Int32?>("UsefulLife", value); }
        }
        
        /// <summary>
        /// 折旧运行日期
        /// </summary>
        [PropertyMapping(FieldName = "DepreclationDate", DbType = typeof(String))]
        public System.String DepreclationDate
        {
            get { return this.GetPropertyValue<System.String>("DepreclationDate"); }
            set { this.SetPropertyValue<System.String>("DepreclationDate", value); }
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
        [PropertyMapping(FieldName = "InvOrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "InvOrganizationCode", RightField = "Code")]
        public System.String InvOrganizationName
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationName"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationName", value); }
        }
        
        /// <summary>
        /// 折旧金额
        /// </summary>
        [PropertyMapping(FieldName = "DepreciationAmount", DbType = typeof(Decimal))]
        public System.Decimal DepreciationAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("DepreciationAmount"); }
            set { this.SetPropertyValue<System.Decimal>("DepreciationAmount", value); }
        }

        /// <summary>
        /// 结转金额
        /// </summary>
        [PropertyMapping(FieldName = "CarryoverAmount", DbType = typeof(Decimal))]
        public System.Decimal CarryoverAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("CarryoverAmount"); }
            set { this.SetPropertyValue<System.Decimal>("CarryoverAmount", value); }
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
        /// 行状态
        /// </summary>
        [PropertyMapping(FieldName = "LineStatus", DbType = typeof(String))]
        public System.String LineStatus
        {
            get { return this.GetPropertyValue<System.String>("LineStatus"); }
            set { this.SetPropertyValue<System.String>("LineStatus", value); }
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
        /// 折旧运行明细构造函数
        /// </summary>
        public View_Depreclation()
        {
            
           
        }
    }
}
