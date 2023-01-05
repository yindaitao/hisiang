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
using MagicBox;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using MagicBox.Models;
using SmartOffice.BusinessLogic.Common.OpenXMl;
using System.Threading;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 客户
    /// </summary>
    public class CustomerManager : MasterData<Customer>
    {
        /// <summary>
        /// 有权限
        ///     1、客户创建者
        ///     2、业务负责人
        ///     3、名下所有业务员
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCustomerList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //用户管理员
                if (user.UserType == MagicBoxEnumerator.emUserType.UserManager)
                {
                    #region 管理员
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    #endregion
                }
                else
                {
                    if (request.type != RequestType.SearchApproved)
                    {
                        var lastCon = cri.Conditions.LastOrDefault();
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        #region 创建人
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = "CreatorId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 业务负责人
                        con.Relationship = Relationship.OR;
                        con = cri.Conditions.New();
                        con.FieldName = "OwnerId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 当前权限下的所有业务的数据
                        var list = AuthorityManager.GetAuthUserList(currentUserId, "CRM");
                        foreach (var au in list)
                        {

                            con.Relationship = Relationship.OR;
                            con = cri.Conditions.New();
                            con.FieldName = "OwnerId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = au.Code;

                        }
                        #endregion
                        con.BracketCloseNum = 1;
                    }
                }
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<ICustomer>();
            result = result == 0 ? 0 : result;
            result++;
            var resourceId = "C" + result.ToString("0000");
            return resourceId;
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode_LR()
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var sort = cri.Sorts.New();
            sort.FieldName = "CreateDate";
            sort.type = SortType.Descending;
            cri.PageIndex = 1;
            cri.RowsPerPage = 1;
            cri.LoadChildren = emLoadChildren.Load;

            //var con = cri.Conditions.New();
            //con.FieldName = "CustCode";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "aaaaaaaaa";
            //con.Relationship = Relationship.AND;

            var result = parser.Search<ICustomer>(cri);
            if (!result.ResultFlag)
            {
                throw new Exception(result.ResultMessage);
            }
            var CutMode = result.BusinessObjects.FirstOrDefault();
            var NewCount = CutMode.CustCode.Substring(1);
            var NewCode = "C" + (Convert.ToInt32(NewCount) + 1).ToString("00000");
            return NewCode;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Customer entity, int currentUserId)
        {
            if (entity.UIStatus == Enumerator.emUIStatus.Delete)
            {
                if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    throw new Exception("此业务伙伴已使用，不允许删除");
                }
            }
            var parser = new BusinessObjectParser();

            if (entity.UIStatus == Enumerator.emUIStatus.New) checkNameInfo(entity, parser);

            return base.Save(entity, currentUserId);
        }

        /// <summary>
        /// 检查客户名称是否已存在
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="parser"></param>
        private void checkNameInfo(Customer entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "CustName";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CustName;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CompanyId;
            var result = parser.Search<ICustomer>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var Customer = result.BusinessObjects.FirstOrDefault();
            if (Customer != null && Customer.CustCode != entity.CustCode)
            {
                if (string.IsNullOrEmpty(Customer.OwnerId))
                {

                    throw new Exception("公海客户");
                }
                else
                {
                    throw new Exception("客户已存在系统中");
                }
            }

            //throw new NotImplementedException();
        }


        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveList(List<Customer> entities, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var entity in entities)
                {
                    entity.UIStatus = Enumerator.emUIStatus.Modify;
                    var result = base.Save(entity, currentUserId, parser);
                    if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = "successfully"
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetCustomerAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "CustCode").Count() <= 0)
            {
                throw new Exception("请选择客户公司");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<ICustomerInvoice>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }


        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse CustCodeEventRequest(CustomerRqParam entity, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            string strSql = "exec P_SELECTCUSTOMEREVENT '" + entity.CompanyId + "','" + entity.UserId + "'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            //if (tab == null || tab.Rows.Count <= 0)
            //{

            //    return new WebApiResponse() { data = "无数据" };
            //}

            return new WebApiResponse() { RecordCount = tab.Rows.Count, data = tab };
        }


        /// <summary>
        /// 数据导入
        /// </summary>
        /// <param name="filePath"></param>
        /// <exception cref="Exception"></exception>
        public WebApiResponse ImportData(int CurrentUserId, string filePath, string sheetName = null, int startRow = 2)
        {
            var parser = new BusinessObjectParser();
            var entities = new List<Customer>();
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
                            if (!(ccellValue == "客户名称" || ccellValue == "企业名称" || ccellValue == "客户" || ccellValue == "名称"))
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

                        var entity = new Customer();
                        #region 解析字段
                        #region 客户名称 A
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.CustName = cellValue;
                        #endregion
                        #region 联系人 B
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.CntPerson = cellValue;
                        #endregion
                        #region 电话 C
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.Tel = cellValue;
                        #endregion
                        #region 企业类型 D
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "D" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        switch (cellValue)
                        {
                            case "同行":
                                entity.CustomerType = Enumerator.emCustomerType.Colleague;
                                break;
                            case "国企":
                                entity.CustomerType = Enumerator.emCustomerType.Soes;
                                break;
                            case "外企":
                                entity.CustomerType = Enumerator.emCustomerType.Foreign;
                                break;
                            case "合资":
                                entity.CustomerType = Enumerator.emCustomerType.Joint;
                                break;
                            default:
                                entity.CustomerType = Enumerator.emCustomerType.Private;
                                break;
                        }
                        #endregion
                        #region 省份 E
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "E" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        var objProvince = MagicBoxSystemUtilities.GetBusinessObject<Province>(parser, "Name", cellValue);
                        if (objProvince != null)
                        {
                            entity.ProvinceCode = objProvince.Code;
                        }
                        #endregion
                        #region 城市 F
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        var objCity = MagicBoxSystemUtilities.GetBusinessObject<City>(parser, "Name", cellValue);
                        if (objCity != null)
                        {
                            entity.CityCode = objCity.Code;
                        }
                        #endregion
                        #region 注册资金 G
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        if (string.IsNullOrEmpty(cellValue) == false) entity.Capital = OpenXmlUtilities.ConvertToDecimal(cellValue);
                        #endregion
                        #region 信用代码 H
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.UniqueCode = cellValue;
                        #endregion
                        #region 办公地点 I
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.OfficeAddress = cellValue;
                        #endregion
                        #region 经营范围 J
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.BusinessScope = cellValue;
                        #endregion
                        #region 来源 K
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "K" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        var objSource = MagicBoxSystemUtilities.GetBusinessObject<Source>(parser, "Name", cellValue);
                        if (objSource != null)
                        {
                            entity.SourceCode = objSource.Code;
                        }
                        #endregion
                        #region 行业 L
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        var objIndustry = MagicBoxSystemUtilities.GetBusinessObject<Industry>(parser, "Name", cellValue);
                        if (objIndustry != null)
                        {
                            entity.IndustryCode = objIndustry.Code;
                        }
                        #endregion
                        #region 联系人部门 M
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "M" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.ref1 = cellValue;
                        #endregion
                        #region 联系人职位 N
                        cell = row.Descendants<Cell>().Where(c => c.CellReference == "N" + row.RowIndex).FirstOrDefault();
                        cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        entity.ref2 = cellValue;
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
                con.FieldName = "CustName";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.CustName;
                var resultSearch = parser.Search<ICustomer>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                var custObj = resultSearch.BusinessObjects.FirstOrDefault();
                if (custObj == null)
                {
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    entity.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    entity.CreatorId = CurrentUserId;
                    entity.CreateDate = DateTime.Now;
                    entity.OwnerId = CurrentUserId.ToString();
                    entity.AssignDate = DateTime.Now;

                    var contact = new Contact();
                    contact.CompanyId = entity.CompanyId;
                    contact.CreatorId = entity.CreatorId;
                    contact.CreateDate = entity.CreateDate;
                    contact.ContactName = entity.CntPerson;
                    contact.Phone1 = entity.Tel;
                    contact.Department = entity.ref1;
                    contact.JobTitle = entity.ref2;
                    entity.ref1 = null;
                    entity.ref2 = null;
                    entity.CntPerson = null;
                    entity.Tel = null;

                    var result = parser.Save<ICustomer>(entity);
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);

                    contact.CustCode = entity.CustCode;
                    var resultContactSave = parser.Save<IContact>(contact);
                }
                else
                {
                    custObj.UpdatorId = CurrentUserId;
                    custObj.UpdateDate = DateTime.Now;
                    if (custObj.OwnerId == null)
                    {
                        custObj.OwnerId = entity.CreatorId.ToString();
                        custObj.AssignDate = DateTime.Now;
                    }
                    if (custObj.CustomerType == null) custObj.CustomerType = entity.CustomerType;
                    if (string.IsNullOrEmpty(custObj.ProvinceCode)) custObj.ProvinceCode = entity.ProvinceCode;
                    if (string.IsNullOrEmpty(custObj.CityCode)) custObj.CityCode = entity.CityCode;
                    if (custObj.Capital == null) custObj.Capital = entity.Capital;
                    if (string.IsNullOrEmpty(custObj.UniqueCode)) custObj.UniqueCode = entity.UniqueCode;
                    if (string.IsNullOrEmpty(custObj.OfficeAddress)) custObj.OfficeAddress = entity.OfficeAddress;
                    if (string.IsNullOrEmpty(custObj.BusinessScope)) custObj.BusinessScope = entity.BusinessScope;
                    if (string.IsNullOrEmpty(custObj.SourceCode)) custObj.SourceCode = entity.SourceCode;
                    if (string.IsNullOrEmpty(custObj.IndustryCode)) custObj.IndustryCode = entity.IndustryCode;


                    var result = parser.Save<ICustomer>(custObj);
                    if (custObj.CntPerson != entity.CntPerson || custObj.Tel != entity.Tel)
                    {
                        cri = new Criteria();
                        con = cri.Conditions.New();
                        con.FieldName = "CompanyId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = custObj.CompanyId;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "CustCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = custObj.CustCode;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "ContactName";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.CntPerson;
                        var resultContact = parser.Search<IContact>(cri);
                        if (resultContact.ResultFlag)
                        {
                            var cnt = resultContact.BusinessObjects.FirstOrDefault();
                            if (cnt == null)
                            {
                                var contact = new Contact();
                                contact.CompanyId = custObj.CompanyId;
                                contact.CreatorId = custObj.CreatorId;
                                contact.CreateDate = custObj.CreateDate;
                                contact.ContactName = entity.CntPerson;
                                contact.Phone1 = entity.Tel;
                                contact.CustCode = custObj.CustCode;
                                contact.JobTitle = entity.ref2;
                                contact.Department = entity.ref1;
                                var resultContactSave = parser.Save<IContact>(contact);
                            }
                        }
                    }
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                }
            }

            #endregion
            return new WebApiResponse { RecordCount = 1, data = "successfully" };
        }

    }

    /// <summary>
    /// 
    /// </summary>
    public class VCustomerManager : ObjectSearch<VCustomer>
    {

        /// <summary>
        /// 有权限
        ///     1、客户创建者
        ///     2、业务负责人
        ///     3、名下所有业务员
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCustomerList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //用户管理员
                if (user.UserType == MagicBoxEnumerator.emUserType.UserManager)
                {
                    #region 管理员
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    #endregion
                }
                else
                {
                    if (request.type != RequestType.SearchApproved)
                    {
                        var lastCon = cri.Conditions.LastOrDefault();
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        #region 创建人
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = "CreatorId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 业务负责人
                        con.Relationship = Relationship.OR;
                        con = cri.Conditions.New();
                        con.FieldName = "OwnerId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 当前权限下的所有业务的数据
                        var list = AuthorityManager.GetAuthUserList(currentUserId, "CRM");
                        foreach (var au in list)
                        {

                            con.Relationship = Relationship.OR;
                            con = cri.Conditions.New();
                            con.FieldName = "OwnerId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = au.Code;

                        }
                        #endregion
                        con.BracketCloseNum = 1;
                    }
                }
            }
            var response = Search(cri);
            return response;
        }

    }

    public class CustomerRqParam
    {
        public string CompanyId { get; set; }
        public string UserId { get; set; }

    }
}
