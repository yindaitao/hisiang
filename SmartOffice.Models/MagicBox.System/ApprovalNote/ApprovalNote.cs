using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批记录
    /// </summary>
    public class ApprovalNote : BusinessObjectBase, IApprovalNote
    {
        /// <summary>
        /// 审批记录
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "ApprovalNote")]
        public override string TableName
        {
            get { return "ApprovalNote"; }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }

        /// <summary>
        /// 业务类型
        /// </summary>
        [PropertyMapping(FieldName = "BusinessType", DbType = typeof(String))]
        public System.String BusinessType
        {
            get { return this.GetPropertyValue<System.String>("BusinessType"); }
            set { this.SetPropertyValue<System.String>("BusinessType", value); }
        }

        /// <summary>
        /// 业务类型
        /// </summary>
        [PropertyMapping(FieldName = "AssemblyName", DbType = typeof(String))]
        public System.String AssemblyName
        {
            get { return this.GetPropertyValue<System.String>("AssemblyName"); }
            set { this.SetPropertyValue<System.String>("AssemblyName", value); }
        }

        /// <summary>
        /// 业务类型名称
        /// </summary>
        [PropertyMapping(FieldName = "BusinessTypeName", DbType = typeof(String), IsLink = true, LinkTable = "BusinessObject", ShowField = "ObjectName", LeftField = "BusinessType", RightField = "ObjectCode")]
        public System.String BusinessTypeName
        {
            get { return this.GetPropertyValue<System.String>("BusinessTypeName"); }
            set { this.SetPropertyValue<System.String>("BusinessTypeName", value); }
        }

        /// <summary>
        /// 单据主键字段
        /// </summary>
        [PropertyMapping(FieldName = "BusinessOrderKey", DbType = typeof(String))]
        public System.String BusinessOrderKey
        {
            get { return this.GetPropertyValue<System.String>("BusinessOrderKey"); }
            set { this.SetPropertyValue<System.String>("BusinessOrderKey", value); }
        }

        /// <summary>
        /// 单据编号
        /// </summary>
        [PropertyMapping(FieldName = "BusinessOrderNo", DbType = typeof(String))]
        public System.String BusinessOrderNo
        {
            get { return this.GetPropertyValue<System.String>("BusinessOrderNo"); }
            set { this.SetPropertyValue<System.String>("BusinessOrderNo", value); }
        }

        /// <summary>
        /// 发起人
        /// </summary>
        [PropertyMapping(FieldName = "Originator", DbType = typeof(Int32))]
        public System.Int32 Originator
        {
            get { return this.GetPropertyValue<System.Int32>("Originator"); }
            set { this.SetPropertyValue<System.Int32>("Originator", value); }
        }

        /// <summary>
        /// 发起人名称
        /// </summary>
        [PropertyMapping(FieldName = "OriginatorName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "Originator", RightField = "UserId")]
        public System.String OriginatorName
        {
            get { return this.GetPropertyValue<System.String>("OriginatorName"); }
            set { this.SetPropertyValue<System.String>("OriginatorName", value); }
        }

        /// <summary>
        /// 模板
        /// </summary>
        [PropertyMapping(FieldName = "Template", DbType = typeof(String))]
        public System.String Template
        {
            get { return this.GetPropertyValue<System.String>("Template"); }
            set { this.SetPropertyValue<System.String>("Template", value); }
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
        /// 审批阶段名称
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalStageName", DbType = typeof(String), IsLink = true, LinkTable = "ApprovalStage", ShowField = "Name", LeftField = "ApprovalStage", RightField = "Code")]
        public System.String ApprovalStageName
        {
            get { return this.GetPropertyValue<System.String>("ApprovalStageName"); }
            set { this.SetPropertyValue<System.String>("ApprovalStageName", value); }
        }

        /// <summary>
        /// 审批人
        /// </summary>
        [PropertyMapping(FieldName = "Approver", DbType = typeof(Int32))]
        public System.Int32 Approver
        {
            get { return this.GetPropertyValue<System.Int32>("Approver"); }
            set { this.SetPropertyValue<System.Int32>("Approver", value); }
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
        /// 单据状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "DocStatus", DbType = typeof(String), DefaultValue = "O")]
        public MagicBoxEnumerator.emDocStatus DocStatus
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emDocStatus>("DocStatus"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emDocStatus>("DocStatus", value); }
        }

        /// <summary>
        /// 审批时间
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "ApprovalTime", DbType = typeof(DateTime))]
        public System.DateTime? ApprovalTime
        {
            get { return this.GetPropertyValue<System.DateTime?>("ApprovalTime"); }
            set { this.SetPropertyValue<System.DateTime?>("ApprovalTime", value); }
        }

        /// <summary>
        /// 审批意见
        /// </summary>
        [PropertyMapping(FieldName = "ApprovalComments", DbType = typeof(String))]
        public System.String ApprovalComments
        {
            get { return this.GetPropertyValue<System.String>("ApprovalComments"); }
            set { this.SetPropertyValue<System.String>("ApprovalComments", value); }
        }

        /// <summary>
        /// 业务对象名称
        /// </summary>
        [PropertyMapping(FieldName = "BusinessObjectName", DbType = typeof(String))]
        public System.String BusinessObjectName
        {
            get { return this.GetPropertyValue<System.String>("BusinessObjectName"); }
            set { this.SetPropertyValue<System.String>("BusinessObjectName", value); }
        }

        /// <summary>
        /// 业务对象Model类型
        /// </summary>
        [PropertyMapping(FieldName = "BusinessObjectType", DbType = typeof(String))]
        public System.String BusinessObjectType
        {
            get { return this.GetPropertyValue<System.String>("BusinessObjectType"); }
            set { this.SetPropertyValue<System.String>("BusinessObjectType", value); }
        }

        /// <summary>
        /// 业务对象模板路径
        /// </summary>
        [PropertyMapping(FieldName = "BusienssObjectHtml", DbType = typeof(String))]
        public System.String BusienssObjectHtml
        {
            get { return this.GetPropertyValue<System.String>("BusienssObjectHtml"); }
            set { this.SetPropertyValue<System.String>("BusienssObjectHtml", value); }
        }

        /// <summary>
        /// 审批单据类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ApproveType", DbType = typeof(String), DefaultValue = "1")]
        public MagicBoxEnumerator.emApproveType ApproveType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emApproveType>("ApproveType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emApproveType>("ApproveType", value); }
        }

        /// <summary>
        /// 内容类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ContentType", DbType = typeof(String))]
        public MagicBoxEnumerator.emContentType? ContentType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emContentType?>("ContentType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emContentType?>("ContentType", value); }
        }

        /// <summary>
        /// 申请审批内容
        /// </summary>
        [PropertyMapping(FieldName = "RequestContent", DbType = typeof(String))]
        public System.String RequestContent
        {
            get { return this.GetPropertyValue<System.String>("RequestContent"); }
            set { this.SetPropertyValue<System.String>("RequestContent", value); }
        }

        /// <summary>
        /// 参数1
        /// </summary>
        [PropertyMapping(FieldName = "ref1", DbType = typeof(String))]
        public System.String ref1
        {
            get { return this.GetPropertyValue<System.String>("ref1"); }
            set { this.SetPropertyValue<System.String>("ref1", value); }
        }

        /// <summary>
        /// 参数2
        /// </summary>
        [PropertyMapping(FieldName = "ref2", DbType = typeof(String))]
        public System.String ref2
        {
            get { return this.GetPropertyValue<System.String>("ref2"); }
            set { this.SetPropertyValue<System.String>("ref2", value); }
        }

        /// <summary>
        /// 参数3
        /// </summary>
        [PropertyMapping(FieldName = "ref3", DbType = typeof(String))]
        public System.String ref3
        {
            get { return this.GetPropertyValue<System.String>("ref3"); }
            set { this.SetPropertyValue<System.String>("ref3", value); }
        }

        /// <summary>
        /// 参数4
        /// </summary>
        [PropertyMapping(FieldName = "ref4", DbType = typeof(String))]
        public System.String ref4
        {
            get { return this.GetPropertyValue<System.String>("ref4"); }
            set { this.SetPropertyValue<System.String>("ref4", value); }
        }

        /// <summary>
        /// 参数5
        /// </summary>
        [PropertyMapping(FieldName = "ref5", DbType = typeof(String))]
        public System.String ref5
        {
            get { return this.GetPropertyValue<System.String>("ref5"); }
            set { this.SetPropertyValue<System.String>("ref5", value); }
        }

        /// <summary>
        /// 报销日期--FRP类型单据不一定展示
        /// </summary>
        [PropertyMapping(FieldName = "DocDate", DbType = typeof(String))]
        public System.String DocDate
        {
            get { return this.GetPropertyValue<System.String>("DocDate"); }
            set { this.SetPropertyValue<System.String>("DocDate", value); }
        }

        /// <summary>
        /// 费用类型--FRP类型单据不一定展示
        /// </summary>
        [PropertyMapping(FieldName = "CostTypeName", DbType = typeof(String))]
        public System.String CostTypeName
        {
            get { return this.GetPropertyValue<System.String>("CostTypeName"); }
            set { this.SetPropertyValue<System.String>("CostTypeName", value); }
        }

        /// <summary>
        /// 费用明细--FRP类型单据不一定展示
        /// </summary>
        [PropertyMapping(FieldName = "ReimTypeName", DbType = typeof(String))]
        public System.String ReimTypeName
        {
            get { return this.GetPropertyValue<System.String>("ReimTypeName"); }
            set { this.SetPropertyValue<System.String>("ReimTypeName", value); }
        }

        /// <summary>
        /// 需支付金额--FRP类型单据不一定展示
        /// </summary>
        [PropertyMapping(FieldName = "PayAmount", DbType = typeof(String))]
        public System.String PayAmount
        {
            get { return this.GetPropertyValue<System.String>("PayAmount"); }
            set { this.SetPropertyValue<System.String>("PayAmount", value); }
        }

        /// <summary>
        /// 附件名称
        /// </summary>
        [PropertyMapping(FieldName = "AttachmentName", DbType = typeof(String))]
        public System.String AttachmentName
        {
            get { return this.GetPropertyValue<System.String>("AttachmentName"); }
            set { this.SetPropertyValue<System.String>("AttachmentName", value); }
        }

        /// <summary>
        /// 附件路径
        /// </summary>
        [PropertyMapping(FieldName = "AttachmentPath", DbType = typeof(String))]
        public System.String AttachmentPath
        {
            get { return this.GetPropertyValue<System.String>("AttachmentPath"); }
            set { this.SetPropertyValue<System.String>("AttachmentPath", value); }
        }

        /// <summary>
        /// 抄送
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isCarbonCopy", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isCarbonCopy
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isCarbonCopy"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isCarbonCopy", value); }
        }

        /// <summary>
        /// 其他信息 多为外部单据 date1
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomDateTimeConverter))]
        [PropertyMapping(FieldName = "date1", DbType = typeof(String), IsLink = true, LinkTable = "V_ApprovalNote_OthInfo", ShowField = "date1", LeftField = "DocEntry", RightField = "DocEntry")]
        public System.DateTime? date1
        {
            get { return this.GetPropertyValue<System.DateTime?>("date1"); }
            set { this.SetPropertyValue<System.DateTime?>("date1", value); }
        }

        /// <summary>
        /// 临时审批人
        /// </summary>
        public System.String TempApproverList { get; set; }

        /// <summary>
        /// 临时抄送人
        /// </summary>
        public System.String TempCarbonCopyList { get; set; }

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

        #endregion
        /// <summary>
        /// 审批记录构造函数
        /// </summary>
        public ApprovalNote()
        {

            this.ObjectType = "ApprovalNote";
        }
    }
}
