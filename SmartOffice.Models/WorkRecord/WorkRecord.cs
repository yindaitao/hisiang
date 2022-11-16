using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 出勤记录（工作记录）
    /// </summary>
    public class WorkRecord : BusinessObjectBase, IWorkRecord
    {
        /// <summary>
        /// 出勤记录（工作记录）
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "WorkRecord")]
        public override string TableName
        {
            get { return "WorkRecord"; }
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
        /// 部门代码
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationCode", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "OrganizationCode", LeftField = "CreatorId", RightField = "UserId")]
        public System.String OrganizationCode
        {
            get { return this.GetPropertyValue<System.String>("OrganizationCode"); }
            set { this.SetPropertyValue<System.String>("OrganizationCode", value); }
        }
        
        /// <summary>
        /// 部门名称
        /// </summary>
        [PropertyMapping(FieldName = "OrganizationName", DbType = typeof(String), IsLink = true, LinkTable = "Organization", ShowField = "Name", LeftField = "OrganizationCode", RightField = "Code")]
        public System.String OrganizationName
        {
            get { return this.GetPropertyValue<System.String>("OrganizationName"); }
            set { this.SetPropertyValue<System.String>("OrganizationName", value); }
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
        /// 审批次数
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalCount", DbType = typeof(Int32))]
        public System.Int32? ApprovalCount
        {
            get { return this.GetPropertyValue<System.Int32?>("ApprovalCount"); }
            set { this.SetPropertyValue<System.Int32?>("ApprovalCount", value); }
        }
        
        /// <summary>
        /// 数据来源
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DataFrom", DbType = typeof(String), DefaultValue = "S")]
        public Enumerator.emDataFrom DataFrom
        {
            get { return this.GetPropertyValue<Enumerator.emDataFrom>("DataFrom"); }
            set { this.SetPropertyValue<Enumerator.emDataFrom>("DataFrom", value); }
        }
        
        /// <summary>
        /// 打卡点地址
        /// </summary>
        [PropertyMapping(FieldName = "RecordAddress", DbType = typeof(String))]
        public System.String RecordAddress
        {
            get { return this.GetPropertyValue<System.String>("RecordAddress"); }
            set { this.SetPropertyValue<System.String>("RecordAddress", value); }
        }
        
        /// <summary>
        /// 打卡备注图片
        /// </summary>
        [PropertyMapping(FieldName = "RecordPicPath", DbType = typeof(String))]
        public System.String RecordPicPath
        {
            get { return this.GetPropertyValue<System.String>("RecordPicPath"); }
            set { this.SetPropertyValue<System.String>("RecordPicPath", value); }
        }
        
        /// <summary>
        /// 打卡备注
        /// </summary>
        [PropertyMapping(FieldName = "RecordRemarks", DbType = typeof(String))]
        public System.String RecordRemarks
        {
            get { return this.GetPropertyValue<System.String>("RecordRemarks"); }
            set { this.SetPropertyValue<System.String>("RecordRemarks", value); }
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
        /// 打卡用户Id
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32))]
        public System.Int32 UserId
        {
            get { return this.GetPropertyValue<System.Int32>("UserId"); }
            set { this.SetPropertyValue<System.Int32>("UserId", value); }
        }
        
        /// <summary>
        /// 打卡用户
        /// </summary>
        [PropertyMapping(FieldName = "UserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UserId", RightField = "UserId")]
        public System.String UserName
        {
            get { return this.GetPropertyValue<System.String>("UserName"); }
            set { this.SetPropertyValue<System.String>("UserName", value); }
        }

        /// <summary>
        /// 记账公司
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyId", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "InvCompanyId", LeftField = "UserId", RightField = "UserId")]
        public System.String InvCompanyId
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyId"); }
            set { this.SetPropertyValue<System.String>("InvCompanyId", value); }
        }

        /// <summary>
        /// 记账公司名称
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ACName", LeftField = "InvCompanyId", RightField = "ACCode")]
        public System.String InvCompanyName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyName", value); }
        }
        
        /// <summary>
        /// 记账公司名称
        /// </summary>
        [PropertyMapping(FieldName = "InvCompanyShortName", DbType = typeof(String), IsLink = true, LinkTable = "AccountingCompany", ShowField = "ShortName", LeftField = "InvCompanyId", RightField = "ACCode")]
        public System.String InvCompanyShortName
        {
            get { return this.GetPropertyValue<System.String>("InvCompanyShortName"); }
            set { this.SetPropertyValue<System.String>("InvCompanyShortName", value); }
        }

        /// <summary>
        /// 打卡时间（年月日时分秒）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "CheckDatetime", DbType = typeof(DateTime))]
        public System.DateTime CheckDatetime
        {
            get { return this.GetPropertyValue<System.DateTime>("CheckDatetime"); }
            set { this.SetPropertyValue<System.DateTime>("CheckDatetime", value); }
        }
        
        /// <summary>
        /// 打卡类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "CheckType", DbType = typeof(String), DefaultValue = "G")]
        public Enumerator.emCheckType CheckType
        {
            get { return this.GetPropertyValue<Enumerator.emCheckType>("CheckType"); }
            set { this.SetPropertyValue<Enumerator.emCheckType>("CheckType", value); }
        }
        
        /// <summary>
        /// 考勤打卡类型依据
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AttendanceAccording", DbType = typeof(String))]
        public Enumerator.emAttendanceAccording? AttendanceAccording
        {
            get { return this.GetPropertyValue<Enumerator.emAttendanceAccording?>("AttendanceAccording"); }
            set { this.SetPropertyValue<Enumerator.emAttendanceAccording?>("AttendanceAccording", value); }
        }
        
        /// <summary>
        /// 当前排班纬度
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleLat", DbType = typeof(String))]
        public System.String ScheduleLat
        {
            get { return this.GetPropertyValue<System.String>("ScheduleLat"); }
            set { this.SetPropertyValue<System.String>("ScheduleLat", value); }
        }
        
        /// <summary>
        /// 当前排班经度
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleLng", DbType = typeof(String))]
        public System.String ScheduleLng
        {
            get { return this.GetPropertyValue<System.String>("ScheduleLng"); }
            set { this.SetPropertyValue<System.String>("ScheduleLng", value); }
        }
        
        /// <summary>
        /// 当前排班限制半径
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleLmt", DbType = typeof(Decimal))]
        public System.Decimal? ScheduleLmt
        {
            get { return this.GetPropertyValue<System.Decimal?>("ScheduleLmt"); }
            set { this.SetPropertyValue<System.Decimal?>("ScheduleLmt", value); }
        }
        
        /// <summary>
        /// 当前纬度
        /// </summary>
        [PropertyMapping(FieldName = "CurentLat", DbType = typeof(String))]
        public System.String CurentLat
        {
            get { return this.GetPropertyValue<System.String>("CurentLat"); }
            set { this.SetPropertyValue<System.String>("CurentLat", value); }
        }
        
        /// <summary>
        /// 当前经度
        /// </summary>
        [PropertyMapping(FieldName = "CurentLng", DbType = typeof(String))]
        public System.String CurentLng
        {
            get { return this.GetPropertyValue<System.String>("CurentLng"); }
            set { this.SetPropertyValue<System.String>("CurentLng", value); }
        }
        
        /// <summary>
        /// 距中心点距离
        /// </summary>
        [PropertyMapping(FieldName = "DistanceToAim", DbType = typeof(Decimal))]
        public System.Decimal? DistanceToAim
        {
            get { return this.GetPropertyValue<System.Decimal?>("DistanceToAim"); }
            set { this.SetPropertyValue<System.Decimal?>("DistanceToAim", value); }
        }
        
        /// <summary>
        /// Wifi打卡时是否有效
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "RecordIsEffective", DbType = typeof(String))]
        public Enumerator.emYesOrNo? RecordIsEffective
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo?>("RecordIsEffective"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo?>("RecordIsEffective", value); }
        }
        
        /// <summary>
        /// 是否外勤打卡
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsGooutWRecord", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsGooutWRecord
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsGooutWRecord"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsGooutWRecord", value); }
        }
        
        /// <summary>
        /// 外出时长
        /// </summary>
        [PropertyMapping(FieldName = "Hours", DbType = typeof(Decimal))]
        public System.Decimal? Hours
        {
            get { return this.GetPropertyValue<System.Decimal?>("Hours"); }
            set { this.SetPropertyValue<System.Decimal?>("Hours", value); }
        }

        /// <summary>
        /// 排班
        /// </summary>
        [PropertyMapping(FieldName = "ScheduleCode", DbType = typeof(String))]
        public System.String ScheduleCode
        {
            get { return this.GetPropertyValue<System.String>("ScheduleCode"); }
            set { this.SetPropertyValue<System.String>("ScheduleCode", value); }
        }

        /// <summary>
        /// 排班经纬度行号
        /// </summary>
        [PropertyMapping(FieldName = "ExtraLongLatLineNum", DbType = typeof(Int32))]
        public System.Int32? ExtraLongLatLineNum
        {
            get { return this.GetPropertyValue<System.Int32?>("ExtraLongLatLineNum"); }
            set { this.SetPropertyValue<System.Int32?>("ExtraLongLatLineNum", value); }
        }

        /// <summary>
        /// 是否餐补
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsMealAllowance", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsMealAllowance
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsMealAllowance"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsMealAllowance", value); }
        }

        ///// <summary>
        ///// 是否居家
        ///// </summary>
        //[Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        //[PropertyMapping(FieldName = "IsHomeOffice", DbType = typeof(String), DefaultValue = "N")]
        //public Enumerator.emYesOrNo IsHomeOffice
        //{
        //    get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsHomeOffice"); }
        //    set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsHomeOffice", value); }
        //}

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
        /// 出勤记录（工作记录）构造函数
        /// </summary>
        public WorkRecord()
        {
            
            this.ObjectType = "WorkRecord";
        }
    }
}
