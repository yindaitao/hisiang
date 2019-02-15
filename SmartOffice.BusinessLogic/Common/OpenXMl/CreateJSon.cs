using MagicBox.Common.Attribute;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace OfficeOpenXMLTest
{
    public class CreateJson
    {

        #region 对象
        public static void CreateMaster<UI>(Dictionary<string, List<Dictionary<string, object>>> tables, UI ui, int index, string tableName)
        {
            try
            {
                Dictionary<string, object> cols = CreateJson.GetColsValue(tables, ui, index, tableName);
                CreateJson.SetValues(cols, ui);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion

        #region 得到EXCEL键值对数据集合
        public static Dictionary<string, List<Dictionary<string, object>>> GetTables<UI>(string filename, string xmlName, int index = 0)
        {
            try
            {
                if (filename.Substring(filename.Length - 5).ToLower() != ".xlsx")
                {
                    throw new Exception("后缀名必须为.xlsx【2007版本以上的Excel】");
                }
                ExcelHelper help = new ExcelHelper();
                Dictionary<string, List<Dictionary<string, object>>> tables = help.ReadExcel(filename, xmlName, index);
                return tables;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion

        #region 得到EXCEL列数据集合
        public static Dictionary<string, object> GetColsValue<UI>(Dictionary<string, List<Dictionary<string, object>>> tables, UI ui, int index, string tableName)
        {
            Dictionary<string, object> cols = new Dictionary<string, object>();
            foreach (var item in tables)
            {
                if (item.Key == tableName)
                {
                    List<Dictionary<string, object>> table = item.Value;
                    if (table.Count > 0 || index < table.Count)
                    {
                        cols = table[index];
                        break;
                    }
                }
            }
            return cols;
        }
        public static List<Dictionary<string, object>> GetColsValue<UI>(Dictionary<string, List<Dictionary<string, object>>> tables, List<UI> ui, string tableName)
        {
            List<Dictionary<string, object>> colsList = new List<Dictionary<string, object>>();
            foreach (var item in tables)
            {
                if (item.Key == tableName)
                {
                    colsList = item.Value;
                }
            }
            return colsList;
        }
        #endregion

        #region 反射赋值
        public static void SetValues<UI>(Dictionary<string, object> cols, UI ui)
        {
            foreach (var col in cols)
            {
                PropertyInfo info = ui.GetType().GetProperty(col.Key);
                if (info != null)
                {
                    #region 是否枚举 或者空值
                    if (info.PropertyType.IsEnum || info.PropertyType.Name == "Nullable`1")
                    {
                        string value = col.Value == null ? null : col.Value.ToString();
                        #region 是否是空值
                        if (info.PropertyType.Name == "Nullable`1" && string.IsNullOrEmpty(value))
                        {
                            info.SetValue(ui, null);
                        }
                        #endregion
                        #region 是否是空枚举
                        else if (info.PropertyType.IsGenericType && info.PropertyType.GetGenericTypeDefinition() == typeof(System.Nullable<>)
                                                            && info.PropertyType.GetGenericArguments().Length > 0
                                                            && info.PropertyType.GetGenericArguments()[0].IsEnum
                                                            && !string.IsNullOrEmpty(value))
                        {
                            FieldInfo[] fieldsInfo = info.PropertyType.GetGenericArguments()[0].GetFields();

                            foreach (FieldInfo a in fieldsInfo)
                            {
                                if (a.FieldType.IsEnum)
                                {
                                    if ((a.GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value == value.Trim()
                                        || (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description == value.Trim())
                                    {
                                        info.SetValue(ui, Enum.Parse(a.FieldType, a.Name.ToString()));
                                        break;
                                    }
                                }
                            }

                        }
                        #endregion
                        #region 是否是枚举
                        else if (info.PropertyType.IsEnum)
                        {
                            FieldInfo[] fieldsInfo = info.PropertyType.GetFields();
                            foreach (FieldInfo a in fieldsInfo)
                            {
                                if (a.FieldType.IsEnum)
                                {
                                    if ((a.GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value == value.Trim()
                                        || (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description == value.Trim())
                                    {
                                        info.SetValue(ui, Enum.Parse(a.FieldType, a.Name.ToString()));
                                        break;
                                    }
                                }
                            }
                        }
                        else
                        {
                            info.SetValue(ui, col.Value);
                        }
                        #endregion
                    }
                    else
                    {
                        info.SetValue(ui, col.Value);
                    }
                    #endregion
                }
            }
        }
        public static void SetValues<UI>(List<Dictionary<string, object>> colList, List<UI> uiList, int lineNum = 0)
        {
            foreach (var cols in colList)
            {

                UI ui = uiList[lineNum];
                foreach (var col in cols)
                {
                    PropertyInfo info = ui.GetType().GetProperty(col.Key);
                    if (info != null)
                    {
                        #region 是否枚举 或者空值
                        if (info.PropertyType.IsEnum || info.PropertyType.Name == "Nullable`1")
                        {
                            string value = col.Value == null ? null : col.Value.ToString();
                            #region 是否是空值
                            if (info.PropertyType.Name == "Nullable`1" && string.IsNullOrEmpty(value))
                            {
                                info.SetValue(ui, null);
                            }
                            #endregion
                            #region 是否是空枚举
                            else if (info.PropertyType.IsGenericType && info.PropertyType.GetGenericTypeDefinition() == typeof(System.Nullable<>)
                                                                && info.PropertyType.GetGenericArguments().Length > 0
                                                                && info.PropertyType.GetGenericArguments()[0].IsEnum
                                                                && !string.IsNullOrEmpty(value))
                            {
                                FieldInfo[] fieldsInfo = info.PropertyType.GetGenericArguments()[0].GetFields();

                                foreach (FieldInfo a in fieldsInfo)
                                {
                                    if (a.FieldType.IsEnum)
                                    {
                                        if ((a.GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value == value.Trim()
                                            || (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description == value.Trim())
                                        {
                                            info.SetValue(ui, Enum.Parse(a.FieldType, a.Name.ToString()));
                                            break;
                                        }
                                    }
                                }

                            }
                            #endregion
                            #region 是否是枚举
                            else if (info.PropertyType.IsEnum)
                            {
                                FieldInfo[] fieldsInfo = info.PropertyType.GetFields();
                                foreach (FieldInfo a in fieldsInfo)
                                {
                                    if (a.FieldType.IsEnum)
                                    {
                                        if ((a.GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value == value.Trim()
                                            || (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description == value.Trim())
                                        {
                                            info.SetValue(ui, Enum.Parse(a.FieldType, a.Name.ToString()));
                                            break;
                                        }
                                    }
                                }
                            }
                            else
                            {
                                info.SetValue(ui, col.Value);
                            }
                            #endregion
                        }
                        else
                        {
                            info.SetValue(ui, col.Value);
                        }
                        #endregion
                    }
                }
                lineNum++;
            }
        }
        #endregion

        #region 获取集合数
        public static int GetCount(Dictionary<string, List<Dictionary<string, object>>> tables, string tableName)
        {
            int count = 0;
            foreach (var item in tables)
            {
                if (item.Key == tableName)
                {
                    count = item.Value.Count;
                }
            }
            return count;
        }
        #endregion

        #region 移除空集合对象
        public static void RemoveItems<UI>(List<UI> uiList, string name)
        {
            List<UI> contacts_list = new List<UI>();
            foreach (var contacts_item in uiList)
            {
                PropertyInfo info = contacts_item.GetType().GetProperty(name);
                if (info.GetValue(contacts_item) == null)
                {
                    contacts_list.Add(contacts_item);
                }
                else if (string.IsNullOrEmpty(info.GetValue(contacts_item).ToString()))
                {
                    contacts_list.Add(contacts_item);
                }
            }
            foreach (var item in contacts_list)
            {
                uiList.Remove(item);
            }
        }
        #endregion

        #region 集合
        public static void CreateChilds<UI>(Dictionary<string, List<Dictionary<string, object>>> tables, List<UI> ui, string tableName, int lineNum = 0)
        {
            try
            {
                List<Dictionary<string, object>> colsList = CreateJson.GetColsValue(tables, ui, tableName);
                CreateJson.SetValues(colsList, ui, lineNum);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion
    }
}
