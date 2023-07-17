using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账公司
    /// </summary>
    public class AccountingCompany : BusinessObjectBase, IAccountingCompany
    {
        /// <summary>
        /// 记账公司
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AccountingCompany")]
        public override string TableName
        {
            get { return "AccountingCompany"; }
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
        /// 财资系统（银行付款）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PaySystem", DbType = typeof(String))]
        public Enumerator.emPaySystem? PaySystem
        {
            get { return this.GetPropertyValue<Enumerator.emPaySystem?>("PaySystem"); }
            set { this.SetPropertyValue<Enumerator.emPaySystem?>("PaySystem", value); }
        }

        /// <summary>
        /// 顺序号
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32 VisOrder
        {
            get { return this.GetPropertyValue<System.Int32>("VisOrder"); }
            set { this.SetPropertyValue<System.Int32>("VisOrder", value); }
        }

        /// <summary>
        /// 创建人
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
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "ACCode", DbType = typeof(String), IsPrimary = true)]
        public System.String ACCode
        {
            get { return this.GetPropertyValue<System.String>("ACCode"); }
            set { this.SetPropertyValue<System.String>("ACCode", value); }
        }
        
        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "ACName", DbType = typeof(String))]
        public System.String ACName
        {
            get { return this.GetPropertyValue<System.String>("ACName"); }
            set { this.SetPropertyValue<System.String>("ACName", value); }
        }
        
        /// <summary>
        /// 简称
        /// </summary>
        [PropertyMapping(FieldName = "ShortName", DbType = typeof(String))]
        public System.String ShortName
        {
            get { return this.GetPropertyValue<System.String>("ShortName"); }
            set { this.SetPropertyValue<System.String>("ShortName", value); }
        }
        
        /// <summary>
        /// 业务伙伴编码
        /// </summary>
        [PropertyMapping(FieldName = "BPCode", DbType = typeof(String))]
        public System.String BPCode
        {
            get { return this.GetPropertyValue<System.String>("BPCode"); }
            set { this.SetPropertyValue<System.String>("BPCode", value); }
        }
        
        /// <summary>
        /// 业务伙伴名称
        /// </summary>
        [PropertyMapping(FieldName = "BPName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BPName", LeftField = "BPCode", RightField = "BPCode")]
        public System.String BPName
        {
            get { return this.GetPropertyValue<System.String>("BPName"); }
            set { this.SetPropertyValue<System.String>("BPName", value); }
        }
        
        /// <summary>
        /// 财务系统类型
        /// </summary>
        [PropertyMapping(FieldName = "FSType", DbType = typeof(String))]
        public System.String FSType
        {
            get { return this.GetPropertyValue<System.String>("FSType"); }
            set { this.SetPropertyValue<System.String>("FSType", value); }
        }
        
        /// <summary>
        /// 财务系统接口
        /// </summary>
        [PropertyMapping(FieldName = "FSInterfase", DbType = typeof(String))]
        public System.String FSInterfase
        {
            get { return this.GetPropertyValue<System.String>("FSInterfase"); }
            set { this.SetPropertyValue<System.String>("FSInterfase", value); }
        }
        
        /// <summary>
        /// 财务系统账号
        /// </summary>
        [PropertyMapping(FieldName = "FSUserId", DbType = typeof(String))]
        public System.String FSUserId
        {
            get { return this.GetPropertyValue<System.String>("FSUserId"); }
            set { this.SetPropertyValue<System.String>("FSUserId", value); }
        }
        
        /// <summary>
        /// 财务系统密码
        /// </summary>
        [PropertyMapping(FieldName = "FSPassword", DbType = typeof(String))]
        public System.String FSPassword
        {
            get { return this.GetPropertyValue<System.String>("FSPassword"); }
            set { this.SetPropertyValue<System.String>("FSPassword", value); }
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
        /// 支付方式明细集合
        /// </summary>
        private IAccountingCompanyPaymentTypeLines _AccountingCompanyPaymentTypeLines;
        /// <summary>
        /// 支付方式明细集合
        /// </summary>
        public IAccountingCompanyPaymentTypeLines AccountingCompanyPaymentTypeLines { get { return _AccountingCompanyPaymentTypeLines; } }
        
        #endregion
        /// <summary>
        /// 记账公司构造函数
        /// </summary>
        public AccountingCompany()
        {

            _AccountingCompanyPaymentTypeLines = new AccountingCompanyPaymentTypeLines(this);            
            base.SetPropertyValue<IAccountingCompanyPaymentTypeLines>("AccountingCompanyPaymentTypeLines", _AccountingCompanyPaymentTypeLines);
            
            this.ObjectType = "AccountingCompany";
        }
    }
}
