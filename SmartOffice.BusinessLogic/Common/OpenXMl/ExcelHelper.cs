using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;
using System.Xml;
namespace OfficeOpenXMLTest
{
    public class ExcelHelper
    {

        #region 获取单元格值
        /// <summary>
        ///获取单元格值
        /// </summary>
        /// <param name="wbPart">部分 单元格中文对应xml表</param>
        /// <param name="theCell">单元格</param>
        /// <returns></returns>
        public static string GetCellValue(WorkbookPart wbPart, Cell theCell)
        {
            string value = theCell.InnerText;
            if (theCell.DataType != null)
            {
                switch (theCell.DataType.Value)
                {
                    case CellValues.SharedString:
                        var stringTable = wbPart.
                          GetPartsOfType<SharedStringTablePart>().FirstOrDefault();
                        if (stringTable != null)
                        {
                            value = stringTable.SharedStringTable.
                              ElementAt(int.Parse(value)).InnerText;
                        }
                        break;

                    case CellValues.Boolean:
                        switch (value)
                        {
                            case "0":
                                value = "FALSE";
                                break;
                            default:
                                value = "TRUE";
                                break;
                        }
                        break;
                }
            }
            return value;
        }
        #endregion

        #region 根据文件名称得到单元格
        /// <summary>
        /// 根据文件名称得到单元格
        /// </summary>
        /// <param name="fileName">文件名</param>
        public Dictionary<string, List<Dictionary<string, object>>> ReadExcel(string fileName, string xmlName, int index = 0)
        {
            string path = ConfigurationManager.AppSettings["files"].ToString();
            fileName = path + "\\" + fileName;
            using (SpreadsheetDocument document = SpreadsheetDocument.Open(fileName, false))
            {
                string version = string.Empty;
                WorkbookPart wbPart = document.WorkbookPart;
                List<Sheet> sheets = wbPart.Workbook.Descendants<Sheet>().ToList();
                var versionSheet= new Sheet();
                if (index==0)
                {
                     versionSheet= wbPart.Workbook.Descendants<Sheet>().ElementAt(index);
                }
                else
                {
                    versionSheet = wbPart.Workbook.Descendants<Sheet>().ElementAt(sheets.Count - 1);
                }
                if (versionSheet == null)
                {
                    throw new ValidationException("There must be Version sheet !");
                }
                WorksheetPart worksheetPart = (WorksheetPart)wbPart.GetPartById(versionSheet.Id);
                try
                {
                    //创建字典对象，key值为 表结构说明， 分辨是主表还是哪一张子表  list 中放表字段跟值
                    Dictionary<string, List<Dictionary<string, object>>> Tables = new Dictionary<string, List<Dictionary<string, object>>>();
                    //主表名称
                    string masterTableName = "";
                    XMLRead read = new XMLRead();
                    //加载xml 得到table字段属性配置
                    XmlNodeList nodeList = read.Readroot(xmlName);
                    //遍历所有表
                    for (int h = 0; h < nodeList.Count; h++)
                    {
                        #region 第一层循环 循环表
                        if (h == 0)
                        {
                            masterTableName = nodeList[h].Attributes["Name"].Value;

                            int startIndex = 0;
                            if (nodeList[h].Attributes["Start"] != null)
                            {
                                startIndex = Convert.ToInt32(nodeList[h].Attributes["Start"].Value);
                            }
                            bool hasNext = true;
                            // 得到表内列数
                            XmlNodeList colNodeList = read.ReadXmlColNode(nodeList[h]);
                            // 创建主表集合对象
                            List<Dictionary<string, object>> masterList = new List<Dictionary<string, object>>();
                            try
                            {
                                while (hasNext)
                                {
                                    //创建主表列对象
                                    Dictionary<string, object> masterTableCols = new Dictionary<string, object>();
                                    #region  第二层循环 循环列
                                    for (int i = 0; i < colNodeList.Count; i++)
                                    {
                                        #region 列相关属性赋值
                                        XMlAttr xml_attr = ExcelHelper.SetValue(colNodeList[i]);
                                        #endregion
                                        #region 列赋值
                                        object value = null;
                                        //当ExcelIndex不为空时使用openxml读取Excel
                                        if (xml_attr.attributes.ExcelIndex != "")
                                        {
                                            //判断是否既包含字母又包含数字，如果只包含字母，说明列的引用键可变，需根据文本【字段描述】查找
                                            #region
                                            Regex reg = new Regex(@"^[a-zA-Z]+\d+");
                                            if (reg.IsMatch(xml_attr.attributes.ExcelIndex))
                                            {
                                                value = GetCell(version, worksheetPart, wbPart, xml_attr.attributes.ExcelIndex, xml_attr.attributes);
                                            }
                                            else
                                            {
                                                value = GetCellReference(version,worksheetPart,wbPart, xml_attr.attributes.ExcelIndex, xml_attr.attributes, 1, startIndex);
                                            }
                                            #endregion
                                        }
                                        else
                                        {
                                            //是否有默认值
                                            #region
                                            if (xml_attr.attributes.DefaultValue != "")
                                            {
                                                value = xml_attr.attributes.DefaultValue;
                                            }
                                            else
                                            {
                                                value = null;
                                            }
                                            #endregion
                                        }
                                        #region 值为空时，继续下一列
                                        if (value == null && xml_attr.attr["ExcelIndex"].Value == "A")
                                        {
                                            hasNext = false;
                                            break;
                                        }
                                        else if (value == null || value.ToString() == "")
                                        {
                                            continue;
                                        }
                                        #endregion
                                        //将字段插入字典中
                                        SetColsValue(xml_attr, masterTableCols, value);
                                        #endregion
                                    }
                                    if (hasNext)
                                    {
                                        // 添加到集合中
                                        masterList.Add(masterTableCols);
                                    }
                                    if (startIndex == 0)
                                    {
                                        hasNext = false;
                                    }
                                    if (startIndex != 0)
                                    {
                                        startIndex++;
                                    }
                                    #endregion
                                }
                                //将集合放入字典
                                Tables.Add(masterTableName, masterList);
                            }
                            catch (Exception ex)
                            {
                                throw new Exception(ex.Message + "------------" +(masterList.Count+2));
                            }

                        }
                        else
                        {
                            //子表名称
                            string childTableName = "";
                            //创建子表集合
                            List<Dictionary<string, object>> childTableList = new List<Dictionary<string, object>>();

                            childTableName = nodeList[h].Attributes["Name"].Value;
                            //获取子表所有列
                            XmlNodeList colNodeList = read.ReadXmlColNode(nodeList[h]);
                            int colIndex = 1;
                            bool isNoBreak = false;
                            int startIndex = 0;
                            if (nodeList[h].Attributes["Start"] != null)
                            {
                                startIndex = Convert.ToInt32(nodeList[h].Attributes["Start"].Value);
                            }
                            while (true)
                            {
                                //创建子表对象
                                Dictionary<string, object> childTableCols = new Dictionary<string, object>();
                                #region  第二层循环 循环列
                                for (int i = 0; i < colNodeList.Count; i++)
                                {
                                    #region 列相关属性赋值
                                    XMlAttr xml_attr = ExcelHelper.SetValue(colNodeList[i]);
                                    #endregion
                                    #region 列赋值
                                    object value = null;
                                    //当ExcelIndex不为空时使用openxml读取Excel
                                    if (xml_attr.attributes.ExcelIndex != "")
                                    {
                                        //判断是否既包含字母又包含数字，如果只包含字母，说明列的引用键可变，需根据文本【字段描述】查找
                                        #region
                                        Regex reg = new Regex(@"^[a-zA-Z]+\d+");
                                        if (reg.IsMatch(xml_attr.attributes.ExcelIndex))
                                        {
                                            value = GetCell(version,worksheetPart,wbPart, xml_attr.attributes.ExcelIndex, xml_attr.attributes);
                                        }
                                        else
                                        {
                                            //判断是否既包含字母又包含数字，如果只包含字母，说明列的引用键可变，需根据文本【字段描述】查找
                                            Regex reg_grapheme = new Regex(@"^[a-zA-Z]+");
                                            if (reg_grapheme.IsMatch(xml_attr.attributes.ExcelIndex))
                                            {
                                                value = GetCellReference(version,worksheetPart,wbPart, xml_attr.attributes.ExcelIndex, xml_attr.attributes, colIndex, startIndex);
                                                //当读到的值为“行已经读完”表示子表已经读取完毕，需跳出循环
                                                if (value.ToString() == "行已经读完")
                                                {
                                                    isNoBreak = true;
                                                    break;
                                                }
                                            }
                                            else
                                            {
                                                string[] split = xml_attr.attributes.ChildEnd.Split(';');
                                                if (childTableList.Count == split.Length)
                                                {
                                                    isNoBreak = true;
                                                    break;
                                                }
                                                else
                                                {
                                                    value = GetCell(version,worksheetPart,wbPart, split[childTableList.Count] + xml_attr.attributes.ExcelIndex, xml_attr.attributes);
                                                }
                                            }
                                        }
                                        #endregion
                                    }
                                    else
                                    {
                                        //是否有默认值
                                        #region
                                        if (xml_attr.attributes.DefaultValue != "")
                                        {
                                            value = xml_attr.attributes.DefaultValue;
                                        }
                                        else
                                        {
                                            value = null;
                                        }
                                        #endregion
                                    }
                                    #region 值为空时，继续下一列
                                    if (value == null || value.ToString() == "")
                                    {
                                        continue;
                                    }
                                    #endregion
                                    //将字段插入到字典中
                                    SetColsValue(xml_attr, childTableCols, value);
                                    #endregion
                                }
                                if (isNoBreak)
                                {
                                    break;
                                }
                                else
                                {
                                    colIndex++;
                                    //将字典放入集合中
                                    childTableList.Add(childTableCols);
                                }
                                #endregion
                            }
                            //将集合放入字典
                            Tables.Add(childTableName, childTableList);
                        }
                        #endregion
                    }
                    return Tables;
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
        }
        #endregion

        #region 获取引用单元格
        /// <summary>
        /// 获取引用单元格
        /// </summary>
        /// <param name="version"></param>
        /// <param name="worksheetPart"></param>
        /// <param name="wbPart"></param>
        /// <param name="CellReference"></param>
        /// <returns></returns>
        public object GetCell(string version, WorksheetPart worksheetPart, WorkbookPart wbPart, string CellReference, XmlAttribute attributes)
        {
            //根据引用列找到当前单元格
            Cell theCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == CellReference).FirstOrDefault();
            string type = string.Empty;
            if (theCell != null)
            {
                //根据当前单元格 与Excelxml sheetbook配置表列映射找到对应的值
                version = ExcelHelper.GetCellValue(wbPart, theCell);
                try
                {
                    //是否需要按分隔符分隔
                    if (!string.IsNullOrEmpty(attributes.Separator) && !string.IsNullOrEmpty(attributes.SeparatorIndex))
                    {
                        string[] versions = version.Split(attributes.Separator.ToCharArray()[0]);
                        if (attributes.SeparatorIndex == "0")
                        {
                            if (version.Length == 1)
                            {
                                if (string.IsNullOrEmpty(versions[0]))
                                {
                                    version = null;
                                }
                                else
                                {
                                    version = versions[0];
                                }
                            }
                            else
                            {
                                version = versions[0];
                            }
                        }
                        else
                        {
                            if (versions.Length < Convert.ToInt32(attributes.SeparatorIndex) + 1)
                            {
                                version = null;
                            }
                            else
                            {
                                version = versions[Convert.ToInt32(attributes.SeparatorIndex)];
                            }
                        }
                    }
                    // 是否需从xml【指定固定值】中读取值或者从表中查询。
                    else if (!string.IsNullOrEmpty(attributes.Convert) && !string.IsNullOrEmpty(attributes.ConvertValue))
                    {
                        if (attributes.Convert == "1")
                        {
                            string[] splitValues = attributes.ConvertValue.Split(';');
                            for (int i = 0; i < splitValues.Length; i++)
                            {
                                string[] split = splitValues[i].Split(':');
                                if (version == split[0])
                                {
                                    if (split.Length > 1)
                                    {
                                        version = split[1];
                                    }
                                    else
                                    {
                                        version = null;
                                    }
                                    break;
                                }
                            }
                        }
                        else
                        {
                            version = "需从表里取数。";
                        }
                    }
                }
                //分隔符下标越界，一般问题是分隔符指定了取某一个值，但是Excel未按规定填写数据
                catch (IndexOutOfRangeException ex)
                {
                    throw ex;
                }
                //当Excel中值为空时，需检查是否有默认值
                if ((!string.IsNullOrEmpty(attributes.DefaultValue)) && string.IsNullOrEmpty(version))
                {
                    version = attributes.DefaultValue.ToString();
                }
                return version;
            }
            else
            {
                throw new ValidationException("没有找到该列【" + attributes.Description + "】对应的值!");
            }

        }
        /// <summary>
        /// 获取引用单元格
        /// </summary>
        /// <param name="version"></param>
        /// <param name="worksheetPart"></param>
        /// <param name="wbPart"></param>
        /// <param name="CellReference"></param>
        /// <returns></returns>
        public object GetCell(string version, WorksheetPart worksheetPart, WorkbookPart wbPart, string CellReference)
        {
            //根据引用列找到当前单元格
            Cell theCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == CellReference).FirstOrDefault();
            string type = string.Empty;
            if (theCell != null)
            {
                //根据当前单元格 与Excelxml sheetbook配置表列映射找到对应的值
                version = ExcelHelper.GetCellValue(wbPart, theCell);

            }
            return version;
        }
        #endregion

        #region 获取单元格引用
        /// <summary>
        /// 获取引用单元格
        /// </summary>
        /// <param name="version"></param>
        /// <param name="worksheetPart"></param>
        /// <param name="wbPart"></param>
        /// <param name="CellReference"></param>
        /// <returns></returns>
        public object GetCellReference(string version, WorksheetPart worksheetPart, WorkbookPart wbPart, string CellReference, XmlAttribute attributes, int colIndex, int StartIndex)
        {
            //默认从第一列开始找
            int index = 1;

            if (StartIndex == 0)
            {
                index = 1;
            }
            else
            {
                index = Convert.ToInt32(StartIndex);
            }
            // 当没有指定引用列时，需检查是否有ChildEnd 结束标签，有结束标签的表示是子表集合对象，没有表示主表
            if (string.IsNullOrEmpty(attributes.ChildEnd))
            {
                while (true)
                {
                    #region 主表
                    //生成新引用
                    string newCellReference = CellReference + index;
                    //生成前一个引用
                    if (!string.IsNullOrEmpty(attributes.PrevExcelIndex))
                    {
                        string PrevCellReference = attributes.PrevExcelIndex + index;
                        //当前单元格
                        Cell theCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == newCellReference).FirstOrDefault();
                        //前一个单元格
                        Cell prevCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == PrevCellReference).FirstOrDefault();
                        string type = string.Empty;
                        if (prevCell != null)
                        {
                            //获取单元格值
                            version = ExcelHelper.GetCellValue(wbPart, prevCell);
                            string value = ExcelHelper.GetCellValue(wbPart, theCell);
                            //当前一个单元格值与当前赋值单元格值的字段描述相同时，取当前单元格值
                            if (version.Trim() == attributes.Description)
                            {
                                return ConvertValue(theCell, value, attributes.DbType == "Datetime" ? true : false);
                            }
                            else
                            {
                                //逐行查找
                                index++;
                            }
                        }
                        else
                        {
                            //逐行查找
                            index++;
                        }
                    }
                    else
                    {
                        //当前单元格
                        Cell theCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == newCellReference).FirstOrDefault();
                        if (theCell == null)
                        {
                            return null;
                        }
                        string value = ExcelHelper.GetCellValue(wbPart, theCell);
                        return ConvertValue(theCell, value, attributes.DbType == "Datetime" ? true : false);
                    }
                    #endregion  
                }
            }
            else
            {
                while (true)
                {
                    #region 子表
                    //当前单元格引用列
                    string newCellReference = CellReference + (index);
                    //下一个单元格引用列
                    string NextCellReference = CellReference + (index + colIndex);
                    //结束标签该列单元格引用列
                    string endCellReference = "A" + (index + colIndex);
                    //当前单元格
                    Cell theCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == newCellReference).FirstOrDefault();
                    //下一个单元格
                    Cell nextCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == NextCellReference).FirstOrDefault();
                    //结束单元格
                    Cell endCell = worksheetPart.Worksheet.Descendants<Cell>().Where(c => c.CellReference.Value == endCellReference).FirstOrDefault();
                    //获取结束标签该列结束单元格值
                    string endValue = ExcelHelper.GetCellValue(wbPart, endCell);
                    string type = string.Empty;
                    if (theCell != null)
                    {
                        //当前单元格值
                        version = ExcelHelper.GetCellValue(wbPart, theCell);
                        //下一个单元格值
                        string value = ExcelHelper.GetCellValue(wbPart, nextCell);
                        //判断A列值是否等于结束标签
                        if (endValue.Trim() != attributes.ChildEnd)
                        {
                            //当前值不是字段描述的话，逐行遍历
                            if (version.Trim() != attributes.Description)
                            {
                                index++;
                            }
                        }
                        else
                        {
                            //当A列读到值是结束标签的话，表示子集合已完全读取完毕
                            return "行已经读完";
                        }
                        // 当前单元格值是字段描述的话并且A列值不是结束标签的话，将下一个单元格值返回
                        if (version.Trim() == attributes.Description && endValue.Trim() != attributes.ChildEnd)
                        {
                            return ConvertValue(nextCell, value, attributes.DbType == "Datetime" ? true : false);
                        }
                    }
                    else
                    {
                        index++;
                    }
                    #endregion
                }
            }
        }
        #endregion

        #region 转换
        public object ConvertValue(Cell cell, object value, bool isDate)
        {
            if (!isDate)
            {
                try
                {
                    if (cell.CellFormula != null)
                    {
                        return Math.Round(Convert.ToDecimal(cell.CellValue.Text), 2);
                    }
                    else
                    {
                        return value;
                    }
                }
                catch(Exception ex)
                {
                    throw ex;
                }
            }
            else  //浮点数和日期对应的cell.DataType都为NULL
            {
                if (value == null)
                {
                    return value;
                }
                else {
                    try
                    {
                        //如果确定是日期就可以直接用过该方法转换为日期对象，可是无法确定DataType==NULL的时候这个CELL 数据到底是浮点型还是日期.(日期被自动转换为浮点
                        if (value == null || string.IsNullOrEmpty(value.ToString()))
                        {
                            return null;
                        }
                        else {
                            Regex info = new Regex(@"[0-9]+(\.)");
                            if (info.IsMatch(value.ToString()))
                            {
                                string time = value.ToString().Replace(".", "/") + '/';
                                string[] sArray = time.Split(new char[1] { '/' });
                                string time1 = sArray[2] + '/' + sArray[1] + '/' + sArray[0];
                                DateTime dt = Convert.ToDateTime(time1);
                                return dt;
                            }
                            else
                            {
                                return DateTime.FromOADate(double.Parse(value.ToString()));
                            }
                        }
                    }
                    catch (Exception ex)
                    {
                        throw ex;
                    }
                }
            }
        }
        #endregion
        public class XMlAttr
        {
            public XmlAttributeCollection attr;
            public XmlAttribute attributes;
            public XMlAttr(XmlAttributeCollection attr, XmlAttribute attributes)
            {
                this.attr = attr;
                this.attributes = attributes;
            }
        }
        #region XmlAttribute
        public static XMlAttr SetValue(XmlNode node)
        {
            #region 列相关属性赋值
            // 得到列所有属性 放入XmlAttribute中
            XmlAttributeCollection attr = node.Attributes;
            XmlAttribute attributes = new XmlAttribute();
            for (int j = 0; j < attr.Count; j++)
            {
                PropertyInfo propertyInfo = attributes.GetType().GetProperty(attr[j].Name);
                if (propertyInfo == null)
                {
                    throw new Exception("XML中定义的节点属性在【XmlAttribute】节点类中不存在");
                }
                else
                {
                    propertyInfo.SetValue(attributes, attr[j].Value, null);
                }
            }
            return new XMlAttr(attr, attributes);
            #endregion
        }
        #endregion

        #region 按类型赋值
        public static void SetColsValue(XMlAttr xml_attr, Dictionary<string, object> childTableCols, object value)
        {
            #region 按类型赋值
            if (!string.IsNullOrEmpty(xml_attr.attr["DbType"].Value) && (xml_attr.attr["DbType"].Value == "numeric" || xml_attr.attr["DbType"].Value == "int"))
            {
                try
                {
                    if (xml_attr.attr["DbType"].Value == "numeric")
                    {
                        childTableCols.Add(xml_attr.attr["Name"].Value, Convert.ToDecimal(value));
                    }
                    else
                    {
                        childTableCols.Add(xml_attr.attr["Name"].Value, Convert.ToInt32(value));
                    }
                }
                catch (Exception)
                {
                    throw new Exception(xml_attr.attributes.Description + " 转换数据类型失败");
                }

            }
            else if (!string.IsNullOrEmpty(xml_attr.attr["DbType"].Value) && xml_attr.attr["DbType"].Value == "Datetime")
            {
                try
                {
                    if (value.ToString().IndexOf("-") == -1 && value.ToString().IndexOf("/") == -1 && value.ToString().IndexOf(".") == -1)
                    {
                        try
                        {
                            DateTime dt = new DateTime();
                            if (value.ToString().Length != 8)
                            {
                                dt = DateTime.FromFileTime(Convert.ToInt32(value.ToString()));
                            }
                            else
                            {
                                dt = DateTime.ParseExact(value.ToString(), "yyyyMMdd", null);
                            }
                            childTableCols.Add(xml_attr.attr["Name"].Value, dt);
                        }
                        catch (Exception)
                        {
                            throw new Exception(xml_attr.attributes.Description + " 转换日期失败，可按【20150304】、【2015/03/04】、【2015-03-04】、【2015.04.05】");
                        }

                    }
                    else
                    {
                        childTableCols.Add(xml_attr.attr["Name"].Value, Convert.ToDateTime(value));
                    }
                }
                catch (Exception)
                {
                    throw new Exception(xml_attr.attributes.Description + " 转换日期失败，可按【20150304】、【2015/03/04】、【2015-03-04】、【2015.04.05】");
                }
            }
            else
            {
                childTableCols.Add(xml_attr.attr["Name"].Value, value);
            }
            #endregion
        }
        #endregion

        /// <summary>
        /// 获取cell里的公式值
        /// </summary>
        /// <param name="cell"></param>
        /// <param name="value"></param>
        /// <returns></returns>
        public object GetformulaValue(Cell cell, object value)
        {
            if (cell.CellFormula != null)
            {
                return cell.CellFormula.Text;
            }
            else
            {
                return value;
            }
        }
    }
}
