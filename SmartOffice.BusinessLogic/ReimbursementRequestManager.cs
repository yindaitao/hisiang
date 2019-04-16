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

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 报销申请单
    /// </summary>
    public class ReimbursementRequestManager : DocumentData<ReimbursementRequest>
    {
        public ReimbursementRequestManager()
        {
            ApproveObjectEvent += ReimbursementRequestManager_ApproveObjectEvent;
        }

        private void ReimbursementRequestManager_ApproveObjectEvent(ReimbursementRequest diEntity, MagicBox.Models.IApprovalNote approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "ReimbursementRequest";
                approveNote.BusinessObjectType = "ReimbursementRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/ReimbursementRequest/ReimbursementRequest.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 添加单据
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public new WebApiResponse Save(ReimbursementRequest entity, int currentUserId)
        {
            var result = base.Save(entity, currentUserId);
            if (result.RecordCount == 1 && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                #region
                /// <summary>
                /// 公众号Id
                /// </summary>
                var appId = System.Configuration.ConfigurationManager.AppSettings["appId_OfficialAccounts"];
                /// <summary>
                /// 公众号
                /// </summary>
                var appSecret = System.Configuration.ConfigurationManager.AppSettings["appSecret_OfficialAccounts"];

                /// <summary>
                /// 小程序
                /// </summary>
                var appId_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appId_MiniProgram"];
                /// <summary>
                /// 小程序
                /// </summary>
                var appSecret_miniProgram = System.Configuration.ConfigurationManager.AppSettings["appSecret_MiniProgram"];
                #endregion

                var template = Common.GetTemplate("ReimbursementRequest.json");
                var json = template.Replace("{WeChatOpenId}", UserManager.GetUser(currentUserId).WechatOpenID)
                    .Replace("{url}", "http://oa.magicdata.net.cn")
                    .Replace("{miniprogramAppId}", appId_miniProgram)
                    .Replace("{DocEntry}", entity.DocEntry.ToString())
                    .Replace("{first}", "您收到一张单据，请求审批")
                    .Replace("{keyword1}", "报销单")
                    .Replace("{keyword2}", entity.DocEntry.ToString())
                    .Replace("{keyword3}", entity.Creator)
                    .Replace("{keyword4}", entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff"))
                    .Replace("{remark}", entity.Remarks);


                var ac = MagicBox.WeChat.SDK.GetWeChatAccessToken(appId, appSecret);
                var wechatResult = MagicBox.WeChat.SDK.sendMessage(json, ac.access_token);
            }
            return result;
        }

        /// <summary>
        /// 更新申请单
        ///     1、先把源单据删除
        ///     2、再进行保存
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse Update(ReimbursementRequest entity, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var resultSearch = parser.Search<IReimbursementRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                try
                {
                    parser.BeginTransaction();
                    var oldEntity = resultSearch.BusinessObjects.FirstOrDefault();
                    oldEntity.Delete();
                    var resultSave = parser.Save<IReimbursementRequest>(oldEntity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    foreach (var item in entity.ReimbursementRequestLines)
                        item.UIStatus = Enumerator.emUIStatus.New;


                    var result = Save(entity, currentUserId);

                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw ex;
                }

                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = entity
                };
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse Delete(ReimbursementRequest entity)
        {
            if (entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                throw new Exception("申请单已进入审批流程，不允许删除！");
            }
            entity.Delete();
            var parser = new BusinessObjectParser();
            var result = parser.Save<IReimbursementRequest>(entity);
            if (result.ResultFlag == false)
            {
                throw new Exception(result.ResultMessage);
            }
            return new WebApiResponse
            {
                RecordCount = 1,
                data = "successfully"
            };
        }
    }
}
