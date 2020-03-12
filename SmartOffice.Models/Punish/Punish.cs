using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 处罚
    /// </summary>
    public class Punish : BusinessObjectBase, IPunish
    {
        /// <summary>
        /// 处罚
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Punish")]
        public override string TableName
        {
            get { return "Punish"; }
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
        /// 审批
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Approve", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo Approve
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Approve"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Approve", value); }
        }
        
        /// <summary>
        /// 审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ApproveStatus", DbType = typeof(String))]
        public Enumerator.emApproveStatus? ApproveStatus
        {
            get { return this.GetPropertyValue<Enumerator.emApproveStatus?>("ApproveStatus"); }
            set { this.SetPropertyValue<Enumerator.emApproveStatus?>("ApproveStatus", value); }
        }
        
        /// <summary>
        /// 审批意见
        /// </summary>
        [PropertyMapping(FieldName = "ApproveComments", DbType = typeof(String))]
        public System.String ApproveComments
        {
            get { return this.GetPropertyValue<System.String>("ApproveComments"); }
            set { this.SetPropertyValue<System.String>("ApproveComments", value); }
        }
        
        /// <summary>
        /// 审批流水号
        /// </summary>
        [PropertyMapping(FieldName = "ApproveNoteEntry", DbType = typeof(Int32))]
        public System.Int32? ApproveNoteEntry
        {
            get { return this.GetPropertyValue<System.Int32?>("ApproveNoteEntry"); }
            set { this.SetPropertyValue<System.Int32?>("ApproveNoteEntry", value); }
        }
        
        /// <summary>
        /// 被处罚人Id
        /// </summary>
        [PropertyMapping(FieldName = "PunishId", DbType = typeof(Int32))]
        public System.Int32? PunishId
        {
            get { return this.GetPropertyValue<System.Int32?>("PunishId"); }
            set { this.SetPropertyValue<System.Int32?>("PunishId", value); }
        }
        
        /// <summary>
        /// 被处罚人名称
        /// </summary>
        [PropertyMapping(FieldName = "PunishName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "PunishId", RightField = "UserId")]
        public System.String PunishName
        {
            get { return this.GetPropertyValue<System.String>("PunishName"); }
            set { this.SetPropertyValue<System.String>("PunishName", value); }
        }
        
        /// <summary>
        /// 标题
        /// </summary>
        [PropertyMapping(FieldName = "Subject", DbType = typeof(String))]
        public System.String Subject
        {
            get { return this.GetPropertyValue<System.String>("Subject"); }
            set { this.SetPropertyValue<System.String>("Subject", value); }
        }
        
        /// <summary>
        /// 内容
        /// </summary>
        [PropertyMapping(FieldName = "Content", DbType = typeof(String))]
        public System.String Content
        {
            get { return this.GetPropertyValue<System.String>("Content"); }
            set { this.SetPropertyValue<System.String>("Content", value); }
        }
        
        /// <summary>
        /// 处罚类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "PunishType", DbType = typeof(String))]
        public Enumerator.emPunishType PunishType
        {
            get { return this.GetPropertyValue<Enumerator.emPunishType>("PunishType"); }
            set { this.SetPropertyValue<Enumerator.emPunishType>("PunishType", value); }
        }
        
        /// <summary>
        /// 罚款金额
        /// </summary>
        [PropertyMapping(FieldName = "PunishAmount", DbType = typeof(Decimal))]
        public System.Decimal PunishAmount
        {
            get { return this.GetPropertyValue<System.Decimal>("PunishAmount"); }
            set { this.SetPropertyValue<System.Decimal>("PunishAmount", value); }
        }
        
        /// <summary>
        /// 执行期数（处罚类型为“罚月薪”时执行）
        /// </summary>
        [PropertyMapping(FieldName = "ExecutePeriod", DbType = typeof(Int32), DefaultValue = "1")]
        public System.Int32 ExecutePeriod
        {
            get { return this.GetPropertyValue<System.Int32>("ExecutePeriod"); }
            set { this.SetPropertyValue<System.Int32>("ExecutePeriod", value); }
        }
        
        /// <summary>
        /// 执行方式（处罚类型为“罚月薪”时执行）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ExecuteMonthd", DbType = typeof(String))]
        public Enumerator.emExecuteMonthd? ExecuteMonthd
        {
            get { return this.GetPropertyValue<Enumerator.emExecuteMonthd?>("ExecuteMonthd"); }
            set { this.SetPropertyValue<Enumerator.emExecuteMonthd?>("ExecuteMonthd", value); }
        }
        
        /// <summary>
        /// 执行时间（处罚类型为“罚款，罚月薪”时执行）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ExecuteTime", DbType = typeof(String))]
        public Enumerator.emExecuteTime? ExecuteTime
        {
            get { return this.GetPropertyValue<Enumerator.emExecuteTime?>("ExecuteTime"); }
            set { this.SetPropertyValue<Enumerator.emExecuteTime?>("ExecuteTime", value); }
        }
        
        /// <summary>
        /// 罚奖金的处罚方式（处罚类型为“罚款，罚月薪”时执行）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "BonusType", DbType = typeof(String))]
        public Enumerator.emBonusType? BonusType
        {
            get { return this.GetPropertyValue<Enumerator.emBonusType?>("BonusType"); }
            set { this.SetPropertyValue<Enumerator.emBonusType?>("BonusType", value); }
        }
        
        /// <summary>
        /// 比例/金额
        /// </summary>
        [PropertyMapping(FieldName = "BonusValue", DbType = typeof(Decimal))]
        public System.Decimal BonusValue
        {
            get { return this.GetPropertyValue<System.Decimal>("BonusValue"); }
            set { this.SetPropertyValue<System.Decimal>("BonusValue", value); }
        }
        
        /// <summary>
        /// 附件
        /// </summary>
        [PropertyMapping(FieldName = "Attachment", DbType = typeof(String))]
        public System.String Attachment
        {
            get { return this.GetPropertyValue<System.String>("Attachment"); }
            set { this.SetPropertyValue<System.String>("Attachment", value); }
        }
        
        /// <summary>
        /// 合同文件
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
        
        /// <summary>
        /// 处罚执行集合
        /// </summary>
        private IPunishLines _PunishLines;
        /// <summary>
        /// 处罚执行集合
        /// </summary>
        public IPunishLines PunishLines { get { return _PunishLines; } }
        
        #endregion
        /// <summary>
        /// 处罚构造函数
        /// </summary>
        public Punish()
        {
            
            _PunishLines = new PunishLines(this);            
            base.SetPropertyValue<IPunishLines>("PunishLines", _PunishLines);
            
            this.ObjectType = "Punish";
        }
    }
}
