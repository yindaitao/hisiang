using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 薪酬项目
    /// </summary>
    public class SalaryItem : BusinessObjectBase, ISalaryItem
    {
        /// <summary>
        /// 薪酬项目
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "SalaryItem")]
        public override string TableName
        {
            get { return "SalaryItem"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 方案编码
        /// </summary>
        [PropertyMapping(FieldName = "SolutionId", DbType = typeof(Int32))]
        public System.Int32? SolutionId
        {
            get { return this.GetPropertyValue<System.Int32?>("SolutionId"); }
            set { this.SetPropertyValue<System.Int32?>("SolutionId", value); }
        }
        
        /// <summary>
        /// 方案名称
        /// </summary>
        [PropertyMapping(FieldName = "SolutionName", DbType = typeof(String), IsLink = true, LinkTable = "SalarySolution", ShowField = "SolutionName", LeftField = "SolutionId", RightField = "DocEntry")]
        public System.String SolutionName
        {
            get { return this.GetPropertyValue<System.String>("SolutionName"); }
            set { this.SetPropertyValue<System.String>("SolutionName", value); }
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
        /// 字段名称
        /// </summary>
        [PropertyMapping(FieldName = "FieldCode", DbType = typeof(String))]
        public System.String FieldCode
        {
            get { return this.GetPropertyValue<System.String>("FieldCode"); }
            set { this.SetPropertyValue<System.String>("FieldCode", value); }
        }
        
        /// <summary>
        /// 项目名称
        /// </summary>
        [PropertyMapping(FieldName = "FieldName", DbType = typeof(String))]
        public System.String FieldName
        {
            get { return this.GetPropertyValue<System.String>("FieldName"); }
            set { this.SetPropertyValue<System.String>("FieldName", value); }
        }
        
        /// <summary>
        /// 类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "SalaryItemType", DbType = typeof(String))]
        public Enumerator.emSalaryItemType SalaryItemType
        {
            get { return this.GetPropertyValue<Enumerator.emSalaryItemType>("SalaryItemType"); }
            set { this.SetPropertyValue<Enumerator.emSalaryItemType>("SalaryItemType", value); }
        }
        
        /// <summary>
        /// 值
        /// </summary>
        [PropertyMapping(FieldName = "Value", DbType = typeof(String))]
        public System.String Value
        {
            get { return this.GetPropertyValue<System.String>("Value"); }
            set { this.SetPropertyValue<System.String>("Value", value); }
        }
        
        /// <summary>
        /// 工资构成（基本项目）
        /// </summary>
        [PropertyMapping(FieldName = "SBIName", DbType = typeof(String), IsLink = true, LinkTable = "SalaryBaseItem", ShowField = "Name", LeftField = "Value", RightField = "Code")]
        public System.String SBIName
        {
            get { return this.GetPropertyValue<System.String>("SBIName"); }
            set { this.SetPropertyValue<System.String>("SBIName", value); }
        }
        
        /// <summary>
        /// 是否允许在薪资表显示
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsVisible", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emYesOrNo IsVisible
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsVisible"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsVisible", value); }
        }
        
        /// <summary>
        /// 是否允许终端显示
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsShowInClient", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emYesOrNo IsShowInClient
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsShowInClient"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsShowInClient", value); }
        }
        
        /// <summary>
        /// 期末是否清除
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CumulIsClear", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo CumulIsClear
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("CumulIsClear"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("CumulIsClear", value); }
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
        [PropertyMapping(FieldName = "ReimbursementTypeName", DbType = typeof(String), IsLink = true, LinkTable = "ReimbursementType", ShowField = "ReimbursementTypeName", LeftField = "ReimbursementTypeCode,CompanyId", RightField = "ReimbursementTypeCode,CompanyId")]
        public System.String ReimbursementTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimbursementTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimbursementTypeName", value); }
        }
        
        /// <summary>
        /// 是否报销
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsRequest", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsRequest
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsRequest"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsRequest", value); }
        }
        
        /// <summary>
        /// 是否备注明细
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsRemarkDetail", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsRemarkDetail
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsRemarkDetail"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsRemarkDetail", value); }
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
        /// 薪酬项目构造函数
        /// </summary>
        public SalaryItem()
        {
            
            this.ObjectType = "SalaryItem";
        }
    }
}
