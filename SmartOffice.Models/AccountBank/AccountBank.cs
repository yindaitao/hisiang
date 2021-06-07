using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 开户行
    /// </summary>
    public class AccountBank : BusinessObjectBase, IAccountBank
    {
        /// <summary>
        /// 开户行
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AccountBank")]
        public override string TableName
        {
            get { return "AccountBank"; }
        }
        #region properties
        
        /// <summary>
        /// 银行名称
        /// </summary>
        [PropertyMapping(FieldName = "Bankname", DbType = typeof(String), IsPrimary = true)]
        public System.String Bankname
        {
            get { return this.GetPropertyValue<System.String>("Bankname"); }
            set { this.SetPropertyValue<System.String>("Bankname", value); }
        }
        
        /// <summary>
        /// 联行号
        /// </summary>
        [PropertyMapping(FieldName = "Associatedbanknumber", DbType = typeof(String))]
        public System.String Associatedbanknumber
        {
            get { return this.GetPropertyValue<System.String>("Associatedbanknumber"); }
            set { this.SetPropertyValue<System.String>("Associatedbanknumber", value); }
        }
        
        /// <summary>
        /// 省
        /// </summary>
        [PropertyMapping(FieldName = "Province", DbType = typeof(String))]
        public System.String Province
        {
            get { return this.GetPropertyValue<System.String>("Province"); }
            set { this.SetPropertyValue<System.String>("Province", value); }
        }
        
        /// <summary>
        /// 市
        /// </summary>
        [PropertyMapping(FieldName = "City", DbType = typeof(String))]
        public System.String City
        {
            get { return this.GetPropertyValue<System.String>("City"); }
            set { this.SetPropertyValue<System.String>("City", value); }
        }
        
        /// <summary>
        /// 银行类型
        /// </summary>
        [PropertyMapping(FieldName = "Banktype", DbType = typeof(String))]
        public System.String Banktype
        {
            get { return this.GetPropertyValue<System.String>("Banktype"); }
            set { this.SetPropertyValue<System.String>("Banktype", value); }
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
        /// 开户行构造函数
        /// </summary>
        public AccountBank()
        {
            
            this.ObjectType = "AccountBank";
        }
    }
}
