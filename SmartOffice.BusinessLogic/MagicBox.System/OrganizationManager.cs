using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 组织框架管理
    /// </summary>
    public class OrganizationManager : MasterData<IOrganization>
    {
        /// <summary>
        /// 得到组织架构的分支机构
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetBranchCompanyEntity(WebApiRequest request)
        {
            var childEntity = base.GetRecords(request);
            if (childEntity == null || childEntity.RecordCount <= 0)
            {
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            bool flag = false;
            var parser = new BusinessObjectParser();
            var aimEntity = (childEntity.data as IList<IOrganization>)[0];
            while (aimEntity != null && aimEntity.OrganizationType != MagicBoxEnumerator.emOrganizationType.Branch)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = aimEntity.ParentId;
                con.Relationship = Relationship.AND;
                var result = parser.Search<Organization>(cri);
                if (!result.ResultFlag)
                {
                    flag = true;
                    throw new Exception("查询父节点错误:" + result.ResultMessage);
                }
                aimEntity = result.BusinessObjects.FirstOrDefault();
            }
            if (aimEntity == null)
            {
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = aimEntity
            };
        }

        /// <summary>
        /// 删除部门
        /// </summary>
        /// <param name="Code">部门编号</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse Delete(string Code, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                parser = new BusinessObjectParser();
                var UserhResults = parser.Search<IUser>(cri);
                if (UserhResults.ResultFlag == false) throw new Exception(UserhResults.ResultMessage);
                if (UserhResults.BusinessObjects.FirstOrDefault().UserType == MagicBoxEnumerator.emUserType.User)
                {
                    return new WebApiResponse
                    {
                        RecordCount = 0,
                        data = "无权限！"
                    };
                }
                var cri_O = new Criteria();
                var con_O = cri_O.Conditions.New();
                con_O.FieldName = "Code";
                con_O.Operation = emOperateSymbol.EQUAL;
                con_O.ConditionValue = Code;
                parser = new BusinessObjectParser();
                var OrganizationResults = parser.Search<Organization>(cri_O);
                var OrganizationObj = OrganizationResults.BusinessObjects.FirstOrDefault();
                OrganizationObj.UIStatus = MagicBoxEnumerator.emUIStatus.Delete;
                var result = Save(OrganizationObj, currentUserId, parser);
                return result;
            }
            catch (Exception ex)
            {
                throw ex;
            }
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
        /// 获取树形组织机构App
        /// </summary>
        /// <param name="OUList"></param>
        /// <param name="ParentId"></param>
        /// <returns></returns>
        public static IList<OrganizationUser> GetTreeOrganizationApp(int currentUserId, WebApiRequest request, IList<OrganizationUser> OUList = null, string ParentId = "-1")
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
                    type = line.OrganizationType.ToString(),
                    remark = line.Remarks,
                    Activated = line.Activated
                };
                //加载下级
                GetTreeOrganization(currentUserId, request, line.Code, ou.children);
                oul.Add(ou);
            }

            return oul;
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


        #region 获取所选组织架构下所有子集集合(非树形)
        /// <summary>
        /// 获取树形组织机构(父项前端传)
        /// </summary>
        /// <param name="OUList"></param>
        /// <param name="organization"></param>
        /// <returns></returns>
        public IList<Organization> GetTreeOrganizationByParentId(WebApiRequest request, int CurrentId)
        {
            var cri = new Criteria();
            var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
            //UI的检索条件转换成DI检索条件
            MagicBoxSystemUtilities.CreateCriteria(cri, SearchCriteria);

            var parser = new BusinessObjectParser();
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            List<Organization> list = new List<Organization>();
            var cri1 = new Criteria();
            var con = cri1.Conditions.New();
            con.FieldName = "Activated";
            con.ConditionValue = "Y";
            con.ConditionType = emConditionType.FieldValue;
            con.Operation = emOperateSymbol.EQUAL;
            con.Relationship = Relationship.AND;
            con = cri1.Conditions.New();
            con.FieldName = "CompanyId";
            con.ConditionValue = UserManager.GetUser(CurrentId).CompanyId;
            con.ConditionType = emConditionType.FieldValue;
            con.Relationship = Relationship.AND;
            con.Operation = emOperateSymbol.EQUAL;
            var alldata = parser.Search<Organization>(cri1);

            //包含本身
            string ConditionValue = "";
            foreach (var item in cri.Conditions)
            {
                if (item.FieldName == "Code")
                {
                    ConditionValue = item.ConditionValue.ToString(); break;
                }
            }
            var selfItem = alldata.BusinessObjects.ToList().FindAll(C => C.Code == ConditionValue);
            foreach (var item in selfItem)
            {
                list.Add(item);
                GetListOrganizationByParentId(ref list, alldata.BusinessObjects.ToList(), item.Code);
            }
            return list;
        }
        /// <summary>
        /// 根据父项代码获取组织(父项前端传)
        /// </summary>
        /// <param name="organizationCode"></param>
        /// <returns></returns>
        private void GetListOrganizationByParentId(ref List<Organization> _list, List<Organization> BaseData, string ParentId = "-1")
        {
            var searchList = BaseData.FindAll(c => c.ParentId == ParentId);
            foreach (var item in searchList)
            {
                _list.Add(item);
                GetListOrganizationByParentId(ref _list, BaseData, item.Code);
            }
        }
        #endregion

    }
}
