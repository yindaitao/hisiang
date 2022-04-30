using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// Question
    /// </summary>
    public class Question : BusinessObjectBase, IQuestion
    {
        /// <summary>
        /// Question
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Question")]
        public override string TableName
        {
            get { return "Question"; }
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
        /// 单据行号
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
        /// 项目编码
        /// </summary>
        [PropertyMapping(FieldName = "PrjCode", DbType = typeof(String))]
        public System.String ProjectCode
        {
            get { return this.GetPropertyValue<System.String>("ProjectCode"); }
            set { this.SetPropertyValue<System.String>("ProjectCode", value); }
        }

        /// <summary>
        /// 项目名称
        /// </summary>
        [PropertyMapping(FieldName = "ProjectName", DbType = typeof(String))]
        public System.String ProjectName
        {
            get { return this.GetPropertyValue<System.String>("ProjectName"); }
            set { this.SetPropertyValue<System.String>("ProjectName", value); }
        }
        
        /// <summary>
        /// 紧急等级
        /// </summary>
        [PropertyMapping(FieldName = "EmergencyRating", DbType = typeof(Int32))]
        public System.Int32? EmergencyRating
        {
            get { return this.GetPropertyValue<System.Int32?>("EmergencyRating"); }
            set { this.SetPropertyValue<System.Int32?>("EmergencyRating", value); }
        }
        
        /// <summary>
        /// 问题类型
        /// </summary>
        [PropertyMapping(FieldName = "QuestionType", DbType = typeof(String))]
        public System.String QuestionType
        {
            get { return this.GetPropertyValue<System.String>("QuestionType"); }
            set { this.SetPropertyValue<System.String>("QuestionType", value); }
        }
        
        /// <summary>
        /// 标题
        /// </summary>
        [PropertyMapping(FieldName = "Caption", DbType = typeof(String))]
        public System.String Caption
        {
            get { return this.GetPropertyValue<System.String>("Caption"); }
            set { this.SetPropertyValue<System.String>("Caption", value); }
        }
        
        /// <summary>
        /// 问题描述
        /// </summary>
        [PropertyMapping(FieldName = "Description", DbType = typeof(String))]
        public System.String Description
        {
            get { return this.GetPropertyValue<System.String>("Description"); }
            set { this.SetPropertyValue<System.String>("Description", value); }
        }
        
        /// <summary>
        /// 提出人
        /// </summary>
        [PropertyMapping(FieldName = "DiscovererId", DbType = typeof(String))]
        public System.String DiscovererId
        {
            get { return this.GetPropertyValue<System.String>("DiscovererId"); }
            set { this.SetPropertyValue<System.String>("DiscovererId", value); }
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
        /// 实际解决人Id
        /// </summary>
        [PropertyMapping(FieldName = "SolverSureId", DbType = typeof(Int32))]
        public System.Int32? SolverSureId
        {
            get { return this.GetPropertyValue<System.Int32?>("SolverSureId"); }
            set { this.SetPropertyValue<System.Int32?>("SolverSureId", value); }
        }
        
        /// <summary>
        /// 实际解决人名称
        /// </summary>
        [PropertyMapping(FieldName = "SolverSureName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "SolverSureId", RightField = "UserId")]
        public System.String SolverSureName
        {
            get { return this.GetPropertyValue<System.String>("SolverSureName"); }
            set { this.SetPropertyValue<System.String>("SolverSureName", value); }
        }
        
        /// <summary>
        /// 发现时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartWorkDatetime", DbType = typeof(DateTime))]
        public System.DateTime? StartWorkDatetime
        {
            get { return this.GetPropertyValue<System.DateTime?>("StartWorkDatetime"); }
            set { this.SetPropertyValue<System.DateTime?>("StartWorkDatetime", value); }
        }
        
        /// <summary>
        /// 发现时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "DiscoverDatetime", DbType = typeof(DateTime))]
        public System.DateTime? DiscoverDatetime
        {
            get { return this.GetPropertyValue<System.DateTime?>("DiscoverDatetime"); }
            set { this.SetPropertyValue<System.DateTime?>("DiscoverDatetime", value); }
        }
        
        /// <summary>
        /// 确认人
        /// </summary>
        [PropertyMapping(FieldName = "ConfirmorId", DbType = typeof(Int32))]
        public System.Int32? ConfirmorId
        {
            get { return this.GetPropertyValue<System.Int32?>("ConfirmorId"); }
            set { this.SetPropertyValue<System.Int32?>("ConfirmorId", value); }
        }
        
        /// <summary>
        /// 确认人名称
        /// </summary>
        [PropertyMapping(FieldName = "ConfirmorName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "ConfirmorId", RightField = "UserId")]
        public System.String ConfirmorName
        {
            get { return this.GetPropertyValue<System.String>("ConfirmorName"); }
            set { this.SetPropertyValue<System.String>("ConfirmorName", value); }
        }
        
        /// <summary>
        /// 确认时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "ConfirmDatetime", DbType = typeof(DateTime))]
        public System.DateTime? ConfirmDatetime
        {
            get { return this.GetPropertyValue<System.DateTime?>("ConfirmDatetime"); }
            set { this.SetPropertyValue<System.DateTime?>("ConfirmDatetime", value); }
        }
        
        /// <summary>
        /// 预计解决时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EstimateDatetime", DbType = typeof(DateTime))]
        public System.DateTime? EstimateDatetime
        {
            get { return this.GetPropertyValue<System.DateTime?>("EstimateDatetime"); }
            set { this.SetPropertyValue<System.DateTime?>("EstimateDatetime", value); }
        }
        
        /// <summary>
        /// 解决方案
        /// </summary>
        [PropertyMapping(FieldName = "Solution", DbType = typeof(String))]
        public System.String Solution
        {
            get { return this.GetPropertyValue<System.String>("Solution"); }
            set { this.SetPropertyValue<System.String>("Solution", value); }
        }
        
        /// <summary>
        /// 解决人
        /// </summary>
        [PropertyMapping(FieldName = "SolverId", DbType = typeof(Int32))]
        public System.Int32? SolverId
        {
            get { return this.GetPropertyValue<System.Int32?>("SolverId"); }
            set { this.SetPropertyValue<System.Int32?>("SolverId", value); }
        }
        
        /// <summary>
        /// 解决人名称
        /// </summary>
        [PropertyMapping(FieldName = "SolverName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "SolverId", RightField = "UserId")]
        public System.String SolverName
        {
            get { return this.GetPropertyValue<System.String>("SolverName"); }
            set { this.SetPropertyValue<System.String>("SolverName", value); }
        }
        
        /// <summary>
        /// 解决时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "SolveDatetime", DbType = typeof(DateTime))]
        public System.DateTime? SolveDatetime
        {
            get { return this.GetPropertyValue<System.DateTime?>("SolveDatetime"); }
            set { this.SetPropertyValue<System.DateTime?>("SolveDatetime", value); }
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
        /// Question构造函数
        /// </summary>
        public Question()
        {
            
            this.ObjectType = "Question";
        }
    }
}
