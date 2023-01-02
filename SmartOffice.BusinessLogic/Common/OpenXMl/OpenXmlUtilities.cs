using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;
using System.Xml;

namespace SmartOffice.BusinessLogic.Common.OpenXMl
{
    internal class OpenXmlUtilities
    {
        internal static List<String> GetSheets(String strFileName)
        {
            List<String> sheets = new List<String>();
            using (SpreadsheetDocument xlPackage = SpreadsheetDocument.Open(strFileName, false))
            {
                WorkbookPart workbook = xlPackage.WorkbookPart;
                Stream wkStream = workbook.GetStream();
                XmlDocument xmlData = new XmlDocument();

                xmlData.Load(wkStream);
                XmlNamespaceManager nsManager = new XmlNamespaceManager(xmlData.NameTable);
                nsManager.AddNamespace("default", xmlData.DocumentElement.NamespaceURI);
                XmlNodeList nodelist = xmlData.SelectNodes("//default:sheets/default:sheet", nsManager);
                foreach (XmlNode node in nodelist)
                {
                    String sheetName = String.Empty;
                    sheetName = node.Attributes["name"].Value;
                    sheets.Add(sheetName);
                }
            }
            return sheets;
        }

        /// <summary>
        /// 获取单元格的值
        /// </summary>
        /// <param name="wbPart"></param>
        /// <param name="theCell"></param>
        /// <returns></returns>
        internal static string GetCellValue(WorkbookPart wbPart, Cell theCell)
        {
            if (theCell == null) return null;
            if (theCell.CellValue == null) return null;
            string value = theCell.CellValue.InnerText;
            if (theCell.DataType != null)
            {
                switch (theCell.DataType.Value)
                {
                    case CellValues.SharedString:
                        var stringTable = wbPart.GetPartsOfType<SharedStringTablePart>().FirstOrDefault();
                        if (stringTable != null)
                        {
                            value = stringTable.SharedStringTable.
                              ElementAt(int.Parse(value)).InnerText;
                        }
                        break;
                    case CellValues.Date:
                        value = theCell.InnerText;
                        value = DateTime.FromOADate((double.Parse(value))).ToString("yyyy-MM-dd HH:mm:ss.fff");
                        break;
                    case CellValues.Number:
                        value = theCell.InnerText;
                        break;
                    case CellValues.String:
                        value = theCell.InnerText;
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

        /// <summary>
        /// 数字类型转换
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        internal static decimal ConvertToDecimal(string value, int decimals = 2)
        {
            decimal result = 0;
            try
            {
                result = Convert.ToDecimal(string.IsNullOrEmpty(value) ? "0" : value);
            }
            catch
            {
                try
                {
                    result = decimal.Parse(value, System.Globalization.NumberStyles.Float);
                }
                catch
                {
                    result = 0;
                }
            }
            return Math.Round(result, decimals);
        }

        /// <summary>
        /// 数字类型转换
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        internal static DateTime? ConvertToDateTime(string value)
        {
            if (string.IsNullOrEmpty(value))
                return null;
            else
                return DateTime.FromOADate((double.Parse(value)));
        }

        /// <summary>
        /// 数字类型转换
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        internal static int? ConvertToInt(string value)
        {
            if (string.IsNullOrEmpty(value))
                return null;
            else
                return Convert.ToInt32(Convert.ToDecimal(value));
        }

        /// <summary>
        /// 获取单元格的公式
        /// </summary>
        /// <param name="wbPart"></param>
        /// <param name="theCell"></param>
        /// <returns></returns>
        internal static string GetCellFormula(WorkbookPart wbPart, Cell theCell)
        {
            if (theCell == null) return null;
            if (theCell.CellValue == null) return null;
            string value = theCell.CellFormula.InnerText;
            return value;
        }



        /// <summary>
        /// 获取单元格的值
        /// </summary>
        /// <param name="wbPart"></param>
        /// <param name="theCell"></param>
        /// <returns></returns>
        internal static void SetCellValue(Cell theCell, string value)
        {

            theCell.CellValue = new CellValue(value);
        }


    }
}
