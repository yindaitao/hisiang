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
        /// 临时插入阶段
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isTemp", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isTemp
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isTemp"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isTemp", value); }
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
        /// 审批数量
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalQty", DbType = typeof(Int32))]
        public System.Int32? ApprovalQty
        {
            get { return this.GetPropertyValue<System.Int32?>("ApprovalQty"); }
            set { this.SetPropertyValue<System.Int32?>("ApprovalQty", value); }
        }
        
        /// <summary>
        /// 拒绝数量
        /// </summary>
        [PropertyMapping(FieldName = "RejectionQty", DbType = typeof(Int32))]
        public System.Int32? RejectionQty
        {
            get { return this.GetPropertyValue<System.Int32?>("RejectionQty"); }
            set { this.SetPropertyValue<System.Int32?>("RejectionQty", value); }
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
        
        /// <summary>
        /// UI状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public MagicBoxEnumerator.emUIStatus UIStatus
        {
            get
            {
                var uistatus = MagicBoxEnumerator.emUIStatus.Original;
                switch ((this as IBusinessObjectStatus).Status)
                {
                    case emBusinessObjectStatus.Original:
                        uistatus = MagicBoxEnumerator.emUIStatus.Original;
                        break;
                    case emBusinessObjectStatus.New:
                        uistatus = MagicBoxEnumerator.emUIStatus.New;
                        break;
                    case emBusinessObjectStatus.Update:
                        uistatus = MagicBoxEnumerator.emUIStatus.Modify;
                        break;
                    case emBusinessObjectStatus.Delete:
                        uistatus = MagicBoxEnumerator.emUIStatus.Delete;
                        break;
                }
                return uistatus;
            }
            set
            {
                switch (value)
                {
                    case MagicBoxEnumerator.emUIStatus.New:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.New;
                        break;
                    case MagicBoxEnumerator.emUIStatus.Delete:
                        (this as IBusinessObjectBase).Delete();
                        break;
                    case MagicBoxEnumerator.emUIStatus.Modify:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                        break;
                    case MagicBoxEnumerator.emUIStatus.Original:
                        (this as IBusinessObjectStatus).Status = emBusinessObjectStatus.Original;
                        break;
                }
            }
        }
        #endregion
        #region Collection
        
        /// <summary>
        /// 审批单据状态-审批步骤-审批人记录表集合
        /// </summary>
        private IApprovalOrderUserLines _ApprovalOrderUserLines;
        /// <summary>
        /// 审批单据状态-审批步骤-审批人记录表集合
        /// </summary>
        public IApprovalOrderUserLines ApprovalOrderUserLines { get { return _ApprovalOrderUserLines; } }
        
        #endregion
        /// <summary>
        /// 审批单据状态-审批步骤记录表构造函数
        /// </summary>
        public ApprovalOrderLine()
        {
            
            _ApprovalOrderUserLines = new ApprovalOrderUserLines(this);            
            base.SetPropertyValue<IApprovalOrderUserLines>("ApprovalOrderUserLines", _ApprovalOrderUserLines);
            
            this.ObjectType = "ApprovalOrder";
        }
    }
}
