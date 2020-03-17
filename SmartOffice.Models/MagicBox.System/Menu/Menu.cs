using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;
using MagicBox.Core.Data;

namespace MagicBox.Models
{
    /// <summary>
    /// 菜单
    /// </summary>
    public class Menu : BusinessObjectBase, IMenu
    {
        /// <summary>
        /// 菜单
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "Menu")]
        public override string TableName
        {
            get { return "Menu"; }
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
        [PropertyMapping(FieldName = "Activated", DbType = typeof(String), DefaultValue = "Y")]
        public Enumerator.emYesOrNo Activated
        {
            get { return this.GetPropertyValue<Enumerator.emYesOrNo>("Activated"); }
            set { this.SetPropertyValue<Enumerator.emYesOrNo>("Activated", value); }
        }

        /// <summary>
        /// 创建人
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
        [PropertyMapping(FieldName = "CreateDate", DbType = typeof(DateTime))]
        public System.DateTime CreateDate
        {
            get { return this.GetPropertyValue<System.DateTime>("CreateDate"); }
            set { this.SetPropertyValue<System.DateTime>("CreateDate", value); }
        }

        /// <summary>
        /// 更新人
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
        /// 公司编码
        /// </summary>
        [PropertyMapping(FieldName = "CompanyId", DbType = typeof(String))]
        public System.String CompanyId
        {
            get { return this.GetPropertyValue<System.String>("CompanyId"); }
            set { this.SetPropertyValue<System.String>("CompanyId", value); }
        }

        /// <summary>
        /// 公司名称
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
        /// 显示顺序
        /// </summary>
        [PropertyMapping(FieldName = "VisOrder", DbType = typeof(Int32))]
        public System.Int32? VisOrder
        {
            get { return this.GetPropertyValue<System.Int32?>("VisOrder"); }
            set { this.SetPropertyValue<System.Int32?>("VisOrder", value); }
        }
        
        /// <summary>
        /// 菜单编码
        /// </summary>
        [PropertyMapping(FieldName = "Code", DbType = typeof(String), IsPrimary = true)]
        public System.String Code
        {
            get { return this.GetPropertyValue<System.String>("Code"); }
            set { this.SetPropertyValue<System.String>("Code", value); }
        }
        
        /// <summary>
        /// 菜单名称
        /// </summary>
        [PropertyMapping(FieldName = "Name", DbType = typeof(String))]
        public System.String Name
        {
            get { return this.GetPropertyValue<System.String>("Name"); }
            set { this.SetPropertyValue<System.String>("Name", value); }
        }
        
        /// <summary>
        /// 菜单图标
        /// </summary>
        [PropertyMapping(FieldName = "Icon", DbType = typeof(String))]
        public System.String Icon
        {
            get { return this.GetPropertyValue<System.String>("Icon"); }
            set { this.SetPropertyValue<System.String>("Icon", value); }
        }
        
        /// <summary>
        /// 上级编码
        /// </summary>
        [PropertyMapping(FieldName = "Parent", DbType = typeof(String))]
        public System.String Parent
        {
            get { return this.GetPropertyValue<System.String>("Parent"); }
            set { this.SetPropertyValue<System.String>("Parent", value); }
        }

        /// <summary>
        /// 菜单类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MenuType", DbType = typeof(String), DefaultValue = "U")]
        public MagicBoxEnumerator.emMenuType MenuType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emMenuType>("MenuType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emMenuType>("MenuType", value); }
        }

        /// <summary>
        /// 菜单数据类型
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        [PropertyMapping(FieldName = "MenuDataType", DbType = typeof(String), DefaultValue = "O")]
        public MagicBoxEnumerator.emMenuDataType MenuDataType
        {
            get { return this.GetPropertyValue<MagicBoxEnumerator.emMenuDataType>("MenuDataType"); }
            set { this.SetPropertyValue<MagicBoxEnumerator.emMenuDataType>("MenuDataType", value); }
        }
        
        /// <summary>
        /// 菜单数据
        /// </summary>
        [PropertyMapping(FieldName = "MenuDataCode", DbType = typeof(String))]
        public System.String MenuDataCode
        {
            get { return this.GetPropertyValue<System.String>("MenuDataCode"); }
            set { this.SetPropertyValue<System.String>("MenuDataCode", value); }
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
        /// 菜单构造函数
        /// </summary>
        public Menu()
        {
            
            this.ObjectType = "Menu";
        }
    }
}
