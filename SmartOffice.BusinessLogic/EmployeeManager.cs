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
                    //创建登陆账号
                    if (string.IsNullOrEmpty(Entity.Account) == false)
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
                        //创建权限
                        AddDefaultAuthorization(Entity, CurrentUserId, parser);
                    }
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
        public WebApiResponse ImportEmployeeData(int CurrentUserId, string filePath, string sheetName = null, int startRow = 2)
        {
            var parser = new BusinessObjectParser();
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

                        #region 请检查EXCEL模板
                        if (row.RowIndex == 1)
                        {
                            var ccell = row.Descendants<Cell>().Where(c => c.CellReference == "A1").FirstOrDefault();
                            var ccellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ccell);
                            if (!(ccellValue == "员工工号" || ccellValue == "员工编号" || ccellValue == "员工编码" || ccellValue == "工号"))
                            {
                                throw new Exception("请检查EXCEL模板，此模板不是系统标准模板无法正常导入");
                            }
                        }
                        #endregion
                        //前4行是标题不解析，直接跳过
                        if (row.RowIndex < startRow) continue;

                        var cell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        var cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        if (string.IsNullOrEmpty(cellValue)) break;

                        var entity = new Employee();
                        #region 解析字段
                        #region 员工工号 A
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.EmployeeId = cellValue;
                        #endregion
                        #region 姓名 B
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.EmployeeName = cellValue;
                        #endregion
                        #region 部门 C
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        if (string.IsNullOrEmpty(cellValue) == false)
                        {
                            var cri = new Criteria();
                            var conOrg = cri.Conditions.New();
                            conOrg.FieldName = "Name";
                            conOrg.Operation = emOperateSymbol.EQUAL;
                            conOrg.ConditionValue = cellValue;
                            conOrg.Relationship = Relationship.AND;
                            conOrg = cri.Conditions.New();
                            conOrg.FieldName = "CompanyId";
                            conOrg.Operation = emOperateSymbol.EQUAL;
                            conOrg.ConditionValue = user.CompanyId;
                            conOrg.Relationship = Relationship.AND;
                            var resultOrg = parser.Search<IOrganization>(cri);
                            if (resultOrg.ResultFlag == false) throw new Exception(resultOrg.ResultMessage);
                            var org = resultOrg.BusinessObjects.FirstOrDefault();
                            if (org == null) throw new Exception($"第【{row.RowIndex}】行的部门信息在系统中不存在，请先维护组织架构");
                            entity.OrganizationCode = org.Code;
                        }
                        #endregion
                        #region 岗位 D
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "D" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.WriteJobTitle = cellValue;
                        #endregion
                        #region 入职日期 E
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "E" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.StartDate = OpenXmlUtilities.ConvertToDateTime(cellValue);
                        #endregion
                        #region 试用周期 F
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.TrialPeriod = cellValue;
                        #endregion
                        #region 转证日期 G
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.OfficalStartDate = OpenXmlUtilities.ConvertToDateTime(cellValue);
                        #endregion
                        #region 电话 H
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Mobile1 = cellValue;
                        #endregion
                        #region 办公地点 I
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.WorkLocation = cellValue;
                        #endregion
                        #region 电话2 J
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Mobile2 = cellValue;
                        #endregion
                        #region 个人邮箱 K
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "K" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.OfficeEmail = cellValue;
                        #endregion
                        #region 出生日期 L
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Birthday = OpenXmlUtilities.ConvertToDateTime(cellValue);
                        #endregion
                        #region 年龄 M
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "M" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Age = OpenXmlUtilities.ConvertToInt(cellValue);
                        #endregion
                        #region 民族 N
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "N" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Nation = cellValue;
                        #endregion
                        #region 婚姻状况 O
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "O" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        if (cellValue == "婚" || cellValue == "已婚") entity.MaritalStatus = Enumerator.emMaritalStatus.YH;
                        #endregion
                        #region 紧急联系人1 P
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "P" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.EmergencyContact = cellValue;
                        #endregion
                        #region 紧急联系人电话1	Q
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "Q" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.EmergencyPhone = cellValue;
                        #endregion
                        #region 证件类型	 R
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "R" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.CardType = cellValue;
                        #endregion
                        #region 证件号码	S
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "S" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.IdentityId = cellValue;
                        #endregion
                        #region 国籍	T
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "T" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Country = cellValue;
                        #endregion
                        #region 户口所在地	U
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "U" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.RegisterAddress = cellValue;
                        #endregion
                        #region 住址	V
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "V" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Address = cellValue;
                        #endregion
                        #region 教育经历
                        #region 学历	 W
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "W" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        var eduLine = entity.EmployeeEduLines.New();
                        eduLine.EmployeeId = entity.EmployeeId;
                        eduLine.CompanyId = entity.CompanyId;
                        eduLine.Academic = cellValue;
                        eduLine.LineNum = entity.EmployeeEduLines.Count() + 1;
                        #endregion
                        #region 学历类型	 X
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "X" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.AcademicType = cellValue;
                        #endregion
                        #region 毕业院校	 Y
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "Y" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.College = cellValue;
                        #endregion
                        #region 专业	Z
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "Z" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.StudyWay = cellValue;
                        #endregion
                        #region 入学时间	AA
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "AA" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.StartDate = OpenXmlUtilities.ConvertToDateTime(cellValue);
                        #endregion
                        #region 毕业时间	AB
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "AB" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.EndDate = OpenXmlUtilities.ConvertToDateTime(cellValue);
                        #endregion
                        #region 证书	AC
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "AC" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.Certificate = cellValue;
                        #endregion
                        #region 证书编号          AD
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "AD" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        eduLine.AcademicId = cellValue;
                        #endregion
                        #endregion
                        #region 开户行	V
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "AE" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.BankName = cellValue;
                        #endregion
                        #region 账号	V
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "AF" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.BankCard = cellValue;
                        #endregion
                        #endregion
                        #region Not NULL 字段赋值
                        entity.CompanyId = user.CompanyId;
                        #endregion
                        entities.Add(entity);
                    }
                }
                catch (Exception ex)
                {
                    throw ex;
                }
                #endregion
            }
            #endregion
            #region 存储
            foreach (var entity in entities)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.CompanyId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "EmployeeId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.EmployeeId;
                var resultSearch = parser.Search<IEmployee>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                var emp = resultSearch.BusinessObjects.FirstOrDefault();
                if (emp == null)
                {
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    entity.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    entity.CreatorId = CurrentUserId;
                    entity.CreateDate = DateTime.Now;
                    entity.EmployeeStatus = Enumerator.emEmployeeStatus.OnTheJobConfirmed;
                    var result = parser.Save<IEmployee>(entity);
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                }
                else
                {
                    emp.UpdatorId = CurrentUserId;
                    emp.UpdateDate = DateTime.Now;
                    if (string.IsNullOrEmpty(entity.EmployeeName) == false) emp.EmployeeName = entity.EmployeeName;
                    if (string.IsNullOrEmpty(entity.OrganizationCode) == false) emp.OrganizationCode = entity.OrganizationCode;
                    if (string.IsNullOrEmpty(entity.WriteJobTitle) == false) emp.WriteJobTitle = entity.WriteJobTitle;
                    if (entity.StartDate != null) emp.StartDate = entity.StartDate;
                    if (string.IsNullOrEmpty(entity.TrialPeriod) == false) emp.TrialPeriod = entity.TrialPeriod;
                    if (entity.OfficalStartDate != null) emp.OfficalStartDate = entity.OfficalStartDate;
                    if (string.IsNullOrEmpty(entity.Mobile1) == false) emp.Mobile1 = entity.Mobile1;
                    if (string.IsNullOrEmpty(entity.WorkLocation) == false) emp.WorkLocation = entity.WorkLocation;
                    if (string.IsNullOrEmpty(entity.Mobile2) == false) emp.Mobile2 = entity.Mobile2;
                    if (string.IsNullOrEmpty(entity.OfficeEmail) == false) emp.OfficeEmail = entity.OfficeEmail;
                    if (entity.Birthday != null) emp.Birthday = entity.Birthday;
                    if (entity.Age != null) emp.Age = entity.Age;
                    if (string.IsNullOrEmpty(entity.Nation) == false) emp.Nation = entity.Nation;
                    if (entity.MaritalStatus != null) emp.MaritalStatus = entity.MaritalStatus;
                    if (string.IsNullOrEmpty(entity.EmergencyContact) == false) emp.EmergencyContact = entity.EmergencyContact;
                    if (string.IsNullOrEmpty(entity.EmergencyPhone) == false) emp.EmergencyPhone = entity.EmergencyPhone;
                    if (string.IsNullOrEmpty(entity.CardType) == false) emp.CardType = entity.CardType;
                    if (string.IsNullOrEmpty(entity.IdentityId) == false) emp.IdentityId = entity.IdentityId;
                    if (string.IsNullOrEmpty(entity.Country) == false) emp.Country = entity.Country;
                    if (string.IsNullOrEmpty(entity.RegisterAddress) == false) emp.RegisterAddress = entity.RegisterAddress;
                    if (string.IsNullOrEmpty(entity.Address) == false) emp.Address = entity.Address;
                    if (string.IsNullOrEmpty(entity.BankCard) == false) emp.BankCard = entity.BankCard;
                    if (string.IsNullOrEmpty(entity.BankName) == false) emp.BankName = entity.BankName;
                    var line = entity.EmployeeEduLines.FirstOrDefault();
                    if (emp.EmployeeEduLines.Where(key => key.College == line.College && key.StudyWay == line.StudyWay).Count() <= 0)
                    {
                        line.LineNum = emp.EmployeeEduLines.Count() + 1;
                        emp.EmployeeEduLines.Add(line);
                    }
                    var result = parser.Save<IEmployee>(emp);
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                }
            }

            #endregion
            return new WebApiResponse { RecordCount = 1, data = "successfully" };
        }

    }
}
