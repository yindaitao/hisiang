using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批单据状态-审批步骤记录表
    /// </summary>
    public class ApprovalOrderLine : BusinessObjectBase, IApprovalOrderLine
    {
        /// <summary>
        /// 审批单据状态-审批步骤记录表
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ApprovalOrderLine")]
        public override string TableName
        {
            get { return "ApprovalOrderLine"; }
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
        public MagicBoxEnumerator.emLineStatus LineStatus
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emLineStatus>("LineStatus"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emLineStatus>("LineStatus", value); }
        }
        
        /// <summary>
        /// 关闭
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Closed", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo Closed
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Closed"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Closed", value); }
        }
        
        /// <summary>
        /// 取消
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Canceled", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo Canceled
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Canceled"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Canceled", value); }
        }

        /// <summary>
        /// 审批阶段
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalStage", DbType = typeof(String))]
        public System.String ApprovalStage
        {
            get { return this.GetPropertyValue<System.String>("ApprovalStage"); }
            set { this.SetPropertyValue<System.String>("ApprovalStage", value); }
        }

        /// <summary>
        /// 发起人
        /// </summary>
        [PropertyMapping(FieldName = "Originator", DbType = typeof(Int32))]
        public System.Int32? Originator
        {
            get { return this.GetPropertyValue<System.Int32?>("Originator"); }
            set { this.SetPropertyValue<System.Int32?>("Originator", value); }
        }

        /// <summary>
        /// 发起人
        /// </summary>
        [PropertyMapping(FieldName = "OriginatorName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "Originator", RightField = "UserId")]
        public System.String OriginatorName
        {
            get { return this.GetPropertyValue<System.String>("OriginatorName"); }
            set { this.SetPropertyValue<System.String>("OriginatorName", value); }
        }

        /// <summary>
        /// 单据编号
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalNoteEntry", DbType = typeof(Int32))]
        public System.Int32 ApprovalNoteEntry
        {
            get { return this.GetPropertyValue<System.Int32>("ApprovalNoteEntry"); }
            set { this.SetPropertyValue<System.Int32>("ApprovalNoteEntry", value); }
        }
        
        /// <summary>
        /// 最后审批人
        /// </summary>
        [PropertyMapping(FieldName = "Approver", DbType = typeof(Int32))]
        public System.Int32? Approver
        {
            get { return this.GetPropertyValue<System.Int32?>("Approver"); }
            set { this.SetPropertyValue<System.Int32?>("Approver", value); }
        }

        /// <summary>
        /// 更新人名称
        /// </summary>
        [PropertyMapping(FieldName = "ApproverName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "Approver", RightField = "UserId")]
        public System.String ApproverName
        {
            get { return this.GetPropertyValue<System.String>("ApproverName"); }
            set { this.SetPropertyValue<System.String>("ApproverName", value); }
        }

        /// <summary>
        /// 审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ApproveStatus", DbType = typeof(String), DefaultValue = "P")]
        public MagicBoxEnumerator.emApproveStatus ApproveStatus
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emApproveStatus>("ApproveStatus"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emApproveStatus>("ApproveStatus", value); }
        }
        
        #endregion
        #region Collection
        
        #endregion
        /// <summary>
        /// 审批单据状态-审批步骤记录表构造函数
        /// </summary>
        public ApprovalOrderLine()
        {
            
            this.ObjectType = "ApprovalOrder";
        }
    }
}
