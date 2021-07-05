using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务类型-过账规则
    /// </summary>
    public class V_FI_FinModel_Posting : BusinessObjectBase, IV_FI_FinModel_Posting
    {
        /// <summary>
        /// 财务类型-过账规则
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "V_FI_FinModel_Posting")]
        public override string TableName
        {
            get { return "V_FI_FinModel_Posting"; }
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
        [PropertyMapping(FieldName = "Abstract", DbType = typeof(String))]
        public System.String Abstract
        {
            get { return this.GetPropertyValue<System.String>("Abstract"); }
            set { this.SetPropertyValue<System.String>("Abstract", value); }
        }
        
        /// <summary>
        /// 摘要取数公式
        /// </summary>
        [PropertyMapping(FieldName = "AbstractForm", DbType = typeof(String))]
        public System.String AbstractForm
        {
            get { return this.GetPropertyValue<System.String>("AbstractForm"); }
            set { this.SetPropertyValue<System.String>("AbstractForm", value); }
        }
        
        /// <summary>
        /// 科目代码
        /// </summary>
        [PropertyMapping(FieldName = "ActCode", DbType = typeof(String))]
        public System.String ActCode
        {
            get { return this.GetPropertyValue<System.String>("ActCode"); }
            set { this.SetPropertyValue<System.String>("ActCode", value); }
        }

        /// <summary>
        /// 科目名称
        /// </summary>
        [PropertyMapping(FieldName = "ActName", DbType = typeof(String))]
        public System.String ActName
        {
            get { return this.GetPropertyValue<System.String>("ActName"); }
            set { this.SetPropertyValue<System.String>("ActName", value); }
        }

        /// <summary>
        /// 科目全名
        /// </summary>
        [PropertyMapping(FieldName = "ActFullName", DbType = typeof(String))]
        public System.String ActFullName
        {
            get { return this.GetPropertyValue<System.String>("ActFullName"); }
            set { this.SetPropertyValue<System.String>("ActFullName", value); }
        }

        /// <summary>
        /// 科目取数公式
        /// </summary>
        [PropertyMapping(FieldName = "ActCodeForm", DbType = typeof(String))]
        public System.String ActCodeForm
        {
            get { return this.GetPropertyValue<System.String>("ActCodeForm"); }
            set { this.SetPropertyValue<System.String>("ActCodeForm", value); }
        }

        /// <summary>
        /// 是否往来科目
        /// </summary>
        //[Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        //[PropertyMapping(FieldName = "CurrentAcco", DbType = typeof(String), DefaultValue = "N")]
        //public Enumerator.emYesOrNo CurrentAcco
        //{
        //    get { return this.GetPropertyValue<Enumerator.emYesOrNo>("CurrentAcco"); }
        //    set { this.SetPropertyValue<Enumerator.emYesOrNo>("CurrentAcco", value); }
        //}

        /// <summary>
        /// 借贷方向
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DeCr", DbType = typeof(String), DefaultValue = "D")]
        public Enumerator.emDeCr DeCr
        {
            get { return this.GetPropertyValue<Enumerator.emDeCr>("DeCr"); }
            set { this.SetPropertyValue<Enumerator.emDeCr>("DeCr", value); }
        }
        
        /// <summary>
        /// 金额
        /// </summary>
        [PropertyMapping(FieldName = "Amount", DbType = typeof(String))]
        public System.String Amount
        {
            get { return this.GetPropertyValue<System.String>("Amount"); }
            set { this.SetPropertyValue<System.String>("Amount", value); }
        }
        
        /// <summary>
        /// 金额取数公式
        /// </summary>
        [PropertyMapping(FieldName = "AmountForm", DbType = typeof(String))]
        public System.String AmountForm
        {
            get { return this.GetPropertyValue<System.String>("AmountForm"); }
            set { this.SetPropertyValue<System.String>("AmountForm", value); }
        }
        
        /// <summary>
        /// 科目币种
        /// </summary>
        [PropertyMapping(FieldName = "Currency", DbType = typeof(String))]
        public System.String Currency
        {
            get { return this.GetPropertyValue<System.String>("Currency"); }
            set { this.SetPropertyValue<System.String>("Currency", value); }
        }
        
        /// <summary>
        /// 金额取数公式
        /// </summary>
        [PropertyMapping(FieldName = "CurrencyForm", DbType = typeof(String))]
        public System.String CurrencyForm
        {
            get { return this.GetPropertyValue<System.String>("CurrencyForm"); }
            set { this.SetPropertyValue<System.String>("CurrencyForm", value); }
        }
        
        /// <summary>
        /// 外币金额
        /// </summary>
        [PropertyMapping(FieldName = "FcMoney", DbType = typeof(String))]
        public System.String FcMoney
        {
            get { return this.GetPropertyValue<System.String>("FcMoney"); }
            set { this.SetPropertyValue<System.String>("FcMoney", value); }
        }
        
        /// <summary>
        /// 外币金额取数公式
        /// </summary>
        [PropertyMapping(FieldName = "FcMoneyFrom", DbType = typeof(String))]
        public System.String FcMoneyFrom
        {
            get { return this.GetPropertyValue<System.String>("FcMoneyFrom"); }
            set { this.SetPropertyValue<System.String>("FcMoneyFrom", value); }
        }
        
        /// <summary>
        /// 汇率取数公式
        /// </summary>
        [PropertyMapping(FieldName = "ExchRateFrom", DbType = typeof(String))]
        public System.String ExchRateFrom
        {
            get { return this.GetPropertyValue<System.String>("ExchRateFrom"); }
            set { this.SetPropertyValue<System.String>("ExchRateFrom", value); }
        }
        
        /// <summary>
        /// 数量
        /// </summary>
        [PropertyMapping(FieldName = "Quantity", DbType = typeof(String))]
        public System.String Quantity
        {
            get { return this.GetPropertyValue<System.String>("Quantity"); }
            set { this.SetPropertyValue<System.String>("Quantity", value); }
        }
        
        /// <summary>
        /// 数量取数公式
        /// </summary>
        [PropertyMapping(FieldName = "QuantityFrom", DbType = typeof(String))]
        public System.String QuantityFrom
        {
            get { return this.GetPropertyValue<System.String>("QuantityFrom"); }
            set { this.SetPropertyValue<System.String>("QuantityFrom", value); }
        }
        
        /// <summary>
        /// 客户代码
        /// </summary>
        [PropertyMapping(FieldName = "Custom", DbType = typeof(String))]
        public System.String Custom
        {
            get { return this.GetPropertyValue<System.String>("Custom"); }
            set { this.SetPropertyValue<System.String>("Custom", value); }
        }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        [PropertyMapping(FieldName = "CustomName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BPName", LeftField = "Custom", RightField = "BPCode")]
        public System.String CustomName
        {
            get { return this.GetPropertyValue<System.String>("CustomName"); }
            set { this.SetPropertyValue<System.String>("CustomName", value); }
        }
        
        /// <summary>
        /// 客户代码公式
        /// </summary>
        [PropertyMapping(FieldName = "CustomFrom", DbType = typeof(String))]
        public System.String CustomFrom
        {
            get { return this.GetPropertyValue<System.String>("CustomFrom"); }
            set { this.SetPropertyValue<System.String>("CustomFrom", value); }
        }
        
        /// <summary>
        /// 供应商代码
        /// </summary>
        [PropertyMapping(FieldName = "Vendor", DbType = typeof(String))]
        public System.String Vendor
        {
            get { return this.GetPropertyValue<System.String>("Vendor"); }
            set { this.SetPropertyValue<System.String>("Vendor", value); }
        }
        
        /// <summary>
        /// 客户名称
        /// </summary>
        [PropertyMapping(FieldName = "VendorName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessPartner", ShowField = "BPName", LeftField = "Vendor", RightField = "BPCode")]
        public System.String VendorName
        {
            get { return this.GetPropertyValue<System.String>("VendorName"); }
            set { this.SetPropertyValue<System.String>("VendorName", value); }
        }
        
        /// <summary>
        /// 供应商代码公式
        /// </summary>
        [PropertyMapping(FieldName = "VendorFrom", DbType = typeof(String))]
        public System.String VendorFrom
        {
            get { return this.GetPropertyValue<System.String>("VendorFrom"); }
            set { this.SetPropertyValue<System.String>("VendorFrom", value); }
        }
        
        /// <summary>
        /// 个人代码
        /// </summary>
        [PropertyMapping(FieldName = "Indivi", DbType = typeof(String))]
        public System.String Indivi
        {
            get { return this.GetPropertyValue<System.String>("Indivi"); }
            set { this.SetPropertyValue<System.String>("Indivi", value); }
        }
        
        /// <summary>
        /// 个人代码公式
        /// </summary>
        [PropertyMapping(FieldName = "IndiviFrom", DbType = typeof(String))]
        public System.String IndiviFrom
        {
            get { return this.GetPropertyValue<System.String>("IndiviFrom"); }
            set { this.SetPropertyValue<System.String>("IndiviFrom", value); }
        }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        [PropertyMapping(FieldName = "DeptCode", DbType = typeof(String))]
        public System.String DeptCode
        {
            get { return this.GetPropertyValue<System.String>("DeptCode"); }
            set { this.SetPropertyValue<System.String>("DeptCode", value); }
        }
        
        /// <summary>
        /// 部门代码公式
        /// </summary>
        [PropertyMapping(FieldName = "DeptCodeFrom", DbType = typeof(String))]
        public System.String DeptCodeFrom
        {
            get { return this.GetPropertyValue<System.String>("DeptCodeFrom"); }
            set { this.SetPropertyValue<System.String>("DeptCodeFrom", value); }
        }
        
        /// <summary>
        /// 辅助项代码
        /// </summary>
        [PropertyMapping(FieldName = "PrjCode", DbType = typeof(String))]
        public System.String PrjCode
        {
            get { return this.GetPropertyValue<System.String>("PrjCode"); }
            set { this.SetPropertyValue<System.String>("PrjCode", value); }
        }
        
        /// <summary>
        /// 辅助项代码公式
        /// </summary>
        [PropertyMapping(FieldName = "PrjCodeFrom", DbType = typeof(String))]
        public System.String PrjCodeFrom
        {
            get { return this.GetPropertyValue<System.String>("PrjCodeFrom"); }
            set { this.SetPropertyValue<System.String>("PrjCodeFrom", value); }
        }
        
        /// <summary>
        /// 行参考1
        /// </summary>
        [PropertyMapping(FieldName = "LineRef1", DbType = typeof(String))]
        public System.String LineRef1
        {
            get { return this.GetPropertyValue<System.String>("LineRef1"); }
            set { this.SetPropertyValue<System.String>("LineRef1", value); }
        }
        
        /// <summary>
        /// 行参考2
        /// </summary>
        [PropertyMapping(FieldName = "LineRef2", DbType = typeof(String))]
        public System.String LineRef2
        {
            get { return this.GetPropertyValue<System.String>("LineRef2"); }
            set { this.SetPropertyValue<System.String>("LineRef2", value); }
        }
        
        /// <summary>
        /// 行参考3
        /// </summary>
        [PropertyMapping(FieldName = "LineRef3", DbType = typeof(String))]
        public System.String LineRef3
        {
            get { return this.GetPropertyValue<System.String>("LineRef3"); }
            set { this.SetPropertyValue<System.String>("LineRef3", value); }
        }
        
        /// <summary>
        /// 行参考4
        /// </summary>
        [PropertyMapping(FieldName = "LineRef4", DbType = typeof(String))]
        public System.String LineRef4
        {
            get { return this.GetPropertyValue<System.String>("LineRef4"); }
            set { this.SetPropertyValue<System.String>("LineRef4", value); }
        }
        
        /// <summary>
        /// 行参考5
        /// </summary>
        [PropertyMapping(FieldName = "LineRef5", DbType = typeof(String))]
        public System.String LineRef5
        {
            get { return this.GetPropertyValue<System.String>("LineRef5"); }
            set { this.SetPropertyValue<System.String>("LineRef5", value); }
        }
        /// <summary>
        /// 结算方式
        /// </summary>
        [PropertyMapping(FieldName = "SettType", DbType = typeof(String))]
        public System.String SettType
        {
            get { return this.GetPropertyValue<System.String>("SettType"); }
            set { this.SetPropertyValue<System.String>("SettType", value); }
        }
        /// <summary>
        /// 结算方式名称
        /// </summary>
        [PropertyMapping(FieldName = "SettTypeName", DbType = typeof(String))]
        public System.String SettTypeName
        {
            get { return this.GetPropertyValue<System.String>("SettTypeName"); }
            set { this.SetPropertyValue<System.String>("SettTypeName", value); }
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
        /// 财务类型-过账规则构造函数
        /// </summary>
        public V_FI_FinModel_Posting()
        {
            
            this.ObjectType = "V_FI_FinModel";
        }
    }
}
