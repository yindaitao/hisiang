using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 剩余带薪假记录
    /// </summary>
    public class RemainSalaryHolidayLog : BusinessObjectBase, IRemainSalaryHolidayLog
    {
        /// <summary>
        /// 剩余带薪假记录
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "RemainSalaryHolidayLog")]
        public override string TableName
        {
            get { return "RemainSalaryHolidayLog"; }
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
        /// 员工Id
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32))]
        public System.Int32 UserId
        {
            get { return this.GetPropertyValue<System.Int32>("UserId"); }
            set { this.SetPropertyValue<System.Int32>("UserId", value); }
        }
        
        /// <summary>
        /// 员工
        /// </summary>
        [PropertyMapping(FieldName = "UserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UserId", RightField = "UserId")]
        public System.String UserName
        {
            get { return this.GetPropertyValue<System.String>("UserName"); }
            set { this.SetPropertyValue<System.String>("UserName", value); }
        }
        
        /// <summary>
        /// 员工状态
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeStatus", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeStatus", LeftField = "UserId", RightField = "UserId")]
        public System.String EmployeeStatus
        {
            get { return this.GetPropertyValue<System.String>("EmployeeStatus"); }
            set { this.SetPropertyValue<System.String>("EmployeeStatus", value); }
        }
        
        /// <summary>
        /// 入职日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime), IsLink = true, LinkTable = "Employee", ShowField = "StartDate", LeftField = "UserId", RightField = "UserId")]
        public System.DateTime? StartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartDate", value); }
        }
        
        /// <summary>
        /// 年度
        /// </summary>
        [PropertyMapping(FieldName = "Year", DbType = typeof(String))]
        public System.String Year
        {
            get { return this.GetPropertyValue<System.String>("Year"); }
            set { this.SetPropertyValue<System.String>("Year", value); }
        }
        
        /// <summary>
        /// 月份
        /// </summary>
        [PropertyMapping(FieldName = "Month", DbType = typeof(String))]
        public System.String Month
        {
            get { return this.GetPropertyValue<System.String>("Month"); }
            set { this.SetPropertyValue<System.String>("Month", value); }
        }
        
        /// <summary>
        /// 请假类型
        /// </summary>
        [PropertyMapping(FieldName = "HolidayType", DbType = typeof(String))]
        public System.String HolidayType
        {
            get { return this.GetPropertyValue<System.String>("HolidayType"); }
            set { this.SetPropertyValue<System.String>("HolidayType", value); }
        }
        
        /// <summary>
        /// 请假类型描述
        /// </summary>
        [PropertyMapping(FieldName = "HolidayTypeName", DbType = typeof(String), IsLink = true, LinkTable = "HolidayType", ShowField = "Name", LeftField = "HolidayType", RightField = "Code")]
        public System.String HolidayTypeName
        {
            get { return this.GetPropertyValue<System.String>("HolidayTypeName"); }
            set { this.SetPropertyValue<System.String>("HolidayTypeName", value); }
        }
        
        /// <summary>
        /// 总数量
        /// </summary>
        [PropertyMapping(FieldName = "TotalNum", DbType = typeof(Decimal), DefaultValue = "0")]
        public System.Decimal TotalNum
        {
            get { return this.GetPropertyValue<System.Decimal>("TotalNum"); }
            set { this.SetPropertyValue<System.Decimal>("TotalNum", value); }
        }
        
        /// <summary>
        /// 剩余数量
        /// </summary>
        [PropertyMapping(FieldName = "RemainNum", DbType = typeof(Decimal), DefaultValue = "0")]
        public System.Decimal RemainNum
        {
            get { return this.GetPropertyValue<System.Decimal>("RemainNum"); }
            set { this.SetPropertyValue<System.Decimal>("RemainNum", value); }
        }
        
        /// <summary>
        /// 启用开始时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EnabledSdt", DbType = typeof(DateTime))]
        public System.DateTime? EnabledSdt
        {
            get { return this.GetPropertyValue<System.DateTime?>("EnabledSdt"); }
            set { this.SetPropertyValue<System.DateTime?>("EnabledSdt", value); }
        }
        
        /// <summary>
        /// 启用结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EnabledEdt", DbType = typeof(DateTime))]
        public System.DateTime? EnabledEdt
        {
            get { return this.GetPropertyValue<System.DateTime?>("EnabledEdt"); }
            set { this.SetPropertyValue<System.DateTime?>("EnabledEdt", value); }
        }
        
        /// <summary>
        /// 是否允许累加使用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CanSplitUse", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emYesOrNo CanSplitUse
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("CanSplitUse"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("CanSplitUse", value); }
        }
        
        /// <summary>
        /// 计量单位
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "UnitText", DbType = typeof(String), DefaultValue = "D")]
        public Enumerator.emUnitText UnitText
        {
            get { return this.GetPropertyValue<Enumerator.emUnitText>("UnitText"); }
            set { this.SetPropertyValue<Enumerator.emUnitText>("UnitText", value); }
        }
        
        /// <summary>
        /// 是否循环计算扩展
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsCCExtend", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsCCExtend
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsCCExtend"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsCCExtend", value); }
        }
        
        /// <summary>
        /// 循环计算扩展备注
        /// </summary>
        [PropertyMapping(FieldName = "CCERemarks", DbType = typeof(String))]
        public System.String CCERemarks
        {
            get { return this.GetPropertyValue<System.String>("CCERemarks"); }
            set { this.SetPropertyValue<System.String>("CCERemarks", value); }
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
        /// 剩余带薪假记录构造函数
        /// </summary>
        public RemainSalaryHolidayLog()
        {
            
            this.ObjectType = "RemainSalaryHolidayLog";
        }
    }
}
