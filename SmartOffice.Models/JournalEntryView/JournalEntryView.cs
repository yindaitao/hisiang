using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 报销财务费用确认
    /// </summary>
    public class JournalEntryView : BusinessObjectBase, IJournalEntryView
    {
        /// <summary>
        /// 报销财务费用确认
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "JournalEntryView")]
        public override string TableName
        {
            get { return "JournalEntryView"; }
        }
        #region properties
        
        /// <summary>
        /// 单据类型
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String))]
        public System.String ObjType
        {
            get { return this.GetPropertyValue<System.String>("ObjType"); }
            set { this.SetPropertyValue<System.String>("ObjType", value); }
        }
        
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
        /// 报销类型
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String))]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }
        
        /// <summary>
        /// 报销类型名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }
        
        /// <summary>
        /// 金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(Decimal))]
        public System.Decimal Amount
        {
            get { return this.GetPropertyValue<System.Decimal>("Amount"); }
            set { this.SetPropertyValue<System.Decimal>("Amount", value); }
        }
        
        /// <summary>
        /// 记账类型（财务费用发生时）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "JEType", DbType = typeof(String))]
        public Enumerator.emJEType? JEType
        {
            get { return this.GetPropertyValue<Enumerator.emJEType?>("JEType"); }
            set { this.SetPropertyValue<Enumerator.emJEType?>("JEType", value); }
        }
        
        /// <summary>
        /// 所属部门名称
        /// </summary>
        [PropertyMapping(FieldName = "JETypeName", DbType = typeof(String))]
        public System.String JETypeName
        {
            get { return this.GetPropertyValue<System.String>("JETypeName"); }
            set { this.SetPropertyValue<System.String>("JETypeName", value); }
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
        /// 报销财务费用确认构造函数
        /// </summary>
        public JournalEntryView()
        {
            
        }
    }
}
