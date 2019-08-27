using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预支使用记录
    /// </summary>
    public class AdvPayRqtUseLog : BusinessObjectBase, IAdvPayRqtUseLog
    {
        /// <summary>
        /// 预支使用记录
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AdvPayRqtUseLog")]
        public override string TableName
        {
            get { return "AdvPayRqtUseLog"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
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
        /// 单据审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
        }
        
        /// <summary>
        /// 预支明细DocEntry
        /// </summary>
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(Int32))]
        public System.Int32 BaseEntry
        {
            get { return this.GetPropertyValue<System.Int32>("BaseEntry"); }
            set { this.SetPropertyValue<System.Int32>("BaseEntry", value); }
        }
        
        /// <summary>
        /// 预支明细LineNum
        /// </summary>
        [PropertyMapping(FieldName = "BaseLineNum", DbType = typeof(Int32))]
        public System.Int32 BaseLineNum
        {
            get { return this.GetPropertyValue<System.Int32>("BaseLineNum"); }
            set { this.SetPropertyValue<System.Int32>("BaseLineNum", value); }
        }
        
        /// <summary>
        /// 使用人Id
        /// </summary>
        [PropertyMapping(FieldName = "UseUserId", DbType = typeof(Int32))]
        public System.Int32? UseUserId
        {
            get { return this.GetPropertyValue<System.Int32?>("UseUserId"); }
            set { this.SetPropertyValue<System.Int32?>("UseUserId", value); }
        }
        
        /// <summary>
        /// 使用人名称
        /// </summary>
        [PropertyMapping(FieldName = "UseUserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UseUserId", RightField = "UserId")]
        public System.String UseUserName
        {
            get { return this.GetPropertyValue<System.String>("UseUserName"); }
            set { this.SetPropertyValue<System.String>("UseUserName", value); }
        }
        
        /// <summary>
        /// 使用日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocDate", DbType = typeof(DateTime))]
        public System.DateTime? DocDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("DocDate"); }
            set { this.SetPropertyValue<System.DateTime?>("DocDate", value); }
        }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String))]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "OrganizationCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
        }
        
        /// <summary>
        /// 图片名称
        /// </summary>
        [PropertyMapping(FieldName = "ImgName", DbType = typeof(String))]
        public System.String ImgName
        {
            get { return this.GetPropertyValue<System.String>("ImgName"); }
            set { this.SetPropertyValue<System.String>("ImgName", value); }
        }
        
        /// <summary>
        /// 图片路径
        /// </summary>
        [PropertyMapping(FieldName = "Imgs", DbType = typeof(String))]
        public System.String Imgs
        {
            get { return this.GetPropertyValue<System.String>("Imgs"); }
            set { this.SetPropertyValue<System.String>("Imgs", value); }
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
        /// 所属公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "InvCompanyId", RightField = "Code")]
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
        /// 收款公司Id
        /// </summary>
        [PropertyMapping(FieldName = "PayToCompanyId", DbType = typeof(String))]
        public System.String PayToCompanyId
        {
            get { return this.GetPropertyValue<System.String>("PayToCompanyId"); }
            set { this.SetPropertyValue<System.String>("PayToCompanyId", value); }
        }
        
        /// <summary>
        /// 收款公司
        /// </summary>
        [PropertyMapping(FieldName = "PayToCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BranchName", LeftField = "PayToCompanyId", RightField = "DocEntry")]
        public System.String PayToCompanyName
        {
            get { return this.GetPropertyValue<System.String>("PayToCompanyName"); }
            set { this.SetPropertyValue<System.String>("PayToCompanyName", value); }
        }
        
        /// <summary>
        /// 使用金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }
        
        /// <summary>
        /// 使用数量
        /// </summary>
        [PropertyMapping(FieldName = "Count", DbType = typeof(Decimal))]
        public System.Decimal Count
        {
            get { return this.GetPropertyValue<System.Decimal>("Count"); }
            set { this.SetPropertyValue<System.Decimal>("Count", value); }
        }
        
        /// <summary>
        /// 用途说明
        /// </summary>
        [PropertyMapping(FieldName = "Instructions", DbType = typeof(String))]
        public System.String Instructions
        {
            get { return this.GetPropertyValue<System.String>("Instructions"); }
            set { this.SetPropertyValue<System.String>("Instructions", value); }
        }
        
        /// <summary>
        /// 发票类型
        /// </summary>
        [PropertyMapping(FieldName = "VatCode", DbType = typeof(String))]
        public System.String VatCode
        {
            get { return this.GetPropertyValue<System.String>("VatCode"); }
            set { this.SetPropertyValue<System.String>("VatCode", value); }
        }
        
        /// <summary>
        /// 发票类型名称
        /// </summary>
        [PropertyMapping(FieldName = "VatName", DbType = typeof(String), IsLink = true, LinkTable = "Vat", ShowField = "Name", LeftField = "VatCode", RightField = "Code")]
        public System.String VatName
        {
            get { return this.GetPropertyValue<System.String>("VatName"); }
            set { this.SetPropertyValue<System.String>("VatName", value); }
        }
        
        /// <summary>
        /// 税率
        /// </summary>
        [PropertyMapping(FieldName = "VatRate", DbType = typeof(Decimal))]
        public System.Decimal VatRate
        {
            get { return this.GetPropertyValue<System.Decimal>("VatRate"); }
            set { this.SetPropertyValue<System.Decimal>("VatRate", value); }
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
        /// 费用车辆Code
        /// </summary>
        [PropertyMapping(FieldName = "VehicleManagementCode", DbType = typeof(String))]
        public System.String VehicleManagementCode
        {
            get { return this.GetPropertyValue<System.String>("VehicleManagementCode"); }
            set { this.SetPropertyValue<System.String>("VehicleManagementCode", value); }
        }
        
        /// <summary>
        /// 费用车辆名称
        /// </summary>
        [PropertyMapping(FieldName = "VehicleManagementName", DbType = typeof(String), IsLink = true, LinkTable = "VehicleManagement", ShowField = "PlateNumber", LeftField = "VehicleManagementCode", RightField = "Code")]
        public System.String VehicleManagementName
        {
            get { return this.GetPropertyValue<System.String>("VehicleManagementName"); }
            set { this.SetPropertyValue<System.String>("VehicleManagementName", value); }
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
        /// 预支使用记录构造函数
        /// </summary>
        public AdvPayRqtUseLog()
        {
            
            this.ObjectType = "AdvPayRqtUseLog";
        }
    }
}
