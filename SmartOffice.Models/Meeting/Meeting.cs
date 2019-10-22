using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 预约会议室
    /// </summary>
    public class Meeting : BusinessObjectBase, IMeeting
    {
        /// <summary>
        /// 预约会议室
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Meeting")]
        public override string TableName
        {
            get { return "Meeting"; }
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
        /// 会议室编码
        /// </summary>
        [PropertyMapping(FieldName = "MeetingroomCode", DbType = typeof(String))]
        public System.String MeetingroomCode
        {
            get { return this.GetPropertyValue<System.String>("MeetingroomCode"); }
            set { this.SetPropertyValue<System.String>("MeetingroomCode", value); }
        }
        
        /// <summary>
        /// 会议室名称
        /// </summary>
        [PropertyMapping(FieldName = "MeetingroomName", DbType = typeof(String), IsLink = true, LinkTable = "MeetingRoom", ShowField = "Name", LeftField = "MeetingroomCode", RightField = "Code")]
        public System.String MeetingroomName
        {
            get { return this.GetPropertyValue<System.String>("MeetingroomName"); }
            set { this.SetPropertyValue<System.String>("MeetingroomName", value); }
        }
        
        /// <summary>
        /// 申请人Id
        /// </summary>
        [PropertyMapping(FieldName = "ApplicantId", DbType = typeof(Int32))]
        public System.Int32 ApplicantId
        {
            get { return this.GetPropertyValue<System.Int32>("ApplicantId"); }
            set { this.SetPropertyValue<System.Int32>("ApplicantId", value); }
        }
        
        /// <summary>
        /// 申请人名称
        /// </summary>
        [PropertyMapping(FieldName = "ApplicantName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "ApplicantId", RightField = "UserId")]
        public System.String ApplicantName
        {
            get { return this.GetPropertyValue<System.String>("ApplicantName"); }
            set { this.SetPropertyValue<System.String>("ApplicantName", value); }
        }
        
        /// <summary>
        /// 会议主题
        /// </summary>
        [PropertyMapping(FieldName = "Subject", DbType = typeof(String))]
        public System.String Subject
        {
            get { return this.GetPropertyValue<System.String>("Subject"); }
            set { this.SetPropertyValue<System.String>("Subject", value); }
        }
        
        /// <summary>
        /// 会议提醒事项
        /// </summary>
        [PropertyMapping(FieldName = "Issue", DbType = typeof(String))]
        public System.String Issue
        {
            get { return this.GetPropertyValue<System.String>("Issue"); }
            set { this.SetPropertyValue<System.String>("Issue", value); }
        }
        
        /// <summary>
        /// 会议方式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MeetingType", DbType = typeof(String), DefaultValue = "L")]
        public Enumerator.emMeetingType MeetingType
        {
            get { return this.GetPropertyValue<Enumerator.emMeetingType>("MeetingType"); }
            set { this.SetPropertyValue<Enumerator.emMeetingType>("MeetingType", value); }
        }
        
        /// <summary>
        /// 参会人数
        /// </summary>
        [PropertyMapping(FieldName = "PersonQty", DbType = typeof(Int32))]
        public System.Int32? PersonQty
        {
            get { return this.GetPropertyValue<System.Int32?>("PersonQty"); }
            set { this.SetPropertyValue<System.Int32?>("PersonQty", value); }
        }
        
        /// <summary>
        /// 预计开始时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "BeginDate", DbType = typeof(DateTime))]
        public System.DateTime? BeginDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("BeginDate"); }
            set { this.SetPropertyValue<System.DateTime?>("BeginDate", value); }
        }
        
        /// <summary>
        /// 预计结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(DateTime))]
        public System.DateTime? EndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EndDate", value); }
        }
        
        /// <summary>
        /// 提前多少时间进行通知（分钟）
        /// </summary>
        [PropertyMapping(FieldName = "NoticeTime", DbType = typeof(Int32))]
        public System.Int32? NoticeTime
        {
            get { return this.GetPropertyValue<System.Int32?>("NoticeTime"); }
            set { this.SetPropertyValue<System.Int32?>("NoticeTime", value); }
        }
        
        /// <summary>
        /// 会议记录人Id
        /// </summary>
        [PropertyMapping(FieldName = "RecorderId", DbType = typeof(Int32))]
        public System.Int32 RecorderId
        {
            get { return this.GetPropertyValue<System.Int32>("RecorderId"); }
            set { this.SetPropertyValue<System.Int32>("RecorderId", value); }
        }
        
        /// <summary>
        /// 会议记录人名称
        /// </summary>
        [PropertyMapping(FieldName = "RecorderName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "ApplicantId", RightField = "UserId")]
        public System.String RecorderName
        {
            get { return this.GetPropertyValue<System.String>("RecorderName"); }
            set { this.SetPropertyValue<System.String>("RecorderName", value); }
        }
        
        /// <summary>
        /// 会议记录
        /// </summary>
        [PropertyMapping(FieldName = "MeetingNotes", DbType = typeof(String))]
        public System.String MeetingNotes
        {
            get { return this.GetPropertyValue<System.String>("MeetingNotes"); }
            set { this.SetPropertyValue<System.String>("MeetingNotes", value); }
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
        /// 参会人员集合
        /// </summary>
        private IMeetingLines _MeetingLines;
        /// <summary>
        /// 参会人员集合
        /// </summary>
        public IMeetingLines MeetingLines { get { return _MeetingLines; } }
        
        #endregion
        /// <summary>
        /// 预约会议室构造函数
        /// </summary>
        public Meeting()
        {
            
            _MeetingLines = new MeetingLines(this);            
            base.SetPropertyValue<IMeetingLines>("MeetingLines", _MeetingLines);
            
            this.ObjectType = "Meeting";
        }
    }
}
