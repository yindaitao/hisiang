using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 过账函数库
    /// </summary>
    public class FI_PostingFD : BusinessObjectBase, IFI_PostingFD
    {
        /// <summary>
        /// 过账函数库
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "FI_PostingFD")]
        public override string TableName
        {
            get { return "FI_PostingFD"; }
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
        /// 单据编码
        /// </summary>
        [PropertyMapping(FieldName = "DocNum", DbType = typeof(String))]
        public System.String DocNum
        {
            get { return this.GetPropertyValue<System.String>("DocNum"); }
            set { this.SetPropertyValue<System.String>("DocNum", value); }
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
        /// 单据状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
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
        /// 排序号
        /// </summary>
        [PropertyMapping(FieldName = "OrderId", DbType = typeof(Decimal))]
        public System.Decimal? OrderId
        {
            get { return this.GetPropertyValue<System.Decimal?>("OrderId"); }
            set { this.SetPropertyValue<System.Decimal?>("OrderId", value); }
        }
        
        /// <summary>
        /// 原单据类型
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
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
        /// 函数类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "FxType", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emFxType FxType
        {
            get { return this.GetPropertyValue<Enumerator.emFxType>("FxType"); }
            set { this.SetPropertyValue<Enumerator.emFxType>("FxType", value); }
        }
        
        /// <summary>
        /// 函数标识
        /// </summary>
        [PropertyMapping(FieldName = "FxCode", DbType = typeof(String))]
        public System.String FxCode
        {
            get { return this.GetPropertyValue<System.String>("FxCode"); }
            set { this.SetPropertyValue<System.String>("FxCode", value); }
        }
        
        /// <summary>
        /// 函数名称
        /// </summary>
        [PropertyMapping(FieldName = "FxName", DbType = typeof(String))]
        public System.String FxName
        {
            get { return this.GetPropertyValue<System.String>("FxName"); }
            set { this.SetPropertyValue<System.String>("FxName", value); }
        }
        
        /// <summary>
        /// 逻辑说明
        /// </summary>
        [PropertyMapping(FieldName = "FxDesc", DbType = typeof(String))]
        public System.String FxDesc
        {
            get { return this.GetPropertyValue<System.String>("FxDesc"); }
            set { this.SetPropertyValue<System.String>("FxDesc", value); }
        }
        
        /// <summary>
        /// 取数优先级
        /// </summary>
        [PropertyMapping(FieldName = "CallSeq", DbType = typeof(Int32))]
        public System.Int32? CallSeq
        {
            get { return this.GetPropertyValue<System.Int32?>("CallSeq"); }
            set { this.SetPropertyValue<System.Int32?>("CallSeq", value); }
        }
        
        /// <summary>
        /// 取数参数分析
        /// </summary>
        [PropertyMapping(FieldName = "CallDesc", DbType = typeof(String))]
        public System.String CallDesc
        {
            get { return this.GetPropertyValue<System.String>("CallDesc"); }
            set { this.SetPropertyValue<System.String>("CallDesc", value); }
        }
        
        /// <summary>
        /// 参考1
        /// </summary>
        [PropertyMapping(FieldName = "Ref1", DbType = typeof(String))]
        public System.String Ref1
        {
            get { return this.GetPropertyValue<System.String>("Ref1"); }
            set { this.SetPropertyValue<System.String>("Ref1", value); }
        }
        
        /// <summary>
        /// 参考2
        /// </summary>
        [PropertyMapping(FieldName = "Ref2", DbType = typeof(String))]
        public System.String Ref2
        {
            get { return this.GetPropertyValue<System.String>("Ref2"); }
            set { this.SetPropertyValue<System.String>("Ref2", value); }
        }
        
        /// <summary>
        /// 参考3
        /// </summary>
        [PropertyMapping(FieldName = "Ref3", DbType = typeof(String))]
        public System.String Ref3
        {
            get { return this.GetPropertyValue<System.String>("Ref3"); }
            set { this.SetPropertyValue<System.String>("Ref3", value); }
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
        /// 过账函数库构造函数
        /// </summary>
        public FI_PostingFD()
        {
            
            this.ObjectType = "FI_PostingFD";
        }
    }
}
