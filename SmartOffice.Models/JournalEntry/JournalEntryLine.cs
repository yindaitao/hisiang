using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 记账凭证行
    /// </summary>
    public class JournalEntryLine : BusinessObjectBase, IJournalEntryLine
    {
        /// <summary>
        /// 记账凭证行
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "JournalEntryLine")]
        public override string TableName
        {
            get { return "JournalEntryLine"; }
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
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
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
        /// 顺序号
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32 VisibleOrder
        {
            get { return this.GetPropertyValue<System.Int32>("VisibleOrder"); }
            set { this.SetPropertyValue<System.Int32>("VisibleOrder", value); }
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
        /// 行状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "LineStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emLineStatus LineStatus
        {
            get { return this.GetPropertyValue<Enumerator.emLineStatus>("LineStatus"); }
            set { this.SetPropertyValue<Enumerator.emLineStatus>("LineStatus", value); }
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
        /// 摘要
        /// </summary>
        [PropertyMapping(FieldName = "AbstractContent", DbType = typeof(String))]
        public System.String AbstractContent
        {
            get { return this.GetPropertyValue<System.String>("AbstractContent"); }
            set { this.SetPropertyValue<System.String>("AbstractContent", value); }
        }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        [PropertyMapping(FieldName = "AcctCode", DbType = typeof(String))]
        public System.String AcctCode
        {
            get { return this.GetPropertyValue<System.String>("AcctCode"); }
            set { this.SetPropertyValue<System.String>("AcctCode", value); }
        }
        
        /// <summary>
        /// 所属公司Id
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String), IsLink = true, LinkTable = "JournalEntry", ShowField = "InvCompanyId", LeftField = "DocEntry", RightField = "DocEntry")]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }
        
        /// <summary>
        /// 科目名称
        /// </summary>
        [PropertyMapping(FieldName = "AcctName", DbType = typeof(String), IsLink = true, LinkTable = "AccountCode", ShowField = "AcctName", LeftField = "AcctCode,InvCompanyId", RightField = "AcctCode,InvCompanyId")]
        public System.String AcctName
        {
            get { return this.GetPropertyValue<System.String>("AcctName"); }
            set { this.SetPropertyValue<System.String>("AcctName", value); }
        }
        
        /// <summary>
        /// 借方金额
        /// </summary>
        [PropertyMapping(FieldName = "Debit", DbType = typeof(Decimal))]
        public System.Decimal? Debit
        {
            get { return this.GetPropertyValue<System.Decimal?>("Debit"); }
            set { this.SetPropertyValue<System.Decimal?>("Debit", value); }
        }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        [PropertyMapping(FieldName = "Credit", DbType = typeof(Decimal))]
        public System.Decimal? Credit
        {
            get { return this.GetPropertyValue<System.Decimal?>("Credit"); }
            set { this.SetPropertyValue<System.Decimal?>("Credit", value); }
        }
        
        /// <summary>
        /// 结算方式,在科目是银行或往来时，可以填写此项
        /// </summary>
        [PropertyMapping(FieldName = "Settlement", DbType = typeof(String))]
        public System.String Settlement
        {
            get { return this.GetPropertyValue<System.String>("Settlement"); }
            set { this.SetPropertyValue<System.String>("Settlement", value); }
        }
        
        /// <summary>
        /// 票据号，在科目是银行或往来时，可以填写此项
        /// </summary>
        [PropertyMapping(FieldName = "DocumentNo", DbType = typeof(String))]
        public System.String DocumentNo
        {
            get { return this.GetPropertyValue<System.String>("DocumentNo"); }
            set { this.SetPropertyValue<System.String>("DocumentNo", value); }
        }
        
        /// <summary>
        /// 票据日期，在科目是银行或往来时，可以填写此项
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DocumentDate", DbType = typeof(DateTime))]
        public System.DateTime? DocumentDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("DocumentDate"); }
            set { this.SetPropertyValue<System.DateTime?>("DocumentDate", value); }
        }
        
        /// <summary>
        /// 币种
        /// </summary>
        [PropertyMapping(FieldName = "Currency", DbType = typeof(String))]
        public System.String Currency
        {
            get { return this.GetPropertyValue<System.String>("Currency"); }
            set { this.SetPropertyValue<System.String>("Currency", value); }
        }
        
        /// <summary>
        /// 单价,在科目有数量核算时，填写此项
        /// </summary>
        [PropertyMapping(FieldName = "Price", DbType = typeof(Decimal))]
        public System.Decimal? Price
        {
            get { return this.GetPropertyValue<System.Decimal?>("Price"); }
            set { this.SetPropertyValue<System.Decimal?>("Price", value); }
        }
        
        /// <summary>
        /// 汇率 主辅币核算时使用
        /// </summary>
        [PropertyMapping(FieldName = "ExchangeRate", DbType = typeof(Decimal))]
        public System.Decimal? ExchangeRate
        {
            get { return this.GetPropertyValue<System.Decimal?>("ExchangeRate"); }
            set { this.SetPropertyValue<System.Decimal?>("ExchangeRate", value); }
        }
        
        /// <summary>
        /// 借方数量,在科目有数量核算时，填写此项
        /// </summary>
        [PropertyMapping(FieldName = "Quantity", DbType = typeof(Decimal))]
        public System.Decimal? Quantity
        {
            get { return this.GetPropertyValue<System.Decimal?>("Quantity"); }
            set { this.SetPropertyValue<System.Decimal?>("Quantity", value); }
        }
        
        /// <summary>
        /// 部门		*科目有部门核算时不能为空
        /// </summary>
        [PropertyMapping(FieldName = "dept_id", DbType = typeof(String))]
        public System.String dept_id
        {
            get { return this.GetPropertyValue<System.String>("dept_id"); }
            set { this.SetPropertyValue<System.String>("dept_id", value); }
        }
        
        /// <summary>
        /// 人员		*科目有个人核算时不能为空
        /// </summary>
        [PropertyMapping(FieldName = "cperson_id", DbType = typeof(String))]
        public System.String cperson_id
        {
            get { return this.GetPropertyValue<System.String>("cperson_id"); }
            set { this.SetPropertyValue<System.String>("cperson_id", value); }
        }
        
        /// <summary>
        /// 客户		*科目有客户核算时不能为空
        /// </summary>
        [PropertyMapping(FieldName = "ccus_id", DbType = typeof(String))]
        public System.String ccus_id
        {
            get { return this.GetPropertyValue<System.String>("ccus_id"); }
            set { this.SetPropertyValue<System.String>("ccus_id", value); }
        }
        
        /// <summary>
        /// 供应商		*科目有供应商核算时不能为空
        /// </summary>
        [PropertyMapping(FieldName = "csup_id", DbType = typeof(String))]
        public System.String csup_id
        {
            get { return this.GetPropertyValue<System.String>("csup_id"); }
            set { this.SetPropertyValue<System.String>("csup_id", value); }
        }
        
        /// <summary>
        /// 项目大类	*科目有项目核算时不能为空
        /// </summary>
        [PropertyMapping(FieldName = "item_class", DbType = typeof(String))]
        public System.String item_class
        {
            get { return this.GetPropertyValue<System.String>("item_class"); }
            set { this.SetPropertyValue<System.String>("item_class", value); }
        }
        
        /// <summary>
        /// 项目档案	*科目有项目核算时不能为空
        /// </summary>
        [PropertyMapping(FieldName = "citem_id", DbType = typeof(String))]
        public System.String citem_id
        {
            get { return this.GetPropertyValue<System.String>("citem_id"); }
            set { this.SetPropertyValue<System.String>("citem_id", value); }
        }
        
        /// <summary>
        /// 业务员
        /// </summary>
        [PropertyMapping(FieldName = "SaleName", DbType = typeof(String))]
        public System.String SaleName
        {
            get { return this.GetPropertyValue<System.String>("SaleName"); }
            set { this.SetPropertyValue<System.String>("SaleName", value); }
        }
        
        /// <summary>
        /// 现金流
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CashFlow", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo CashFlow
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("CashFlow"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("CashFlow", value); }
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
        /// 记账凭证行-现金流集合
        /// </summary>
        private IJournalEntryLineCashFlows _JournalEntryLineCashFlows;
        /// <summary>
        /// 记账凭证行-现金流集合
        /// </summary>
        public IJournalEntryLineCashFlows JournalEntryLineCashFlows { get { return _JournalEntryLineCashFlows; } }
        
        #endregion
        /// <summary>
        /// 记账凭证行构造函数
        /// </summary>
        public JournalEntryLine()
        {
            
            _JournalEntryLineCashFlows = new JournalEntryLineCashFlows(this);            
            base.SetPropertyValue<IJournalEntryLineCashFlows>("JournalEntryLineCashFlows", _JournalEntryLineCashFlows);
            
            this.ObjectType = "JournalEntry";
        }
    }
}
