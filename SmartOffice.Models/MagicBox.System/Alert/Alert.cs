using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 警报提醒
    /// </summary>
    public class Alert : BusinessObjectBase, IAlert
    {
        /// <summary>
        /// 警报提醒
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
        [PropertyMapping(PropertyType = true, TableName = "Alert")]
        public override string TableName
        {
            get { return "Alert"; }
        }
        #region properties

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
        /// 可用
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("Activated", value); }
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
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String), IsPrimary = true)]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }

        /// <summary>
        /// 名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }

        /// <summary>
        /// 邮件内容
        /// </summary>
        [PropertyMapping(FieldName = "EmailContent", DbType = typeof(String))]
        public System.String EmailContent
        {
            get { return this.GetPropertyValue<System.String>("EmailContent"); }
            set { this.SetPropertyValue<System.String>("EmailContent", value); }
        }

        /// <summary>
        /// 查询语句
        /// </summary>
        [PropertyMapping(FieldName = "QueryString", DbType = typeof(String))]
        public System.String QueryString
        {
            get { return this.GetPropertyValue<System.String>("QueryString"); }
            set { this.SetPropertyValue<System.String>("QueryString", value); }
        }

        /// <summary>
        /// 处理类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AlertType", DbType = typeof(String))]
        public MagicBoxEnumerator.emAlertType AlertType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emAlertType>("AlertType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emAlertType>("AlertType", value); }
        }

        /// <summary>
        /// 展示方式（处理类型为提醒时有效）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "ShowType", DbType = typeof(String))]
        public MagicBoxEnumerator.emShowType? ShowType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emShowType?>("ShowType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emShowType?>("ShowType", value); }
        }

        /// <summary>
        /// 提醒人员方式(展示方式为二维表时有效)
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AlertUserType", DbType = typeof(String))]
        public MagicBoxEnumerator.emAlertUserType? AlertUserType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emAlertUserType?>("AlertUserType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emAlertUserType?>("AlertUserType", value); }
        }

        /// <summary>
        /// 人员列名
        /// </summary>
        [PropertyMapping(FieldName = "ColNameForUser", DbType = typeof(String))]
        public System.String ColNameForUser
        {
            get { return this.GetPropertyValue<System.String>("ColNameForUser"); }
            set { this.SetPropertyValue<System.String>("ColNameForUser", value); }
        }

        /// <summary>
        /// 内容列名
        /// </summary>
        [PropertyMapping(FieldName = "ColNameForContent", DbType = typeof(String))]
        public System.String ColNameForContent
        {
            get { return this.GetPropertyValue<System.String>("ColNameForContent"); }
            set { this.SetPropertyValue<System.String>("ColNameForContent", value); }
        }

        /// <summary>
        /// 邮件列名
        /// </summary>
        [PropertyMapping(FieldName = "ColNameForEmail", DbType = typeof(String))]
        public System.String ColNameForEmail
        {
            get { return this.GetPropertyValue<System.String>("ColNameForEmail"); }
            set { this.SetPropertyValue<System.String>("ColNameForEmail", value); }
        }

        /// <summary>
        /// 频率类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "FrequencyType", DbType = typeof(String))]
        public MagicBoxEnumerator.emFrequencyType FrequencyType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emFrequencyType>("FrequencyType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emFrequencyType>("FrequencyType", value); }
        }

        /// <summary>
        /// 间隔时间（当频率类型为间隔时有效）
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IntervalType", DbType = typeof(String))]
        public MagicBoxEnumerator.emIntervalType? IntervalType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emIntervalType?>("IntervalType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emIntervalType?>("IntervalType", value); }
        }

        /// <summary>
        /// 频率值
        /// </summary>
        [PropertyMapping(FieldName = "Frequency", DbType = typeof(String))]
        public System.String Frequency
        {
            get { return this.GetPropertyValue<System.String>("Frequency"); }
            set { this.SetPropertyValue<System.String>("Frequency", value); }
        }

        /// <summary>
        /// 是否正在运行
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isRunning", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isRunning
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isRunning"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isRunning", value); }
        }

        /// <summary>
        /// 是否动态邮件地址
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsDynaEAddr", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsDynaEAddr
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsDynaEAddr"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsDynaEAddr", value); }
        }

        /// <summary>
        /// 邮件地址（多个请用分号分隔）
        /// </summary>
        [PropertyMapping(FieldName = "EmailAddress", DbType = typeof(String))]
        public System.String EmailAddress
        {
            get { return this.GetPropertyValue<System.String>("EmailAddress"); }
            set { this.SetPropertyValue<System.String>("EmailAddress", value); }
        }

        /// <summary>
        /// 是否动态发件人信息
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "IsDynaEAddrInfo", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo IsDynaEAddrInfo
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsDynaEAddrInfo"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("IsDynaEAddrInfo", value); }
        }

        /// <summary>
        /// 发件人信息SQL
        /// </summary>
        [PropertyMapping(FieldName = "EAddrInfoSQL", DbType = typeof(String))]
        public System.String EAddrInfoSQL
        {
            get { return this.GetPropertyValue<System.String>("EAddrInfoSQL"); }
            set { this.SetPropertyValue<System.String>("EAddrInfoSQL", value); }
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
        /// 审批阶段-行集合
        /// </summary>
        private IAlertLines _AlertLines;
        /// <summary>
        /// 审批阶段-行集合
        /// </summary>
        public IAlertLines AlertLines { get { return _AlertLines; } }

        #endregion
        /// <summary>
        /// 警报提醒构造函数
        /// </summary>
        public Alert()
        {

            _AlertLines = new AlertLines(this);
            base.SetPropertyValue<IAlertLines>("AlertLines", _AlertLines);

            this.ObjectType = "Alert";
        }
    }
}
