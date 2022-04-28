using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目
    /// </summary>
    public class Project : BusinessObjectBase, IProject
    {
        /// <summary>
        /// 项目
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Project")]
        public override string TableName
        {
            get { return "Project"; }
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
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsPrimary = true)]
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
        /// 代码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String))]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }
        
        /// <summary>
        /// ref1
        /// </summary>
        [PropertyMapping(FieldName = "ref1", DbType = typeof(String))]
        public System.String ref1
        {
            get { return this.GetPropertyValue<System.String>("ref1"); }
            set { this.SetPropertyValue<System.String>("ref1", value); }
        }
        
        /// <summary>
        /// ref2
        /// </summary>
        [PropertyMapping(FieldName = "ref2", DbType = typeof(String))]
        public System.String ref2
        {
            get { return this.GetPropertyValue<System.String>("ref2"); }
            set { this.SetPropertyValue<System.String>("ref2", value); }
        }
        
        /// <summary>
        /// ref3
        /// </summary>
        [PropertyMapping(FieldName = "ref3", DbType = typeof(String))]
        public System.String ref3
        {
            get { return this.GetPropertyValue<System.String>("ref3"); }
            set { this.SetPropertyValue<System.String>("ref3", value); }
        }
        
        /// <summary>
        /// 代码
        /// </summary>
        [PropertyMapping(FieldName = "PrjCode", DbType = typeof(String), IsUnionKey = true)]
        public System.String PrjCode
        {
            get { return this.GetPropertyValue<System.String>("PrjCode"); }
            set { this.SetPropertyValue<System.String>("PrjCode", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "PrjName", DbType = typeof(String))]
        public System.String PrjName
        {
            get { return this.GetPropertyValue<System.String>("PrjName"); }
            set { this.SetPropertyValue<System.String>("PrjName", value); }
        }
        
        /// <summary>
        /// 项目类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ProjectType", DbType = typeof(String), DefaultValue = "G")]
        public Enumerator.emPrjType ProjectType
        {
            get { return this.GetPropertyValue<Enumerator.emPrjType>("ProjectType"); }
            set { this.SetPropertyValue<Enumerator.emPrjType>("ProjectType", value); }
        }
        
        /// <summary>
        /// 商务对接人Id
        /// </summary>
        [PropertyMapping(FieldName = "SalesId", DbType = typeof(Int32))]
        public System.Int32? SalesId
        {
            get { return this.GetPropertyValue<System.Int32?>("SalesId"); }
            set { this.SetPropertyValue<System.Int32?>("SalesId", value); }
        }
        
        /// <summary>
        /// 商务对接人
        /// </summary>
        [PropertyMapping(FieldName = "SalesName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "SalesId", RightField = "UserId")]
        public System.String SalesName
        {
            get { return this.GetPropertyValue<System.String>("SalesName"); }
            set { this.SetPropertyValue<System.String>("SalesName", value); }
        }
        
        /// <summary>
        /// 签约时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SignDate", DbType = typeof(DateTime))]
        public System.DateTime? SignDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("SignDate"); }
            set { this.SetPropertyValue<System.DateTime?>("SignDate", value); }
        }
        
        /// <summary>
        /// 项目工作内容
        /// </summary>
        [PropertyMapping(FieldName = "Content", DbType = typeof(String))]
        public System.String Content
        {
            get { return this.GetPropertyValue<System.String>("Content"); }
            set { this.SetPropertyValue<System.String>("Content", value); }
        }
        
        /// <summary>
        /// 特殊事项说明
        /// </summary>
        [PropertyMapping(FieldName = "SpecialContent", DbType = typeof(String))]
        public System.String SpecialContent
        {
            get { return this.GetPropertyValue<System.String>("SpecialContent"); }
            set { this.SetPropertyValue<System.String>("SpecialContent", value); }
        }
        
        /// <summary>
        /// 工作任务书附件
        /// </summary>
        [PropertyMapping(FieldName = "Attachments", DbType = typeof(String))]
        public System.String Attachments
        {
            get { return this.GetPropertyValue<System.String>("Attachments"); }
            set { this.SetPropertyValue<System.String>("Attachments", value); }
        }
        
        /// <summary>
        /// 预计启动日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EstartDate", DbType = typeof(DateTime))]
        public System.DateTime? EstartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EstartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EstartDate", value); }
        }
        
        /// <summary>
        /// 要求结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EEndDate", DbType = typeof(DateTime))]
        public System.DateTime? EEndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EEndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EEndDate", value); }
        }
        
        /// <summary>
        /// 项目担当Id
        /// </summary>
        [PropertyMapping(FieldName = "ManagerId", DbType = typeof(Int32))]
        public System.Int32? ManagerId
        {
            get { return this.GetPropertyValue<System.Int32?>("ManagerId"); }
            set { this.SetPropertyValue<System.Int32?>("ManagerId", value); }
        }
        
        /// <summary>
        /// 项目担当
        /// </summary>
        [PropertyMapping(FieldName = "ManagerName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "ManagerId", RightField = "UserId")]
        public System.String ManagerName
        {
            get { return this.GetPropertyValue<System.String>("ManagerName"); }
            set { this.SetPropertyValue<System.String>("ManagerName", value); }
        }
        
        /// <summary>
        /// 实际启动日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AStartDate", DbType = typeof(DateTime))]
        public System.DateTime? AStartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AStartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AStartDate", value); }
        }
        
        /// <summary>
        /// 实际结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "AEndDate", DbType = typeof(DateTime))]
        public System.DateTime? AEndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("AEndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("AEndDate", value); }
        }
        
        /// <summary>
        /// 计划人天
        /// </summary>
        [PropertyMapping(FieldName = "Duration", DbType = typeof(Int32))]
        public System.Int32 Duration
        {
            get { return this.GetPropertyValue<System.Int32>("Duration"); }
            set { this.SetPropertyValue<System.Int32>("Duration", value); }
        }
        
        /// <summary>
        /// 项目费用
        /// </summary>
        [PropertyMapping(FieldName = "Cost", DbType = typeof(Decimal))]
        public System.Decimal? Cost
        {
            get { return this.GetPropertyValue<System.Decimal?>("Cost"); }
            set { this.SetPropertyValue<System.Decimal?>("Cost", value); }
        }
        
        /// <summary>
        /// 项目奖金池
        /// </summary>
        [PropertyMapping(FieldName = "Bonus", DbType = typeof(Decimal))]
        public System.Decimal? Bonus
        {
            get { return this.GetPropertyValue<System.Decimal?>("Bonus"); }
            set { this.SetPropertyValue<System.Decimal?>("Bonus", value); }
        }
        
        /// <summary>
        /// 项目状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ProjectStatus", DbType = typeof(String))]
        public Enumerator.emProjectStatus? ProjectStatus
        {
            get { return this.GetPropertyValue<Enumerator.emProjectStatus?>("ProjectStatus"); }
            set { this.SetPropertyValue<Enumerator.emProjectStatus?>("ProjectStatus", value); }
        }
        
        /// <summary>
        /// 项目状态描述
        /// </summary>
        [PropertyMapping(FieldName = "StatusContent", DbType = typeof(String))]
        public System.String StatusContent
        {
            get { return this.GetPropertyValue<System.String>("StatusContent"); }
            set { this.SetPropertyValue<System.String>("StatusContent", value); }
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
        /// 项目成员集合
        /// </summary>
        private IProjectTeams _ProjectTeams;
        /// <summary>
        /// 项目成员集合
        /// </summary>
        public IProjectTeams ProjectTeams { get { return _ProjectTeams; } }
        
        /// <summary>
        /// 项目里程碑集合
        /// </summary>
        private IProjectMilestones _ProjectMilestones;
        /// <summary>
        /// 项目里程碑集合
        /// </summary>
        public IProjectMilestones ProjectMilestones { get { return _ProjectMilestones; } }
        
        #endregion
        /// <summary>
        /// 项目构造函数
        /// </summary>
        public Project()
        {
            
            _ProjectTeams = new ProjectTeams(this);            
            base.SetPropertyValue<IProjectTeams>("ProjectTeams", _ProjectTeams);
            
            _ProjectMilestones = new ProjectMilestones(this);            
            base.SetPropertyValue<IProjectMilestones>("ProjectMilestones", _ProjectMilestones);
            
            this.ObjectType = "Project";
        }
    }
}
