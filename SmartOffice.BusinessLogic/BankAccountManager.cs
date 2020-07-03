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
                    foreach (Row row in wsheet.Descendants<Row>())
                    {
                        var accountCode = MagicBox.Common.ConvertEx.GetEnumValue(entity.AccountCode);
                        #region 宁波银行 - 人民币、美元
                        if (accountCode == "100210"//人民币
                            || accountCode == "100211"//美元
                            || accountCode == "100213"//欧元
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

                            #endregion
                        }
                        #endregion

                        #region 交通银行（人民币）(100201)
                        if (accountCode == "100201"//人民币
                            )
                        {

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
            con.FieldName = "SerialNum";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.BankAccountLines.FirstOrDefault().SerialNum;
            var resultSearch = parser.Search<BankAccountLine>(cri);
            if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
            if (resultSearch.BusinessObjects.Count() > 0) throw new Exception("EXCEL的数据已导入系统中，无需重复导入");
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
