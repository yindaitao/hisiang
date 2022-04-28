using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 项目成员
    /// </summary>
    public class ProjectTeam : BusinessObjectBase, IProjectTeam
    {
        /// <summary>
        /// 项目成员
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ProjectTeam")]
        public override string TableName
        {
            get { return "ProjectTeam"; }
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
        /// 付费的客户公司
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Company", ShowField = "CompanyName", LeftField = "CompanyId", RightField = "CompanyId")]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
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
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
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
        /// 对象
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjectType
        {
            get { return this.GetPropertyValue<System.String>("ObjectType"); }
            set { this.SetPropertyValue<System.String>("ObjectType", value); }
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
        /// 担当类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsManager", DbType = typeof(String))]
        public Enumerator.emYesOrNo? IsManager
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("IsManager"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("IsManager", value); }
        }
        
        /// <summary>
        /// 成员Id
        /// </summary>
        [PropertyMapping(FieldName = "MemberId", DbType = typeof(Int32))]
        public System.Int32? MemberId
        {
            get { return this.GetPropertyValue<System.Int32?>("MemberId"); }
            set { this.SetPropertyValue<System.Int32?>("MemberId", value); }
        }
        
        /// <summary>
        /// 成员姓名
        /// </summary>
        [PropertyMapping(FieldName = "MemberName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "MemberId", RightField = "UserId")]
        public System.String MemberName
        {
            get { return this.GetPropertyValue<System.String>("MemberName"); }
            set { this.SetPropertyValue<System.String>("MemberName", value); }
        }
        
        /// <summary>
        /// 系数
        /// </summary>
        [PropertyMapping(FieldName = "Factor", DbType = typeof(Int32))]
        public System.Int32? Factor
        {
            get { return this.GetPropertyValue<System.Int32?>("Factor"); }
            set { this.SetPropertyValue<System.Int32?>("Factor", value); }
        }
        
        /// <summary>
        /// 进入时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime))]
        public System.DateTime? StartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartDate", value); }
        }
        
        /// <summary>
        /// 离开时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(DateTime))]
        public System.DateTime? EndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EndDate", value); }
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
        /// 项目成员构造函数
        /// </summary>
        public ProjectTeam()
        {
            
            this.ObjectType = "Project";
        }
    }
}
