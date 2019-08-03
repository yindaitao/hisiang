using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Data;
using MagicBox.Models;
using SmartOffice.Models;
using SmartOffice.BusinessLogic.Common;
using MagicBox.Log;
using System.Reflection;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 系统内单据的事件通知
    /// </summary>
    /// <param name="parser"></param>
    /// <param name="bo"></param>
    public delegate void DelegateApproveNoticeInternal(BusinessObjectParser parser, object bo);

    /// <summary>
    /// 系统外单据的事件通知
    /// </summary>
    /// <param name="approveStatus"></param>
    /// <param name="entity"></param>
    public delegate void DelegateApproveNoticeExternal(MagicBoxEnumerator.emApproveStatus approveStatus, IApprovalNote entity);

    /// <summary>
    /// 审核阶段
    /// </summary>
    public class ApprovalNoteManager : DocumentData<ApprovalNote>
    {
        /// <summary>
        /// 审批完成后触发
        /// </summary>
        public event DelegateApproveNoticeInternal ApproveNoticeInteralEvent;

        /// <summary>
        /// 系统外事件通知
        /// </summary>
        public event DelegateApproveNoticeExternal ApproveNoticeExternalEvent;

        /// <summary>
        /// 查询数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int CurrentUserId)
        {
            try
            {
                #region 条件
                var criteria = MagicBoxSystemUtilities.AdpaterCriteria(request);
                if (criteria.Conditions.Count > 0)
                {
                    if (criteria.Conditions.FirstOrDefault().BracketOpenNum == null)
                        criteria.Conditions.FirstOrDefault().BracketOpenNum = 1;
                    else
                        criteria.Conditions.FirstOrDefault().BracketOpenNum += 1;
                    if (criteria.Conditions.LastOrDefault().BracketCloseNum == null)
                        criteria.Conditions.LastOrDefault().BracketCloseNum = 1;
                    else
                        criteria.Conditions.LastOrDefault().BracketCloseNum += 1;
                }
                #endregion
                if (CurrentUserId != 1)
                {
                    var lastCon = criteria.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = criteria.Conditions.New();
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = CurrentUserId;
                }
                #region 响应结果
                var response = Search(criteria);
                #endregion
                return response;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public DataTable GetRecordsone(int CurrentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                Criteria cri = new Criteria();
                cri.QueryString = @"select BusinessType, count(BusinessType) as SL from ApprovalNote where Canceled='N' and Closed='N' and DocStatus='O' and ApproveStatus='P' and CreatorId='{0}'
group by BusinessType; ";
                cri.QueryString = string.Format(cri.QueryString, CurrentUserId);
                DataTable dt = parser.Search(cri);
                return dt;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="uiEntity"></param>
        /// <returns></returns>
        public WebApiResponse Save(ApprovalNote Entity)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.Template;
            var parser = new BusinessObjectParser();
            var approvalTemplateSearchResult = parser.Search<IApprovalTemplate>(cri);
            if (approvalTemplateSearchResult.ResultFlag == false) throw new Exception(approvalTemplateSearchResult.ResultMessage);
            //获取审批模板
            var approvalTemplate = approvalTemplateSearchResult.BusinessObjects.FirstOrDefault();
            if (approvalTemplate == null) { throw new Exception("找不到可用模板"); }
            if (approvalTemplate.Activated == Core.Data.Enumerator.emYesOrNo.No) { throw new Exception("模板处于关闭状态，请稍后再试!或联系管理员..."); }
            switch (string.IsNullOrEmpty(approvalTemplate.QueryString))
            {
                case true:
                    #region 模板不存在判断条件
                    ApproveHandle(parser, Entity, approvalTemplate);
                    #endregion
                    break;
                case false:
                    #region 模板存在判断条件
                    var primaryValue = Entity.BusinessOrderNo.ToString();
                    var flag = Convert.ToInt32(parser.ExecuteScalar(approvalTemplate.QueryString.Replace("{key}", primaryValue))) > 0;
                    if (flag)
                    {
                        #region 添加条件
                        ApproveHandle(parser, Entity, approvalTemplate);
                        #endregion
                    }
                    else
                    {
                        #region 不满足条件
                        ApproveHandle(parser, Entity, approvalTemplate);
                        #endregion
                    }
                    #endregion
                    break;
                default:
                    break;
            }
            return GetRecords(new WebApiRequest
            {
                type = RequestType.Search,
                Parameter = Newtonsoft.Json.JsonConvert.SerializeObject(new UICriteria
                {
                    Conditions = new List<UICondition> {
                       new UICondition {
                           FieldName = "DocEntry",
                           Operation = emOperateSymbol.EQUAL,
                           ConditionValue = Entity.DocEntry
                       }
                   }
                })
            });
        }

        private void ApproveHandle(BusinessObjectParser parser, ApprovalNote Entity, IApprovalTemplate approvalTemplate)
        {
            string message = string.Empty;
            switch (Entity.ApproveStatus)
            {
                case Core.Data.Enumerator.emApproveStatus.Pending:
                    break;
                case Core.Data.Enumerator.emApproveStatus.Approved:
                    #region 审批同意
                    var currentStage = approvalTemplate.ApprovalTemplateStages.Where(key => key.StageCode == Entity.ApprovalStage).FirstOrDefault();
                    #region 查询出所有步骤
                    var cri = new Criteria();
                    var seaStageCons = cri.Conditions.New();
                    seaStageCons.FieldName = "Activated";
                    seaStageCons.Operation = emOperateSymbol.EQUAL;
                    seaStageCons.ConditionValue = "Y";
                    var _seaResultStages = parser.Search<IApprovalStage>(cri);
                    if (!_seaResultStages.ResultFlag)
                    {
                        throw new Exception("查询步骤错误:" + _seaResultStages.ResultMessage);
                    }
                    #endregion
                    parser.BeginTransaction();
                    try
                    {
                        bool isNextStage = false;
                        foreach (var itemNextStage in approvalTemplate.ApprovalTemplateStages.Where(c => c.StageCode != Entity.ApprovalStage && c.LineNum > currentStage.LineNum).OrderBy(c => c.LineNum).ToList())
                        {
                            var _NextStageEntity = _seaResultStages.BusinessObjects.Where(c => c.Code == itemNextStage.StageCode).FirstOrDefault();
                            if (_NextStageEntity != null)
                            {
                                if (string.IsNullOrEmpty(_NextStageEntity.QueryString))
                                {
                                    NextStage(parser, Entity, itemNextStage.StageCode, isNextStage, _NextStageEntity);
                                    break;
                                }
                                else
                                {
                                    var sql = _NextStageEntity.QueryString.Replace("{ref1}", Entity.ref1).Replace("{ref2}", Entity.ref2).Replace("{ref3}", Entity.ref3).Replace("{ref4}", Entity.ref4).Replace("{ref5}", Entity.ref5);
                                    #region 系统内单据
                                    if (Entity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                                    {
                                        var primaryValue = Entity.BusinessOrderNo.ToString();
                                        sql = sql.Replace("{key}", primaryValue);
                                    }
                                    #endregion                                    
                                    if (Convert.ToInt32(parser.ExecuteScalar(sql)) > 0)
                                    {
                                        NextStage(parser, Entity, itemNextStage.StageCode, isNextStage, _NextStageEntity);
                                        break;
                                    }
                                }
                            }
                        }
                        #region 中间步骤
                        if (isNextStage)//中间步骤
                        {
                            #region 回写审批中、更新Note
                            #region 回写审批中
                            var _ANAss = typeof(ApprovalNote).Assembly;
                            var _AimRequestObj = _ANAss.CreateInstance(Entity.AssemblyName);

                            cri = new Criteria();
                            var con = cri.Conditions.New();
                            con.PropertyName = Entity.BusinessOrderKey;
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.BusinessOrderNo;

                            var _AimBoSearchResult = parser.Search(_AimRequestObj.GetType(), cri);
                            if (_AimBoSearchResult.ResultFlag == false) throw new Exception(_AimBoSearchResult.ResultMessage);
                            var _AimRequestEntity = _AimBoSearchResult.BusinessObjects.FirstOrDefault();
                            foreach (PropertyInfo item in _AimRequestEntity.GetType().GetProperties())
                            {
                                if (item.Name == "_IsApproving")
                                {
                                    item.SetValue(_AimRequestEntity, MagicBox.MagicBoxEnumerator.emYesOrNo.Yes);
                                }
                            }
                            //设置业务订单的状态为已更改
                            (_AimRequestEntity as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                            //保存业务对象
                            var _boSaveResult = parser.Save(_AimRequestObj.GetType(), _AimRequestEntity);
                            if (_boSaveResult.ResultFlag == false) throw new Exception(_boSaveResult.ResultMessage);
                            #endregion

                            #region 更新Note
                            cri = new Criteria();
                            con = cri.Conditions.New();
                            con.FieldName = "BusinessType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.BusinessType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "BusinessOrderNo";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.BusinessOrderNo;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "ApprovalStage";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.ApprovalStage;

                            var approvalNoteSearchResult = parser.Search<IApprovalNote>(cri);
                            if (approvalNoteSearchResult.ResultFlag == false) throw new Exception(approvalNoteSearchResult.ResultMessage);
                            foreach (var note in approvalNoteSearchResult.BusinessObjects)
                            {
                                if (note.ApproveStatus != Core.Data.Enumerator.emApproveStatus.Pending)
                                {
                                    continue;
                                }
                                #region 处理同一审批阶段的其他审批记录单据
                                note.ApprovalTime = DateTime.Now;
                                note.Approver = Entity.Approver;
                                note.ApproveStatus = Entity.ApproveStatus;
                                note.ApprovalComments = Entity.ApprovalComments;
                                if (note.ApproveStatus != MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
                                {
                                    note.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    note.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                }
                                note.UpdatorId = Entity.UpdatorId;
                                note.UpdateDate = DateTime.Now;
                                var noteSaveResult = parser.Save<IApprovalNote>(note);
                                if (noteSaveResult.ResultFlag == false) throw new Exception(noteSaveResult.ResultMessage);
                                #endregion

                                #region 关闭未读信息
                                AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, Entity.Approver.Value);
                                #endregion
                            }
                            #endregion
                            #endregion

                            #region 推送发起人结果
                            #region 给发起人推送消息(后台)
                            try
                            {
                                var content = "您提交的申请单" + Entity.BusinessOrderNo + "【" + Entity.Creator + "】";
                                switch (Entity.ApproveStatus)
                                {
                                    case Core.Data.Enumerator.emApproveStatus.Approved:
                                        content += "已同意您的请求！";
                                        break;
                                    case Core.Data.Enumerator.emApproveStatus.Rejected:
                                        content += "拒绝了您的申请！";
                                        break;
                                }
                                AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批提醒", content);
                            }
                            catch (Exception exx)
                            {
                                LogHelper.Write(exx.Message.ToString());
                            }
                            #endregion

                            #region 给发起人推送微信消息
                            try
                            {
                                var MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-{requestType}【" + Entity.Creator + "】已同意您的请求！";
                                SendMessageToWechat(parser, Entity, MessAge);
                            }
                            catch (Exception exx)
                            {
                                LogHelper.Write(exx.Message.ToString());
                            }
                            #endregion
                            #endregion
                        }
                        #endregion
                        #region 最后一个步骤
                        if (isNextStage == false)//末端步骤
                        {
                            #region 回写审批完成
                            #region 系统内单据流程
                            if (Entity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                            {
                                var ass = typeof(ApprovalNote).Assembly;
                                var newObj = ass.CreateInstance(Entity.AssemblyName);
                                cri = new Criteria();
                                var coni = cri.Conditions.New();
                                coni.PropertyName = Entity.BusinessOrderKey;
                                coni.Operation = emOperateSymbol.EQUAL;
                                coni.ConditionValue = Entity.BusinessOrderNo;

                                var boSearchResult = parser.Search(newObj.GetType(), cri);
                                if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
                                var bo = boSearchResult.BusinessObjects.FirstOrDefault();
                                (bo as IApprove).ApproveStatus = Entity.ApproveStatus;
                                (bo as IApprove).ApproveComments = Entity.ApprovalComments;
                                (bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                                foreach (PropertyInfo item in bo.GetType().GetProperties())
                                {
                                    if (item.Name == "_IsApproving")
                                    {
                                        item.SetValue(bo, MagicBoxEnumerator.emYesOrNo.No);
                                    }
                                }
                                var boSaveResult = parser.Save(newObj.GetType(), bo);
                                if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);

                                ApproveNoticeInteralEvent?.Invoke(parser, bo);

                                var BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
                                message = "【" + BusinessObject + "】【" + Entity.BusinessOrderNo.ToString() + "】已审批完成";
                            }
                            #endregion
                            #region 系统外单据流程
                            if (Entity.ApproveType == MagicBoxEnumerator.emApproveType.External)
                            {
                                //调用一个回写方法
                                ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Approved, Entity);
                            }
                            #endregion
                            #endregion

                            #region 关闭审批记录
                            cri = new Criteria();
                            var con = cri.Conditions.New();
                            con.FieldName = "BusinessType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.BusinessType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "BusinessOrderNo";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.BusinessOrderNo;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "ApprovalStage";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = Entity.ApprovalStage;

                            var approvalNoteSearchResult = parser.Search<IApprovalNote>(cri);
                            if (approvalNoteSearchResult.ResultFlag == false) throw new Exception(approvalNoteSearchResult.ResultMessage);
                            foreach (var note in approvalNoteSearchResult.BusinessObjects)
                            {
                                if (note.ApproveStatus != Core.Data.Enumerator.emApproveStatus.Pending)
                                {
                                    continue;
                                }
                                #region 处理同一审批阶段的其他审批记录单据
                                note.ApprovalTime = DateTime.Now;
                                note.Approver = Entity.Approver;
                                note.ApproveStatus = Entity.ApproveStatus;
                                note.ApprovalComments = Entity.ApprovalComments;
                                if (note.ApproveStatus != MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
                                {
                                    note.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    note.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                }
                                note.UpdatorId = Entity.UpdatorId;
                                note.UpdateDate = DateTime.Now;
                                var noteSaveResult = parser.Save<IApprovalNote>(note);
                                if (noteSaveResult.ResultFlag == false) throw new Exception(noteSaveResult.ResultMessage);
                                #endregion

                                //关闭未读信息
                                AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, Entity.Approver.Value);

                            }
                            #endregion

                            #region 推送审批结果的消息

                            //推送自己一条消息，表示数据已处理
                            AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批完成消息", message);

                            #region 给发起人推送微信消息
                            var MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-{requestType}已审批完成！";
                            SendMessageToWechat(parser, Entity, MessAge);
                            #endregion
                            #endregion
                        }
                        #endregion
                        parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    }
                    catch (Exception ex)
                    {
                        parser.EndTransaction(Database.TransactionOptions.Rollback);
                        throw ex;
                    }
                    #endregion
                    break;
                case Core.Data.Enumerator.emApproveStatus.Rejected:
                    #region 审批拒绝
                    parser.BeginTransaction();
                    try
                    {
                        #region 回写拒绝、更新Note
                        #region 回写拒绝
                        var _Rass = typeof(ApprovalNote).Assembly;
                        var _RnewObj = _Rass.CreateInstance(Entity.AssemblyName);

                        cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.PropertyName = Entity.BusinessOrderKey;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = Entity.BusinessOrderNo;

                        var _boSearchResult = parser.Search(_RnewObj.GetType(), cri);
                        if (_boSearchResult.ResultFlag == false) throw new Exception(_boSearchResult.ResultMessage);
                        var _bo = _boSearchResult.BusinessObjects.FirstOrDefault();
                        (_bo as IApprove).ApproveStatus = Entity.ApproveStatus;
                        (_bo as IApprove).ApproveComments = Entity.ApprovalComments;
                        (_bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                        var _RboSaveResult = parser.Save(_RnewObj.GetType(), _bo);
                        if (_RboSaveResult.ResultFlag == false) throw new Exception(_RboSaveResult.ResultMessage);
                        #endregion

                        #region 更新Note
                        Entity.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                        var _RResult = parser.Save<IApprovalNote>(Entity);
                        if (!_RResult.ResultFlag)
                        {
                            throw new Exception("拒绝更新错误:" + _RResult.ResultMessage);
                        }
                        #endregion
                        #endregion

                        #region 推送发起人结果
                        #region 给发起人推送消息(后台)
                        var _content = "您提交的申请单" + Entity.BusinessOrderNo + "【" + Entity.Creator + "】";
                        switch (Entity.ApproveStatus)
                        {
                            case Core.Data.Enumerator.emApproveStatus.Approved:
                                _content += "已同意您的请求！";
                                break;
                            case Core.Data.Enumerator.emApproveStatus.Rejected:
                                _content += "拒绝了您的申请！";
                                break;
                        }
                        AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批提醒", _content);
                        #endregion

                        #region 给发起人推送微信消息                               
                        var MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-{requestType}【" + Entity.Creator + "】已拒绝您的请求！";
                        SendMessageToWechat(parser, Entity, MessAge);
                        #endregion
                        #endregion
                        parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    }
                    catch (Exception ex)
                    {
                        parser.EndTransaction(Database.TransactionOptions.Rollback);
                        throw ex;
                    }
                    #endregion
                    break;
                default:
                    break;
            }
        }

        private void NextStage(BusinessObjectParser parser, ApprovalNote Entity, string StageCode, bool isNextStage, IApprovalStage _NextStageEntity)
        {
            //条件满足，保存ApprovalNote
            isNextStage = true;
            #region 保存下一步Note
            foreach (var stage in _NextStageEntity.ApprovalStageLines)
            {
                //写入审核记录
                #region  Save Next ApproveNote
                var approveNote = new ApprovalNote();
                approveNote.CreatorId = stage.UserId;
                approveNote.CreateDate = DateTime.Now;
                approveNote.Template = Entity.Template;//审批模板
                approveNote.BusinessType = Entity.BusinessType;
                approveNote.AssemblyName = Entity.AssemblyName;
                approveNote.BusinessOrderKey = Entity.BusinessOrderKey;
                approveNote.BusinessOrderNo = Entity.BusinessOrderNo;
                approveNote.ApprovalStage = StageCode;// itemNextStage.StageCode;//审批阶段
                approveNote.ApproveStatus = MagicBoxEnumerator.emApproveStatus.Pending;
                approveNote.Originator = Entity.Originator;
                //补充
                approveNote.BusinessObjectName = Entity.BusinessObjectName;
                approveNote.BusinessObjectType = Entity.BusinessObjectType;
                approveNote.BusienssObjectHtml = Entity.BusienssObjectHtml;

                var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
                if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
                #endregion

                #region 消息推送（后台）（微信）
                #region 给下一个需要审批的用户发消息(后台)
                try
                {
                    string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", Entity.Originator.Value).UserName;
                    string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", Entity.BusinessType).ObjectName;
                    string approveContent = "【" + Originator
                        + "】新建一条【"
                        + BusinessObject + "】；审批单据编码：<a class=\"businessObjectEvent\" data-bo=\""
                        + "ApprovalNote:DocEntry:"
                        + approveNote.DocEntry.ToString() + "\" href=\"#\">"
                        + approveNote.DocEntry.ToString() + "</a>";
                    string message = "<h4>您有一条审批需要处理；<span class=\"label label-danger\" data-bind=\"click:onMessage\">New</span></h4><h5>详细信息："
                        + approveContent + "</h5>";
                    AlertMessageManager.SendMessage(parser, null, Entity.Approver, approveNote.CreatorId, "审批", message);
                }
                catch (Exception exx)
                {
                    LogHelper.Write(exx.Message.ToString());
                }
                #endregion

                #region 微信消息提醒-下一审批人
                SendMessageToWechat(parser, Entity, approveNote.DocEntry, stage.UserId);

                #endregion
                #endregion
            }
            #endregion
        }

        private void SendMessageToWechat(BusinessObjectParser parser, ApprovalNote Entity, int targetEntry, int toUser)
        {
            try
            {
                string requestType = "审批通知", templatejson = "ReimbursementRequest.json";
                switch (Entity.BusinessType)
                {
                    case "ReimbursementRequest":
                        requestType = "普通报销";
                        templatejson = "ReimbursementRequest.json";
                        break;
                    case "BusinesstravelRequest":
                        requestType = "差旅费报销";
                        templatejson = "BusinesstravelRequest.json";
                        break;
                    case "BorrowRequest":
                        requestType = "借款申请";
                        templatejson = "BorrowRequest.json";
                        break;
                    case "RepaymentRequest":
                        requestType = "还款申请";
                        templatejson = "RepaymentRequest.json";
                        break;
                    case "AdvancePayRequest":
                        requestType = "预支报销申请";
                        templatejson = "AdvancePayRequest.json";
                        break;
                    default:
                        break;
                }
                PushWeiXinManager.SendApproveMessageToWx(parser, Entity.CreatorId, targetEntry, toUser, Entity.BusinessType, "有一个单据申请需要您审批", requestType, templatejson);
            }
            catch (Exception exx)
            {
                Logger.Writer(exx);
            }
        }

        private void SendMessageToWechat(BusinessObjectParser parser, ApprovalNote Entity, string MessAge)
        {
            try
            {
                string requestType = "审批通知", templatejson = "ReimbursementRequest.json", Amount = "", DetailPath = "";//, MessAge = "";
                switch (Entity.BusinessType)
                {
                    case "ReimbursementRequest":
                        requestType = "普通报销";
                        templatejson = "ReimbursementRequest.json";
                        DetailPath = "costReim/detail/detail";
                        break;
                    case "BusinesstravelRequest":
                        requestType = "差旅费报销";
                        templatejson = "BusinesstravelRequest.json";
                        DetailPath = "costApp/cadetail/cadetail";
                        break;
                    case "BorrowRequest":
                        requestType = "借款申请";
                        templatejson = "BorrowRequest.json";
                        DetailPath = "ReseFund/rfdetail/rfdetail";
                        break;
                    case "RepaymentRequest":
                        requestType = "还款申请";
                        templatejson = "RepaymentRequest.json";
                        DetailPath = "costRepayment/crdetail/crdetail";
                        break;
                    case "AdvancePayRequest":
                        requestType = "预支报销申请";
                        templatejson = "AdvancePayRequest.json";
                        break;
                    default:
                        break;
                }
                MessAge = MessAge.Replace("{requestType}", requestType);
                PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo
                    , Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath
                    , requestType, templatejson, MessAge);
            }
            catch (Exception exx)
            {
                LogHelper.Write(exx.Message.ToString());
            }
        }




        /// <summary>
        /// 新建一个审批
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        public WebApiResponse NewApproveNote(ApprovalNote Entity)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                var approveNoteSaveResult = parser.Save<IApprovalNote>(Entity);
                if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);


                #region write alert message quanue
                AlertMessageManager.SendApproveMessage(parser, 1, Entity.DocEntry, Entity.CreatorId, Entity.BusinessObjectType);
                #endregion
                parser.EndTransaction(Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(Database.TransactionOptions.Rollback);
                throw ex;
            }
            #region 微信消息提醒-审批人
            PushWeiXinManager.SendApproveMessageToWx(parser, 1,
                Entity.DocEntry, Entity.CreatorId, Entity.BusinessObjectType,
                "有一个单据申请需要您审批", "审批通知", "ReimbursementRequest.json");
            #endregion

            #region 微信推送消息-发起人

            #endregion
            return new WebApiResponse
            {
                data = Entity,
                RecordCount = 1
            };
        }

    }
}
