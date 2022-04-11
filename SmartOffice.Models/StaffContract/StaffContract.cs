using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 人事合同
    /// </summary>
    public class StaffContract : BusinessObjectBase, IStaffContract
    {
        /// <summary>
        /// 人事合同
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "StaffContract")]
        public override string TableName
        {
            get { return "StaffContract"; }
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
        /// 工号
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeId", DbType = typeof(String))]
        public System.String EmployeeId
        {
            get { return this.GetPropertyValue<System.String>("EmployeeId"); }
            set { this.SetPropertyValue<System.String>("EmployeeId", value); }
        }
        
        /// <summary>
        /// 姓名
        /// </summary>
        [PropertyMapping(FieldName = "EmployeeName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "EmployeeName", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String EmployeeName
        {
            get { return this.GetPropertyValue<System.String>("EmployeeName"); }
            set { this.SetPropertyValue<System.String>("EmployeeName", value); }
        }
        
        /// <summary>
        /// 英文名
        /// </summary>
        [PropertyMapping(FieldName = "ForeignName", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "ForeignName", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String ForeignName
        {
            get { return this.GetPropertyValue<System.String>("ForeignName"); }
            set { this.SetPropertyValue<System.String>("ForeignName", value); }
        }
        
        /// <summary>
        /// 移动电话1
        /// </summary>
        [PropertyMapping(FieldName = "Mobile1", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "Mobile1", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String Mobile1
        {
            get { return this.GetPropertyValue<System.String>("Mobile1"); }
            set { this.SetPropertyValue<System.String>("Mobile1", value); }
        }
        
        /// <summary>
        /// 移动电话2
        /// </summary>
        [PropertyMapping(FieldName = "Mobile2", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "Mobile2", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String Mobile2
        {
            get { return this.GetPropertyValue<System.String>("Mobile2"); }
            set { this.SetPropertyValue<System.String>("Mobile2", value); }
        }
        
        /// <summary>
        /// 角色/岗位
        /// </summary>
        [PropertyMapping(FieldName = "RoleId", DbType = typeof(String), IsLink = true, LinkTable = "Employee", ShowField = "RoleId", LeftField = "EmployeeId", RightField = "EmployeeId")]
        public System.String RoleId
        {
            get { return this.GetPropertyValue<System.String>("RoleId"); }
            set { this.SetPropertyValue<System.String>("RoleId", value); }
        }
        
        /// <summary>
        /// 岗位
        /// </summary>
        [PropertyMapping(FieldName = "JobTitle", DbType = typeof(String), IsLink = true, LinkTable = "Role", ShowField = "Name", LeftField = "RoleId", RightField = "Code")]
        public System.String JobTitle
        {
            get { return this.GetPropertyValue<System.String>("JobTitle"); }
            set { this.SetPropertyValue<System.String>("JobTitle", value); }
        }
        
        /// <summary>
        /// 合同编号
        /// </summary>
        [PropertyMapping(FieldName = "ContractCode", DbType = typeof(String))]
        public System.String ContractCode
        {
            get { return this.GetPropertyValue<System.String>("ContractCode"); }
            set { this.SetPropertyValue<System.String>("ContractCode", value); }
        }
        
        /// <summary>
        /// 合同名称
        /// </summary>
        [PropertyMapping(FieldName = "ContractName", DbType = typeof(String))]
        public System.String ContractName
        {
            get { return this.GetPropertyValue<System.String>("ContractName"); }
            set { this.SetPropertyValue<System.String>("ContractName", value); }
        }
        
        /// <summary>
        /// 合同签订时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "RegDate", DbType = typeof(DateTime))]
        public System.DateTime? RegDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("RegDate"); }
            set { this.SetPropertyValue<System.DateTime?>("RegDate", value); }
        }
        
        /// <summary>
        /// 合同类型
        /// </summary>
        [PropertyMapping(FieldName = "ContractType", DbType = typeof(String))]
        public System.String ContractType
        {
            get { return this.GetPropertyValue<System.String>("ContractType"); }
            set { this.SetPropertyValue<System.String>("ContractType", value); }
        }
        
        /// <summary>
        /// 合同状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ContractStatus", DbType = typeof(String), DefaultValue = "D")]
        public Enumerator.emContractStatus ContractStatus
        {
            get { return this.GetPropertyValue<Enumerator.emContractStatus>("ContractStatus"); }
            set { this.SetPropertyValue<Enumerator.emContractStatus>("ContractStatus", value); }
        }
        
        /// <summary>
        /// 合同开始时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "StartDate", DbType = typeof(DateTime))]
        public System.DateTime StartDate
        {
            get { return this.GetPropertyValue<System.DateTime>("StartDate"); }
            set { this.SetPropertyValue<System.DateTime>("StartDate", value); }
        }
        
        /// <summary>
        /// 合同结束时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "EndDate", DbType = typeof(DateTime))]
        public System.DateTime? EndDate
        {
            get { return this.GetPropertyValue<System.DateTime?>("EndDate"); }
            set { this.SetPropertyValue<System.DateTime?>("EndDate", value); }
        }
        
        /// <summary>
        /// 合同期限
        /// </summary>
        [PropertyMapping(FieldName = "ContractLenght", DbType = typeof(String))]
        public System.String ContractLenght
        {
            get { return this.GetPropertyValue<System.String>("ContractLenght"); }
            set { this.SetPropertyValue<System.String>("ContractLenght", value); }
        }
        
        /// <summary>
        /// 签订次数
        /// </summary>
        [PropertyMapping(FieldName = "Qty", DbType = typeof(Int32))]
        public System.Int32? Qty
        {
            get { return this.GetPropertyValue<System.Int32?>("Qty"); }
            set { this.SetPropertyValue<System.Int32?>("Qty", value); }
        }
        
        /// <summary>
        /// 甲方名称
        /// </summary>
        [PropertyMapping(FieldName = "First", DbType = typeof(String))]
        public System.String First
        {
            get { return this.GetPropertyValue<System.String>("First"); }
            set { this.SetPropertyValue<System.String>("First", value); }
        }
        
        /// <summary>
        /// 工作地
        /// </summary>
        [PropertyMapping(FieldName = "WorkingArea", DbType = typeof(String))]
        public System.String WorkingArea
        {
            get { return this.GetPropertyValue<System.String>("WorkingArea"); }
            set { this.SetPropertyValue<System.String>("WorkingArea", value); }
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
        /// 附件
        /// </summary>
        [PropertyMapping(FieldName = "Attachment", DbType = typeof(String))]
        public System.String Attachment
        {
            get { return this.GetPropertyValue<System.String>("Attachment"); }
            set { this.SetPropertyValue<System.String>("Attachment", value); }
        }

        /// <summary>
        /// 确认消息
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsReceiveMsg", DbType = typeof(String), DefaultValue = "N")]
        public Enumerator.emYesOrNo IsReceiveMsg
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("IsReceiveMsg"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("IsReceiveMsg", value); }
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
        /// 人事合同构造函数
        /// </summary>
        public StaffContract()
        {
            
            this.ObjectType = "StaffContract";
        }
    }
}
