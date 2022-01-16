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

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 合同
    /// </summary>
    public class WorkReportManager : DocumentData<WorkReport>
    {
        public WorkReportManager()
        {
            ApproveObjectEvent += WorkReportManager_ApproveObjectEvent;
        }

        private void WorkReportManager_ApproveObjectEvent(WorkReport diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "WorkReport";
                approveNote.BusinessObjectType = "WorkReportViewModel";
                approveNote.BusienssObjectHtml = "Views/WorkReport/WorkReport.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 有权限
        ///     1、客户创建者
        ///     2、业务负责人
        ///     3、名下所有业务员
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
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
                        //#region 业务负责人
                        //con.Relationship = Relationship.OR;
                        //con = cri.Conditions.New();
                        //con.FieldName = "OwnerId";
                        //con.Operation = emOperateSymbol.EQUAL;
                        //con.ConditionValue = currentUserId;
                        //#endregion
                        #region 当前权限下的所有业务的数据
                        var list = AuthorityManager.GetAuthUserList(currentUserId,"WorkReport");
                        foreach (var au in list)
                        {
                            if (au.isUser == false) continue;
                            con.Relationship = Relationship.OR;
                            con = cri.Conditions.New();
                            con.FieldName = "CreatorId";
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
        /// 保存
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(WorkReport entity, int currentUserId)
        {
            return base.Save(entity, currentUserId);
            //MessageRecordsManager.SendAlertMessage(new MagicBox.Models.SendMessageEntity {
            //subject = "工作汇报",
            //content = 
            //}, currentUserId);
        }
    }
}
