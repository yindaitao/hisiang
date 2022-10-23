using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 教育经历
    /// </summary>
    public class EmployeeEduLine : BusinessObjectBase, IEmployeeEduLine
    {
        /// <summary>
        /// 教育经历
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "EmployeeEduLine")]
        public override string TableName
        {
            get { return "EmployeeEduLine"; }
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
        /// 工号
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeId", DbType = typeof(String), IsUnionKey = true)]
        public System.String EmployeeId
        {
            get { return this.GetPropertyValue<System.String>("EmployeeId"); }
            set { this.SetPropertyValue<System.String>("EmployeeId", value); }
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
        /// 专业
        /// </summary>
        [PropertyMapping(FieldName = "StudyWay", DbType = typeof(String))]
        public System.String StudyWay
        {
            get { return this.GetPropertyValue<System.String>("StudyWay"); }
            set { this.SetPropertyValue<System.String>("StudyWay", value); }
        }
        
        /// <summary>
        /// 毕业院校
        /// </summary>
        [PropertyMapping(FieldName = "College", DbType = typeof(String))]
        public System.String College
        {
            get { return this.GetPropertyValue<System.String>("College"); }
            set { this.SetPropertyValue<System.String>("College", value); }
        }
        
        /// <summary>
        /// 学历
        /// </summary>
        [PropertyMapping(FieldName = "Academic", DbType = typeof(String))]
        public System.String Academic
        {
            get { return this.GetPropertyValue<System.String>("Academic"); }
            set { this.SetPropertyValue<System.String>("Academic", value); }
        }
        
        /// <summary>
        /// 学历号码
        /// </summary>
        [PropertyMapping(FieldName = "AcademicId", DbType = typeof(String))]
        public System.String AcademicId
        {
            get { return this.GetPropertyValue<System.String>("AcademicId"); }
            set { this.SetPropertyValue<System.String>("AcademicId", value); }
        }
        
        /// <summary>
        /// 证书
        /// </summary>
        [PropertyMapping(FieldName = "Certificate", DbType = typeof(String))]
        public System.String Certificate
        {
            get { return this.GetPropertyValue<System.String>("Certificate"); }
            set { this.SetPropertyValue<System.String>("Certificate", value); }
        }
        
        /// <summary>
        /// 证书附件
        /// </summary>
        [PropertyMapping(FieldName = "CertificateAttachment", DbType = typeof(String))]
        public System.String CertificateAttachment
        {
            get { return this.GetPropertyValue<System.String>("CertificateAttachment"); }
            set { this.SetPropertyValue<System.String>("CertificateAttachment", value); }
        }
        
        /// <summary>
        /// 学历类型
        /// </summary>
        [PropertyMapping(FieldName = "AcademicType", DbType = typeof(String))]
        public System.String AcademicType
        {
            get { return this.GetPropertyValue<System.String>("AcademicType"); }
            set { this.SetPropertyValue<System.String>("AcademicType", value); }
        }
        
        /// <summary>
        /// 入学时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime))]
        public System.DateTime? StartDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime?>("StartDate", value); }
        }
        
        /// <summary>
        /// 毕业时间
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
        /// 教育经历构造函数
        /// </summary>
        public EmployeeEduLine()
        {
            
            this.ObjectType = "Employee";
        }
    }
}
