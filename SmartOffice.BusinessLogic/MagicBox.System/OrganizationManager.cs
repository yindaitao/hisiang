using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using SmartOffice.BusinessLogic.Common.OpenXMl;
using MagicBox.Log;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 组织框架管理
    /// </summary>
    public class OrganizationManager : MasterData<IOrganization>
    {
        #region 实体
        public class TreeModule
        {
            public string id { get; set; }
            public string name { get; set; }
            public string icon { get; set; }
            public string pId { get; set; }
            public bool checked1 { get; set; }
            public bool open { get; set; }
        }
        #endregion

        public static List<TreeModule> GetOrganizationTreeView(int CurrentUserId, string parent = "-1")
        {
            var user = UserManager.GetUser(CurrentUserId);
            string strSql = "exec P_GetOrgTree '" + parent + "','" + user.CompanyId + "'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return new List<TreeModule>();
            }
            var list = new List<TreeModule>();
            foreach (DataRow item in tab.Rows)
            {
                var entity = new TreeModule();
                entity.id = item["id"].ToString();
                entity.name = item["name"].ToString();
                switch (item["orgtype"].ToString())
                {
                    case "B":
                        entity.icon = "/Images/comp.png";// item["Icon"].ToString();
                        break;
                    case "D":
                        entity.icon = "/Images/dep.png";// item["Icon"].ToString();
                        break;
                    default:
                        entity.icon = "/Images/circle.png";// item["Icon"].ToString();
                        break;
                }

                entity.pId = item["pId"].ToString();
                entity.checked1 = item["ischeck"].ToString() == "No" ? false : true;
                entity.open = true;
                list.Add(entity);
            }
            return list;
        }

        /// <summary>
        /// 获取树形组织机构
        /// </summary>
        /// <param name="OUList"></param>
        /// <param name="ParentId"></param>
        /// <returns></returns>
        public static IList<OrganizationUser> GetTreeOrganization(int currentUserId, WebApiRequest request, string ParentId = "-1", IList<OrganizationUser> OUList = null)
        {
            IList<OrganizationUser> oul = null;
            if (OUList == null)
                oul = new List<OrganizationUser>();
            else
                oul = OUList;
            var organizationList = GetParentOrganization(currentUserId, request, ParentId);
            foreach (var line in organizationList)
            {
                var ou = new OrganizationUser
                {
                    code = line.Code,
                    name = line.Name,
                    parent = line.ParentId,
                    type = "Organization",
                    remark = line.Remarks,
                    Activated = line.Activated
                };
                //加载下级
                GetTreeOrganization(currentUserId, request, line.Code, ou.children);
                oul.Add(ou);
            }

            return oul;
        }

        public static IList<IOrganization> GetOrganizations(int currentUserId, string organizationCode = "-1")
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = organizationCode;
            con.Relationship = Relationship.AND;
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects;
        }

        public static IList<OrganizationUser> GetParent(int currentUserId, string organizationCode = "-1")
        {
            IList<OrganizationUser> oul = new List<OrganizationUser>();
            var organizationList = GetOrganizations(currentUserId, organizationCode);
            foreach (var line in organizationList)
            {
                var ou = new OrganizationUser
                {
                    code = line.Code,
                    name = line.Name,
                    parent = line.ParentId,
                    type = "Organization",
                    remark = line.Remarks,
                    Activated = line.Activated
                };
                //加载下级
                GetTreeOrganization(currentUserId, line.Code, ou.children);
                oul.Add(ou);
            }
            return oul;
        }

        public static IList<OrganizationUser> GetTreeOrganization(int currentUserId, string ParentId = "-1", IList<OrganizationUser> OUList = null)
        {
            IList<OrganizationUser> oul;
            if (OUList == null)
                oul = new List<OrganizationUser>();
            else
                oul = OUList;
            var organizationList = GetParentOrganization(currentUserId, ParentId);
            foreach (var line in organizationList)
            {
                var ou = new OrganizationUser
                {
                    code = line.Code,
                    name = line.Name,
                    parent = line.ParentId,
                    type = "Organization",
                    remark = line.Remarks,
                    Activated = line.Activated
                };
                //加载下级
                GetTreeOrganization(currentUserId, line.Code, ou.children);
                oul.Add(ou);
            }

            return oul;
        }

        /// <summary>
        /// 根据父项代码获取组织
        /// </summary>
        /// <param name="ParentId"></param>
        /// <returns></returns>
        public static IList<IOrganization> GetParentOrganization(int currentUserId, string ParentId = "-1")
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ParentId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = ParentId;
            con.Relationship = Relationship.AND;
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects;
        }

        /// <summary>
        /// 根据父项代码获取组织
        /// </summary>
        /// <param name="ParentId"></param>
        /// <returns></returns>
        public static IList<IOrganization> GetParentOrganization(int currentUserId, WebApiRequest request, string ParentId = "-1")
        {
            var cri = new Criteria();
            if (ParentId != "-1")
            {
                //检索条件
                cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                if (cri.Conditions.Where(key => key.FieldName == "ParentId").Count() > 0)
                {
                    var parentCon = cri.Conditions.Where(key => key.FieldName == "ParentId").FirstOrDefault();
                    cri.Conditions.Remove(parentCon);
                }
                var lastCon = cri.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                var con = cri.Conditions.New();
                con.FieldName = "ParentId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ParentId;
                con.Relationship = Relationship.AND;
            }
            else
            {
                //检索条件
                cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                if (cri.Conditions.Where(key => key.FieldName == "ParentId").Count() <= 0)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "ParentId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = ParentId;
                    con.Relationship = Relationship.AND;
                }
            }
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects;
        }

        /// <summary>
        /// 根据当前组织下所有节点
        /// </summary>
        /// <param name="organizationCode"></param>
        /// <param name="organizationList"></param>
        /// <returns></returns>
        public static IList<IOrganization> GetOrganizationForOrganization(string organizationCode, IList<IOrganization> organizationList = null)
        {
            var parser = new BusinessObjectParser();
            Criteria cri = null;
            if (organizationList == null)
            {

                organizationList = new List<IOrganization>();
                cri = new Criteria();
                var conOrg = cri.Conditions.New();
                conOrg.FieldName = "Code";
                conOrg.Operation = emOperateSymbol.EQUAL;
                conOrg.ConditionValue = organizationCode;
                conOrg.Relationship = Relationship.AND;
                var resultOrg = parser.Search<IOrganization>(cri);
                if (resultOrg.ResultFlag == false) throw new Exception(resultOrg.ResultMessage);
                var org = resultOrg.BusinessObjects.FirstOrDefault();
                if (org != null && !string.IsNullOrEmpty(org.Code))/*不为空才放入数组*/
                {
                    organizationList.Add(org);
                }
                //var list = GetOrganizationForOrganization(org.Code, organizationList);
                //foreach (var line in list)
                //{
                //    organizationList.Add(line);
                //}
                //return organizationList;
            }

            cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ParentId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = organizationCode;
            con.Relationship = Relationship.AND;
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            foreach (var org in result.BusinessObjects)
            {
                organizationList.Add(org);
                var list = GetOrganizationForOrganization(org.Code, organizationList);

            }

            return organizationList;
        }

        /// <summary>
        /// 获取树列表
        /// </summary>
        /// <param name="Parentid"></param>
        /// <param name="isWithUser"></param>
        /// <returns></returns>
        public static IList<OrganizationTreeList> GetOrganizationTree(int CurrentUserId, string Parentid = "0", string isWithUser = "N")
        {
            var parser = new BusinessObjectParser();
            var user = UserManager.GetUser(CurrentUserId);
            var tab = parser.ExecuteDataTable("exec P_GetOrganizationTree '" + Parentid + "','" + isWithUser + "','" + user.CompanyId + "'");
            if (tab == null || tab.Rows.Count <= 0)
            {
                return null;
            }
            return GetOrganizationTreeList(tab, Parentid);
        }

        private static List<OrganizationTreeList> GetOrganizationTreeList(DataTable list, string ParentId = "0")
        {
            List<OrganizationTreeList> nList = new List<OrganizationTreeList>();
            var seachTab = list.AsEnumerable().Where(c => c.Field<string>("ParentId") == ParentId);
            foreach (var item in seachTab)
            {
                var ou = new OrganizationTreeList
                {
                    code = item["Code"].ToString(),
                    name = item["Name"].ToString(),
                    parent = item["ParentId"].ToString(),
                    type = item["Type"].ToString(),
                    remark = item["Remarks"].ToString(),
                    Activated = item["Activated"].ToString() == "Y" ? Core.Data.Enumerator.emYesOrNo.Yes : Core.Data.Enumerator.emYesOrNo.No,
                    children = GetOrganizationTreeList(list, item["Code"].ToString())
                };
                nList.Add(ou);
            }
            return nList;
        }

        /// <summary>
        /// 导入组织架构数据
        /// </summary>
        /// <param name="filePath"></param>
        /// <exception cref="Exception"></exception>
        public WebApiResponse ImportOrganizationData(int CurrentUserId, string filePath, string sheetName = null)
        {
            var parser = new BusinessObjectParser();
            var entities = new List<Organization>();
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
                        //前1行是标题不解析，直接跳过
                        if (row.RowIndex <= 1) continue;

                        var cell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        var cellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, cell);
                        if (string.IsNullOrEmpty(cellValue)) break;

                        var entity = new Organization();
                        #region 解析列数据
                        var rowNum = row.RowIndex.InnerText;
                        #region 名称:Col-A
                        var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        entity.Name = BaseCode;
                        #endregion
                        #region 上级:Col-B
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "Name";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = BaseCode;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "CompanyId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = user.CompanyId;
                        var ret = parser.Search<Organization>(cri);
                        if (!ret.ResultFlag)
                        {
                            Logger.Writer("根据上级名称查找对应组织架构出错");
                        }
                        else
                        {
                            var org = ret.BusinessObjects.FirstOrDefault();
                            if (org == null)
                            {
                                //没有查到上级组织架构，先添加上级
                                var parentOrg = new Organization();
                                parentOrg.UIStatus = MagicBoxEnumerator.emUIStatus.New;
                                parentOrg.Name = BaseCode;
                                parentOrg.OrganizationType = MagicBoxEnumerator.emOrganizationType.Department;
                                parentOrg.ObjectType = "Organization";
                                parentOrg.CompanyId = user.CompanyId;
                                parentOrg.CreateDate = DateTime.Now;
                                parentOrg.CreatorId = -1;
                                var parentinfo = parser.Save<Organization>(parentOrg);
                                if (!parentinfo.ResultFlag)
                                {
                                    throw new Exception("异常:" + parentinfo.ResultMessage.ToString());
                                }
                                entity.ParentId = parentOrg.Code;
                            }
                            else
                            {
                                entity.ParentId = org.Code;
                            }
                        }
                        #endregion
                        #region 类型:Col-C
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (BaseCode == "部门")
                        {
                            entity.OrganizationType = MagicBoxEnumerator.emOrganizationType.Department;
                        }
                        else if (BaseCode == "公司")
                        {
                            entity.OrganizationType = MagicBoxEnumerator.emOrganizationType.Branch;
                        }
                        #endregion
                        #endregion
                        #region Not NULL 字段赋值
                        entity.ObjectType = "Organization";
                        entity.CompanyId = user.CompanyId;
                        entity.CreateDate = DateTime.Now;
                        entity.CreatorId = -1;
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
                //查询需要导入的是否已存在，已存在的不再添加
                var criEnd = new Criteria();
                var conEnd = criEnd.Conditions.New();
                conEnd.FieldName = "Name";
                conEnd.Operation = emOperateSymbol.EQUAL;
                conEnd.ConditionValue = entity.Name;
                conEnd.Relationship = Relationship.AND;
                conEnd = criEnd.Conditions.New();
                conEnd.FieldName = "CompanyId";
                conEnd.Operation = emOperateSymbol.EQUAL;
                conEnd.ConditionValue = entity.CompanyId;
                var retEnd = parser.Search<Organization>(criEnd);
                if (!retEnd.ResultFlag)
                {
                    Logger.Writer("查找对应组织架构出错");
                }
                else
                {
                    var orgEnd = retEnd.BusinessObjects.FirstOrDefault();
                    if (orgEnd == null)
                    {

                        var retinfo = parser.Save<Organization>(entity);
                        if (!retinfo.ResultFlag)
                        {
                            throw new Exception("异常:" + retinfo.ResultMessage.ToString());
                        }
                    }
                    else
                    {
                        if (orgEnd.ParentId != entity.ParentId)
                        {
                            orgEnd.ParentId = entity.ParentId;
                            orgEnd.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                            var retUpdate = parser.Save<Organization>(orgEnd);
                        }
                    }
                }
            }

            #endregion
            return new WebApiResponse { RecordCount = 1, data = "successfully" };
        }
    }
}
