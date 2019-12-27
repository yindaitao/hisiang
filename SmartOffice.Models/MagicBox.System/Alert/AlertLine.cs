using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 审批阶段-行
    /// </summary>
    public class AlertLine : BusinessObjectBase, IAlertLine
    {
        /// <summary>
        /// 审批阶段-行
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "AlertLines")]
        public override string TableName
        {
            get { return "AlertLines"; }
        }
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String), IsPrimary = true)]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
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
        /// 顺序号
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32 VisibleOrder
        {
            get { return this.GetPropertyValue<System.Int32>("VisibleOrder"); }
            set { this.SetPropertyValue<System.Int32>("VisibleOrder", value); }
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
        /// 用户Id
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32))]
        public System.Int32 UserId
        {
            get { return this.GetPropertyValue<System.Int32>("UserId"); }
            set { this.SetPropertyValue<System.Int32>("UserId", value); }
        }
        
        /// <summary>
        /// 用户名称
        /// </summary>
        [PropertyMapping(FieldName = "UserName", DbType = typeof(String), IsLink = true, LinkTable = "User", ShowField = "UserName", LeftField = "UserId", RightField = "UserId")]
        public System.String UserName
        {
            get { return this.GetPropertyValue<System.String>("UserName"); }
            set { this.SetPropertyValue<System.String>("UserName", value); }
        }
        
        /// <summary>
        /// 微信
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isWechat", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isWechat
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isWechat"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isWechat", value); }
        }
        
        /// <summary>
        /// 邮件
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isEmail", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isEmail
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isEmail"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isEmail", value); }
        }
        
        /// <summary>
        /// 邮件地址（多个请用逗号分隔）
        /// </summary>
        [PropertyMapping(FieldName = "EmailAddress", DbType = typeof(String))]
        public System.String EmailAddress
        {
            get { return this.GetPropertyValue<System.String>("EmailAddress"); }
            set { this.SetPropertyValue<System.String>("EmailAddress", value); }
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
        /// 审批阶段-行构造函数
        /// </summary>
        public AlertLine()
        {
            
            this.ObjectType = "Alert";
        }
    }
}
