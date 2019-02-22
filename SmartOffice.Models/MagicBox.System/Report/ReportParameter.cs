using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 报表参数
    /// </summary>
    public class ReportParameter : BusinessObjectBase, IReportParameter
    {
        /// <summary>
        /// 报表参数
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "ReportParameter")]
        public override string TableName
        {
            get { return "ReportParameter"; }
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
        /// 原数据
        /// </summary>
        [PropertyMapping(FieldName = "PlainData", DbType = typeof(String))]
        public System.String PlainData
        {
            get { return this.GetPropertyValue<System.String>("PlainData"); }
            set { this.SetPropertyValue<System.String>("PlainData", value); }
        }
        
        /// <summary>
        /// 选择类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ChooseType", DbType = typeof(String), DefaultValue = "S")]
        public MagicBoxEnumerator.emChooseType ChooseType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emChooseType>("ChooseType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emChooseType>("ChooseType", value); }
        }
        
        /// <summary>
        /// 参数类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ParameterType", DbType = typeof(String), DefaultValue = "A")]
        public MagicBoxEnumerator.emParameterType ParameterType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emParameterType>("ParameterType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emParameterType>("ParameterType", value); }
        }
        
        /// <summary>
        /// 默认值
        /// </summary>
        [PropertyMapping(FieldName = "DefaultValue", DbType = typeof(String))]
        public System.String DefaultValue
        {
            get { return this.GetPropertyValue<System.String>("DefaultValue"); }
            set { this.SetPropertyValue<System.String>("DefaultValue", value); }
        }
        
        /// <summary>
        /// 可选值类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "SelectValueType", DbType = typeof(String))]
        public MagicBoxEnumerator.emSelectValueType? SelectValueType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emSelectValueType?>("SelectValueType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emSelectValueType?>("SelectValueType", value); }
        }
        
        /// <summary>
        /// 可选值
        /// </summary>
        [PropertyMapping(FieldName = "SelectValue", DbType = typeof(String))]
        public System.String SelectValue
        {
            get { return this.GetPropertyValue<System.String>("SelectValue"); }
            set { this.SetPropertyValue<System.String>("SelectValue", value); }
        }
        
        /// <summary>
        /// 选择字段
        /// </summary>
        [PropertyMapping(FieldName = "SelectFieldName", DbType = typeof(String))]
        public System.String SelectFieldName
        {
            get { return this.GetPropertyValue<System.String>("SelectFieldName"); }
            set { this.SetPropertyValue<System.String>("SelectFieldName", value); }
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
        
        #endregion
        /// <summary>
        /// 报表参数构造函数
        /// </summary>
        public ReportParameter()
        {
            
            this.ObjectType = "Report";
        }
    }
}
