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
    public class FixedAssetDepreclationLine : BusinessObjectBase, IFixedAssetDepreclationLine
    {
        /// <summary>
        /// 折旧运行明细
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "FixedAssetDepreclationLine")]
        public override string TableName
        {
            get { return "FixedAssetDepreclationLine"; }
        }
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "AssetCode", DbType = typeof(String), IsPrimary = true)]
        public System.String AssetCode
        {
            get { return this.GetPropertyValue<System.String>("AssetCode"); }
            set { this.SetPropertyValue<System.String>("AssetCode", value); }
        }
        
        /// <summary>
        /// 资产名称
        /// </summary>
        [PropertyMapping(FieldName = "AssetName", DbType = typeof(String))]
        public System.String AssetName
        {
            get { return this.GetPropertyValue<System.String>("AssetName"); }
            set { this.SetPropertyValue<System.String>("AssetName", value); }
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
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjectType
        {
            get { return this.GetPropertyValue<System.String>("ObjectType"); }
            set { this.SetPropertyValue<System.String>("ObjectType", value); }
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
        /// 行状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "LineStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emLineStatus LineStatus
        {
            get { return this.GetPropertyValue<Enumerator.emLineStatus>("LineStatus"); }
            set { this.SetPropertyValue<Enumerator.emLineStatus>("LineStatus", value); }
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
        /// 付费的客户公司
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsLink = true, LinkTable = "FixedAssets", ShowField = "CompanyId", LeftField = "AssetCode", RightField = "AssetCode")]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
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
        public FixedAssetDepreclationLine()
        {
            
            this.ObjectType = "FixedAssets";
        }
    }
}
