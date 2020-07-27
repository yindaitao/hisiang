using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 财务凭证-辅助项行
    /// </summary>
    public class V_FI_JournalEntry_Prj : BusinessObjectBase, IV_FI_JournalEntry_Prj
    {
        /// <summary>
        /// 财务凭证-辅助项行
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "FI_JournalEntry_Prj")]
        public override string TableName
        {
            get { return "FI_JournalEntry_Prj"; }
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
        /// 凭证行标识
        /// </summary>
        [PropertyMapping(FieldName = "JeLineId", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 JeLineId
        {
            get { return this.GetPropertyValue<System.Int32>("JeLineId"); }
            set { this.SetPropertyValue<System.Int32>("JeLineId", value); }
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
        /// 源单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }
        
        /// <summary>
        /// 凭证类型
        /// </summary>
        [PropertyMapping(FieldName = "JeType", DbType = typeof(String))]
        public System.String JeType
        {
            get { return this.GetPropertyValue<System.String>("JeType"); }
            set { this.SetPropertyValue<System.String>("JeType", value); }
        }
        
        /// <summary>
        /// 凭证类型名称
        /// </summary>
        [PropertyMapping(FieldName = "JeTypeName", DbType = typeof(String), IsLink = true, LinkTable = "FI_JeType", ShowField = "Name", LeftField = "JeType", RightField = "Code")]
        public System.String JeTypeName
        {
            get { return this.GetPropertyValue<System.String>("JeTypeName"); }
            set { this.SetPropertyValue<System.String>("JeTypeName", value); }
        }
        
        /// <summary>
        /// 凭证编号
        /// </summary>
        [PropertyMapping(FieldName = "JeNo", DbType = typeof(String))]
        public System.String JeNo
        {
            get { return this.GetPropertyValue<System.String>("JeNo"); }
            set { this.SetPropertyValue<System.String>("JeNo", value); }
        }
        
        /// <summary>
        /// 凭证日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "JeDate", DbType = typeof(DateTime))]
        public System.DateTime JeDate
        {
            get { return this.GetPropertyValue<System.DateTime>("JeDate"); }
            set { this.SetPropertyValue<System.DateTime>("JeDate", value); }
        }
        
        /// <summary>
        /// 会计年度
        /// </summary>
        [PropertyMapping(FieldName = "AcctYear", DbType = typeof(Int32))]
        public System.Int32 AcctYear
        {
            get { return this.GetPropertyValue<System.Int32>("AcctYear"); }
            set { this.SetPropertyValue<System.Int32>("AcctYear", value); }
        }
        
        /// <summary>
        /// 会计期间
        /// </summary>
        [PropertyMapping(FieldName = "AcctPeriod", DbType = typeof(Int32))]
        public System.Int32 AcctPeriod
        {
            get { return this.GetPropertyValue<System.Int32>("AcctPeriod"); }
            set { this.SetPropertyValue<System.Int32>("AcctPeriod", value); }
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
        /// 科目代码
        /// </summary>
        [PropertyMapping(FieldName = "ActCode", DbType = typeof(String))]
        public System.String ActCode
        {
            get { return this.GetPropertyValue<System.String>("ActCode"); }
            set { this.SetPropertyValue<System.String>("ActCode", value); }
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
        /// 辅助项名称
        /// </summary>
        [PropertyMapping(FieldName = "PrjName", DbType = typeof(String), IsLink = true, LinkTable = "FI_PrjItem", ShowField = "Name", LeftField = "PrjCode", RightField = "Code")]
        public System.String PrjName
        {
            get { return this.GetPropertyValue<System.String>("PrjName"); }
            set { this.SetPropertyValue<System.String>("PrjName", value); }
        }
        
        /// <summary>
        /// 辅助项类别
        /// </summary>
        [PropertyMapping(FieldName = "PrjClass", DbType = typeof(String))]
        public System.String PrjClass
        {
            get { return this.GetPropertyValue<System.String>("PrjClass"); }
            set { this.SetPropertyValue<System.String>("PrjClass", value); }
        }
        
        /// <summary>
        /// 辅助项类别名称
        /// </summary>
        [PropertyMapping(FieldName = "PrjClassName", DbType = typeof(String), IsLink = true, LinkTable = "FI_PrjClass", ShowField = "Name", LeftField = "PrjClass", RightField = "Code")]
        public System.String PrjClassName
        {
            get { return this.GetPropertyValue<System.String>("PrjClassName"); }
            set { this.SetPropertyValue<System.String>("PrjClassName", value); }
        }
        
        /// <summary>
        /// 借方金额
        /// </summary>
        [PropertyMapping(FieldName = "Debit", DbType = typeof(Decimal))]
        public System.Decimal Debit
        {
            get { return this.GetPropertyValue<System.Decimal>("Debit"); }
            set { this.SetPropertyValue<System.Decimal>("Debit", value); }
        }
        
        /// <summary>
        /// 贷方金额
        /// </summary>
        [PropertyMapping(FieldName = "Credit", DbType = typeof(Decimal))]
        public System.Decimal Credit
        {
            get { return this.GetPropertyValue<System.Decimal>("Credit"); }
            set { this.SetPropertyValue<System.Decimal>("Credit", value); }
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
        /// 外币金额
        /// </summary>
        [PropertyMapping(FieldName = "FcMoney", DbType = typeof(Decimal))]
        public System.Decimal FcMoney
        {
            get { return this.GetPropertyValue<System.Decimal>("FcMoney"); }
            set { this.SetPropertyValue<System.Decimal>("FcMoney", value); }
        }
        
        /// <summary>
        /// 兑换汇率
        /// </summary>
        [PropertyMapping(FieldName = "ExchRate", DbType = typeof(Decimal))]
        public System.Decimal ExchRate
        {
            get { return this.GetPropertyValue<System.Decimal>("ExchRate"); }
            set { this.SetPropertyValue<System.Decimal>("ExchRate", value); }
        }
        
        /// <summary>
        /// 数量
        /// </summary>
        [PropertyMapping(FieldName = "Quantity", DbType = typeof(Decimal))]
        public System.Decimal Quantity
        {
            get { return this.GetPropertyValue<System.Decimal>("Quantity"); }
            set { this.SetPropertyValue<System.Decimal>("Quantity", value); }
        }
        
        /// <summary>
        /// 单价
        /// </summary>
        [PropertyMapping(FieldName = "UnitPrice", DbType = typeof(Decimal))]
        public System.Decimal UnitPrice
        {
            get { return this.GetPropertyValue<System.Decimal>("UnitPrice"); }
            set { this.SetPropertyValue<System.Decimal>("UnitPrice", value); }
        }
        
        /// <summary>
        /// 部门代码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String))]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 客户
        /// </summary>
        [PropertyMapping(FieldName = "Custom", DbType = typeof(String))]
        public System.String Custom
        {
            get { return this.GetPropertyValue<System.String>("Custom"); }
            set { this.SetPropertyValue<System.String>("Custom", value); }
        }
        
        /// <summary>
        /// 供应商
        /// </summary>
        [PropertyMapping(FieldName = "Vendor", DbType = typeof(String))]
        public System.String Vendor
        {
            get { return this.GetPropertyValue<System.String>("Vendor"); }
            set { this.SetPropertyValue<System.String>("Vendor", value); }
        }
        
        /// <summary>
        /// 个人
        /// </summary>
        [PropertyMapping(FieldName = "Indivi", DbType = typeof(String))]
        public System.String Indivi
        {
            get { return this.GetPropertyValue<System.String>("Indivi"); }
            set { this.SetPropertyValue<System.String>("Indivi", value); }
        }
        
        /// <summary>
        /// 业务日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "BillDate", DbType = typeof(DateTime))]
        public System.DateTime BillDate
        {
            get { return this.GetPropertyValue<System.DateTime>("BillDate"); }
            set { this.SetPropertyValue<System.DateTime>("BillDate", value); }
        }
        
        /// <summary>
        /// 票据号
        /// </summary>
        [PropertyMapping(FieldName = "BillNum", DbType = typeof(String))]
        public System.String BillNum
        {
            get { return this.GetPropertyValue<System.String>("BillNum"); }
            set { this.SetPropertyValue<System.String>("BillNum", value); }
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
        /// 发票类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "InvType", DbType = typeof(String))]
        public Enumerator.emInvType? InvType
        {
            get { return this.GetPropertyValue<Enumerator.emInvType?>("InvType"); }
            set { this.SetPropertyValue<Enumerator.emInvType?>("InvType", value); }
        }
        
        /// <summary>
        /// 发票号码
        /// </summary>
        [PropertyMapping(FieldName = "InvNum", DbType = typeof(String))]
        public System.String InvNum
        {
            get { return this.GetPropertyValue<System.String>("InvNum"); }
            set { this.SetPropertyValue<System.String>("InvNum", value); }
        }
        
        /// <summary>
        /// 发票备注
        /// </summary>
        [PropertyMapping(FieldName = "InvDesc", DbType = typeof(String))]
        public System.String InvDesc
        {
            get { return this.GetPropertyValue<System.String>("InvDesc"); }
            set { this.SetPropertyValue<System.String>("InvDesc", value); }
        }
        
        /// <summary>
        /// 发票分管部门
        /// </summary>
        [PropertyMapping(FieldName = "InvDept", DbType = typeof(String))]
        public System.String InvDept
        {
            get { return this.GetPropertyValue<System.String>("InvDept"); }
            set { this.SetPropertyValue<System.String>("InvDept", value); }
        }
        
        /// <summary>
        /// 发票业务员
        /// </summary>
        [PropertyMapping(FieldName = "InvEmp", DbType = typeof(String))]
        public System.String InvEmp
        {
            get { return this.GetPropertyValue<System.String>("InvEmp"); }
            set { this.SetPropertyValue<System.String>("InvEmp", value); }
        }
        
        /// <summary>
        /// 信用期(天)
        /// </summary>
        [PropertyMapping(FieldName = "CreditDays", DbType = typeof(Int32))]
        public System.Int32? CreditDays
        {
            get { return this.GetPropertyValue<System.Int32?>("CreditDays"); }
            set { this.SetPropertyValue<System.Int32?>("CreditDays", value); }
        }
        
        /// <summary>
        /// 应收日期
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "OughtDate", DbType = typeof(DateTime))]
        public System.DateTime? OughtDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("OughtDate"); }
            set { this.SetPropertyValue<System.DateTime?>("OughtDate", value); }
        }
        
        /// <summary>
        /// 参考1
        /// </summary>
        [PropertyMapping(FieldName = "LineRef1", DbType = typeof(String))]
        public System.String LineRef1
        {
            get { return this.GetPropertyValue<System.String>("LineRef1"); }
            set { this.SetPropertyValue<System.String>("LineRef1", value); }
        }
        
        /// <summary>
        /// 参考2
        /// </summary>
        [PropertyMapping(FieldName = "LineRef2", DbType = typeof(String))]
        public System.String LineRef2
        {
            get { return this.GetPropertyValue<System.String>("LineRef2"); }
            set { this.SetPropertyValue<System.String>("LineRef2", value); }
        }
        
        /// <summary>
        /// 参考3
        /// </summary>
        [PropertyMapping(FieldName = "LineRef3", DbType = typeof(String))]
        public System.String LineRef3
        {
            get { return this.GetPropertyValue<System.String>("LineRef3"); }
            set { this.SetPropertyValue<System.String>("LineRef3", value); }
        }
        
        /// <summary>
        /// 参考4
        /// </summary>
        [PropertyMapping(FieldName = "LineRef4", DbType = typeof(String))]
        public System.String LineRef4
        {
            get { return this.GetPropertyValue<System.String>("LineRef4"); }
            set { this.SetPropertyValue<System.String>("LineRef4", value); }
        }
        
        /// <summary>
        /// 参考5
        /// </summary>
        [PropertyMapping(FieldName = "LineRef5", DbType = typeof(String))]
        public System.String LineRef5
        {
            get { return this.GetPropertyValue<System.String>("LineRef5"); }
            set { this.SetPropertyValue<System.String>("LineRef5", value); }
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
        /// 财务凭证-辅助项行构造函数
        /// </summary>
        public V_FI_JournalEntry_Prj()
        {
            
            this.ObjectType = "FI_JournalEntry";
        }
    }
}
