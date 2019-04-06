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
    /// 组织框架管理
    /// </summary>
    public class OrganizationManager : MasterData<IOrganization>
    {

        /// <summary>
        /// 
        /// </summary>
        /// <param name="uiEntities"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public new WebApiResponse Save(IOrganization Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                var result = Save(parser, Entity);
                return result;
            }
            catch (Exception ex)
            {
                throw ex;
            }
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
                OrganizationObj.UIStatus = SmartOffice.Enumerator.emUIStatus.Delete;
                var result = Save(parser, OrganizationObj);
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
        /// <param name="organization"></param>
        /// <returns></returns>
        public static IList<OrganizationUser> GetTreeOrganization(WebApiRequest request, IList<OrganizationUser> OUList = null, string organization = "-1")
        {
            IList<OrganizationUser> oul = null;
            if (OUList == null)
                oul = new List<OrganizationUser>();
            else
                oul = OUList;
            var organizationList = GetParentOrganization(request, organization);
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
                GetTreeOrganization(request, ou.children, line.Code);
                oul.Add(ou);
            }

            return oul;
        }
        /// <summary>
        /// 获取树形组织机构App
        /// </summary>
        /// <param name="OUList"></param>
        /// <param name="organization"></param>
        /// <returns></returns>
        public static IList<OrganizationUser> GetTreeOrganizationApp(IList<OrganizationUser> OUList = null, string organization = "-1")
        {
            IList<OrganizationUser> oul = null;
            if (OUList == null)
                oul = new List<OrganizationUser>();
            else
                oul = OUList;
            var organizationList = GetParentOrganization(null, organization);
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
                GetTreeOrganization(null, ou.children, line.Code);
                oul.Add(ou);
            }

            return oul;
        }
        /// <summary>
        /// 根据父项代码获取组织
        /// </summary>
        /// <param name="organizationCode"></param>
        /// <returns></returns>
        public static IList<IOrganization> GetParentOrganization(WebApiRequest request, string organizationCode = "-1")
        {
            var oul = new List<OrganizationUser>();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ParentId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = organizationCode;
            con.Relationship = Relationship.AND;
            //检索条件
            var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
            //UI的检索条件转换成DI检索条件
            MagicBoxSystemUtilities.CreateCriteria(cri, SearchCriteria);

            var parser = new BusinessObjectParser();
            var result = parser.Search<IOrganization>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects;
        }

    }
}
