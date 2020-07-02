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

        /// <summary>
        /// EXCEL导入保存
        /// </summary>
        /// <returns></returns>
        //public async Task<WebApiResponse> ImportEXCEL()
        //{
        //    #region check
        //    // Check if the request contains multipart/form-data.
        //    if (Request.Content.IsMimeMultipartContent() == false)
        //    {
        //        throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
        //    }
        //    #endregion
        //    //文件存放的地址
        //    string filePath = ConfigurationManager.AppSettings["files"].ToString();
        //    filePath = HttpContext.Current.Request.PhysicalApplicationPath + filePath;
        //    var provider = new MyStreamProvider(filePath);
        //    try
        //    {
        //        // Read the form data and return an async task.
        //        await Request.Content.ReadAsMultipartAsync(provider);

        //        var uploadFiles = new List<uploadFile>();

        //        // This illustrates how to get the file names for uploaded files.
        //        for (int i = 0; i < provider.FileData.Count; i++)
        //        {
        //            var file = new MyMultipartFileData(provider.FileData[i].Headers, provider.FileData[i].LocalFileName);
        //            string fileName = file.LocalFileName;

        //            var fileInfo = new FileInfo(file.LocalFileName);
        //            var varPath = urlconvertor(fileInfo.FullName);
        //            uploadFiles.Add(new uploadFile
        //            {
        //                filePath = varPath,//fileInfo.FullName,
        //                fileSize = fileInfo.Length,
        //                rawFileName = file.OldFileName,
        //                newFileName = fileInfo.Name
        //            });
        //            var manager = new BankAccountManager();
        //            var list = manager.ParserExcelData(fileInfo.FullName, CurrentUserId);// new List<AttendanceRecord>();// manager.GetFullUserInfo(fileInfo.FullName);
        //            return new WebApiResponse()
        //            {
        //                RecordCount = 1,
        //                data = list
        //            };

        //        }
        //        return new WebApiResponse()
        //        {
        //            RecordCount = 0,
        //            data = null
        //        };
        //    }
        //    catch (Exception e)
        //    {
        //        //throw new MyHttpException(e);
        //        return new WebApiResponse()
        //        {
        //            RecordCount = 0,
        //            data = e.Message
        //        };
        //    }
        //}

        #region 解析Excel
        /// <summary>
        /// 解析Excel
        /// </summary>
        /// <param name="strFileName"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public List<BankAccountLine> ParserExcelData(String strFileName, int CurrentUserId,BankAccount entity)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            var _tab = new List<BankAccountLine>();
            var user = UserManager.GetUser(CurrentUserId);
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
                        //前五行不解析，直接跳过
                        if (row.RowIndex <= 5) continue;
                        #region 解析列数据
                        var impo = new BankAccountLine();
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
                        DateTime _ARDate;
                        try
                        {
                            var month = BaseCode.Remove(0, 4);
                            month = month.Remove(2,2);
                            var BusDate = BaseCode.Remove(4, 4)+"-"+ month + "-"+BaseCode.Remove(0,6);
                            _ARDate = Convert.ToDateTime(BusDate);
                        }
                        catch (Exception)
                        {
                            throw new Exception("【交易日期格式不对】要求Excel中日期格式如：20200601！行号：" + rowNum);
                        }
                        impo.BusinessDate = _ARDate;
                        #endregion
                        #region 交易时间:Col-D
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "D" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);

                        impo.BusinessTime = BaseCode;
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

                        _tab.Add(impo);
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
            parser.BeginTransaction();
            try
            {
                var num = 0;
                foreach (var item in _tab)
                {
                    
                    item.DocEntry = entity.DocEntry;
                    item.LineNum = num++;
                    var retinfo = parser.Save<BankAccountLine>(item);
                    if (!retinfo.ResultFlag)
                    {
                        throw new Exception("异常:" + retinfo.ResultMessage.ToString());
                    }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("存储数据时发生异常," + ex.Message.ToString());
            }
            #endregion
            return _tab;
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
