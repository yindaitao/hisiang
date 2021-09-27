using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="IDI"></typeparam>
    public abstract class ObjectSearch<IDI> : ObjectData<IDI>
         where IDI : IBusinessObjectBase
    {

        /// <summary>
        /// 获取当前分支的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCompany(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取当前分支的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCompany(Criteria cri, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var lastCon = cri.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCurrentUser(Criteria cri, int currentUserId, RequestType? type = null)
        {
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //用户管理员
                if (user.UserType == MagicBoxEnumerator.emUserType.UserManager)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                }
                else
                {
                    if (type != RequestType.SearchApproved)
                    {
                        var lastCon = cri.Conditions.LastOrDefault();
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        var con = cri.Conditions.New();
                        con.FieldName = "CreatorId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        con.Relationship = Relationship.AND;
                    }
                }
            }
            var response = Search(cri);
            return response;
        }


        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCurrentUser(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCurrentUser(cri, currentUserId, request.type);
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCurrentUserWechat(Criteria cri, int currentUserId, RequestType? type = null)
        {
            var user = UserManager.GetUser(currentUserId);
            var lastCon = cri.Conditions.LastOrDefault();
            if (lastCon != null) lastCon.Relationship = Relationship.AND;
            var con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = user.CompanyId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForCurrentUserWechat(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForCurrentUserWechat(cri, currentUserId, request.type);
        }

        /// <summary>
        /// 获取部门内所有数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForDepartmentLeader(WebApiRequest request, int currentUserId, string FieldName, string EqualFieldName)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForDepartmentLeader(cri, currentUserId, FieldName, EqualFieldName, request.type);
        }

        /// <summary>
        /// 获取部门内所有数据
        /// </summary>
        /// <param name="cri"></param>
        /// <param name="currentUserId"></param>
        /// <param name="type"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForDepartmentLeader(Criteria cri, int currentUserId, string FieldName,string EqualFieldName, RequestType? type = null)
        {
            var parser = new BusinessObjectParser();
            var user = UserManager.GetUser(currentUserId);
            List<Employee> list = new List<Employee>();
            GetOrganizationAllUsers("D", user.OrganizationCode, parser, user.CompanyId, ref list);
            if (list.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            if (type != RequestType.SearchApproved)
            {
                GetCriteria(ref cri, list, FieldName, EqualFieldName);
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 获取分支机构(记账公司)内所有数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForBranchLeader(WebApiRequest request, int currentUserId, string FieldName, string EqualFieldName)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForBranchLeader(cri, currentUserId, FieldName, EqualFieldName, request.type);
        }

        /// <summary>
        /// 获取分支机构(记账公司)内所有数据
        /// </summary>
        /// <param name="cri"></param>
        /// <param name="currentUserId"></param>
        /// <param name="type"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForBranchLeader(Criteria cri, int currentUserId, string FieldName, string EqualFieldName, RequestType? type = null)
        {
            var parser = new BusinessObjectParser();
            var user = EmployeeManager.GetEmployee(currentUserId);
            List<Employee> list = new List<Employee>();
            GetOrganizationAllUsers("B", user.InvCompanyId, parser, user.CompanyId, ref list);
            if (list.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            if (type != RequestType.SearchApproved)
            {
                GetCriteria(ref cri, list, FieldName, EqualFieldName);
            }
            var response = Search(cri);
            return response;
        }
        /// <summary>
        /// 获取薪酬方案所有员工数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForSalaryLine(WebApiRequest request, int currentUserId, string FieldName, string EqualFieldName)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return GetRecordsForSalaryLine(cri, currentUserId, FieldName, EqualFieldName, request.type);
        }

        /// <summary>
        /// 获取薪酬方案所有员工数据
        /// </summary>
        /// <param name="cri"></param>
        /// <param name="currentUserId"></param>
        /// <param name="type"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsForSalaryLine(Criteria cri, int currentUserId, string FieldName, string EqualFieldName, RequestType? type = null)
        {
            var parser = new BusinessObjectParser();
            var user = EmployeeManager.GetEmployee(currentUserId);
            List<Employee> list = new List<Employee>();
            GetSalaryAllUsers("B", user.InvCompanyId, parser, user.UserId, ref list);
            if (list.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            if (type != RequestType.SearchApproved)
            {
                GetCriteria(ref cri, list, FieldName, EqualFieldName);
            }
            var response = Search(cri);
            return response;
        }
        /// <summary>
        /// 获取薪酬方案所有的用户
        /// </summary>
        /// <param name="OrgCode"></param>
        /// <param name="list"></param>
        public void GetSalaryAllUsers(string Type /*D:部门，B：记账公司*/, string OrgCode, BusinessObjectParser parser, int? userid, ref List<Employee> list)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userid;
            con.Relationship = Relationship.AND;
            var ret = parser.Search<SalaryAuthorLine>(cri);
            if (ret.ResultFlag == false) throw new Exception(ret.ResultMessage);
            cri = new Criteria();
            foreach (var sal in ret.BusinessObjects)
            {
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = sal.DocEntry;
                con.Relationship = Relationship.OR;
            }
            var ret1 = parser.Search<SalarySolutionLine>(cri);
            if (ret1.ResultFlag == false) throw new Exception(ret1.ResultMessage);
            cri = new Criteria();
            foreach (var ssl in ret1.BusinessObjects)
            {
                con = cri.Conditions.New();
                con.FieldName = "EmployeeId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ssl.EmployeeId;
                con.Relationship = Relationship.OR;
            }
            var ret2 = parser.Search<Employee>(cri);
            if (ret2.ResultFlag == false) throw new Exception(ret2.ResultMessage);
            if (ret2.ResultFlag)
            {
                list = ret2.BusinessObjects.ToList();
            }
        }
        /// <summary>
        /// 组合查询条件
        /// </summary>
        /// <param name="cri"></param>
        /// <param name="list"></param>
        public void GetCriteria(ref Criteria cri, List<Employee> list, string FieldName,string EqualFieldName)
        {
            var lastCon = cri.Conditions.LastOrDefault();
            if (lastCon != null) lastCon.Relationship = Relationship.AND;
            var index = 0;
            foreach (var item in list)
            {
                if (string.IsNullOrEmpty(item.UserId.ToString()))
                {
                    continue;
                }
                if (list.Count == 1)
                {
                    var con = cri.Conditions.New();
                    con.FieldName = FieldName;
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                    con.Relationship = Relationship.AND;
                }
                if (list.Count == 2)
                {
                    #region index==0
                    if (index == 0)
                    {
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.OR;
                    }
                    #endregion

                    #region index==1
                    if (index == 1)
                    {
                        var con = cri.Conditions.New();
                        con.BracketCloseNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.AND;
                    }
                    #endregion
                }
                if (list.Count > 2)
                {
                    #region index==0
                    if (index == 0)
                    {
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.OR;
                    }
                    #endregion

                    #region index=list.Count-1
                    else if (index == list.Count - 1)
                    {
                        var con = cri.Conditions.New();
                        con.BracketCloseNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.AND;
                    }
                    #endregion

                    #region index>0 and index<list.Count-1
                    else
                    {
                        var con = cri.Conditions.New();
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.OR;
                    }
                    #endregion
                }
                index++;
            }
        }


        /// <summary>
        /// 获取部门下所有的用户
        /// </summary>
        /// <param name="OrgCode"></param>
        /// <param name="list"></param>
        public void GetOrganizationAllUsers(string Type /*D:部门，B：记账公司*/, string OrgCode, BusinessObjectParser parser, string CompanyId, ref List<Employee> list)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = Type == "D" ? "OrganizationCode" : "InvCompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = OrgCode;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = CompanyId;
            var ret = parser.Search<Employee>(cri);
            if (ret.ResultFlag)
            {
                list = ret.BusinessObjects.ToList();
            }
        }

        /// <summary>
        /// 接口控制层
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <param name="ModuleType"></param>
        /// <returns></returns>
        public WebApiResponse APIController(WebApiRequest request, int CurrentUserId, string ModuleType, string FieldName, string EqualFieldName)
        {
            try
            {
                #region 数据权限验证，决定走哪个接口
                var user = UserManager.GetUser(CurrentUserId);
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.NoLoad;
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CurrentUserId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "ModulCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ModuleType;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                var ret = parser.Search<DataAuthorization>(cri);
                if (!ret.ResultFlag)
                {
                    return GetRecordsForCurrentUser(request, CurrentUserId);
                }
                var Entity = ret.BusinessObjects.FirstOrDefault();
                if (Entity == null || string.IsNullOrEmpty(Entity.UniqueId.ToString()))
                {
                    return GetRecordsForCurrentUser(request, CurrentUserId);
                }
                else
                {
                    switch (Entity.DataPermissionRange)
                    {
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.SalarySolutionLine:
                            return GetRecordsForSalaryLine(request, CurrentUserId, FieldName, EqualFieldName);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.ALL:
                            return GetRecords(request);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.Company:
                            return GetRecordsForCompany(request, CurrentUserId);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.InvCompany:
                            return GetRecordsForBranchLeader(request, CurrentUserId, FieldName, EqualFieldName);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.Department:
                            return GetRecordsForDepartmentLeader(request, CurrentUserId, FieldName, EqualFieldName);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.Self:
                            return GetRecordsForCurrentUser(request, CurrentUserId);
                        default:
                            return GetRecordsForCurrentUser(request, CurrentUserId);
                    }
                }
                #endregion
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }

        /// <summary>
        /// 小程序
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <param name="ModuleType"></param>
        /// <returns></returns>
        public WebApiResponse APIControllerWechat(WebApiRequest request, int CurrentUserId, string ModuleType, string FieldName, string EqualFieldName)
        {
            try
            {
                #region 数据权限验证，决定走哪个接口
                var user = UserManager.GetUser(CurrentUserId);
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.NoLoad;
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CurrentUserId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "ModulCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ModuleType;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                var ret = parser.Search<DataAuthorization>(cri);
                if (!ret.ResultFlag)
                {
                    return GetRecordsForCurrentUserWechat(request, CurrentUserId);
                }
                var Entity = ret.BusinessObjects.FirstOrDefault();
                if (Entity == null || string.IsNullOrEmpty(Entity.UniqueId.ToString()))
                {
                    return GetRecordsForCurrentUserWechat(request, CurrentUserId);
                }
                else
                {
                    switch (Entity.DataPermissionRange)
                    {
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.ALL:
                            return GetRecords(request);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.Company:
                            return GetRecordsForCompany(request, CurrentUserId);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.InvCompany:
                            return GetRecordsForBranchLeader(request, CurrentUserId, FieldName, EqualFieldName);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.Department:
                            return GetRecordsForDepartmentLeader(request, CurrentUserId, FieldName, EqualFieldName);
                        case global::MagicBox.MagicBoxEnumerator.emDataPermissionRange.Self:
                            return GetRecordsForCurrentUserWechat(request, CurrentUserId);
                        default:
                            return GetRecordsForCurrentUserWechat(request, CurrentUserId);
                    }
                }
                #endregion
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }
    }
}
