using MagicBox;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using System.IO;
using Newtonsoft.Json;
using SmartOffice.BusinessLogic;
using System.Data;
using System.Reflection;
using MagicBox.Common.Attribute;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 主数据对象的抽象类
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public abstract class MasterData<IDI> : ObjectSearch<IDI>
        where IDI : IBusinessObjectBase
    {

        ///// <summary>
        ///// 根据当前用户获取数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        //{
        //    var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
        //    var user = UserManager.GetUser(currentUserId);
        //    if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
        //    {
        //        var lastCon = cri.Conditions.LastOrDefault();
        //        if (lastCon != null) lastCon.Relationship = Relationship.AND;
        //        var con = cri.Conditions.New();
        //        con.FieldName = "CompanyId";
        //        con.Operation = emOperateSymbol.EQUAL;
        //        con.ConditionValue = user.CompanyId;
        //        con.Relationship = Relationship.AND;
        //    }
        //    var response = Search(cri);
        //    return response;
        //}

        /// <summary>
        /// 导出Excel
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <param name="Organization"></param>
        /// <returns></returns>
        public MemoryStream DownLoad(WebApiRequest request, int CurrentUserId, string Organization = null)
        {
            try
            {
                //把JSON字符串转换成报表参数
                //var paramExtra = JsonConvert.DeserializeObject<RequestExtraEntity>(request.Parameter.ToString());
                var paramExtra = JsonConvert.DeserializeObject<RequestEmployeeEntity>(request.Parameter.ToString());
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                var con = 
                cri.PageIndex = 1;
                cri.RowsPerPage = 10000;
                //数据
                var parser = new BusinessObjectParser();
                var ret = parser.Search<IDI>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("异常:" + ret.ResultMessage.ToString());
                }
                if (ret.BusinessObjects == null || ret.BusinessObjects.Count <= 0)
                {
                    throw new Exception("数据异常:查无数据");
                }
                //var jsonStr = ret.BusinessObjects.ToJson();
                //var table = ListExtensions.ToDataTable<IDI>(ret.BusinessObjects.ToList()); //JsonHelper.JsonToDataTable(jsonStr);

                #region 重新替换表头  2020.11.24修改代码，注释的是之前的
                var nTable = new DataTable();
                var ListDate = ret.BusinessObjects.ToList();
                #region 表头
                foreach (var col in paramExtra.EmployeeParamter)
                {
                    //var val = ListDate[0].PropertiesManager.GetPropertyInfoByFieldName(col.Code).PropertyValue;
                    var datatype = ListDate[0].PropertiesManager.GetPropertyInfoByFieldName(col.Code).DbType;
                    var tableCol = new DataColumn();
                    tableCol.ColumnName = col.Name;
                    tableCol.DataType = datatype;
                    nTable.Columns.Add(tableCol);
                }
                #endregion
                #region 数据
                
                foreach (var item in ListDate)
                {
                    var nDatarow = nTable.NewRow();
                    foreach (var col in paramExtra.EmployeeParamter)
                    {
                        var valIsEnum = item.PropertiesManager.GetPropertyInfoByFieldName(col.Code).PropertyType;
                        if (valIsEnum.IsEnum || valIsEnum.Name == "Nullable`1")
                        {
                            //var val = item.PropertiesManager.GetPropertyInfoByPropertyName(col.Code);
                            var aaa = item.PropertiesManager;
                            var val = item.PropertiesManager.GetPropertyInfoByFieldName(col.Code).PropertyValue;
                            if (val == null)
                            {
                                nDatarow[col.Name] = val == null;
                                continue;
                            }
                            else {
                                FieldInfo[] fieldsInfo = val.GetType().GetFields();
                                //var valDescription = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(Enumerator+ "."+ col.emName), val);
                                foreach (FieldInfo a in fieldsInfo)
                                {
                                    if (a.FieldType.IsEnum || valIsEnum.Name == "Nullable`1")
                                    {
                                        if (a.GetCustomAttributes(typeof(DescriptionAttribute), true).Length <= 0 || a.GetCustomAttributes(typeof(DescriptionAttribute), true) == null)
                                        {
                                            continue;
                                        }
                                        if ((a.GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value == (val.GetType().GetField(val.ToString()).GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value.ToString().Trim()
                                        || (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description == (val.GetType().GetField(val.ToString()).GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description.ToString().Trim())
                                        {
                                            val = (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description;
                                            break;
                                        }

                                    }
                                }
                                nDatarow[col.Name] = val == null ? "" : val.ToString();
                            }
                        }
                        else {
                            var val = item.PropertiesManager.GetPropertyInfoByFieldName(col.Code).PropertyValue;
                            nDatarow[col.Name] = val == null ? "" : val.ToString();
                        }
                    }
                    nTable.Rows.Add(nDatarow);
                }

                #endregion
                /*第一步：创建表头*/
                //foreach (var itemPCol in paramExtra.EmployeeParamter)
                //{
                //    nTable.Columns.Add(new DataColumn() { ColumnName = itemPCol.Name });
                //}
                //foreach (DataRow item in table.Rows)
                //{
                //    var nDatarow = nTable.NewRow();
                //    foreach (DataColumn itemCol in table.Columns)
                //    {
                //        foreach (var itemPCol in paramExtra.EmployeeParamter)
                //        {
                //            if (itemCol.ColumnName == itemPCol.Code)
                //            {
                //                nDatarow[itemPCol.Name] = item[itemCol.ColumnName];
                //            }
                //        }
                //    }
                //    nTable.Rows.Add(nDatarow);
                //}
                #endregion

                MemoryStream stream = stream = MagicBox.Common.Export.Excel.ExportToStream(nTable);
                return stream;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 保存业务对象
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveInApprove(IDI diEntity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            SaveInApprove(parser, diEntity, currentUserId);

            return new WebApiResponse
            {
                RecordCount = 1,
                data = diEntity
            };
        }

        public class ExportColumns
        {
            public string Code { get; set; }
            public string Name { get; set; }
            public string emType { get; set; }
            public string emName { get; set; }
        }

        public class RequestEmployeeEntity : UICriteria
        {
            public IList<ExportColumns> EmployeeParamter { get; set; }
        }

    }
}
