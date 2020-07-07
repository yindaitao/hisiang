using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    public class ReportViewerManager : DocumentData<Report>
    {
        /// <summary>
        /// 
        /// </summary>
        /// <param name="menuId"></param>
        /// <param name="report"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(string menuId, Report report, int CurrentUserId, string Organization)
        {
            var parser = new BusinessObjectParser();

            try
            {
                #region 关于主表截取参数 和 字表(para)录入参数统一的处理
                //先把所有的参数都删掉 以后所有的修改都改为新增
                parser.BeginTransaction();
                parser.ExecuteScalar("DELETE FROM ReportParameter WHERE DocEntry = " + report.DocEntry);
                //提取参数 保证SQL里的参数跟para表中一致      因为后期可能修改一些查询参数 导致主表跟字表对不上
                var parameters = ExtractQueryParameters(report.ReportContent);
                var tempListPara = new List<ReportParameter>();
                //SQL对应para 只增加 不删除
                foreach (var para in parameters)
                {
                    //根据当前用户设置 不存在para表中
                    if (para.PlainData == "{CurrentUserId}")
                    {
                        break;
                    }
                    if (para.PlainData == "{BranchId}")
                    {
                        break;
                    }
                    if (para.PlainData == "{Organization}")
                    {
                        break;
                    }
                    //SQL中有的参数 在para表中是否有 没有就初始化一条 有的不处理
                    bool isExist = false;
                    var tempPara = new ReportParameter();
                    foreach (var line in report.ReportParameters)
                    {
                        //存在相应的数据 暂存当前
                        if (para.PlainData == line.PlainData)
                        {
                            //tempPara = line;
                            isExist = true;
                        }
                    }

                    if (isExist)//存在 不处理
                    {
                        //tempListPara.Add(tempPara);
                    }
                    else//不存在 在para里面加上一条默认数据的
                    {
                        tempPara.LineNum = tempListPara.Count;
                        tempPara.VisibleOrder = tempPara.LineNum;
                        tempPara.PlainData = para.PlainData;
                        tempPara.UIStatus = MagicBoxEnumerator.emUIStatus.New;
                        tempListPara.Add(tempPara);
                    }

                }

                //para对应SQL 只删除 不增加
                //para对应SQL 只删除 不增加
                foreach (var line in report.ReportParameters)
                {
                    //SQL中有的参数 在para表中是否有 没有就删除 有不作处理
                    bool isExist = false;
                    foreach (var para in parameters)
                    {
                        //存在相应的数据 不处理
                        if (line.PlainData == para.PlainData)
                        {
                            isExist = true;
                        }
                    }
                    //if (!isExist)//SQL中没有 para表里有 删除para表中数据
                    //{
                    //    report.ReportParameters.Remove(line);
                    //    //line.UIStatus = MagicBoxEnumerator.emUIStatus.Delete;
                    //}
                    if (isExist)//SQL中有 para表里有 塞给tempListPara
                    {
                        ReportParameter tempModel = new ReportParameter();
                        tempModel.Canceled = line.Canceled;
                        tempModel.ChooseType = line.ChooseType;
                        tempModel.Closed = line.Closed;
                        tempModel.DocEntry = line.DocEntry;
                        tempModel.LineStatus = line.LineStatus;
                        tempModel.ObjectType = line.ObjectType;
                        tempModel.ParameterType = line.ParameterType;
                        tempModel.PlainData = line.PlainData;
                        tempModel.Remarks = line.Remarks;
                        tempModel.SelectFieldName = line.SelectFieldName;
                        tempModel.SelectValue = line.SelectValue;
                        tempModel.Version = line.Version;
                        tempModel.VisibleOrder = line.VisibleOrder;
                        tempListPara.Add(tempModel);
                    }
                }
                for (int i = 0; i < tempListPara.Count; i++)
                {
                    (tempListPara[i] as IBusinessObjectStatus).Status = emBusinessObjectStatus.New;
                    tempListPara[i].LineNum = i + 1;
                }
               (report.ReportParameters as IList<MagicBox.Models.ReportParameter>).Clear();
                foreach (var item in tempListPara)
                {
                    report.ReportParameters.Add(item);
                }
                //report.ReportParameters = tempListPara;
                ////把新增加的添加到字表中
                //foreach (var para in tempListPara)
                //{
                //    para.LineNum = report.ReportParameters.Count + 1;
                //    report.ReportParameters.Add(para);
                //}
                #endregion

                var status = (report as IBusinessObjectStatus).Status;
                var resultReport = parser.Save<IReport>(report);
                if (resultReport.ResultFlag == false) throw new Exception(resultReport.ResultMessage);
                #region menu
                if (status != emBusinessObjectStatus.Original)
                {
                    IMenu menu = null;
                    if (status == emBusinessObjectStatus.New)
                    {
                        #region create menu
                        menu = new Menu();
                        menu.Code = Guid.NewGuid().ToString();
                        menu.Name = report.ReportName;
                        menu.Parent = menuId;
                        menu.MenuType = MagicBoxEnumerator.emMenuType.User;
                        menu.MenuDataType = MagicBoxEnumerator.emMenuDataType.Report;
                        menu.MenuDataCode = report.DocEntry.ToString();
                        #endregion
                    }
                    if (status == emBusinessObjectStatus.Update)
                    {
                        #region MyRegion
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.PropertyName = "MenuDataCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = report.DocEntry.ToString();
                        var MenuSearchResult = parser.Search<IMenu>(cri);
                        if (MenuSearchResult.ResultFlag == false) throw new Exception(MenuSearchResult.ResultMessage);
                        #endregion
                        menu = MenuSearchResult.BusinessObjects.FirstOrDefault();
                        menu.Name = report.ReportName;
                    }
                    menu.CompanyId = UserManager.GetUser(CurrentUserId).CompanyId;
                    var resultMenu = parser.Save<IMenu>(menu);
                    if (resultMenu.ResultFlag == false) throw new Exception(resultMenu.ResultMessage);

                }
                #endregion

                parser.EndTransaction(Database.TransactionOptions.Commit);
                //var uiEntity = Adapter.DIModeltoUIModel<UIReport, Report>(diEntity, DIToUI);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = report
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 获取报表菜单
        /// </summary>
        /// <returns></returns>
        public IList<MenuManager.TreeMenu> GetTreeMenu(int currentUserId)
        {
            var manager = new MenuManager();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.BracketOpenNum = 1;
            con.FieldName = "MenuDataType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "C";
            con.Relationship = Relationship.OR;
            con = cri.Conditions.New();
            con.FieldName = "MenuDataType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "R";
            con.BracketCloseNum = 1;

            var result = manager.GetTreeMenu(null, "-1", cri.Conditions);

            #region 检查报表是否有权限
            var response = this.GetRecordsForCompany(new Criteria(), currentUserId);
            if (response.RecordCount < 0) throw new Exception(response.data.ToString());
            var reports = response.data as IList<Report>;
            CheckReportAuth(result, reports);
            #endregion

            return result;
        }

        /// <summary>
        /// 检查报表是否有权限
        /// </summary>
        /// <param name="result"></param>
        /// <param name="reports"></param>
        public void CheckReportAuth(IList<MenuManager.TreeMenu> result, IList<Report> reports)
        {
            for (var i = 0; i < result.Count; i++)
            {
                var item = result[i];
                if (item.MenuDataType == MagicBoxEnumerator.emMenuDataType.Report)
                {
                    var menu = reports.Where(key => key.DocEntry.ToString() == item.MenuDataCode).FirstOrDefault();
                    if (menu == null)
                    {
                        result.Remove(item);
                        i--;
                    }
                }
                if (item.MenuDataType == MagicBoxEnumerator.emMenuDataType.Collection)
                    CheckReportAuth(item.children, reports);
            }

        }

        #region private methods
        /// <summary>
        /// 获取报表内容
        /// </summary>
        /// <param name="ReportId"></param>
        /// <returns></returns>
        private IReport GetReportObject(int ReportId)
        {
            IReport report = null;
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = ReportId;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IReport>(cri);
            if (result.ResultFlag)
            {
                if (result.BusinessObjects.Count <= 0) throw new Exception("此报表不存在，请联系系统管理员！");
                report = result.BusinessObjects.FirstOrDefault();
            }
            else
            {
                throw new Exception("获取报表内容时错误：" + result.ResultMessage);
            }
            return report;
        }

        /// <summary>
        /// 提取SQL语句中的参数
        /// </summary>
        /// <param name="QueryString"></param>
        /// <returns></returns>
        private IList<QueryParameter> ExtractQueryParameters(string QueryString)
        {
            IList<QueryParameter> parameters = new List<QueryParameter>();
            var regex = new Regex(@"(\{[^/}]*\})", RegexOptions.Multiline);
            var list = regex.Matches(QueryString);
            if (list.Count > 0)
            {
                foreach (var str in list)
                {
                    if (parameters.Where(key => key.PlainData == str.ToString()).Count() <= 0)
                    {
                        var par = new QueryParameter();
                        par.PlainData = str.ToString();
                        //查询参数是“{CurrentUserId}”表示，取当前登陆的用户,当前用户的参数不需要显示在查询窗体上
                        if (par.PlainData == "{CurrentUserId}") continue;
                        //当前用户的组织机构
                        if (par.PlainData == "{BranchId}") continue;
                        //公司
                        if (par.PlainData == "{Organization}") continue;
                        //参数字符串
                        var tempString = str.ToString().Substring(1, str.ToString().Length - 2);
                        //参数描述
                        par.Description = tempString.ToString();
                        parameters.Add(par);
                    }
                }
            }
            return parameters;
        }
        #endregion

        /// <summary>
        /// 获取报表参数
        /// </summary>
        /// <param name="ReportId"></param>
        /// <returns></returns>
        public WebApiResponse GetReportParameters(int ReportId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = ReportId;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IReportParameter>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            foreach (var rp in result.BusinessObjects)
            {
                if (rp.ParameterType == MagicBoxEnumerator.emParameterType.Reference)
                {
                    rp.SelectValue = null;
                }
                if (rp.ParameterType == MagicBoxEnumerator.emParameterType.AnyValue)
                {
                    if (rp.SelectValue != null && rp.SelectValue.StartsWith("T-SQL:"))
                    {
                        var sql = rp.SelectValue.Substring(6);
                        var sqlValue = parser.ExecuteScalar(sql);
                        if (sqlValue != null) rp.SelectValue = sqlValue.ToString();
                    }
                }
                if (rp.ParameterType == MagicBoxEnumerator.emParameterType.Datatime)
                {
                    if (rp.SelectValue != null && rp.SelectValue.StartsWith("T-SQL:"))
                    {
                        var sql = rp.SelectValue.Substring(6);
                        var sqlValue = parser.ExecuteScalar(sql);
                        if (sqlValue != null) rp.SelectValue = sqlValue.ToString();
                    }
                }
            }
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };

        }

        /// <summary>
        /// null处理
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        private string NullHandling(object value)
        {
            string result = "";
            if (value != null)
                result = value.ToString();
            return result;
        }

        /// <summary>
        /// 获取报表数据
        /// </summary>
        /// <param name="SQL">报表内容（SQL语句）</param>
        /// <param name="ParameterList">参数列表</param>
        /// <param name="CurrentUserId">当前用户</param>
        /// <param name="DisplayCount">显示多少条</param>
        /// <param name="CurrentPage">显示第几页</param>
        /// <param name="BranchId">分支机构/分属编码</param>
        /// <returns></returns>
        private DataTable ReportData(string SQL, IList<QueryParameter> ParameterList, int CurrentUserId, string BranchId = null, string Organization = null)
        {
            if (ParameterList != null)
            {
                foreach (var parameter in ParameterList)
                {
                    var value = string.Empty;
                    if (parameter.ChooseType == MagicBoxEnumerator.emChooseType.Multiple)
                    {
                        if (parameter.ParameterValue != null)
                        {
                            foreach (var pv in parameter.ParameterValue.ToString().Split(','))
                            {
                                if (string.IsNullOrEmpty(pv)) continue;
                                value += "'" + pv + "',";
                            }
                        }
                        if (string.IsNullOrEmpty(value) == false)
                        {
                            value = value.Substring(0, value.Length - 1);
                        }
                        value = NullHandling(value);
                        //获取最后一个参数
                        var lastIndex = SQL.LastIndexOf(parameter.PlainData);
                        //获取最后一个参数前的所有字符串
                        var startStr = SQL.Substring(0, lastIndex);
                        //获取最后一个参数后的所有字符串
                        var endStr = SQL.Substring(lastIndex + parameter.PlainData.Length);
                        if (string.IsNullOrEmpty(value) == false)
                        {
                            SQL = startStr + "'no'" + endStr;
                        }
                        else
                        {
                            value = "''";
                        }
                        SQL = SQL.Replace(parameter.PlainData, value);
                    }
                    else
                    {
                        value = NullHandling(parameter.ParameterValue);
                        SQL = SQL.Replace(parameter.PlainData, value);
                    }
                }
            }
            //替换当前用户的查询参数
            SQL = SQL.Replace("{CurrentUserId}", CurrentUserId.ToString());
            //替换当前用户的分支查询参数
            if (CurrentUserId > 1)
            {
                SQL = SQL.Replace("{BranchId}", BranchId);
                SQL = SQL.Replace("{Organization}", Organization);
            }
            else
            {
                //超级用户 不分组织架构
                SQL = SQL.Replace("{BranchId}", "%%");
                SQL = SQL.Replace("{Organization}", "%%");

            }


            var db = MagicBox.Database.DatabaseFactory.CreateDatabase();
            var table = db.ExecuteDataTable(SQL);
            return table;
        }

        /// <summary>
        /// 执行报表
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        public ReportResult ReportRunning(WebApiRequest request, int CurrentUserId, string Organization = null)
        {
            try
            {
                //把JSON字符串转换成报表参数
                var reportParameter = JsonConvert.DeserializeObject<ReportSetting>(request.Parameter.ToString());
                //获取报表内容
                var report = GetReportObject(reportParameter.ReportId);
                if (report.ReportContent == null) return null;
                //分支
                var branchId = UserManager.GetUser(CurrentUserId).CompanyId;
                //获取报表数据
                var table = ReportData(report.ReportContent, reportParameter.ReportParameters, CurrentUserId, branchId, Organization);

                return ConvertToReportResult(table, request);
            }
            catch (Exception ex)
            {

                throw ex;
            }
        }

        /// <summary>
        /// 数据下载
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public MemoryStream DownLoad(WebApiRequest request, int CurrentUserId, string Organization = null)
        {
            try
            {
                //把JSON字符串转换成报表参数
                var reportParameter = JsonConvert.DeserializeObject<ReportSetting>(request.Parameter.ToString());

                //报表内容
                var report = GetReportObject(reportParameter.ReportId);
                if (report.ReportContent == null) return null;
                //分支
                var branchId = UserManager.GetUser(CurrentUserId).CompanyId;
                //数据
                var table = ReportData(report.ReportContent, reportParameter.ReportParameters, CurrentUserId, branchId, Organization);
                MemoryStream stream = null;
                if (string.IsNullOrEmpty(report.TemplateFilePath))
                {
                    //生成Excel
                    stream = MagicBox.Common.Export.Excel.ExportToStream(table);
                }
                else
                {
                    var filePath = urlconvertor(report.TemplateFilePath);
                    var fi = new FileInfo(filePath);

                    var tempPath = AppDomain.CurrentDomain.BaseDirectory + "InternetCache";
                    if (Directory.Exists(tempPath) == false) Directory.CreateDirectory(tempPath);
                    var newFile = tempPath + "\\tempFile" + Guid.NewGuid().ToString("N") + fi.Extension;
                    File.Copy(filePath, newFile);

                    //按模板格式导出
                    using (var excelDoc = SpreadsheetDocument.Open(newFile, true))
                    {
                        #region 文本类型
                        // Get the SharedStringTablePart. If it does not exist, create a new one.
                        SharedStringTablePart shareStringPart;
                        if (excelDoc.WorkbookPart.GetPartsOfType<SharedStringTablePart>().Count() > 0)
                        {
                            shareStringPart = excelDoc.WorkbookPart.GetPartsOfType<SharedStringTablePart>().First();
                        }
                        else
                        {
                            shareStringPart = excelDoc.WorkbookPart.AddNewPart<SharedStringTablePart>();
                        }
                        #endregion

                        var sheets = excelDoc.WorkbookPart.Workbook.Descendants<Sheet>().ToList();
                        UInt32 rowIndex = 1;
                        foreach (var sheet in sheets)
                        {
                            var cols = new Dictionary<string, string>();
                            var wsp = (WorksheetPart)excelDoc.WorkbookPart.GetPartById(sheet.Id);
                            var wsheet = wsp.Worksheet;
                            var sheetData = wsheet.GetFirstChild<SheetData>();

                            #region 判断标题行是第几行
                            foreach (var row in wsheet.Descendants<Row>())
                            {
                                rowIndex = row.RowIndex;
                                int colIndex = 1;
                                foreach (DataColumn col in table.Columns)
                                {
                                    var colName = IntToMoreChar(colIndex);
                                    var cell = row.Descendants<Cell>().Where(c => c.CellReference == colName + row.RowIndex).FirstOrDefault();
                                    var cellValue = GetCellValue(excelDoc.WorkbookPart, cell);
                                    if (col.ColumnName != cellValue) continue;
                                    cols.Add(colName, cellValue);
                                    colIndex++;
                                }
                                if (cols.ContainsValue(null) == false && cols.Count == table.Columns.Count) break;
                            }
                            #endregion
                            foreach (DataRow row in table.Rows)
                            {
                                var newrow = new Row() { RowIndex = (UInt32)rowIndex + 1 };
                                sheetData.AppendChild(newrow);

                                foreach (var col in cols)
                                {
                                    var cell = new Cell();
                                    var value = row[col.Value];
                                    if (value != null)
                                    {
                                        if (table.Columns[col.Value].DataType == typeof(decimal) || table.Columns[col.Value].DataType == typeof(DateTime))
                                        {
                                            SetCellValue(cell, value);
                                        }
                                        else
                                        {
                                            SetCellValue(cell, value, shareStringPart);
                                        }
                                    }
                                    newrow.AppendChild(cell);
                                }
                                rowIndex++;
                            }
                        }
                        excelDoc.WorkbookPart.Workbook.Save();
                        excelDoc.Close();
                    }

                    //把压缩好的文件转换到内存流中
                    byte[] data = File.ReadAllBytes(newFile);
                    stream = new MemoryStream(data);

                    File.Delete(newFile);
                }
                return stream;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        #region excel
        private string urlconvertor(string imagesurl1)
        {
            string tmpRootDir = System.Web.HttpContext.Current.Server.MapPath(System.Web.HttpContext.Current.Request.ApplicationPath.ToString());//获取程序根目录
            string imagesurl2 = tmpRootDir + imagesurl1; //转换成相对路径
            imagesurl2 = imagesurl2.Replace(@"/", @"\");
            return imagesurl2;
        }

        private int MoreCharToInt(string value)
        {
            int rtn = 0;
            int powIndex = 0;

            for (int i = value.Length - 1; i >= 0; i--)
            {
                int tmpInt = value[i];
                tmpInt -= 64;

                rtn += (int)Math.Pow(26, powIndex) * tmpInt;
                powIndex++;
            }

            return rtn;
        }

        private string IntToMoreChar(int value)
        {
            string rtn = string.Empty;
            List<int> iList = new List<int>();

            //To single Int
            while (value / 26 != 0 || value % 26 != 0)
            {
                iList.Add(value % 26);
                value /= 26;
            }

            //Change 0 To 26
            for (int j = 0; j < iList.Count - 1; j++)
            {
                if (iList[j] == 0)
                {
                    iList[j + 1] -= 1;
                    iList[j] = 26;
                }
            }

            //Remove 0 at last
            if (iList[iList.Count - 1] == 0)
            {
                iList.Remove(iList[iList.Count - 1]);
            }

            //To String
            for (int j = iList.Count - 1; j >= 0; j--)
            {
                char c = (char)(iList[j] + 64);
                rtn += c.ToString();
            }

            return rtn;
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
            string value = theCell.InnerText;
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


        // Given text and a SharedStringTablePart, creates a SharedStringItem with the specified text 
        // and inserts it into the SharedStringTablePart. If the item already exists, returns its index.
        private static int InsertSharedStringItem(string text, SharedStringTablePart shareStringPart)
        {
            // If the part does not contain a SharedStringTable, create one.
            if (shareStringPart.SharedStringTable == null)
            {
                shareStringPart.SharedStringTable = new SharedStringTable();
            }

            int i = 0;

            // Iterate through all the items in the SharedStringTable. If the text already exists, return its index.
            foreach (SharedStringItem item in shareStringPart.SharedStringTable.Elements<SharedStringItem>())
            {
                if (item.InnerText == text)
                {
                    return i;
                }

                i++;
            }

            // The text does not exist in the part. Create the SharedStringItem and return its index.
            shareStringPart.SharedStringTable.AppendChild(new SharedStringItem(new DocumentFormat.OpenXml.Spreadsheet.Text(text)));
            shareStringPart.SharedStringTable.Save();

            return i;
        }

        /// <summary>
        /// 获取单元格的值
        /// </summary>
        /// <param name="wbPart"></param>
        /// <param name="theCell"></param>
        /// <returns></returns>
        internal static void SetCellValue(Cell theCell, object value, SharedStringTablePart shareStringPart = null)
        {
            if (value == null) return;
            if (shareStringPart != null)
            {
                var index = InsertSharedStringItem(value.ToString(), shareStringPart);
                theCell.CellValue = new CellValue(index.ToString());
                theCell.DataType = new DocumentFormat.OpenXml.EnumValue<CellValues>(CellValues.SharedString);
            }
            else
            {
                theCell.CellValue = new CellValue(value.ToString());
            }
        }

        #endregion

        /// <summary>
        /// 根据报表参数 展示可选择表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public ReportResult GetReportParameterSelectTable(WebApiRequest request, int? CurrentUserId, string BranchId, string Organization, bool isSingle)
        {
            try
            {
                //把报表msgbox中的查询条件取出来
                string para = request.Parameter.ToString();
                int inx1 = para.IndexOf('《');
                int inx2 = para.LastIndexOf('》');
                string sqlPara = para.Substring(inx1 + 1, inx2 - inx1 - 1);
                request.Parameter = para.Remove(inx1 - 1, inx2 - inx1 + 3);
                IReport report = ((List<Report>)GetRecords(request).data).FirstOrDefault();
                if (report.ReportParameters.Count() <= 0)
                {
                    throw new Exception("报表参数有误");
                }
                string[] arrPara = { "1", "1" };
                if (sqlPara.Length > 0)
                {
                    arrPara = sqlPara.Split('|');
                }
                //替换当前用户的分支查询参数
                if (CurrentUserId > 1)
                {
                    report.ReportParameters.FirstOrDefault().SelectValue = report.ReportParameters.FirstOrDefault().SelectValue.Replace("{BranchId}", BranchId);
                    report.ReportParameters.FirstOrDefault().SelectValue = report.ReportParameters.FirstOrDefault().SelectValue.Replace("{Organization}", Organization);

                }
                else
                {
                    //超级用户 不分组织架构
                    report.ReportParameters.FirstOrDefault().SelectValue = report.ReportParameters.FirstOrDefault().SelectValue.Replace("{BranchId}", "%%");
                    report.ReportParameters.FirstOrDefault().SelectValue = report.ReportParameters.FirstOrDefault().SelectValue.Replace("{Organization}", "%%");
                }
                StringBuilder strSql = new StringBuilder();

                strSql.Append("SELECT ");
                if (isSingle == false)
                {
                    strSql.Append(" 'N' as Choosed,*");
                }
                else
                {
                    strSql.Append("*");
                }
                strSql.Append(" FROM (" + report.ReportParameters.FirstOrDefault().SelectValue + ") AS aaa");
                strSql.Append(" WHERE 1 = 1 ");
                strSql.Append(" AND " + arrPara[0] + " LIKE  @val ");
                System.Data.SqlClient.SqlParameter[] parameters = { new System.Data.SqlClient.SqlParameter("@val", SqlDbType.NVarChar) };
                parameters[0].Value = "%" + arrPara[1] + "%";
                var db = MagicBox.Database.DatabaseFactory.CreateDatabase();
                DataTable dt = db.ExecuteDataTable(strSql.ToString(), parameters);
                return ConvertToReportResult(dt, request);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        /// <summary>
        /// 
        /// </summary>
        /// <param name="dt"></param>
        /// <param name="request"></param>
        /// <returns></returns>
        public static ReportResult ConvertToReportResult(DataTable dt, WebApiRequest request)
        {
            //组织返回结果
            ReportResult result = new ReportResult();
            result.Type = ResultType.Data;
            result.RecordCount = dt.Rows.Count;
            #region 字段
            var fields = new List<Field>();
            var index = 0;
            foreach (var col in dt.Columns)
            {
                var field = new Field();
                field.Name = col.ToString();
                field.index = index;
                field.issum = false;
                field.IsEdit = false;
                fields.Add(field);
                index++;
            }
            result.fields = fields;
            #endregion
            #region 设置显示多少数据
            if (request.rowsPerPage != null)
            {
                var first = ((request.pageIndex - 1) * request.rowsPerPage).Value;
                var last = (request.pageIndex * request.rowsPerPage).Value;
                if (last >= dt.Rows.Count)
                    last = dt.Rows.Count;
                var newTable = dt.Clone();

                for (var i = first; i < last; i++)
                {
                    newTable.Rows.Add(dt.Rows[i].ItemArray);
                }
                result.data = newTable;
            }
            else
            {
                result.data = dt;
            }
            #endregion
            return result;
        }
    }
}
