using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 线索机会
    /// </summary>
    public class Chance : BusinessObjectBase, IChance
    {
        /// <summary>
        /// 线索机会
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Chance")]
        public override string TableName
        {
            get { return "Chance"; }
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
        /// 单据审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public Enumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<Enumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<Enumerator.emDocStatus>("DocStatus", value); }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 基础对象(客户/联系人)
        /// </summary>
        [PropertyMapping(FieldName = "BaseType", DbType = typeof(String))]
        public System.String BaseType
        {
            get { return this.GetPropertyValue<System.String>("BaseType"); }
            set { this.SetPropertyValue<System.String>("BaseType", value); }
        }
        
        /// <summary>
        /// 基础对象编码
        /// </summary>
        [PropertyMapping(FieldName = "BaseEntry", DbType = typeof(String))]
        public System.String BaseEntry
        {
            get { return this.GetPropertyValue<System.String>("BaseEntry"); }
            set { this.SetPropertyValue<System.String>("BaseEntry", value); }
        }
        
        /// <summary>
        /// 线索名称
        /// </summary>
        [PropertyMapping(FieldName = "ChanceName", DbType = typeof(String))]
        public System.String ChanceName
        {
            get { return this.GetPropertyValue<System.String>("ChanceName"); }
            set { this.SetPropertyValue<System.String>("ChanceName", value); }
        }
        
        /// <summary>
        /// 线索状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ChanceStatus", DbType = typeof(String), DefaultValue = "TBC")]
        public Enumerator.emChanceStatus ChanceStatus
        {
            get { return this.GetPropertyValue<Enumerator.emChanceStatus>("ChanceStatus"); }
            set { this.SetPropertyValue<Enumerator.emChanceStatus>("ChanceStatus", value); }
        }
        
        /// <summary>
        /// 线索来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceCode", DbType = typeof(String))]
        public System.String SourceCode
        {
            get { return this.GetPropertyValue<System.String>("SourceCode"); }
            set { this.SetPropertyValue<System.String>("SourceCode", value); }
        }
        
        /// <summary>
        /// 线索来源
        /// </summary>
        [PropertyMapping(FieldName = "SourceName", DbType = typeof(String), IsLink = true, LinkTable = "Source", ShowField = "Name", LeftField = "SourceCode", RightField = "Code")]
        public System.String SourceName
        {
            get { return this.GetPropertyValue<System.String>("SourceName"); }
            set { this.SetPropertyValue<System.String>("SourceName", value); }
        }
        
        /// <summary>
        /// 项目跟单人
        /// </summary>
        [PropertyMapping(FieldName = "DirectorId", DbType = typeof(Int32))]
        public System.Int32? DirectorId
        {
            get { return this.GetPropertyValue<System.Int32?>("DirectorId"); }
            set { this.SetPropertyValue<System.Int32?>("DirectorId", value); }
        }
        
        /// <summary>
        /// 项目跟单人名称
        /// </summary>
        [PropertyMapping(FieldName = "DirectorName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "DirectorId", RightField = "UserId")]
        public System.String DirectorName
        {
            get { return this.GetPropertyValue<System.String>("DirectorName"); }
            set { this.SetPropertyValue<System.String>("DirectorName", value); }
        }
        
        /// <summary>
        /// 线索描述
        /// </summary>
        [PropertyMapping(FieldName = "Content", DbType = typeof(String))]
        public System.String Content
        {
            get { return this.GetPropertyValue<System.String>("Content"); }
            set { this.SetPropertyValue<System.String>("Content", value); }
        }
        
        /// <summary>
        /// 客户内部是否立项
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsConfirm", DbType = typeof(String))]
        public Enumerator.emYesOrNo? IsConfirm
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("IsConfirm"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("IsConfirm", value); }
        }
        
        /// <summary>
        /// 是否有预算
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsBudget", DbType = typeof(String))]
        public Enumerator.emYesOrNo? IsBudget
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("IsBudget"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("IsBudget", value); }
        }
        
        /// <summary>
        /// 预算金额
        /// </summary>
        [PropertyMapping(FieldName = "Budget", DbType = typeof(Decimal))]
        public System.Decimal? Budget
        {
            get { return this.GetPropertyValue<System.Decimal?>("Budget"); }
            set { this.SetPropertyValue<System.Decimal?>("Budget", value); }
        }
        
        /// <summary>
        /// 预计采购时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PurTime", DbType = typeof(String))]
        public Enumerator.emPurTime? PurTime
        {
            get { return this.GetPropertyValue<Enumerator.emPurTime?>("PurTime"); }
            set { this.SetPropertyValue<Enumerator.emPurTime?>("PurTime", value); }
        }
        
        /// <summary>
        /// 联系人
        /// </summary>
        [PropertyMapping(FieldName = "Contract", DbType = typeof(String))]
        public System.String Contract
        {
            get { return this.GetPropertyValue<System.String>("Contract"); }
            set { this.SetPropertyValue<System.String>("Contract", value); }
        }
        
        /// <summary>
        /// 联系人职务
        /// </summary>
        [PropertyMapping(FieldName = "Postion", DbType = typeof(String))]
        public System.String Postion
        {
            get { return this.GetPropertyValue<System.String>("Postion"); }
            set { this.SetPropertyValue<System.String>("Postion", value); }
        }
        
        /// <summary>
        /// 联系电话
        /// </summary>
        [PropertyMapping(FieldName = "CntTel", DbType = typeof(String))]
        public System.String CntTel
        {
            get { return this.GetPropertyValue<System.String>("CntTel"); }
            set { this.SetPropertyValue<System.String>("CntTel", value); }
        }
        
        /// <summary>
        /// 附件（文件、电话录音、内容图片）
        /// </summary>
        [PropertyMapping(FieldName = "Attachment", DbType = typeof(String))]
        public System.String Attachment
        {
            get { return this.GetPropertyValue<System.String>("Attachment"); }
            set { this.SetPropertyValue<System.String>("Attachment", value); }
        }
        
        /// <summary>
        /// 文件路径
        /// </summary>
        [PropertyMapping(FieldName = "FilePath", DbType = typeof(String))]
        public System.String FilePath
        {
            get { return this.GetPropertyValue<System.String>("FilePath"); }
            set { this.SetPropertyValue<System.String>("FilePath", value); }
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
        /// 线索机会构造函数
        /// </summary>
        public Chance()
        {
            
            this.ObjectType = "Chance";
        }
    }
}
