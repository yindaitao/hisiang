using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;
using System.Data;
using MagicBox.Models;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using SmartOffice.BusinessLogic.Common.OpenXMl;
using System.Configuration;
using System.ComponentModel;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 银行信息
    /// </summary>
    public class BankAccountManager : DocumentData<BankAccount>
    {

        #region 解析Excel
        /// <summary>
        /// 解析Excel
        /// </summary>
        /// <param name="strFileName"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public BankAccount ParserExcelData(String strFileName, BankAccount entity)
        {
            #region 解析
            using (SpreadsheetDocument doc = SpreadsheetDocument.Open(strFileName, false))
            {
                Sheet sheet1 = doc.WorkbookPart.Workbook.Descendants<Sheet>().First();
                WorksheetPart wsp = (WorksheetPart)doc.WorkbookPart.GetPartById(sheet1.Id);
                Worksheet wsheet = wsp.Worksheet;

                #region 解析数据
                try
                {
                    bool flag = false;
                    string BankAcct = "";
                    foreach (Row row in wsheet.Descendants<Row>())
                    {
                        var accountCode = MagicBox.Common.ConvertEx.GetEnumValue(entity.AccountCode);
                        var InvCompany = entity.InvCompanyId;
                        #region 宁波银行 - 人民币、美元、欧元
                        if (accountCode == "100210"//人民币  海翔
                            || (accountCode == "100202" && InvCompany == "30") //宁波银行（人民币）(100202) 嘉恒翔
                            || (accountCode == "100202" && InvCompany == "114") //宁波银行（人民币）(100202) 竟成
                            || (accountCode == "100206" && InvCompany == "29") //宁波银行（人民币）(100206) 思捷
                            || accountCode == "100211"//美元  海翔
                            || (accountCode == "100207" && InvCompany == "29")  //宁波银行（美元）(100207)  思捷
                            || (accountCode == "100203" && InvCompany == "30")  //宁波银行（美元）(100203)  嘉恒翔
                            || (accountCode == "100203" && InvCompany == "114")  //宁波银行（美元）(100203)  竟成
                            || (accountCode == "100213" && InvCompany == "9")  //宁波欧元--- 海翔  
                            || (accountCode == "100209" && InvCompany == "29")  //宁波银行（欧元）(100209)   思捷
                            || (accountCode == "100204" && InvCompany == "30")  //宁波银行（欧元）(100204)   嘉恒翔
                            || (accountCode == "100204" && InvCompany == "114")  //宁波银行（欧元）(100204)   竟成
                            || (accountCode == "100206" && InvCompany == "26")  //宁波银行（人民币）(100206)   上海
                            || (accountCode == "100204" && InvCompany == "39")  //宁波银行（人民币）(100204)   恺韦翔
                            || (accountCode == "100201" && InvCompany == "39") //建设银行（人民币）(100201)   恺韦翔
                            || (accountCode == "100201" && InvCompany == "127") //宁波银行（人民币）(100201) 北京西恩嘉  015
                            || (accountCode == "100202" && InvCompany == "127") //宁波银行（美元）(100202) 北京西恩嘉  015
                            )
                        {
                            //前五行不解析，直接跳过
                            if (row.RowIndex < 5) continue;
                            #region 解析列数据
                            var impo = entity.BankAccountLines.New();
                            impo.LineNum = entity.BankAccountLines.Count();
                            var rowNum = row.RowIndex.InnerText;
                            #region 流水号:Col-A
                            var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.SerialNum = BaseCode;
                            #endregion
                            #region 交易日期:Col-C
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            string BusDate;
                            try
                            {
                                var month = BaseCode.Remove(0, 4);
                                month = month.Remove(2, 2);
                                BusDate = BaseCode.Remove(4, 4) + "-" + month + "-" + BaseCode.Remove(0, 6);
                            }
                            catch (Exception)
                            {
                                throw new Exception("【交易日期格式不对】要求Excel中日期格式如：20200601！行号：" + rowNum);
                            }

                            #region 交易时间:Col-D
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "D" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            #endregion
                            impo.BusinessDate = Convert.ToDateTime(BusDate + " " + BaseCode);
                            #endregion
                            #region 借方金额:Col-F
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Debit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 贷方金额:Col-G
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Credit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 余额:Col-H
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Balance = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 对方账号:Col-I
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccont = BaseCode;
                            #endregion
                            #region 对方户名:Col-J
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccontName = BaseCode;
                            #endregion
                            #region 摘要:Col-L
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.AbstractContent = BaseCode;
                            #endregion
                            #region 备注:Col-M
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "M" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Remarks = BaseCode;
                            #endregion
                            #region 币种
                            impo.Currency = entity.Currency;
                            #endregion

                            #endregion
                        }
                        #endregion

                        #region 交通银行---人民币、美元、欧元
                        if ((accountCode == "100201" && InvCompany != "30" && InvCompany != "39" && InvCompany != "127")//人民币 海翔，思捷,武汉 咨询--交通银行8861(100201)，上海--交行人民广场支行(100201)   竟成 -- 交行人民币（100201）
                            || (accountCode == "100202" && InvCompany != "30" && InvCompany != "26" && InvCompany != "114")//美元  海翔，思捷,武汉
                            || (accountCode == "100205" && InvCompany == "27")// 广州 交行（人民币）(100205)
                            || (accountCode == "100207" && InvCompany == "39")// 恺韦翔 工行(100207)
                            || (accountCode == "100206" && InvCompany == "27")//广州 交行（外币）(100206)
                            || (accountCode == "100205" && InvCompany == "9")//欧元 海翔
                            || (accountCode == "100204" && InvCompany == "29" && InvCompany != "114")//  交通银行（欧元）(100204)  思捷
                            )
                        {
                            //前两行不解析，直接跳过
                            if (row.RowIndex < 3) continue;
                            #region 解析列数据
                            var impo = entity.BankAccountLines.New();
                            impo.LineNum = entity.BankAccountLines.Count();
                            var rowNum = row.RowIndex.InnerText;
                            #region 交易日期:Col-A
                            var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            DateTime BusDate;
                            try
                            {
                                BusDate = Convert.ToDateTime(BaseCode);
                            }
                            catch (Exception)
                            {
                                throw new Exception("【交易日期格式不对】要求Excel中日期格式如：2020-06-01 14:11:06！行号：" + rowNum);
                            }
                            impo.BusinessDate = BusDate;
                            #endregion
                            #region 流水号
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            String DocEntry = Convert.ToDateTime(BaseCode).ToString("yyyy-MM-dd hh:mm:ss").Replace("-","").Replace(":","").Replace(" ","")+accountCode+InvCompany;
                            impo.SerialNum = DocEntry;
                            #endregion
                            #region 借方金额:Col-F
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Debit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 贷方金额:Col-G
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Credit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 余额:Col-I
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Balance = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 对方账号:Col-J
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccont = BaseCode;
                            #endregion
                            #region 对方户名:Col-K
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "K" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccontName = BaseCode;
                            #endregion
                            #region 摘要:Col-B
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.AbstractContent = BaseCode;
                            #endregion
                            //备注:Col-M   EXCEL里面没有
                            #region 币种
                            impo.Currency = entity.Currency;
                            #endregion

                            #endregion
                        }
                        #endregion

                        #region 工商银行---人民币
                        if ((accountCode == "100202" && InvCompany == "26")  //上海  工行人民广场支行(100202)
                            || (accountCode == "100203" && InvCompany == "26" && InvCompany == "114")  //上海  工行第一支行(100203)
                            )
                        {
                            //前两行不解析，直接跳过
                            if (row.RowIndex < 5) continue;
                            #region 解析列数据
                            var impo = entity.BankAccountLines.New();
                            impo.LineNum = entity.BankAccountLines.Count();
                            var rowNum = row.RowIndex.InnerText;
                            #region 交易日期:Col-A
                            var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            DateTime BusDate;
                            try
                            {
                                BusDate = Convert.ToDateTime(BaseCode);
                            }
                            catch (Exception)
                            {
                                throw new Exception("【交易日期格式不对】要求Excel中日期格式如：2020-06-01 14:11:06！行号：" + rowNum);
                            }
                            impo.BusinessDate = BusDate;
                            #endregion
                            #region 流水号
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            String DocEntry = Convert.ToDateTime(BaseCode).ToString("yyyy-MM-dd hh:mm:ss").Replace("-", "").Replace(":", "").Replace(" ", "");
                            impo.SerialNum = DocEntry;
                            #endregion
                            #region 对方账号:Col-B
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccont = BaseCode;
                            #endregion
                            #region 摘要:Col-H
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.AbstractContent = BaseCode;
                            #endregion
                            //EXCEL中的回单个性化信息 充当备注
                            #region 回单个性化信息:Col-J 
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Remarks = BaseCode;
                            #endregion
                            #region 币种
                            impo.Currency = entity.Currency;
                            #endregion

                            #endregion
                        }
                        #endregion
                        #region 工商银行---人民币---思捷
                        if ((accountCode == "100205" && InvCompany == "29") //工商人民币--- 思捷
                            )
                        {
                            #region 2021年6月16日 刘睿 找到第一行是日期的 再解析
                            //前两行不解析，直接跳过
                            //if (row.RowIndex < 5) continue;
                            var StartCell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var StartCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, StartCell);
                            if (StartCode == "日期")
                            {
                                flag = true;
                                continue;
                            }
                            if (!flag && row.RowIndex > wsheet.Descendants<Row>().Count())
                            {
                                throw new Exception("没有【日期】列");
                            }
                            if (!flag)
                            {
                                continue;
                            }
                            #endregion
                            #region 解析列数据
                            var impo = entity.BankAccountLines.New();
                            impo.LineNum = entity.BankAccountLines.Count();
                            var rowNum = row.RowIndex.InnerText;
                            #region 交易日期:Col-A
                            var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            DateTime BusDate;
                            try
                            {
                                BusDate = Convert.ToDateTime(BaseCode);
                            }
                            catch (Exception)
                            {
                                throw new Exception("【交易日期格式不对】要求Excel中日期格式如：2020-06-01 14:11:06！行号：" + rowNum);
                            }
                            impo.BusinessDate = BusDate;
                            #endregion
                            #region 流水号
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            String DocEntry = Convert.ToDateTime(BaseCode).ToString("yyyy-MM-dd hh:mm:ss").Replace("-", "").Replace(":", "").Replace(" ", "");
                            impo.SerialNum = DocEntry;
                            #endregion
                            #region 对方账号:Col-E
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "E" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.OtherAccont = BaseCode;
                            #endregion

                            #region 对方户名:Col-F
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccontName = BaseCode;
                            #endregion

                            #region 借方金额:Col-H
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Debit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 贷方金额:Col-I
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Credit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 余额:Col-J
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Balance = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 摘要:Col-G
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.AbstractContent = BaseCode;
                            #endregion
                            #region 币种
                            impo.Currency = entity.Currency;
                            #endregion

                            #endregion
                        }
                        #endregion
                        #region 工行（人民币）(100201) 嘉恒翔
                        if (accountCode == "100201" && InvCompany == "30" && InvCompany != "114" && InvCompany != "127")
                        {
                            #region 2021年6月16日 刘睿 找到第一行是日期的 再解析
                            //前两行不解析，直接跳过
                            //if (row.RowIndex < 3) continue;
                            var StartCell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var StartCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, StartCell);
                            if (StartCode == "日期")
                            {
                                flag = true;
                                continue;
                            }
                            if (!flag && row.RowIndex > wsheet.Descendants<Row>().Count())
                            {
                                throw new Exception("没有【日期】列");
                            }
                            if (!flag)
                            {
                                continue;
                            }
                            #endregion
                            
                            #region 解析列数据
                            var impo = entity.BankAccountLines.New();
                            impo.LineNum = entity.BankAccountLines.Count();
                            var rowNum = row.RowIndex.InnerText;
                            #region 交易日期:Col-A
                            var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            DateTime BusDate;
                            try
                            {
                                BusDate = Convert.ToDateTime(BaseCode);
                            }
                            catch (Exception)
                            {
                                throw new Exception("【交易日期格式不对】要求Excel中日期格式如：2020-06-01 14:11:06！行号：" + rowNum);
                            }
                            impo.BusinessDate = BusDate;
                            #endregion
                            #region 流水号
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易日期】不能为空！行号：" + rowNum);
                            }
                            String DocEntry = Convert.ToDateTime(BaseCode).ToString("yyyy-MM-dd hh:mm:ss").Replace("-", "").Replace(":", "").Replace(" ", "");
                            impo.SerialNum = DocEntry;
                            #endregion

                            #region 对方户名:Col-E
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "E" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.OtherAccontName = BaseCode;
                            #endregion

                            #region 对方账号:Col-F
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.OtherAccont = BaseCode;
                            #endregion

                            #region 摘要:Col-G
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.AbstractContent = BaseCode;
                            #endregion

                            #region 借方金额:Col-H
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Debit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 贷方金额:Col-I
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Credit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            #region 余额:Col-J
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                            impo.Balance = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion
                            
                            //EXCEL用途
                            //#region 备注:Col-D
                            //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "D" + row.RowIndex).FirstOrDefault();
                            //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            //impo.Remarks = BaseCode;
                            //#endregion
                            #region 币种
                            impo.Currency = entity.Currency;
                            #endregion

                            

                            

                            #endregion
                        }
                        #endregion

                        #region 浙商银行  海翔 - 人民币、美元、欧元
                        if ((accountCode == "100215" && InvCompany == "9") //海翔 浙商银行（人民币）(100215)
                            || (accountCode == "100216" && InvCompany == "9") //海翔 浙商银行（美元）(100216)
                            || (accountCode == "100217" && InvCompany == "9") //海翔 浙商银行（欧元）(100217)
                            )
                        {
                            //前五行不解析，直接跳过
                            if (row.RowIndex < 2) continue;
                            #region 解析列数据
                            var impo = entity.BankAccountLines.New();
                            impo.LineNum = entity.BankAccountLines.Count();
                            var rowNum = row.RowIndex.InnerText;
                            #region 流水号:Col-A
                            var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.SerialNum = BaseCode;
                            #endregion
                            #region 交易日期:Col-B
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            if (string.IsNullOrEmpty(BaseCode))
                            {
                                throw new Exception("【交易时间】不能为空！行号：" + rowNum);
                            }
                            try
                            {
                                impo.BusinessDate = Convert.ToDateTime(BaseCode);
                            }
                            catch (Exception)
                            {
                                throw new Exception("【交易日期格式不对】要求Excel中日期格式如：2024-05-31 16:22！行号：" + rowNum);
                            }

                            #region 摘要:Col-C
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.AbstractContent = BaseCode;
                            #endregion

                            #endregion
                            #region 借方发生金额(元):Col-F
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Debit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion

                            #region 贷方发生金额(元):Col-G
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Credit = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion

                            #region 交易后余额(元):Col-H
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Balance = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                            #endregion

                            #region 对方户名:Col-I
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.OtherAccontName = BaseCode;
                            #endregion

                            #region 对方账号:Col-J
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.OtherAccont = BaseCode;
                            #endregion

                            #region 用途/附言:Col-L
                            ocell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                            BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                            impo.Remarks = BaseCode;
                            #endregion

                            #region 币种
                            impo.Currency = entity.Currency;
                            #endregion

                            #endregion
                        }
                        #endregion
                    }
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message.ToString());
                }

                #endregion
            }
            #endregion

            #region 存储
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "InvCompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.InvCompanyId;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "AccountCode";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.AccountCode;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CompanyId;
            var resultSearch = parser.Search<BankAccount>(cri);
            if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
            var YMMatch = resultSearch.BusinessObjects.Where(a => a.CreateDate.Year == entity.CreateDate.Year && a.CreateDate.Month == entity.CreateDate.Month);
            if (YMMatch.Count() > 0) throw new Exception("EXCEL的数据已导入系统中，无需重复导入");
            Logger.Writer("导入信息");
            Logger.Writer(Newtonsoft.Json.JsonConvert.SerializeObject(entity));
            var json = Newtonsoft.Json.JsonConvert.SerializeObject(entity);
            Logger.Writer("json   " + json);
            var ediurl = ConfigurationManager.AppSettings["EDI-U8"];
            var resultJson = MagicBox.Common.WebApi.WebApiMethod.PostMethod(ediurl + "/api/BankAccount/CreateBankAccount", json, "application/json", true);
            var res = Newtonsoft.Json.JsonConvert.DeserializeObject<WebApiResponse>(resultJson);
            if (res.RecordCount != 1)
            {
                throw new Exception(res.data.ToString());
            }
            entity.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
            entity.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
            var result = parser.Save<BankAccount>(entity);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

            #endregion
            return entity;
        }

        #endregion

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(BankAccount bankAccount, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var result = Save(bankAccount, currentUserId, parser);
                if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = bankAccount
                };
            }
            catch (Exception ex)
            {

                throw ex;
            }

        }
    }
}
