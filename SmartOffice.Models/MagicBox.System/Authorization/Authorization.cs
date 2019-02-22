using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace MagicBox.Models
{
    /// <summary>
    /// 权限
    /// </summary>
    public class Authorization : BusinessObjectBase, IAuthorization
    {
        /// <summary>
        /// 权限
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Authorization")]
        public override string TableName
        {
            get { return "Authorization"; }
        }
        #region properties
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "UniqueId", DbType = typeof(Int32), IsPrimary = true)]
        public System.Int32 UniqueId
        {
            get { return this.GetPropertyValue<System.Int32>("UniqueId"); }
            set { this.SetPropertyValue<System.Int32>("UniqueId", value); }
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
        /// 备注
        /// </summary>
        [PropertyMapping(FieldName = "Remarks", DbType = typeof(String))]
        public System.String Remarks
        {
            get { return this.GetPropertyValue<System.String>("Remarks"); }
            set { this.SetPropertyValue<System.String>("Remarks", value); }
        }
        
        /// <summary>
        /// 用户ID
        /// </summary>
        [PropertyMapping(FieldName = "UserId", DbType = typeof(Int32), IsUnionKey = true)]
        public System.Int32 UserId
        {
            get { return this.GetPropertyValue<System.Int32>("UserId"); }
            set { this.SetPropertyValue<System.Int32>("UserId", value); }
        }
        
        /// <summary>
        /// 权限类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "AuthType", DbType = typeof(String), IsUnionKey = true)]
        public MagicBoxEnumerator.emAuthType AuthorizationType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emAuthType>("AuthorizationType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emAuthType>("AuthorizationType", value); }
        }
        
        /// <summary>
        /// 编码
        /// </summary>
        [PropertyMapping(FieldName = "AuthCode", DbType = typeof(String), IsUnionKey = true)]
        public System.String AuthorizationCode
        {
            get { return this.GetPropertyValue<System.String>("AuthorizationCode"); }
            set { this.SetPropertyValue<System.String>("AuthorizationCode", value); }
        }
        
        /// <summary>
        /// 是否可见
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isVisible", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isVisible
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isVisible"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isVisible", value); }
        }
        
        /// <summary>
        /// 添加
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isNew", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isNew
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isNew"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isNew", value); }
        }
        
        /// <summary>
        /// 删除
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isDelete", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isDelete
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isDelete"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isDelete", value); }
        }
        
        /// <summary>
        /// 修改
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isModify", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isModify
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isModify"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isModify", value); }
        }
        
        /// <summary>
        /// 查找
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isSearch", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isSearch
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isSearch"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isSearch", value); }
        }
        
        /// <summary>
        /// 打印
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isPrint", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isPrint
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isPrint"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isPrint", value); }
        }
        
        /// <summary>
        /// 导出
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isExport", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isExport
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isExport"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isExport", value); }
        }
        
        /// <summary>
        /// 导入
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "isImport", DbType = typeof(String), DefaultValue = "N")]
        public MagicBoxEnumerator.emYesOrNo isImport
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isImport"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emYesOrNo>("isImport", value); }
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
        /// 权限构造函数
        /// </summary>
        public Authorization()
        {
            
            this.ObjectType = "Authorization";
        }
    }
}
