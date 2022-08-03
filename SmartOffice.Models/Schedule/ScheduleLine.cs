using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 打卡人员
    /// </summary>
    public class ScheduleLine : BusinessObjectBase, IScheduleLine
    {
        /// <summary>
        /// 打卡人员
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ScheduleLine")]
        public override string TableName
        {
            get { return "ScheduleLine"; }
        }
        #region properties
        
        /// <summary>
        /// 排班编码
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleCode", DbType = typeof(String), IsPrimary = true)]
        public System.String ScheduleCode
        {
            get { return this.GetPropertyValue<System.String>("ScheduleCode"); }
            set { this.SetPropertyValue<System.String>("ScheduleCode", value); }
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
        /// 公司编码
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "CompanyId", LeftField = "UserId", RightField = "UserId")]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }
        
        /// <summary>
        /// 公司名称
        /// </summary>
        [PropertyMapping(FieldName = "CompanyName", DbType = typeof(String), IsLink = true, LinkTable = "Company", ShowField = "CompanyName", LeftField = "CompanyId", RightField = "CompanyId")]
        public System.String CompanyName
        {
            get { return this.GetPropertyValue<System.String>("CompanyName"); }
            set { this.SetPropertyValue<System.String>("CompanyName", value); }
        }
        
        /// <summary>
        /// 部门编码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "OrganizationCode", LeftField = "UserId", RightField = "UserId")]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "CompanyId,OrganizationCode", RightField = "CompanyId,Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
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
        /// 打卡人员构造函数
        /// </summary>
        public ScheduleLine()
        {
            
            this.ObjectType = "Schedule";
        }
    }
}
