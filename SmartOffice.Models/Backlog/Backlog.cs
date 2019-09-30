using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 待办事项
    /// </summary>
    public class Backlog : BusinessObjectBase, IBacklog
    {
        /// <summary>
        /// 待办事项
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Backlog")]
        public override string TableName
        {
            get { return "Backlog"; }
        }
        #region properties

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
        /// 单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String), IsUnionKey = true)]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }
        
        /// <summary>
        /// 单据类型名称
        /// </summary>
        [PropertyMapping(FieldName = "BaseTypeName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessObject", ShowField = "ObjectName", LeftField = "BaseType", RightField = "ObjectCode")]
        public System.String BaseTypeName
        {
            get { return this.GetPropertyValue<System.String>("BaseTypeName"); }
            set { this.SetPropertyValue<System.String>("BaseTypeName", value); }
        }
        
        /// <summary>
        /// 单据编号
        /// </summary>
        [PropertyMapping(FieldName = "DocEntry", DbType = typeof(String), IsPrimary = true)]
        public System.String DocEntry
        {
            get { return this.GetPropertyValue<System.String>("DocEntry"); }
            set { this.SetPropertyValue<System.String>("DocEntry", value); }
        }
        
        /// <summary>
        /// 单据日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "CreateDate", DbType = typeof(DateTime))]
        public System.DateTime? CreateDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("CreateDate"); }
            set { this.SetPropertyValue<System.DateTime?>("CreateDate", value); }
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
        /// 是否复核
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsInspectAgain", DbType = typeof(String), DefaultValue = "N")]
        public String IsInspectAgain//Enumerator.emIsRepaymentBorrow
        {
            get { return this.GetPropertyValue<String>("IsInspectAgain"); }
            set { this.SetPropertyValue<String>("IsInspectAgain", value); }
        }
        
        /// <summary>
        /// 最终状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "FinalState", DbType = typeof(String), DefaultValue = "W")]
        public String FinalState //Enumerator.emFinalState
        {
            get { return this.GetPropertyValue<String>("FinalState"); }
            set { this.SetPropertyValue<String>("FinalState", value); }
        }
        
        /// <summary>
        /// 是否首席财务官
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsCFO", DbType = typeof(String), DefaultValue = "N")]
        public String IsCFO//Enumerator.emYesOrNo
        {
            get { return this.GetPropertyValue<String>("IsCFO"); }
            set { this.SetPropertyValue<String>("IsCFO", value); }
        }

        /// <summary>
        /// 申请单号
        /// </summary>
        [PropertyMapping(FieldName = "FirstDocEntry", DbType = typeof(String))]
        public System.String FirstDocEntry
        {
            get { return this.GetPropertyValue<System.String>("FirstDocEntry"); }
            set { this.SetPropertyValue<System.String>("FirstDocEntry", value); }
        }

        /// <summary>
        /// 金额
        /// </summary>
        [PropertyMapping(FieldName = "AllAmount", DbType = typeof(Decimal))]
        public System.Decimal AllAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("AllAmount"); }
            set { this.SetPropertyValue<System.Decimal>("AllAmount", value); }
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
        /// 待办事项构造函数
        /// </summary>
        public Backlog()
        {
            
            //this.ObjectType = "Backlog";
        }
    }
}
