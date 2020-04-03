using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 初始化
    /// </summary>
    public class Initialize : BusinessObjectBase, IInitialize
    {
        /// <summary>
        /// 初始化
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Initialize")]
        public override string TableName
        {
            get { return "Initialize"; }
        }
        #region properties
        
        /// <summary>
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String), IsPrimary = true)]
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 每天标准工时
        /// </summary>
        [PropertyMapping(FieldName = "Day", DbType = typeof(Int32), DefaultValue = "8")]
        public System.Int32 Day
        {
            get { return this.GetPropertyValue<System.Int32>("Day"); }
            set { this.SetPropertyValue<System.Int32>("Day", value); }
        }
        
        /// <summary>
        /// 每周工作时间
        /// </summary>
        [PropertyMapping(FieldName = "Week", DbType = typeof(Int32), DefaultValue = "5")]
        public System.Int32 Week
        {
            get { return this.GetPropertyValue<System.Int32>("Week"); }
            set { this.SetPropertyValue<System.Int32>("Week", value); }
        }
        
        /// <summary>
        /// 每月工作时间
        /// </summary>
        [PropertyMapping(FieldName = "Month", DbType = typeof(Decimal), DefaultValue = "21.75")]
        public System.Decimal Month
        {
            get { return this.GetPropertyValue<System.Decimal>("Month"); }
            set { this.SetPropertyValue<System.Decimal>("Month", value); }
        }
        
        /// <summary>
        /// 考勤统计方式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AttendanceMode", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emAttendanceMode AttendanceMode
        {
            get { return this.GetPropertyValue<Enumerator.emAttendanceMode>("AttendanceMode"); }
            set { this.SetPropertyValue<Enumerator.emAttendanceMode>("AttendanceMode", value); }
        }
        
        /// <summary>
        /// 计薪开始日期
        /// </summary>
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(Int32), DefaultValue = "25")]
        public System.Int32 StartDate
        {
            get { return this.GetPropertyValue<System.Int32>("StartDate"); }
            set { this.SetPropertyValue<System.Int32>("StartDate", value); }
        }
        
        /// <summary>
        /// 计薪结束日期
        /// </summary>
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(Int32), DefaultValue = "26")]
        public System.Int32 EndDate
        {
            get { return this.GetPropertyValue<System.Int32>("EndDate"); }
            set { this.SetPropertyValue<System.Int32>("EndDate", value); }
        }
        
        /// <summary>
        /// 计薪结束日期归属
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "EndDateBelong", DbType = typeof(String))]
        public Enumerator.emEndDateBelong? EndDateBelong
        {
            get { return this.GetPropertyValue<Enumerator.emEndDateBelong?>("EndDateBelong"); }
            set { this.SetPropertyValue<Enumerator.emEndDateBelong?>("EndDateBelong", value); }
        }
        
        /// <summary>
        /// 病假代码
        /// </summary>
        [PropertyMapping(FieldName = "SickLeave", DbType = typeof(String))]
        public System.String SickLeave
        {
            get { return this.GetPropertyValue<System.String>("SickLeave"); }
            set { this.SetPropertyValue<System.String>("SickLeave", value); }
        }
        
        /// <summary>
        /// 事假代码
        /// </summary>
        [PropertyMapping(FieldName = "PersonalLeave", DbType = typeof(String))]
        public System.String PersonalLeave
        {
            get { return this.GetPropertyValue<System.String>("PersonalLeave"); }
            set { this.SetPropertyValue<System.String>("PersonalLeave", value); }
        }
        
        /// <summary>
        /// 年假代码
        /// </summary>
        [PropertyMapping(FieldName = "Annualeave", DbType = typeof(String))]
        public System.String Annualeave
        {
            get { return this.GetPropertyValue<System.String>("Annualeave"); }
            set { this.SetPropertyValue<System.String>("Annualeave", value); }
        }
        
        /// <summary>
        /// 亲情假代码
        /// </summary>
        [PropertyMapping(FieldName = "Familyleave", DbType = typeof(String))]
        public System.String Familyleave
        {
            get { return this.GetPropertyValue<System.String>("Familyleave"); }
            set { this.SetPropertyValue<System.String>("Familyleave", value); }
        }
        
        /// <summary>
        /// 关于我们链接
        /// </summary>
        [PropertyMapping(FieldName = "AboutUs", DbType = typeof(String))]
        public System.String AboutUs
        {
            get { return this.GetPropertyValue<System.String>("AboutUs"); }
            set { this.SetPropertyValue<System.String>("AboutUs", value); }
        }
        
        /// <summary>
        /// 年假延长至日期
        /// </summary>
        [PropertyMapping(FieldName = "ExtendToDate", DbType = typeof(String))]
        public System.String ExtendToDate
        {
            get { return this.GetPropertyValue<System.String>("ExtendToDate"); }
            set { this.SetPropertyValue<System.String>("ExtendToDate", value); }
        }
        
        /// <summary>
        /// 累计是否清除
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CumulIsClear", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo CumulIsClear
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("CumulIsClear"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("CumulIsClear", value); }
        }
        
        /// <summary>
        /// 累计清除月份
        /// </summary>
        [PropertyMapping(FieldName = "CumulClearMonth", DbType = typeof(String), DefaultValue = "01")]
        public System.String CumulClearMonth
        {
            get { return this.GetPropertyValue<System.String>("CumulClearMonth"); }
            set { this.SetPropertyValue<System.String>("CumulClearMonth", value); }
        }
        
        /// <summary>
        /// 薪资报销单默认部门编码
        /// </summary>
        [PropertyMapping(FieldName = "SRDefaultOrgCode", DbType = typeof(String))]
        public System.String SRDefaultOrgCode
        {
            get { return this.GetPropertyValue<System.String>("SRDefaultOrgCode"); }
            set { this.SetPropertyValue<System.String>("SRDefaultOrgCode", value); }
        }
        
        /// <summary>
        /// 薪资报销单默认部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "SRDefaultOrgCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
        }
        
        /// <summary>
        /// 收款单默认部门编码
        /// </summary>
        [PropertyMapping(FieldName = "CollDefaultOrgCode", DbType = typeof(String))]
        public System.String CollDefaultOrgCode
        {
            get { return this.GetPropertyValue<System.String>("CollDefaultOrgCode"); }
            set { this.SetPropertyValue<System.String>("CollDefaultOrgCode", value); }
        }
        
        /// <summary>
        /// 收款单默认部门名称
        /// </summary>
        [PropertyMapping(FieldName = "CollDefaultOrgName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CollDefaultOrgCode", RightField = "Code")]
        public System.String CollDefaultOrgName
        {
            get { return this.GetPropertyValue<System.String>("CollDefaultOrgName"); }
            set { this.SetPropertyValue<System.String>("CollDefaultOrgName", value); }
        }
        
        /// <summary>
        /// 每月加班倒休次数
        /// </summary>
        [PropertyMapping(FieldName = "ChangeShiftsCountEveryMonth", DbType = typeof(Int32), DefaultValue = "1")]
        public System.Int32 ChangeShiftsCountEveryMonth
        {
            get { return this.GetPropertyValue<System.Int32>("ChangeShiftsCountEveryMonth"); }
            set { this.SetPropertyValue<System.Int32>("ChangeShiftsCountEveryMonth", value); }
        }
        
        /// <summary>
        /// 加班倒休延长使用月份
        /// </summary>
        [PropertyMapping(FieldName = "ChangeShiftsExtendUseMonth", DbType = typeof(Int32), DefaultValue = "1")]
        public System.Int32 ChangeShiftsExtendUseMonth
        {
            get { return this.GetPropertyValue<System.Int32>("ChangeShiftsExtendUseMonth"); }
            set { this.SetPropertyValue<System.Int32>("ChangeShiftsExtendUseMonth", value); }
        }
        
        /// <summary>
        /// 付款功能只用于内部结算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PaymentInnerSettle", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo PaymentInnerSettle
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("PaymentInnerSettle"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("PaymentInnerSettle", value); }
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
        /// 初始化构造函数
        /// </summary>
        public Initialize()
        {
            
            this.ObjectType = "Initialize";
        }
    }
}
