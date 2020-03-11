using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 发票号码
    /// </summary>
    public class InvoiceCodeQuery : BusinessObjectBase, IInvoiceCodeQuery
    {
        /// <summary>
        /// 待办事项
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "V_InvoiceCodeQuery")]
        public override string TableName
        {
            get { return "V_InvoiceCodeQuery"; }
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
        /// 单据类型
        /// </summary>
        [PropertyMapping(FieldName = "ObjType", DbType = typeof(String), IsUnionKey = true)]
        public System.String ObjType
        {
            get { return this.GetPropertyValue<System.String>("ObjType"); }
            set { this.SetPropertyValue<System.String>("ObjType", value); }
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
        /// 行号
        /// </summary>
        [PropertyMapping(FieldName = "LineNum", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 LineNum
        {
            get { return this.GetPropertyValue<System.Int32>("LineNum"); }
            set { this.SetPropertyValue<System.Int32>("LineNum", value); }
        }

        /// <summary>
        /// 发票代码
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceCode", DbType = typeof(String))]
        public System.String InvoiceCode
        {
            get { return this.GetPropertyValue<System.String>("InvoiceCode"); }
            set { this.SetPropertyValue<System.String>("InvoiceCode", value); }
        }

        /// <summary>
        /// 发票号码
        /// </summary>
        [PropertyMapping(FieldName = "InvoiceNo", DbType = typeof(String))]
        public System.String InvoiceNo
        {
            get { return this.GetPropertyValue<System.String>("InvoiceNo"); }
            set { this.SetPropertyValue<System.String>("InvoiceNo", value); }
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
        public InvoiceCodeQuery()
        {
            
            //this.ObjectType = "Backlog";
        }
    }
}
