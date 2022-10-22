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
using MagicBox.Models;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using SmartOffice.BusinessLogic.Common.OpenXMl;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    public class EmployeeManager : MasterData<Employee>
    {
        public EmployeeManager()
        {
            ApproveObjectEvent += EmployeeManager_ApproveObjectEvent;
        }

        /// <summary>
        /// 保存事件
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        /// <exception cref="Exception"></exception>
        public WebApiResponse Save(Employee Entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                if (Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    #region 添加员工前先创建员工账号
                    var curUser = UserManager.GetUser(CurrentUserId, parser);
                    var user = new User();
                    user.UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.New;

                    user.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    user.CreateDate = DateTime.Now;
                    user.OrganizationCode = Entity.OrganizationCode;
                    user.Password = MagicBox.Common.MD5.GetValue(InitializeManager.GetInitKeyValue(Entity.CompanyId, "InitPwd", parser));
                    user.UserCode = Entity.Account;
                    if (curUser.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager && curUser.UserType != MagicBox.MagicBoxEnumerator.emUserType.OPManager && curUser.UserType != MagicBox.MagicBoxEnumerator.emUserType.OPUser)
                    {
                        user.CompanyId = curUser.CompanyId;
                    }
                    user.UserType = MagicBox.MagicBoxEnumerator.emUserType.User;
                    user.UserName = Entity.EmployeeName;

                    var rep = parser.Save<IUser>(user);
                    if (rep.ResultFlag == false) throw new Exception(rep.ResultMessage);
                    Entity.UserId = user.UserId;
                    #endregion
                    AddDefaultAuthorization(Entity, CurrentUserId, parser);
                }
                var res = base.Save(Entity, CurrentUserId);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return res;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 员工第一次添加，默认权限一并创建
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        public void AddDefaultAuthorization(Employee entity, int currentUserId, BusinessObjectParser parser = null)
        {
            if (entity == null || string.IsNullOrEmpty(entity.UserId.ToString()))
            {
                return;
            }
            var user = UserManager.GetUser(currentUserId);
            if (parser == null) parser = new BusinessObjectParser();
            try
            {
                #region 删除之前分配的权限
                var criDel = new Criteria();
                var conDel = criDel.Conditions.New();
                conDel.FieldName = "UserId";
                conDel.Operation = emOperateSymbol.EQUAL;
                conDel.ConditionValue = entity.UserId;
                var retSea = parser.Search<Authorization>(criDel);
                if (retSea.ResultFlag)
                {
                    var seaList = retSea.BusinessObjects.ToList();
                    if (seaList != null && seaList.Count > 0)
                    {
                        foreach (var item in seaList)
                        {
                            item.UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.Delete;
                            var retDel = parser.Save(item);
                            if (!retDel.ResultFlag)
                            {
                                throw new Exception("删除权限错误,请联系管理员");
                            }
                        }
                    }
                }
                #endregion

                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.Load;
                var con = cri.Conditions.New();
                con.FieldName = "OrgCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.OrganizationCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                var ret = parser.Search<DepBaseAuthorization>(cri);
                if (ret.ResultFlag)
                {
                    var _Entity = ret.BusinessObjects.FirstOrDefault();
                    if (_Entity != null && !string.IsNullOrEmpty(_Entity.Code.ToString()))
                    {
                        try
                        {
                            parser.BeginTransaction();
                            foreach (var item in _Entity.DepBaseAuthorizationMenus)
                            {
                                Authorization option = new Authorization();
                                option.UniqueId = -1;
                                option.UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.New;
                                option.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.CreatorId = user.UserId;
                                option.CreateDate = DateTime.Now;
                                option.UserId = entity.UserId.Value;
                                option.AuthorizationType = MagicBox.MagicBoxEnumerator.emAuthType.Menu;
                                option.AuthorizationCode = item.MenuCode;
                                option.isVisible = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isNew = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isDelete = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isModify = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isSearch = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isPrint = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isExport = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                option.isImport = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                var retSave = parser.Save<Authorization>(option);
                            }
                            parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                        }
                        catch (Exception ex)
                        {
                            parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                            throw ex;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private void EmployeeManager_ApproveObjectEvent(Employee diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Employee";
                approveNote.BusinessObjectType = "EmployeeViewModel";
                approveNote.BusienssObjectHtml = "Views/Employee/Employee.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOnWorkEmployeeList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.LastOrDefault();
            if (con != null) con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "EmployeeStatus";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = "L";
            con.Relationship = Relationship.AND;
            return base.GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取指定员工
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="iParser"></param>
        /// <returns></returns>
        public static IEmployee GetEmployee(int userId, BusinessObjectParser iParser = null)
        {
            var cri = new Criteria();
            cri.PageIndex = 1;
            cri.RowsPerPage = 1;
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;
            BusinessObjectParser parser = null;
            if (iParser == null)
                parser = new BusinessObjectParser();
            else
                parser = iParser;
            var result = parser.Search<IEmployee>(cri);
            if (result.ResultFlag)
            {
                return result.BusinessObjects.FirstOrDefault();
            }
            else
                throw new Exception(result.ResultMessage);
        }

        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetEmployeeAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "EmployeeId").Count() <= 0)
            {
                throw new Exception("请选择员工");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IEmployeeEduLine>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }

        /// <summary>
        /// 导入员工档案数据
        /// </summary>
        /// <param name="filePath"></param>
        /// <exception cref="Exception"></exception>
        public WebApiResponse ImportEmployeeData(int CurrentUserId, string filePath, string sheetName = null, int startRow = 1)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            var entities = new List<Employee>();
            var user = UserManager.GetUser(CurrentUserId);
            #region 解析
            using (SpreadsheetDocument doc = SpreadsheetDocument.Open(filePath, false))
            {
                Sheet sheet1 = sheetName == null ? doc.WorkbookPart.Workbook.Descendants<Sheet>().First() : doc.WorkbookPart.Workbook.Descendants<Sheet>().Where(key => key.Name == sheetName).FirstOrDefault();
                WorksheetPart wsp = (WorksheetPart)doc.WorkbookPart.GetPartById(sheet1.Id);
                Worksheet wsheet = wsp.Worksheet;

                #region 解析数据
                try
                {
                    foreach (Row row in wsheet.Descendants<Row>())
                    {
                        //前4行是标题不解析，直接跳过
                        if (row.RowIndex < startRow) continue;
                        var entity = new Employee();
                        entity.CompanyId = user.CompanyId;
                        //entity.EmployeeId =



                        var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (string.IsNullOrEmpty(BaseCode)) break;
                        #region 解析列数据

                        //var rowNum = row.RowIndex.InnerText;
                        //#region 用户名称:Col-B
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode)) break;
                        //impo.UserName = BaseCode;
                        ////验证名称，只要有一个不符合就不让导入
                        //cri = new Criteria();
                        //con = cri.Conditions.New();
                        //con.FieldName = "EmployeeName";
                        //con.Operation = emOperateSymbol.EQUAL;
                        //con.ConditionValue = impo.UserName.Trim();
                        //var ret = parser.Search<IEmployee>(cri);
                        //if (!ret.ResultFlag)
                        //{
                        //    throw new Exception("异常:" + ret.ResultMessage.ToString());
                        //}
                        //var seaUser = ret.BusinessObjects.FirstOrDefault();
                        //if (seaUser == null)
                        //{
                        //    throw new Exception("系统中查不到:【" + impo.UserName + "】,请先添加用户");
                        //}
                        //if (string.IsNullOrEmpty(seaUser.UserId.ToString()))
                        //{
                        //    throw new Exception("数据异常:UserId为空");
                        //}
                        //var emp = ret.BusinessObjects.FirstOrDefault();
                        //impo.EmployeeId = emp.EmployeeId;
                        //impo.UserId = emp.UserId != null ? emp.UserId.Value : -11;
                        //#endregion
                        //#region 考勤年月:Col-B
                        //DateTime _ARDate;
                        //try
                        //{
                        //    _ARDate = Convert.ToDateTime(YearMonth + "-01");
                        //}
                        //catch (Exception)
                        //{
                        //    throw new Exception("【考勤年月日期格式不对】要求Excel中日期格式：xxxx-xx！行号：" + rowNum);
                        //}
                        //impo.ARDate = _ARDate.ToString("yyyy-MM");
                        //#endregion
                        //#region 应勤天数:Col-AG
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AG" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.StandardAttendanceCount = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 实际天数:Col-AH
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AH" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ActualAttendanceCount = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 旷工次数:Col-AQ
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AQ" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.Absence = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 迟到次数:Col-AR
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AR" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.Late = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 早退次数:Col-AS
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AS" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.Early = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 请事假值:Col-AI
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AI" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.PersonalLeave = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 请病假时:Col-AJ
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AJ" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.SickLeave = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion


                        //#region 婚假:Col-AK
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AK" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ref1 = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 产假:Col-AL
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AL" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ref2 = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 丧假:Col-AM
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AM" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ref3 = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 年假:Col-AN
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AN" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ref4 = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 月中入离职:Col-AQ
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AQ" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ref5 = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        //#region 缺卡:Col-AP
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AP" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.ref6 = OpenXmlUtilities.ConvertToDecimal(BaseCode);
                        //#endregion
                        #endregion

                        #region Not NULL 字段赋值
                        entity.CreatorId = CurrentUserId;
                        entity.CreateDate = DateTime.Now;
                        entity.CompanyId = user.CompanyId;
                        #endregion
                        entities.Add(entity);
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
                foreach (var entity in entities)
                {
                    var retinfo = parser.Save<IEmployee>(entity);
                    if (retinfo.ResultFlag == false) throw new Exception(retinfo.ResultMessage);
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            #endregion
            return new WebApiResponse {RecordCount=1,data="successfully" } ;
        }

    }
}
