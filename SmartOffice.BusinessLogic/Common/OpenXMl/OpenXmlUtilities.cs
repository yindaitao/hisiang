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

        //internal static List<FinanceBalance> GetData(String strFileName)
        //{
        //    using (SpreadsheetDocument doc = SpreadsheetDocument.Open(strFileName, false))
        //    {
        //        Sheet sheet1 = doc.WorkbookPart.Workbook.Descendants<Sheet>().First();
        //        WorksheetPart wsp = (WorksheetPart)doc.WorkbookPart.GetPartById(sheet1.Id);
        //        Worksheet wsheet = wsp.Worksheet;
        //        List<FinanceBalance> list_financeBal = new List<FinanceBalance>();
        //        FinanceBalance item_financeBal;
        //        Dictionary<string, string> columns = new Dictionary<string, string>();
        //        columns.Add("B", "Balance");
        //        columns.Add("C", "DocDate");
        //        columns.Add("D", "BankAccount");
        //        //columns.Add("E", "");
        //        columns.Add("F", "AccountType");
        //        columns.Add("G", "Summary");
        //        columns.Add("H", "OtherAccountCode");
        //        columns.Add("I", "OtherAccountName");
        //        columns.Add("J", "OtherCompany");

        //        string financeType = string.Empty, tempVal = string.Empty, rowNum = string.Empty;
        //        object bankAccountCode, bankName, bankCode;
        //        IAccountType accountType = default(AccountType);
        //        BusinessObjectParser parser = new BusinessObjectParser();
        //        //SerialNumManager serialNumManager = new SerialNumManager();
        //        IBank refBank = new Bank();
        //        //UISerialNum serialModel = new UISerialNum();
        //        //serialModel.Table = "FinanceBalance";
        //        //serialModel.Field = "FinanceCode";
        //        //serialModel.FormatCount = 3;
        //        foreach (Row row in wsheet.Descendants<Row>())
        //        {
        //            if (row.RowIndex > 1)
        //            {
        //                rowNum = row.RowIndex.InnerText;
        //                var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();

        //                financeType = GetCellValue(doc.WorkbookPart, ocell);
        //                if (!string.IsNullOrEmpty(financeType))
        //                {
        //                    item_financeBal = new FinanceBalance();
        //                    item_financeBal.BalanceType = financeType == "收入" ? Models.DI.Data.Enumerator.emAccountType.In : Models.DI.Data.Enumerator.emAccountType.Out;
        //                    ocell = row.Descendants<Cell>().Where(c => c.CellReference == "E" + row.RowIndex).FirstOrDefault();
        //                    bankName = GetCellValue(doc.WorkbookPart, ocell);

        //                    foreach (var key in columns.Keys)
        //                    {
        //                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == key + row.RowIndex).FirstOrDefault();
        //                        if (ocell != null)
        //                        {
        //                            tempVal = GetCellValue(doc.WorkbookPart, ocell).Trim();
        //                            SetValue(typeof(FinanceBalance).GetProperty(columns[key]), item_financeBal, tempVal);
        //                        }
        //                    }
        //                    if (string.IsNullOrEmpty(item_financeBal.BankAccount.Trim()))
        //                    {
        //                        throw new Exception("第" + rowNum + "行，账户信息 缺失");
        //                    }
        //                    if (bankName == null || string.IsNullOrEmpty(bankName.ToString().Trim()))
        //                    {
        //                        throw new Exception("第" + rowNum + "行，开户行信息 缺失");
        //                    }
        //                    refBank.Name = (string)bankName;
        //                    bankCode = MagicBoxSystemUtilities.GetBusinessObjectPropertyValue<IBank>(parser, refBank, "Name", "Name", "Code");
        //                    if (bankCode == null)
        //                    {
        //                        throw new Exception("第" + rowNum + "行，开户行信息【" + bankName + "】 不存在系统中，请检查");
        //                    }

        //                    bankAccountCode = MagicBoxSystemUtilities.GetBankAccount(item_financeBal.BankAccount, bankCode.ToString(), parser, rowNum).Code;
        //                    if (bankAccountCode == null || string.IsNullOrEmpty(bankAccountCode.ToString()))
        //                    {
        //                        throw new Exception("第" + rowNum + "行，账户信息 不存在系统中，请检查");
        //                    }
        //                    if (string.IsNullOrEmpty(item_financeBal.AccountType.Trim()))
        //                    {
        //                        throw new Exception("第" + rowNum + "行，账户类型 缺失");
        //                    }
        //                    accountType = MagicBoxSystemUtilities.GetAccountTypeByName(item_financeBal.AccountType.Trim(), parser, rowNum);
        //                    if (accountType == null || string.IsNullOrEmpty(accountType.Code))
        //                    {
        //                        throw new Exception("第" + rowNum + "行，账户类型 不存在系统中，请检查");
        //                    }
        //                    if (item_financeBal.DocDate == null)
        //                    {
        //                        throw new Exception("第" + rowNum + "行，日期 缺失");
        //                    }
        //                    item_financeBal.BankAccount = bankAccountCode.ToString();
        //                    item_financeBal.AccountType = accountType.Code;
        //                    item_financeBal.OpenBalance = accountType.IsBusiness == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes ? item_financeBal.Balance : 0;
        //                    item_financeBal.Remarks = "批量导入#" + rowNum;
        //                    //serialModel.Begin = item_financeBal.BankAccount + item_financeBal.AccountType + item_financeBal.DocDate.ToString("yyyyMMdd");
        //                    //item_financeBal.FinanceCode = serialNumManager.GetSerialNum(serialModel);

        //                    list_financeBal.Add(item_financeBal);
        //                }
        //            }
        //        }
        //        return list_financeBal;
        //    }
        //}

        //internal static void SetValue(PropertyInfo pi, FinanceBalance ofinance, string cellValue)
        //{
        //    String propertyType = pi.PropertyType.Name;
        //    switch (propertyType)
        //    {
        //        case "Int32":
        //            pi.SetValue(ofinance, int.Parse(cellValue), null);
        //            break;
        //        case "DateTime":
        //            if (cellValue.IndexOf("-") > 0 || cellValue.IndexOf("/") > 0)
        //            {
        //                pi.SetValue(ofinance, System.DateTime.Parse(cellValue), null);
        //            }
        //            else
        //            {
        //                pi.SetValue(ofinance, DateTime.FromOADate(double.Parse(cellValue)), null);
        //            }
        //            break;
        //        case "Decimal":
        //            pi.SetValue(ofinance, Decimal.Parse(cellValue), null);
        //            break;
        //        case "Double":
        //            pi.SetValue(ofinance, Double.Parse(cellValue), null);
        //            break;
        //        case "String":
        //            pi.SetValue(ofinance, cellValue, null);
        //            break;
        //    }
        //}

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
                result = decimal.Parse(value, System.Globalization.NumberStyles.Float);
            }
            return Math.Round(result, decimals);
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
