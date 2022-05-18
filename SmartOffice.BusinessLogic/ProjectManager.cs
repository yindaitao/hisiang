using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 项目管理
    /// </summary>
    public class ProjectManager : MasterData<IProject>
    {
        /// <summary>
        /// 获取当前分支的数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            var parser = new BusinessObjectParser();
            #region 数据所有权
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
                        #region 商务
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = "SalesId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        con.Relationship = Relationship.OR;
                        #endregion
                        #region 当前权限下的所有业务的数据
                        var list = AuthorityManager.GetAuthUserList(currentUserId, "Project");
                        foreach (var au in list)
                        {   
                            if (au.isUser == false) continue;
                            con.Relationship = Relationship.OR;
                            con = cri.Conditions.New();
                            con.FieldName = "ManagerId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = au.Code;
                        }
                        #endregion
                        #region 团队
                        var ccri = cri.ChildCriterias.New();
                        ccri.Relationship = Relationship.OR;
                        ccri.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
                        ccri.BusinessObjectTypeName = "ProjectTeam";
                        con = ccri.Conditions.New();
                        con.FieldName = "MemberId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        con.Relationship = Relationship.AND;

                        //con = ccri.Conditions.New();
                        //con.FieldName = "MemberId";
                        //con.Operation = emOperateSymbol.NOT_EQUAL;
                        //con.ConditionValue = "MemberId";
                        //con.ConditionType = emConditionType.FieldCompare;

                        #endregion
                        con.BracketCloseNum = 1;
                    }
                }
            }
            #endregion
            var response = new WebApiResponse();
            response.data = parser.Search<Project>(cri).BusinessObjects;
            response.RecordCount = parser.SearchCounter<Project>(cri);
            return response;
        }

    }
}
