using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 工资明细表
    /// </summary>
    public class Salary : BusinessObjectBase, ISalary
    {
        /// <summary>
        /// 工资明细表
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Salary")]
        public override string TableName
        {
            get { return "Salary"; }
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
        /// 同行人Id
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeId", DbType = typeof(String))]
        public System.String EmployeeId
        {
            get { return this.GetPropertyValue<System.String>("EmployeeId"); }
            set { this.SetPropertyValue<System.String>("EmployeeId", value); }
        }
        
        /// <summary>
        /// 同行人名称
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeName", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String EmployeeName
        {
            get { return this.GetPropertyValue<System.String>("EmployeeName"); }
            set { this.SetPropertyValue<System.String>("EmployeeName", value); }
        }
        
        /// <summary>
        /// 方案编码
        /// </summary>
        [PropertyMapping(FieldName = "SolutionId", DbType = typeof(Int32))]
        public System.Int32 SolutionId
        {
            get { return this.GetPropertyValue<System.Int32>("SolutionId"); }
            set { this.SetPropertyValue<System.Int32>("SolutionId", value); }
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
        /// 薪资类型
        /// </summary>
        [PropertyMapping(FieldName = "SalaryType", DbType = typeof(String), IsLink = true, LinkTable = "SalarySolution", ShowField = "SalaryType", LeftField = "SolutionId", RightField = "DocEntry")]
        public System.String SalaryType
        {
            get { return this.GetPropertyValue<System.String>("SalaryType"); }
            set { this.SetPropertyValue<System.String>("SalaryType", value); }
        }
        
        /// <summary>
        /// 是否发送工资条
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsSendSS", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsSendSS
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsSendSS"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsSendSS", value); }
        }
        
        /// <summary>
        /// 发送次数
        /// </summary>
        [PropertyMapping(FieldName = "SendSSTimes", DbType = typeof(Int32), DefaultValue = "0")]
        public System.Int32 SendSSTimes
        {
            get { return this.GetPropertyValue<System.Int32>("SendSSTimes"); }
            set { this.SetPropertyValue<System.Int32>("SendSSTimes", value); }
        }
        
        /// <summary>
        /// 工资条发送方式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "SendType", DbType = typeof(String), DefaultValue = "UA")]
        public Enumerator.emSendType SendType
        {
            get { return this.GetPropertyValue<Enumerator.emSendType>("SendType"); }
            set { this.SetPropertyValue<Enumerator.emSendType>("SendType", value); }
        }
        
        /// <summary>
        /// 时间类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "LimitTimeType", DbType = typeof(String))]
        public Enumerator.emLimitTimeType? LimitTimeType
        {
            get { return this.GetPropertyValue<Enumerator.emLimitTimeType?>("LimitTimeType"); }
            set { this.SetPropertyValue<Enumerator.emLimitTimeType?>("LimitTimeType", value); }
        }
        
        /// <summary>
        /// 限制时长
        /// </summary>
        [PropertyMapping(FieldName = "LimitTime", DbType = typeof(Int32))]
        public System.Int32? LimitTime
        {
            get { return this.GetPropertyValue<System.Int32?>("LimitTime"); }
            set { this.SetPropertyValue<System.Int32?>("LimitTime", value); }
        }
        
        /// <summary>
        /// 发送时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SendDate", DbType = typeof(DateTime))]
        public System.DateTime? SendDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("SendDate"); }
            set { this.SetPropertyValue<System.DateTime?>("SendDate", value); }
        }
        
        /// <summary>
        /// 第一次查看时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "FirstReadDate", DbType = typeof(DateTime))]
        public System.DateTime? FirstReadDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("FirstReadDate"); }
            set { this.SetPropertyValue<System.DateTime?>("FirstReadDate", value); }
        }
        
        /// <summary>
        /// 阅读次数
        /// </summary>
        [PropertyMapping(FieldName = "ReadTimes", DbType = typeof(Int32), DefaultValue = "0")]
        public System.Int32 ReadTimes
        {
            get { return this.GetPropertyValue<System.Int32>("ReadTimes"); }
            set { this.SetPropertyValue<System.Int32>("ReadTimes", value); }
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
        /// 工资表-员工集合
        /// </summary>
        private ISalaryLines _SalaryLines;
        /// <summary>
        /// 工资表-员工集合
        /// </summary>
        public ISalaryLines SalaryLines { get { return _SalaryLines; } }
        
        #endregion
        /// <summary>
        /// 工资明细表构造函数
        /// </summary>
        public Salary()
        {
            
            _SalaryLines = new SalaryLines(this);            
            base.SetPropertyValue<ISalaryLines>("SalaryLines", _SalaryLines);
            
            this.ObjectType = "Salary";
        }
    }
}
