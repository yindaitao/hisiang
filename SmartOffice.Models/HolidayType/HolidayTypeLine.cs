using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using MagicBox;
using MagicBox.Core;

namespace SmartOffice.Models
{
    /// <summary>
    /// 职位福利待遇
    /// </summary>
    public class HolidayTypeLine : BusinessObjectBase, IHolidayTypeLine
    {
        /// <summary>
        /// 职位福利待遇
        /// </summary>
		[Newtonsoft.Json.JsonIgnore]
		[PropertyMapping(PropertyType = true, TableName = "HolidayTypeLine")]
        public override string TableName
        {
            get { return "HolidayTypeLine"; }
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
        /// 司龄最小
        /// </summary>
        [PropertyMapping(FieldName = "Min", DbType = typeof(Int32))]
        public System.Int32? Min
        {
            get { return this.GetPropertyValue<System.Int32?>("Min"); }
            set { this.SetPropertyValue<System.Int32?>("Min", value); }
        }
        
        /// <summary>
        /// 司龄最大
        /// </summary>
        [PropertyMapping(FieldName = "Max", DbType = typeof(Int32))]
        public System.Int32? Max
        {
            get { return this.GetPropertyValue<System.Int32?>("Max"); }
            set { this.SetPropertyValue<System.Int32?>("Max", value); }
        }
        
        /// <summary>
        /// 角色编码
        /// </summary>
        [PropertyMapping(FieldName = "RoleId", DbType = typeof(String))]
        public System.String RoleId
        {
            get { return this.GetPropertyValue<System.String>("RoleId"); }
            set { this.SetPropertyValue<System.String>("RoleId", value); }
        }
        
        /// <summary>
        /// 角色名称
        /// </summary>
        [PropertyMapping(FieldName = "RoleName", DbType = typeof(String), IsLink = true, LinkTable = "Role", ShowField = "Name", LeftField = "RoleId", RightField = "Code")]
        public System.String RoleName
        {
            get { return this.GetPropertyValue<System.String>("RoleName"); }
            set { this.SetPropertyValue<System.String>("RoleName", value); }
        }
        
        /// <summary>
        /// 休假天数
        /// </summary>
        [PropertyMapping(FieldName = "Value", DbType = typeof(Decimal))]
        public System.Decimal Value
        {
            get { return this.GetPropertyValue<System.Decimal>("Value"); }
            set { this.SetPropertyValue<System.Decimal>("Value", value); }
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
        /// 职位福利待遇构造函数
        /// </summary>
        public HolidayTypeLine()
        {
            
            this.ObjectType = "HolidayType";
        }
    }
}
