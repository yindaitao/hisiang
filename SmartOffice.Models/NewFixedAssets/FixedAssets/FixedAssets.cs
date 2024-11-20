using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;
using SmartOffice.Models.Models;

namespace SmartOffice.Models
{
    /// <summary>
    /// 资产主数据
    /// </summary>
    public class FixedAssets : BusinessObjectBase, IFixedAssets
    {
        /// <summary>
        /// 资产主数据
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "FixedAssets")]
        public override string TableName
        {
            get { return "FixedAssets"; }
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
        /// 资产状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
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
        /// 资产代码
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
        /// 外文名称
        /// </summary>
        [PropertyMapping(FieldName = "ForeignName", DbType = typeof(String))]
        public System.String ForeignName
        {
            get { return this.GetPropertyValue<System.String>("ForeignName"); }
            set { this.SetPropertyValue<System.String>("ForeignName", value); }
        }
        
        ///// <summary>
        ///// 资产类别
        ///// </summary>
        //[PropertyMapping(FieldName = "AssetTypeCode", DbType = typeof(String))]
        //public System.String AssetTypeCode
        //{
        //    get { return this.GetPropertyValue<System.String>("AssetTypeCode"); }
        //    set { this.SetPropertyValue<System.String>("AssetTypeCode", value); }
        //}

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
        /// 资产类别
        /// </summary>
        [PropertyMapping(FieldName = "AssetTypeName", DbType = typeof(String), IsLink = true, LinkTable = "AssetAccount", ShowField = "Name", LeftField = "AssetTypeCode", RightField = "Code")]
        public System.String AssetTypeName
        {
            get { return this.GetPropertyValue<System.String>("AssetTypeName"); }
            set { this.SetPropertyValue<System.String>("AssetTypeName", value); }
        }
        
        /// <summary>
        /// 数量
        /// </summary>
        [PropertyMapping(FieldName = "Qty", DbType = typeof(Int32))]
        public System.Int32? Qty
        {
            get { return this.GetPropertyValue<System.Int32?>("Qty"); }
            set { this.SetPropertyValue<System.Int32?>("Qty", value); }
        }
        
        /// <summary>
        /// 资本化日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "CapData", DbType = typeof(DateTime))]
        public System.DateTime? CapData
        {
            get { return this.GetPropertyValue<System.DateTime?>("CapData"); }
            set { this.SetPropertyValue<System.DateTime?>("CapData", value); }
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
        /// 剩余年限
        /// </summary>
        [PropertyMapping(FieldName = "RemainLife", DbType = typeof(Int32))]
        public System.Int32? RemainLife
        {
            get { return this.GetPropertyValue<System.Int32?>("RemainLife"); }
            set { this.SetPropertyValue<System.Int32?>("RemainLife", value); }
        }
        
        /// <summary>
        /// 存放位置
        /// </summary>
        [PropertyMapping(FieldName = "Location", DbType = typeof(String))]
        public System.String Location
        {
            get { return this.GetPropertyValue<System.String>("Location"); }
            set { this.SetPropertyValue<System.String>("Location", value); }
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
        /// 部门编码
        /// </summary>
        [PropertyMapping(FieldName = "InvOrganizationCode", DbType = typeof(String))]
        public System.String InvOrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationCode"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationCode", value); }
        }

        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "InvOrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "InvOrganizationCode", RightField = "Code")]
        public System.String InvOrganizationName
        {
            get { return this.GetPropertyValue<System.String>("InvOrganizationName"); }
            set { this.SetPropertyValue<System.String>("InvOrganizationName", value); }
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
        /// 基础单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }

        /// <summary>
        /// 基础单据
        /// </summary>
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(Int32))]
        public System.Int32 BaseEntry
        {
            get { return this.GetPropertyValue<System.Int32>("BaseEntry"); }
            set { this.SetPropertyValue<System.Int32>("BaseEntry", value); }
        }

        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref1", DbType = typeof(String))]
        public System.String ref1
        {
            get { return this.GetPropertyValue<System.String>("ref1"); }
            set { this.SetPropertyValue<System.String>("ref1", value); }
        }
        
        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref2", DbType = typeof(String))]
        public System.String ref2
        {
            get { return this.GetPropertyValue<System.String>("ref2"); }
            set { this.SetPropertyValue<System.String>("ref2", value); }
        }
        
        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref3", DbType = typeof(String))]
        public System.String ref3
        {
            get { return this.GetPropertyValue<System.String>("ref3"); }
            set { this.SetPropertyValue<System.String>("ref3", value); }
        }
        
        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref4", DbType = typeof(String))]
        public System.String ref4
        {
            get { return this.GetPropertyValue<System.String>("ref4"); }
            set { this.SetPropertyValue<System.String>("ref4", value); }
        }
        
        /// <summary>
        /// ref
        /// </summary>
        [PropertyMapping(FieldName = "ref5", DbType = typeof(String))]
        public System.String ref5
        {
            get { return this.GetPropertyValue<System.String>("ref5"); }
            set { this.SetPropertyValue<System.String>("ref5", value); }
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
        /// 资产图片存储集合
        /// </summary>
        private IFixedAssetImageLines _FixedAssetImageLines;
        /// <summary>
        /// 资产图片存储集合
        /// </summary>
        public IFixedAssetImageLines FixedAssetImageLines { get { return _FixedAssetImageLines; } }
        /// <summary>
        /// 折旧运行明细集合
        /// </summary>
        private IFixedAssetDepreclationLines _FixedAssetDepreclationLines;
        /// <summary>
        /// 折旧运行明细集合
        /// </summary>
        public IFixedAssetDepreclationLines FixedAssetDepreclationLines { get { return _FixedAssetDepreclationLines; } }

        /// <summary>
        /// 分摊明细
        /// </summary>
        private IFixedAssetDividingLines _FixedAssetDividingLines;
        /// <summary>
        /// 分摊明细
        /// </summary>
        public IFixedAssetDividingLines FixedAssetDividingLines { get { return _FixedAssetDividingLines; } }

        #endregion
        /// <summary>
        /// 资产主数据构造函数
        /// </summary>
        public FixedAssets()
        {

            _FixedAssetImageLines = new FixedAssetImageLines(this);
            base.SetPropertyValue<IFixedAssetImageLines>("FixedAssetImageLines", _FixedAssetImageLines);

            _FixedAssetDepreclationLines = new FixedAssetDepreclationLines(this);
            base.SetPropertyValue<IFixedAssetDepreclationLines>("FixedAssetDepreclationLines", _FixedAssetDepreclationLines);

            _FixedAssetDividingLines = new FixedAssetDividingLines(this);
            base.SetPropertyValue<IFixedAssetDividingLines>("FixedAssetDividingLines", _FixedAssetDividingLines);

            this.ObjectType = "FixedAssets";
        }
    }
}
