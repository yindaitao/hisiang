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
    public delegate void DelegateApproveNotice(BusinessObjectParser parser, object bo);

    /// <summary>
    /// 审核阶段
    /// </summary>
    public class ApprovalNoteManager : DocumentData<ApprovalNote>
    {
        /// <summary>
        /// 审批完成后触发
        /// </summary>
        public event DelegateApproveNotice ApproveNoticeEvent;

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
            var primaryValue = Entity.BusinessOrderNo.ToString();
            switch (string.IsNullOrEmpty(approvalTemplate.QueryString))
            {
                case true:
                    switch (Entity.ApproveStatus)
                    {
                        case Core.Data.Enumerator.emApproveStatus.Pending:
                            break;
                        case Core.Data.Enumerator.emApproveStatus.Approved:
                            #region 审批同意
                            var currentStage = approvalTemplate.ApprovalTemplateStages.Where(key => key.StageCode == Entity.ApprovalStage).FirstOrDefault();
                            #region 查询出所有步骤
                            cri = new Criteria();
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
                                        if (string.IsNullOrEmpty(_NextStageEntity.QueryString) || (Convert.ToInt32(parser.ExecuteScalar(_NextStageEntity.QueryString.Replace("{key}", primaryValue))) > 0))//条件满足，保存ApprovalNote
                                        {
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
                                                approveNote.ApprovalStage = itemNextStage.StageCode;//审批阶段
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
                                                try
                                                {
                                                    string requestType = "", templatejson = "";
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
                                                    PushWeiXinManager.SendApproveMessageToWx(parser, Entity.CreatorId, approveNote.DocEntry, stage.UserId, Entity.BusinessType, "有一个单据申请需要您审批", requestType, templatejson);
                                                }
                                                catch (Exception exx)
                                                {
                                                    Logger.Writer(exx);
                                                }
                                                #endregion
                                                #endregion
                                            }
                                            #endregion
                                            break;
                                        }
                                    }
                                }
                                if (isNextStage)//中间步骤
                                {
                                    #region 回写审批中、更新Note
                                    #region 回写审批中
                                    var _ANAss = typeof(ApprovalNote).Assembly;
                                    var _AimRequestObj = _ANAss.CreateInstance(Entity.AssemblyName);

                                    cri = new Criteria();
                                    con = cri.Conditions.New();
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
                                        string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                        MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "【" + Entity.Creator + "】已同意您的请求！";
                                        PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                    }
                                    catch (Exception exx)
                                    {
                                        LogHelper.Write(exx.Message.ToString());
                                    }
                                    #endregion
                                    #endregion
                                }
                                if (!isNextStage)//末端步骤
                                {
                                    #region 回写审批完成
                                    var ass = typeof(ApprovalNote).Assembly;
                                    var newObj = ass.CreateInstance(Entity.AssemblyName);
                                    cri = new Criteria();
                                    con = cri.Conditions.New();
                                    con.PropertyName = Entity.BusinessOrderKey;
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = Entity.BusinessOrderNo;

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
                                    #endregion

                                    ApproveNoticeEvent?.Invoke(parser, bo);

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
                                        try
                                        {
                                            AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, Entity.Approver.Value);
                                        }
                                        catch (Exception exx)
                                        {
                                            Logger.Writer(exx.Message.ToString());
                                        }
                                        #endregion
                                    }
                                    #endregion

                                    #region 推送发起人结果
                                    #region 推送自己一条消息，表示数据已处理
                                    try
                                    {
                                        string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
                                        var message = "【" + BusinessObject + "】【" + Entity.BusinessOrderNo.ToString() + "】已审批完成";
                                        AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批完成消息", message);
                                    }
                                    catch (Exception exx)
                                    {
                                        Logger.Writer(exx.Message.ToString());
                                    }
                                    #endregion

                                    #region 给发起人推送微信消息
                                    try
                                    {
                                        string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                        MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "已审批完成！";
                                        PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                    }
                                    catch (Exception exx)
                                    {
                                        LogHelper.Write(exx.Message.ToString());
                                    }
                                    #endregion
                                    #endregion
                                }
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
                                con = cri.Conditions.New();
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
                                try
                                {
                                    string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                    MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "【" + Entity.Creator + "】已拒绝您的请求！";
                                    PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                }
                                catch (Exception exx)
                                {
                                    LogHelper.Write(exx.Message.ToString());
                                }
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
                    break;
                case false:
                    var flag = Convert.ToInt32(parser.ExecuteScalar(approvalTemplate.QueryString.Replace("{key}", primaryValue))) > 0;
                    if (flag)
                    {
                        switch (Entity.ApproveStatus)
                        {
                            case Core.Data.Enumerator.emApproveStatus.Pending:
                                break;
                            case Core.Data.Enumerator.emApproveStatus.Approved:
                                #region 审批同意
                                var currentStage = approvalTemplate.ApprovalTemplateStages.Where(key => key.StageCode == Entity.ApprovalStage).FirstOrDefault();
                                #region 查询出所有步骤
                                cri = new Criteria();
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
                                            var nextStageQueryflag = Convert.ToInt32(parser.ExecuteScalar(_NextStageEntity.QueryString.Replace("{key}", primaryValue))) > 0;
                                            if (nextStageQueryflag)//条件满足，保存ApprovalNote
                                            {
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
                                                    approveNote.ApprovalStage = itemNextStage.StageCode;//审批阶段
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
                                                    try
                                                    {
                                                        string requestType = "", templatejson = "";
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
                                                        PushWeiXinManager.SendApproveMessageToWx(parser, Entity.CreatorId, approveNote.DocEntry, stage.UserId, Entity.BusinessType, "有一个单据申请需要您审批", requestType, templatejson);
                                                    }
                                                    catch (Exception exx)
                                                    {
                                                        Logger.Writer(exx);
                                                    }
                                                    #endregion
                                                    #endregion
                                                }
                                                #endregion
                                                break;
                                            }
                                        }
                                    }
                                    if (isNextStage)//中间步骤
                                    {
                                        #region 回写审批中、更新Note
                                        #region 回写审批中
                                        var _ANAss = typeof(ApprovalNote).Assembly;
                                        var _AimRequestObj = _ANAss.CreateInstance(Entity.AssemblyName);

                                        cri = new Criteria();
                                        con = cri.Conditions.New();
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
                                            string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                            MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "【" + Entity.Creator + "】已同意您的请求！";
                                            PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                        }
                                        catch (Exception exx)
                                        {
                                            LogHelper.Write(exx.Message.ToString());
                                        }
                                        #endregion
                                        #endregion
                                    }
                                    if (!isNextStage)//末端步骤
                                    {
                                        #region 回写审批完成
                                        var ass = typeof(ApprovalNote).Assembly;
                                        var newObj = ass.CreateInstance(Entity.AssemblyName);
                                        cri = new Criteria();
                                        con = cri.Conditions.New();
                                        con.PropertyName = Entity.BusinessOrderKey;
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = Entity.BusinessOrderNo;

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
                                                item.SetValue(bo, MagicBox.MagicBoxEnumerator.emYesOrNo.No);
                                            }
                                        }
                                        var boSaveResult = parser.Save(newObj.GetType(), bo);
                                        if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);
                                        #endregion

                                        ApproveNoticeEvent?.Invoke(parser, bo);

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
                                            try
                                            {
                                                AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, Entity.Approver.Value);
                                            }
                                            catch (Exception exx)
                                            {
                                                Logger.Writer(exx.Message.ToString());
                                            }
                                            #endregion
                                        }
                                        #endregion

                                        #region 推送发起人结果
                                        #region 推送自己一条消息，表示数据已处理
                                        try
                                        {
                                            string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
                                            var message = "【" + BusinessObject + "】【" + Entity.BusinessOrderNo.ToString() + "】已审批完成";
                                            AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批完成消息", message);
                                        }
                                        catch (Exception exx)
                                        {
                                            Logger.Writer(exx.Message.ToString());
                                        }
                                        #endregion

                                        #region 给发起人推送微信消息
                                        try
                                        {
                                            string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                            MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "已审批完成！";
                                            PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                        }
                                        catch (Exception exx)
                                        {
                                            LogHelper.Write(exx.Message.ToString());
                                        }
                                        #endregion
                                        #endregion
                                    }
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
                                    con = cri.Conditions.New();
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
                                    try
                                    {
                                        string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                        MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "【" + Entity.Creator + "】已拒绝您的请求！";
                                        PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                    }
                                    catch (Exception exx)
                                    {
                                        LogHelper.Write(exx.Message.ToString());
                                    }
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
                    if (!flag)
                    {
                        switch (Entity.ApproveStatus)
                        {
                            case Core.Data.Enumerator.emApproveStatus.Pending:
                                break;
                            case Core.Data.Enumerator.emApproveStatus.Approved:
                                #region 审批同意
                                var currentStage = approvalTemplate.ApprovalTemplateStages.Where(key => key.StageCode == Entity.ApprovalStage).FirstOrDefault();
                                #region 查询出所有步骤
                                cri = new Criteria();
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
                                            var nextStageQueryflag = Convert.ToInt32(parser.ExecuteScalar(_NextStageEntity.QueryString.Replace("{key}", primaryValue))) > 0;
                                            if (nextStageQueryflag)//条件满足，保存ApprovalNote
                                            {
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
                                                    approveNote.ApprovalStage = itemNextStage.StageCode;//审批阶段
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
                                                    try
                                                    {
                                                        string requestType = "", templatejson = "";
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
                                                        PushWeiXinManager.SendApproveMessageToWx(parser, Entity.CreatorId, approveNote.DocEntry, stage.UserId, Entity.BusinessType, "有一个单据申请需要您审批", requestType, templatejson);
                                                    }
                                                    catch (Exception exx)
                                                    {
                                                        Logger.Writer(exx);
                                                    }
                                                    #endregion
                                                    #endregion
                                                }
                                                #endregion
                                                break;
                                            }
                                        }
                                    }
                                    if (isNextStage)//中间步骤
                                    {
                                        #region 回写审批中、更新Note
                                        #region 回写审批中
                                        var _ANAss = typeof(ApprovalNote).Assembly;
                                        var _AimRequestObj = _ANAss.CreateInstance(Entity.AssemblyName);

                                        cri = new Criteria();
                                        con = cri.Conditions.New();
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
                                            string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                            MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "【" + Entity.Creator + "】已同意您的请求！";
                                            PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                        }
                                        catch (Exception exx)
                                        {
                                            LogHelper.Write(exx.Message.ToString());
                                        }
                                        #endregion
                                        #endregion
                                    }
                                    if (!isNextStage)//末端步骤
                                    {
                                        #region 回写审批完成
                                        var ass = typeof(ApprovalNote).Assembly;
                                        var newObj = ass.CreateInstance(Entity.AssemblyName);
                                        cri = new Criteria();
                                        con = cri.Conditions.New();
                                        con.PropertyName = Entity.BusinessOrderKey;
                                        con.Operation = emOperateSymbol.EQUAL;
                                        con.ConditionValue = Entity.BusinessOrderNo;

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
                                                item.SetValue(bo, MagicBox.MagicBoxEnumerator.emYesOrNo.No);
                                            }
                                        }
                                        var boSaveResult = parser.Save(newObj.GetType(), bo);
                                        if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);
                                        #endregion

                                        ApproveNoticeEvent?.Invoke(parser, bo);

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
                                            try
                                            {
                                                AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, Entity.Approver.Value);
                                            }
                                            catch (Exception exx)
                                            {
                                                Logger.Writer(exx.Message.ToString());
                                            }
                                            #endregion
                                        }
                                        #endregion

                                        #region 推送发起人结果
                                        #region 推送自己一条消息，表示数据已处理
                                        try
                                        {
                                            string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
                                            var message = "【" + BusinessObject + "】【" + Entity.BusinessOrderNo.ToString() + "】已审批完成";
                                            AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批完成消息", message);
                                        }
                                        catch (Exception exx)
                                        {
                                            Logger.Writer(exx.Message.ToString());
                                        }
                                        #endregion

                                        #region 给发起人推送微信消息
                                        try
                                        {
                                            string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                            MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "已审批完成！";
                                            PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                        }
                                        catch (Exception exx)
                                        {
                                            LogHelper.Write(exx.Message.ToString());
                                        }
                                        #endregion
                                        #endregion
                                    }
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
                                    con = cri.Conditions.New();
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
                                    try
                                    {
                                        string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "";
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
                                        MessAge = "您提交的申请单" + Entity.BusinessOrderNo + "-" + requestType + "【" + Entity.Creator + "】已拒绝您的请求！";
                                        PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry,Entity.BusinessOrderNo, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, templatejson, MessAge);
                                    }
                                    catch (Exception exx)
                                    {
                                        LogHelper.Write(exx.Message.ToString());
                                    }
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

        //        private void CodeCache()
        //        {
        //            if (approvalTemp != null)
        //            {
        //                //审核模板的查询条件
        //                var approveQuery = approvalTemp.QueryString;
        //                //进入审核流程
        //                //1、没有设置审批条件，默认全部需要审批
        //                //2、审核条件值大于0时进行审批流程
        //                var primaryValue = diEntity.PropertiesManager.GetPrimaryPropertyInfo().PropertyValue.ToString();

        //                if (string.IsNullOrEmpty(approveQuery) || (string.IsNullOrEmpty(approveQuery) == false && Convert.ToInt32(parser.ExecuteScalar(approveQuery.Replace("{key}", primaryValue))) > 0))
        //                {
        //                    (diEntity as IApprove).Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
        //                    (diEntity as IApprove).ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;

        //                    //同步阶段
        //                    var approveStageCode = approvalTemp.ApprovalTemplateStages.OrderBy(a => a.LineNum).FirstOrDefault().StageCode;

        //                    #region approve stage
        //                    var criStage = new Criteria();
        //                    var conStage = criStage.Conditions.New();
        //                    conStage.FieldName = "Code";
        //                    conStage.Operation = emOperateSymbol.EQUAL;
        //                    conStage.ConditionValue = approveStageCode;
        //                    var approveStageResult = parser.Search<IApprovalStage>(criStage);
        //                    if (approveStageResult.ResultFlag == false) throw new Exception(approveStageResult.ResultMessage);
        //                    var approveStage = approveStageResult.BusinessObjects.FirstOrDefault();

        //                    foreach (var stage in approveStage.ApprovalStageLines)
        //                    {
        //                        #region approve note
        //                        var approveNote = new ApprovalNote();
        //                        approveNote.CreatorId = stage.UserId;
        //                        approveNote.CreateDate = DateTime.Now;
        //                        approveNote.Template = approvalTemp.Code;//审批模板
        //                        approveNote.BusinessType = (diEntity as IField).ObjectType;
        //                        approveNote.AssemblyName = diEntity.GetType().FullName;
        //                        var UniqueKey = (diEntity as IMappingManager).PropertiesManager.GetPrimaryPropertyInfo();
        //                        approveNote.BusinessOrderKey = UniqueKey.FieldName;
        //                        approveNote.BusinessOrderNo = UniqueKey.PropertyValue.ToString();
        //                        approveNote.ApprovalStage = approveStageCode;//审批阶段
        //                        approveNote.ApproveStatus = MagicBox.Enumerator.emApproveStatus.Pending;
        //                        approveNote.Originator = currentUserId;

        //                        ApproveObjectEvent?.Invoke(diEntity, approveNote);

        //                        var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
        //                        if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
        //                        #endregion

        //                        #region write alert message quanue
        //                        AlertMessageManager.SendApproveMessage(parser, currentUserId, approveNote.DocEntry, stage.UserId, (diEntity as IField).ObjectType);
        //                        #endregion

        //                        #endregion
        //                    }
        //#endregion


        //                }
        //            }

        //        }



        /**
         * 原始审批代码备份
         * parser.BeginTransaction();
                    try
                    {
                        if (nextStage != null && Entity.ApproveStatus == Enumerator.emApproveStatus.Approved)
                        {
                            #region 进入下一个审批阶段
                            /*
                             1、存在下一步流程
                             2、按审批阶段中的用户生成审批记录，推送给不同的人
                             */
        //        cri = new Criteria();
        //        con = cri.Conditions.New();
        //                            con.FieldName = "Code";
        //                            con.Operation = emOperateSymbol.EQUAL;
        //                            con.ConditionValue = nextStage.StageCode;
        //                            var approvalStageSearchResult = parser.Search<IApprovalStage>(cri);
        //                            if (approvalStageSearchResult.ResultFlag == false) throw new Exception(approvalStageSearchResult.ResultMessage);
        //        var approvalStage = approvalStageSearchResult.BusinessObjects.FirstOrDefault();

        //                            foreach (var stage in approvalStage.ApprovalStageLines)
        //                            {
        //                                //写入审核记录
        //                                #region approve note
        //                                var approveNote = new ApprovalNote();
        //        approveNote.CreatorId = stage.UserId;
        //                                approveNote.CreateDate = DateTime.Now;
        //                                approveNote.Template = Entity.Template;//审批模板
        //                                approveNote.BusinessType = Entity.BusinessType;
        //                                approveNote.AssemblyName = Entity.AssemblyName;
        //                                approveNote.BusinessOrderKey = Entity.BusinessOrderKey;
        //                                approveNote.BusinessOrderNo = Entity.BusinessOrderNo;
        //                                approveNote.ApprovalStage = nextStage.StageCode;//审批阶段
        //                                approveNote.ApproveStatus = MagicBoxEnumerator.emApproveStatus.Pending;
        //                                approveNote.Originator = Entity.Originator;
        //                                //补充
        //                                approveNote.BusinessObjectName = Entity.BusinessObjectName;
        //                                approveNote.BusinessObjectType = Entity.BusinessObjectType;
        //                                approveNote.BusienssObjectHtml = Entity.BusienssObjectHtml;

        //                                var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
        //                                if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
        //        #endregion
        //        #region 审批消息写入消息记录数据

        //        #region 给下一个需要审批的用户发消息
        //        string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", Entity.Originator.Value).UserName;
        //        string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", Entity.BusinessType).ObjectName;
        //        string approveContent = "【" + Originator
        //            + "】新建一条【"
        //            + BusinessObject + "】；审批单据编码：<a class=\"businessObjectEvent\" data-bo=\""
        //            + "ApprovalNote:DocEntry:"
        //            + approveNote.DocEntry.ToString() + "\" href=\"#\">"
        //            + approveNote.DocEntry.ToString() + "</a>";
        //        string message = "<h4>您有一条审批需要处理；<span class=\"label label-danger\" data-bind=\"click:onMessage\">New</span></h4><h5>详细信息："
        //            + approveContent + "</h5>";

        //        AlertMessageManager.SendMessage(parser, null, Entity.Approver, approveNote.CreatorId, "审批", message);
        //                                #endregion

        //                                #region 微信消息提醒-审批人
        //                                try
        //                                {
        //                                    string requestType = "", templatejson = "";
        //                                    switch (Entity.BusinessType)
        //                                    {
        //                                        case "ReimbursementRequest":
        //                                            requestType = "个人报销";
        //                                            templatejson = "ReimbursementRequest.json";
        //                                            break;
        //                                        case "BorrowRequest":
        //                                            requestType = "借款申请";
        //                                            templatejson = "BorrowRequest.json";
        //                                            break;
        //                                        case "ExpendRequest":
        //                                            requestType = "分摊报销";
        //                                            templatejson = "ExpendRequest.json";
        //                                            break;
        //                                        default:
        //                                            break;
        //                                    }
        //    PushWeiXinManager.SendApproveMessageToWx(parser, Entity.CreatorId, Entity.DocEntry, stage.UserId, Entity.BusinessType, "有一个单据申请需要您审批", requestType, templatejson);
        //                                }
        //                                catch (Exception exx)
        //                                {
        //                                    Logger.Writer(exx);
        //                                }
        //                                #endregion


        //                                #region 给发起人推送消息
        //                                var content = "您提交的申请单" + Entity.BusinessOrderNo + "【" + Entity.Creator + "】";
        //                                switch (Entity.ApproveStatus)
        //                                {
        //                                    case Core.Data.Enumerator.emApproveStatus.Approved:
        //                                        content += "已同意您的请求！";
        //                                        break;
        //                                    case Core.Data.Enumerator.emApproveStatus.Rejected:
        //                                        content += "拒绝了您的申请！";
        //                                        break;
        //                                }
        //                                AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批提醒", content);
        //                                #endregion

        //                                #region 给发起人推送微信消息
        //                                try
        //                                {
        //                                    var ass = typeof(ApprovalNote).Assembly;
        //var newObj = ass.CreateInstance(Entity.AssemblyName);

        //cri = new Criteria();
        //con = cri.Conditions.New();
        //                                    con.PropertyName = Entity.BusinessOrderKey;
        //                                    con.Operation = emOperateSymbol.EQUAL;
        //                                    con.ConditionValue = Entity.BusinessOrderNo;

        //                                    var boSearchResult = parser.Search(newObj.GetType(), cri);
        //                                    if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
        //var bo = boSearchResult.BusinessObjects.FirstOrDefault();
        //string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "您好，你有一个申请(" + currentStage.StageName + ")已完成审批";
        //                                    switch (Entity.BusinessType)
        //                                    {
        //                                        case "ReimbursementRequest":
        //                                            requestType = "个人报销";
        //                                            templatejson = "ReimbursementRequest.json";
        //                                            //Amount = ((IReimbursementRequest)bo).Amount.ToString();
        //                                            DetailPath = "costReim/detail/detail";
        //                                            break;
        //                                        case "BorrowRequest":
        //                                            requestType = "借款申请";
        //                                            templatejson = "BorrowRequest.json";
        //                                            //Amount = ((IExpendRequest)bo).Amount.ToString();
        //                                            DetailPath = "ReseFund/rfdetail/rfdetail";
        //                                            break;
        //                                        case "ExpendRequest":
        //                                            requestType = "分摊报销";
        //                                            templatejson = "ExpendRequest.json";
        //                                            //Amount = ((IBorrowRequest)bo).Amount.ToString();
        //                                            DetailPath = "costApp/cadetail/cadetail";
        //                                            break;
        //                                        default:
        //                                            break;
        //                                    }
        //                                    PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, "", MessAge);
        //                                }
        //                                catch (Exception exx)
        //                                {
        //                                    LogHelper.Write(exx.Message.ToString());
        //                                }
        //                                #endregion

        //                                #endregion
        //                            }

        //                            #endregion
        //                        }

        //                        #region 审批完成

        //                        cri = new Criteria();
        //con = cri.Conditions.New();
        //                        con.FieldName = "BusinessType";
        //                        con.Operation = emOperateSymbol.EQUAL;
        //                        con.ConditionValue = Entity.BusinessType;
        //                        con.Relationship = Relationship.AND;
        //                        con = cri.Conditions.New();
        //                        con.FieldName = "BusinessOrderNo";
        //                        con.Operation = emOperateSymbol.EQUAL;
        //                        con.ConditionValue = Entity.BusinessOrderNo;
        //                        con.Relationship = Relationship.AND;
        //                        con = cri.Conditions.New();
        //                        con.FieldName = "ApprovalStage";
        //                        con.Operation = emOperateSymbol.EQUAL;
        //                        con.ConditionValue = Entity.ApprovalStage;

        //                        var approvalNoteSearchResult = parser.Search<IApprovalNote>(cri);
        //                        if (approvalNoteSearchResult.ResultFlag == false) throw new Exception(approvalNoteSearchResult.ResultMessage);
        //                        foreach (var note in approvalNoteSearchResult.BusinessObjects)
        //                        {
        //                            #region 处理同一审批阶段的其他审批记录单据
        //                            note.ApprovalTime = DateTime.Now;
        //                            note.Approver = Entity.Approver;
        //                            note.ApproveStatus = Entity.ApproveStatus;
        //                            note.ApprovalComments = Entity.ApprovalComments;
        //                            if (note.ApproveStatus != MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
        //                            {
        //                                note.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
        //                                note.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
        //                            }
        //                            note.UpdatorId = Entity.UpdatorId;
        //                            note.UpdateDate = DateTime.Now;
        //                            var noteSaveResult = parser.Save<IApprovalNote>(note);
        //                            if (noteSaveResult.ResultFlag == false) throw new Exception(noteSaveResult.ResultMessage);
        //#endregion
        //#region 关闭未读信息
        //AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, Entity.Approver.Value);
        //                            #endregion
        //                        }
        //                        #endregion

        //                        #region 审批通过发出通知事件
        //                        if (nextStage == null && Entity.ApproveStatus != MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
        //                        {
        //                            #region 回写业务单据的审批状态
        //                            var ass = typeof(ApprovalNote).Assembly;
        ////var assName = "DistributorPlatform.Models.DI.";
        //var newObj = ass.CreateInstance(Entity.AssemblyName);
        ////var primaryKey = (newObj as IBusinessObjectBase).PropertiesManager.GetPrimaryPropertyInfo();

        //cri = new Criteria();
        //con = cri.Conditions.New();
        //                            con.PropertyName = Entity.BusinessOrderKey;
        //                            con.Operation = emOperateSymbol.EQUAL;
        //                            con.ConditionValue = Entity.BusinessOrderNo;

        //                            var boSearchResult = parser.Search(newObj.GetType(), cri);
        //                            if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
        //var bo = boSearchResult.BusinessObjects.FirstOrDefault();
        //(bo as IApprove).ApproveStatus = Entity.ApproveStatus;
        //                            (bo as IApprove).ApproveComments = Entity.ApprovalComments;
        //                            //设置业务订单的状态为已更改
        //                            (bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
        //                            //保存业务对象
        //                            var boSaveResult = parser.Save(newObj.GetType(), bo);
        //                            if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);

        //#endregion

        //ApproveNoticeEvent?.Invoke(parser, bo);

        //#region 推送自己一条消息，表示数据已处理
        //string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
        //var message = "【" + BusinessObject + "】【" + Entity.BusinessOrderNo.ToString() + "】已审批完成";
        //AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批完成消息", message);
        //                            #endregion

        //                            #region 给发起人推送微信消息
        //                            try
        //                            {
        //                                var ass1 = typeof(ApprovalNote).Assembly;
        //var newObj1 = ass1.CreateInstance(Entity.AssemblyName);

        //cri = new Criteria();
        //con = cri.Conditions.New();
        //                                con.PropertyName = Entity.BusinessOrderKey;
        //                                con.Operation = emOperateSymbol.EQUAL;
        //                                con.ConditionValue = Entity.BusinessOrderNo;

        //                                var boSearchResult1 = parser.Search(newObj1.GetType(), cri);
        //                                if (boSearchResult1.ResultFlag == false) throw new Exception(boSearchResult1.ResultMessage);
        //var bo1 = boSearchResult1.BusinessObjects.FirstOrDefault();
        //string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "您好，你有一个申请已完成审批";
        //                                switch (Entity.BusinessType)
        //                                {
        //                                    case "ReimbursementRequest":
        //                                        requestType = "个人报销";
        //                                        templatejson = "ReimbursementRequest.json";
        //                                        //Amount = ((IReimbursementRequest)bo1).Amount.ToString();
        //                                        DetailPath = "costReim/detail/detail";
        //                                        break;
        //                                    case "BorrowRequest":
        //                                        requestType = "借款申请";
        //                                        templatejson = "BorrowRequest.json";
        //                                        //Amount = ((IExpendRequest)bo1).Amount.ToString();
        //                                        DetailPath = "ReseFund/rfdetail/rfdetail";
        //                                        break;
        //                                    case "ExpendRequest":
        //                                        requestType = "分摊报销";
        //                                        templatejson = "ExpendRequest.json";
        //                                        //Amount = (bo1 as IBorrowRequest).Amount.ToString();
        //                                        DetailPath = "costApp/cadetail/cadetail";
        //                                        break;
        //                                    default:
        //                                        break;
        //                                }
        //                                PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Amount, "审批通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, "", MessAge);
        //                            }
        //                            catch (Exception exx)
        //                            {
        //                                LogHelper.Write(exx.Message.ToString());
        //                            }
        //                            #endregion

        //                        }
        //                        #endregion

        //                        #region 审批拒绝发出通知事件(中间步骤审核人员拒绝)
        //                        if (nextStage != null && Entity.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Rejected)
        //                        {
        //                            #region 回写业务单据的审批状态
        //                            var ass = typeof(ApprovalNote).Assembly;
        //var newObj = ass.CreateInstance(Entity.AssemblyName);

        //cri = new Criteria();
        //con = cri.Conditions.New();
        //                            con.PropertyName = Entity.BusinessOrderKey;
        //                            con.Operation = emOperateSymbol.EQUAL;
        //                            con.ConditionValue = Entity.BusinessOrderNo;

        //                            var boSearchResult = parser.Search(newObj.GetType(), cri);
        //                            if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
        //var bo = boSearchResult.BusinessObjects.FirstOrDefault();
        //(bo as IApprove).ApproveStatus = Entity.ApproveStatus;
        //                            (bo as IApprove).ApproveComments = Entity.ApprovalComments;
        //                            //设置业务订单的状态为已更改
        //                            (bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
        //                            //保存业务对象
        //                            var boSaveResult = parser.Save(newObj.GetType(), bo);
        //                            if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);
        //#endregion
        //ApproveNoticeEvent?.Invoke(parser, bo);
        //#region 推送自己一条消息，表示数据已处理
        //string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
        //var message = "【" + BusinessObject + "】【" + Entity.BusinessOrderNo.ToString() + "】已被【" + Entity.Creator + "】拒绝";
        //AlertMessageManager.SendMessage(parser, null, Entity.Approver, Entity.Originator.Value, "审批完成消息", message);
        //                            #endregion

        //                            #region 给发起人推送微信消息
        //                            try
        //                            {
        //                                var ass1 = typeof(ApprovalNote).Assembly;
        //var newObj1 = ass1.CreateInstance(Entity.AssemblyName);

        //cri = new Criteria();
        //con = cri.Conditions.New();
        //                                con.PropertyName = Entity.BusinessOrderKey;
        //                                con.Operation = emOperateSymbol.EQUAL;
        //                                con.ConditionValue = Entity.BusinessOrderNo;

        //                                var boSearchResult1 = parser.Search(newObj1.GetType(), cri);
        //                                if (boSearchResult1.ResultFlag == false) throw new Exception(boSearchResult1.ResultMessage);
        //var bo1 = boSearchResult1.BusinessObjects.FirstOrDefault();
        //string requestType = "", templatejson = "", Amount = "", DetailPath = "", MessAge = "您好，你有一个申请已完成审批";
        //                                switch (Entity.BusinessType)
        //                                {
        //                                    case "ReimbursementRequest":
        //                                        requestType = "个人报销";
        //                                        templatejson = "ReimbursementRequest.json";
        //                                        //Amount = ((IReimbursementRequest)bo1).Amount.ToString();
        //                                        DetailPath = "costReim/detail/detail";
        //                                        break;
        //                                    case "BorrowRequest":
        //                                        requestType = "借款申请";
        //                                        templatejson = "BorrowRequest.json";
        //                                        //Amount = ((IExpendRequest)bo1).Amount.ToString();
        //                                        DetailPath = "ReseFund/rfdetail/rfdetail";
        //                                        break;
        //                                    case "ExpendRequest":
        //                                        requestType = "分摊报销";
        //                                        templatejson = "ExpendRequest.json";
        //                                        //Amount = ((IBorrowRequest)bo1).Amount.ToString();
        //                                        DetailPath = "costApp/cadetail/cadetail";
        //                                        break;
        //                                    default:
        //                                        break;
        //                                }
        //                                PushWeiXinManager.SendApproveResultMessageToWx(parser, Entity.DocEntry, Amount, "拒绝通过", Entity.ApprovalComments, Convert.ToInt32(Entity.Originator), DetailPath, requestType, "", MessAge);
        //                            }
        //                            catch (Exception exx)
        //                            {
        //                                LogHelper.Write(exx.Message.ToString());
        //                            }
        //                            #endregion

        //                        }
        //                        #endregion
        //                        parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
        //                    }
        //                    catch (Exception ex)
        //                    {
        //                        parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
        //                        throw ex;
        //                    }
    }
}
