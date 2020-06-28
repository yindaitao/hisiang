using MagicBox.Core;
using System;
using System.Linq;
using MagicBox.Models;
using MagicBox.Common.WebApi;
using System.IO;
using Newtonsoft.Json;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using System.Collections.Generic;
using System.Data;

namespace MagicBox.BusinessLogic
{
    public abstract class DocumentData<IDI> : ObjectSearch<IDI>
        where IDI : IBusinessObjectBase, new()
    {

        /// <summary>
        /// 获取对象的最大单据号
        /// </summary>
        /// <returns></returns>
        public int GetMaxDocEntry()
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ObjectCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ((new IDI()) as IField).ObjectType;
                var result = parser.Search<IBusinessObject>(cri);
                if (result.ResultFlag == false)
                {
                    throw (new Exception(result.ResultMessage));
                }

                var obj = result.BusinessObjects.FirstOrDefault();
                int? autoKey = -1;
                if (obj != null)
                    autoKey = obj.AutoKey;
                return (int)autoKey;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        public delegate string ApproveContentDelegate(IDI Entity);

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(IDI Entity, int currentUserId, ApproveContentDelegate ac,string ref1)
        {
            var parser = new BusinessObjectParser();
            var content = ac(Entity);
            try
            {
                parser.BeginTransaction();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "BusinessOrderNo";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = (Entity as IDocument).DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Canceled";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                var result = parser.Search<MagicBox.Models.IApprovalNote>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                foreach (var an in result.BusinessObjects)
                {
                    an.RequestContent = content;
                    an.ref1 = ref1;
                    var anSaveResult = parser.Save<IApprovalNote>(an);
                    if (anSaveResult.ResultFlag == false) throw new Exception(anSaveResult.ResultMessage);
                }
                var saveResult = base.Save(Entity, currentUserId);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return saveResult;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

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
                var reportParameter = JsonConvert.DeserializeObject<ExportColumns>(request.Parameter.ToString());
                var cri = new Criteria();
                //数据
                var parser = new BusinessObjectParser();
                var ret = parser.Search<IDI>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("异常:" + ret.ResultMessage.ToString());
                }
                MemoryStream stream = null;
                //if (string.IsNullOrEmpty(report.TemplateFilePath))
                //{
                //    //生成Excel
                //    stream = MagicBox.Common.Export.Excel.ExportToStream(table);
                //}
                //else
                //{
                //    var filePath = urlconvertor(report.TemplateFilePath);
                //    var fi = new FileInfo(filePath);

                //    var tempPath = AppDomain.CurrentDomain.BaseDirectory + "InternetCache";
                //    if (Directory.Exists(tempPath) == false) Directory.CreateDirectory(tempPath);
                //    var newFile = tempPath + "\\tempFile" + Guid.NewGuid().ToString("N") + fi.Extension;
                //    File.Copy(filePath, newFile);

                //    //按模板格式导出
                //    using (var excelDoc = SpreadsheetDocument.Open(newFile, true))
                //    {
                //        #region 文本类型
                //        // Get the SharedStringTablePart. If it does not exist, create a new one.
                //        SharedStringTablePart shareStringPart;
                //        if (excelDoc.WorkbookPart.GetPartsOfType<SharedStringTablePart>().Count() > 0)
                //        {
                //            shareStringPart = excelDoc.WorkbookPart.GetPartsOfType<SharedStringTablePart>().First();
                //        }
                //        else
                //        {
                //            shareStringPart = excelDoc.WorkbookPart.AddNewPart<SharedStringTablePart>();
                //        }
                //        #endregion

                //        var sheets = excelDoc.WorkbookPart.Workbook.Descendants<Sheet>().ToList();
                //        UInt32 rowIndex = 1;
                //        foreach (var sheet in sheets)
                //        {
                //            var cols = new Dictionary<string, string>();
                //            var wsp = (WorksheetPart)excelDoc.WorkbookPart.GetPartById(sheet.Id);
                //            var wsheet = wsp.Worksheet;
                //            var sheetData = wsheet.GetFirstChild<SheetData>();

                //            #region 判断标题行是第几行
                //            foreach (var row in wsheet.Descendants<Row>())
                //            {
                //                rowIndex = row.RowIndex;
                //                int colIndex = 1;
                //                foreach (DataColumn col in table.Columns)
                //                {
                //                    var colName = IntToMoreChar(colIndex);
                //                    var cell = row.Descendants<Cell>().Where(c => c.CellReference == colName + row.RowIndex).FirstOrDefault();
                //                    var cellValue = GetCellValue(excelDoc.WorkbookPart, cell);
                //                    if (col.ColumnName != cellValue) continue;
                //                    cols.Add(colName, cellValue);
                //                    colIndex++;
                //                }
                //                if (cols.ContainsValue(null) == false && cols.Count == table.Columns.Count) break;
                //            }
                //            #endregion
                //            foreach (DataRow row in table.Rows)
                //            {
                //                var newrow = new Row() { RowIndex = (UInt32)rowIndex + 1 };
                //                sheetData.AppendChild(newrow);

                //                foreach (var col in cols)
                //                {
                //                    var cell = new Cell();
                //                    var value = row[col.Value];
                //                    if (value != null)
                //                    {
                //                        if (table.Columns[col.Value].DataType == typeof(decimal) || table.Columns[col.Value].DataType == typeof(DateTime))
                //                        {
                //                            SetCellValue(cell, value);
                //                        }
                //                        else
                //                        {
                //                            SetCellValue(cell, value, shareStringPart);
                //                        }
                //                    }
                //                    newrow.AppendChild(cell);
                //                }
                //                rowIndex++;
                //            }
                //        }
                //        excelDoc.WorkbookPart.Workbook.Save();
                //        excelDoc.Close();
                //    }

                //    //把压缩好的文件转换到内存流中
                //    byte[] data = File.ReadAllBytes(newFile);
                //    stream = new MemoryStream(data);

                //    File.Delete(newFile);
                //}
                return stream;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
    public class ExportColumns
    {
        public string Code { get; set; }
        public string Name { get; set; }
        public string emType { get; set; }
        public string emName { get; set; }
    }
}
