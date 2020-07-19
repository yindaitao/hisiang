using MagicBox.Common.Attribute;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public static class ListExtensions
    {
        /// <summary>
        /// 将指定的集合转换成DataTable。
        /// </summary>
        /// <param name="list">将指定的集合。</param>
        /// <returns>返回转换后的DataTable。</returns>
        public static DataTable ToDataTable(this IList list)
        {
            DataTable table = new DataTable();
            if (list.Count > 0)
            {
                PropertyInfo[] propertys = list[0].GetType().GetProperties();
                foreach (PropertyInfo pi in propertys)
                {
                    Type pt = pi.PropertyType;
                    if ((pt.IsGenericType) && (pt.GetGenericTypeDefinition() == typeof(Nullable<>)))
                    {
                        pt = pt.GetGenericArguments()[0];
                    }
                    table.Columns.Add(new DataColumn(pi.Name, pt));
                }

                for (int i = 0; i < list.Count; i++)
                {
                    ArrayList tempList = new ArrayList();
                    foreach (PropertyInfo pi in propertys)
                    {
                        object obj = pi.GetValue(list[i], null);
                        tempList.Add(obj);
                    }
                    object[] array = tempList.ToArray();
                    table.LoadDataRow(array, true);
                }
            }
            return table;
        }

        public static DataTable ToDataTable<T>(this List<T> list)
        {
            DataTable table = new DataTable();
            //创建列头
            PropertyInfo[] propertys = typeof(T).GetProperties();
            foreach (PropertyInfo pi in propertys)
            {
                Type pt = pi.PropertyType;
                if ((pt.IsGenericType) && (pt.GetGenericTypeDefinition() == typeof(Nullable<>)))
                {
                    pt = pt.GetGenericArguments()[0];
                }
                table.Columns.Add(new DataColumn(pi.Name, System.Type.GetType("System.String")));
            }
            //创建数据行
            if (list.Count > 0)
            {
                for (int i = 0; i < list.Count; i++)
                {
                    ArrayList tempList = new ArrayList();
                    foreach (PropertyInfo pi in propertys)
                    {
                        object obj = pi.GetValue(list[i], null);
                        /*是否是枚举*/
                        if (pi.PropertyType.IsEnum || pi.PropertyType.Name == "Nullable`1")
                        {
                            try
                            {
                                string value = obj == null ? null : obj.ToString();

                                if (value == null)
                                {
                                    obj = null;
                                    continue;
                                }
                                FieldInfo[] fieldsInfo = obj.GetType().GetFields();
                                foreach (FieldInfo a in fieldsInfo)
                                {
                                    if (a.FieldType.IsEnum || pi.PropertyType.Name == "Nullable`1")
                                    {
                                        if (a.GetCustomAttributes(typeof(DescriptionAttribute), true).Length <= 0 || a.GetCustomAttributes(typeof(DescriptionAttribute), true) == null)
                                        {
                                            continue;
                                        }
                                        if (pi.Name == "ApproveStatus")
                                        {

                                        }
                                        //(obj.GetType().GetField("No").GetCustomAttributes(typeof(ValueAttribute),true)[0] as ValueAttribute).Value
                                        if ((a.GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value == (obj.GetType().GetField(obj.ToString()).GetCustomAttributes(typeof(ValueAttribute), true)[0] as ValueAttribute).Value.ToString().Trim()
                                        || (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description == (obj.GetType().GetField(obj.ToString()).GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description.ToString().Trim())
                                        {
                                            obj = (a.GetCustomAttributes(typeof(DescriptionAttribute), true)[0] as DescriptionAttribute).Description;
                                            break;
                                        }

                                    }
                                }
                            }
                            catch (Exception)
                            {
                                obj = "";// pi.GetValue(list[i], null);
                            }

                        }
                        tempList.Add(obj);
                    }
                    object[] array = tempList.ToArray();
                    table.LoadDataRow(array, true);
                }
            }
            return table;
        }

        #region 反射赋值
        public static void SetValues<T>(T ui, PropertyInfo info)
        {
            #region 是否枚举 或者空值
            /*if (info.PropertyType.IsEnum || info.PropertyType.Name == "Nullable`1")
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
            }*/
            #endregion
        }
        public static void SetValues<UI>(List<Dictionary<string, object>> colList, List<UI> uiList, int lineNum = 0)
        {
            try
            {
                /*if (info.PropertyType.IsEnum || info.PropertyType.Name == "Nullable`1")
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
                }*/
            }
            catch (Exception)
            {

            }

        }
        #endregion
    }
}
