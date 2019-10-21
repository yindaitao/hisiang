using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Data;
using MagicBox.Models;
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

        /// <summary>
        /// 查询数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordCounter(WebApiRequest request, int CurrentUserId)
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
                var parser = new BusinessObjectParser();
                var reusltCounter = parser.SearchCounter<IApprovalNote>(criteria);

                #endregion
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = reusltCounter
                };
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
        public WebApiResponse Save(ApprovalNote appNoteEntity)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = appNoteEntity.Template;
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
                    ApproveHandle(parser, appNoteEntity, approvalTemplate);
                    #endregion
                    break;
                case false:
                    #region 模板存在判断条件

                    var sql = string.Empty;
                    if (string.IsNullOrEmpty(approvalTemplate.QueryString) == false)
                    {
                        //替换SQL占位符
                        sql = approvalTemplate.QueryString
                            .Replace("{ref1}", appNoteEntity.ref1)//参考值
                            .Replace("{ref2}", appNoteEntity.ref2)//参考值
                            .Replace("{ref3}", appNoteEntity.ref3)//参考值
                            .Replace("{ref4}", appNoteEntity.ref4)//参考值
                            .Replace("{ref5}", appNoteEntity.ref5)//参考值
                            .Replace("{key}", appNoteEntity.BusinessOrderNo)//业务单据号
                            ;
                    }

                    var flag = Convert.ToInt32(parser.ExecuteScalar(sql)) > 0;
                    if (flag)
                    {
                        #region 添加条件
                        ApproveHandle(parser, appNoteEntity, approvalTemplate);
                        #endregion
                    }
                    else
                    {
                        #region 不满足条件
                        ApproveHandle(parser, appNoteEntity, approvalTemplate);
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
                           ConditionValue = appNoteEntity.DocEntry
                       }
                   }
                })
            });
        }

        #region approve handle
        /// <summary>
        /// 审批流程处理
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceAppNoteEntity"></param>
        /// <param name="approvalTemplate"></param>
        private void ApproveHandle(BusinessObjectParser parser, ApprovalNote sourceAppNoteEntity, IApprovalTemplate approvalTemplate)
        {
            string message = string.Empty;
            switch (sourceAppNoteEntity.ApproveStatus)
            {
                case Core.Data.Enumerator.emApproveStatus.Pending:
                    break;
                case Core.Data.Enumerator.emApproveStatus.Approved:
                    #region 审批同意
                    var currentStage = approvalTemplate.ApprovalTemplateStages.Where(key => key.StageCode == sourceAppNoteEntity.ApprovalStage).FirstOrDefault();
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
                        foreach (var itemNextStage in approvalTemplate.ApprovalTemplateStages.Where(c => c.StageCode != sourceAppNoteEntity.ApprovalStage && c.LineNum > currentStage.LineNum).OrderBy(c => c.LineNum).ToList())
                        {
                            var _NextStageEntity = _seaResultStages.BusinessObjects.Where(c => c.Code == itemNextStage.StageCode).FirstOrDefault();
                            if (_NextStageEntity != null)
                            {
                                if (string.IsNullOrEmpty(_NextStageEntity.QueryString))
                                {
                                    isNextStage = NextStage(parser, sourceAppNoteEntity, itemNextStage.StageCode, _NextStageEntity);
                                    break;
                                }
                                else
                                {
                                    var sql = _NextStageEntity.QueryString
                                        .Replace("{ref1}", sourceAppNoteEntity.ref1)
                                        .Replace("{ref2}", sourceAppNoteEntity.ref2)
                                        .Replace("{ref3}", sourceAppNoteEntity.ref3)
                                        .Replace("{ref4}", sourceAppNoteEntity.ref4)
                                        .Replace("{ref5}", sourceAppNoteEntity.ref5)
                                        .Replace("{key}", sourceAppNoteEntity.BusinessOrderNo)
                                        ;
                                    if (Convert.ToInt32(parser.ExecuteScalar(sql)) > 0)
                                    {
                                        isNextStage = NextStage(parser, sourceAppNoteEntity, itemNextStage.StageCode, _NextStageEntity);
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
                            if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                            {
                                var _ANAss = typeof(ApprovalNote).Assembly;
                                var _AimRequestObj = _ANAss.CreateInstance(sourceAppNoteEntity.AssemblyName);

                                cri = new Criteria();
                                var cond = cri.Conditions.New();
                                cond.PropertyName = sourceAppNoteEntity.BusinessOrderKey;
                                cond.Operation = emOperateSymbol.EQUAL;
                                cond.ConditionValue = sourceAppNoteEntity.BusinessOrderNo;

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
                            }
                            #endregion

                            #region 更新审批记录
                            cri = new Criteria();
                            var con = cri.Conditions.New();
                            con.FieldName = "BusinessType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.BusinessType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "BusinessOrderNo";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.BusinessOrderNo;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "ApprovalStage";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.ApprovalStage;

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
                                note.Approver = sourceAppNoteEntity.Approver;
                                note.ApproveStatus = sourceAppNoteEntity.ApproveStatus;
                                note.ApprovalComments = sourceAppNoteEntity.ApprovalComments;
                                if (note.ApproveStatus != MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
                                {
                                    note.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    note.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                }
                                note.UpdatorId = sourceAppNoteEntity.UpdatorId;
                                note.UpdateDate = DateTime.Now;
                                var noteSaveResult = parser.Save<IApprovalNote>(note);
                                if (noteSaveResult.ResultFlag == false) throw new Exception(noteSaveResult.ResultMessage);
                                #endregion

                                #region 关闭未读信息
                                AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, sourceAppNoteEntity.Approver);
                                #endregion
                            }
                            #endregion                          
                            #endregion

                            #region 推送发起人结果
                            #region 给发起人推送消息(后台)
                            var status = string.Empty;
                            var content = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + "【" + sourceAppNoteEntity.Creator + "】";
                            switch (sourceAppNoteEntity.ApproveStatus)
                            {
                                case Core.Data.Enumerator.emApproveStatus.Approved:
                                    status = "审批通过";
                                    content += "已同意您的请求！";
                                    break;
                                case Core.Data.Enumerator.emApproveStatus.Rejected:
                                    status = "被拒绝";
                                    content += "拒绝了您的申请！";
                                    break;
                            }
                            AlertMessageManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批提醒", content);
                            #endregion

                            #region 给发起人推送微信消息
                            var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + ",【" + sourceAppNoteEntity.Creator + "】已同意您的请求！";
                            SendMessageToWechat(sourceAppNoteEntity, subject, status);
                            #endregion
                            #endregion
                        }
                        #endregion
                        #region 最后一个步骤
                        if (isNextStage == false)//末端步骤
                        {
                            #region 审批流程结束，回写源单据信息
                            #region 系统内单据流程
                            if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                            {
                                var ass = typeof(ApprovalNote).Assembly;
                                var newObj = ass.CreateInstance(sourceAppNoteEntity.AssemblyName);
                                cri = new Criteria();
                                var coni = cri.Conditions.New();
                                coni.PropertyName = sourceAppNoteEntity.BusinessOrderKey;
                                coni.Operation = emOperateSymbol.EQUAL;
                                coni.ConditionValue = sourceAppNoteEntity.BusinessOrderNo;

                                var boSearchResult = parser.Search(newObj.GetType(), cri);
                                if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
                                var bo = boSearchResult.BusinessObjects.FirstOrDefault();
                                (bo as IApprove).ApproveStatus = sourceAppNoteEntity.ApproveStatus;
                                (bo as IApprove).ApproveComments = sourceAppNoteEntity.ApprovalComments;
                                (bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                                foreach (PropertyInfo item in bo.GetType().GetProperties())
                                {
                                    if (item.Name == "_IsApproving")
                                    {
                                        item.SetValue(bo, MagicBoxEnumerator.emYesOrNo.No);
                                    }
                                }

                                ApproveNoticeInteralEvent?.Invoke(parser, bo);

                                var boSaveResult = parser.Save(newObj.GetType(), bo);
                                if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);

                                var BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
                                message = "【" + BusinessObject + "】【" + sourceAppNoteEntity.BusinessOrderNo.ToString() + "】已审批完成";
                            }
                            #endregion
                            #region 系统外单据流程
                            if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.External)
                            {
                                //调用一个回写方法
                                ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Approved, sourceAppNoteEntity);
                            }
                            #endregion
                            #region 更新审批单据状态
                            HandleApproveOrder(parser, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Approved);
                            #endregion
                            #endregion

                            #region 关闭审批记录
                            cri = new Criteria();
                            var con = cri.Conditions.New();
                            con.FieldName = "BusinessType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.BusinessType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "BusinessOrderNo";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.BusinessOrderNo;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "ApprovalStage";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.ApprovalStage;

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
                                note.Approver = sourceAppNoteEntity.Approver;
                                note.ApproveStatus = sourceAppNoteEntity.ApproveStatus;
                                note.ApprovalComments = sourceAppNoteEntity.ApprovalComments;
                                if (note.ApproveStatus != MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
                                {
                                    note.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                    note.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                                }
                                note.UpdatorId = sourceAppNoteEntity.UpdatorId;
                                note.UpdateDate = DateTime.Now;
                                var noteSaveResult = parser.Save<IApprovalNote>(note);
                                if (noteSaveResult.ResultFlag == false) throw new Exception(noteSaveResult.ResultMessage);
                                #endregion

                                //关闭未读信息
                                AlertMessageManager.CloseAlertMessage(parser, note.DocEntry, sourceAppNoteEntity.Approver);

                            }
                            #endregion

                            #region 推送审批结果的消息

                            //推送自己一条消息，表示数据已处理
                            AlertMessageManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批完成消息", message);

                            #region 给发起人推送微信消息
                            var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + "已审批完成！";
                            SendMessageToWechat(sourceAppNoteEntity, subject, "审批通过");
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
                        #region 回写拒绝、更新审批记录
                        #region 系统内单据流程
                        if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                        {
                            var _Rass = typeof(ApprovalNote).Assembly;
                            var _RnewObj = _Rass.CreateInstance(sourceAppNoteEntity.AssemblyName);

                            cri = new Criteria();
                            var con = cri.Conditions.New();
                            con.PropertyName = sourceAppNoteEntity.BusinessOrderKey;
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = sourceAppNoteEntity.BusinessOrderNo;

                            var _boSearchResult = parser.Search(_RnewObj.GetType(), cri);
                            if (_boSearchResult.ResultFlag == false) throw new Exception(_boSearchResult.ResultMessage);
                            var _bo = _boSearchResult.BusinessObjects.FirstOrDefault();
                            (_bo as IApprove).ApproveStatus = sourceAppNoteEntity.ApproveStatus;
                            (_bo as IApprove).ApproveComments = sourceAppNoteEntity.ApprovalComments;
                            (_bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;
                            var _RboSaveResult = parser.Save(_RnewObj.GetType(), _bo);
                            if (_RboSaveResult.ResultFlag == false) throw new Exception(_RboSaveResult.ResultMessage);


                            ApproveNoticeInteralEvent?.Invoke(parser, _bo);
                        }
                        #endregion
                        #region 系统外单据流程
                        if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.External)
                        {
                            //调用一个回写方法
                            ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Rejected, sourceAppNoteEntity);
                        }
                        #endregion

                        #region 更新审批记录
                        sourceAppNoteEntity.UIStatus = MagicBoxEnumerator.emUIStatus.Modify;
                        var _RResult = parser.Save<IApprovalNote>(sourceAppNoteEntity);
                        if (!_RResult.ResultFlag)
                        {
                            throw new Exception("拒绝更新错误:" + _RResult.ResultMessage);
                        }
                        #endregion

                        #region 更新审批单据状态
                        HandleApproveOrder(parser, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Rejected);
                        #endregion

                        #endregion

                        #region 推送发起人结果
                        #region 给发起人推送消息(后台)
                        var status = string.Empty;
                        var _content = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + ",【" + sourceAppNoteEntity.Creator + "】";
                        switch (sourceAppNoteEntity.ApproveStatus)
                        {
                            case Core.Data.Enumerator.emApproveStatus.Approved:
                                status = "审批通过";
                                _content += "已同意您的请求！";
                                break;
                            case Core.Data.Enumerator.emApproveStatus.Rejected:
                                status = "被拒绝";
                                _content += "拒绝了您的申请！";
                                break;
                        }
                        AlertMessageManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批提醒", _content);
                        #endregion

                        #region 给发起人推送微信消息
                        var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + "【" + sourceAppNoteEntity.Creator + "】已拒绝您的请求！";
                        SendMessageToWechat(sourceAppNoteEntity, subject, status);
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

        /// <summary>
        /// 更新审批单据状态
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceAppNoteEntity"></param>
        /// <param name="approveStatus"></param>
        private void HandleApproveOrder(BusinessObjectParser parser, ApprovalNote sourceAppNoteEntity, Enumerator.emApproveStatus approveStatus)
        {
            var cri = new Criteria();
            var cric = cri.ChildCriterias.New();
            cric.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
            cric.BusinessObjectTypeName = "ApprovalOrderLine";
            var conapl = cric.Conditions.New();
            conapl.FieldName = "ApprovalNoteEntry";
            conapl.Operation = emOperateSymbol.EQUAL;
            conapl.ConditionValue = sourceAppNoteEntity.DocEntry;
            var aoresult = parser.Search<IApprovalOrder>(cri);
            if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
            var ao = aoresult.BusinessObjects.FirstOrDefault();
            ao.ApproveStatus = approveStatus;
            var aosaveresult = parser.Save<IApprovalOrder>(ao);
            if (aosaveresult.ResultFlag == false) throw new Exception(aosaveresult.ResultMessage);
        }

        /// <summary>
        /// 下一个审批阶段
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="Entity"></param>
        /// <param name="StageCode"></param>
        /// <param name="_NextStageEntity"></param>
        /// <returns></returns>
        private bool NextStage(BusinessObjectParser parser, ApprovalNote Entity, string StageCode, IApprovalStage _NextStageEntity)
        {
            #region 保存下一步Note
            foreach (var stage in _NextStageEntity.ApprovalStageLines)
            {
                //写入审核记录
                #region  Save Next ApproveNote
                var approveNote = new ApprovalNote();
                approveNote.ApproveType = Entity.ApproveType;
                approveNote.Approver = stage.UserId;
                approveNote.CreatorId = approveNote.Approver;
                approveNote.CreateDate = DateTime.Now;
                approveNote.Template = Entity.Template;//审批模板
                approveNote.BusinessType = Entity.BusinessType;
                approveNote.BusinessOrderNo = Entity.BusinessOrderNo;
                #region 内部单据专用
                approveNote.AssemblyName = Entity.AssemblyName;
                approveNote.BusinessOrderKey = Entity.BusinessOrderKey;
                approveNote.BusinessObjectName = Entity.BusinessObjectName;
                approveNote.BusinessObjectType = Entity.BusinessObjectType;
                approveNote.BusienssObjectHtml = Entity.BusienssObjectHtml;
                #endregion
                approveNote.ApprovalStage = StageCode;// itemNextStage.StageCode;//审批阶段
                approveNote.ApproveStatus = MagicBoxEnumerator.emApproveStatus.Pending;
                approveNote.Originator = Entity.Originator;
                approveNote.ContentType = Entity.ContentType;
                approveNote.RequestContent = Entity.RequestContent;
                approveNote.MessageTemplate = Entity.MessageTemplate;
                //补充
                approveNote.BusinessObjectName = Entity.BusinessObjectName;
                approveNote.BusinessObjectType = Entity.BusinessObjectType;
                approveNote.BusienssObjectHtml = Entity.BusienssObjectHtml;

                approveNote.ref1 = Entity.ref1;
                approveNote.ref2 = Entity.ref2;
                approveNote.ref3 = Entity.ref3;
                approveNote.ref4 = Entity.ref4;
                approveNote.ref5 = Entity.ref5;

                var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
                if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
                var acri = new Criteria();
                var con = acri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = approveNote.DocEntry;
                var searchResult = parser.Search<ApprovalNote>(acri);
                approveNote = searchResult.BusinessObjects.FirstOrDefault();
                #endregion

                #region 添加单据审批状态记录
                var cri = new Criteria();
                var cric = cri.ChildCriterias.New();
                cric.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
                cric.BusinessObjectTypeName = "ApprovalOrderLine";
                var conapl = cric.Conditions.New();
                conapl.FieldName = "ApprovalNoteEntry";
                conapl.Operation = emOperateSymbol.EQUAL;
                conapl.ConditionValue = Entity.DocEntry;
                var aoresult = parser.Search<IApprovalOrder>(cri);
                if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
                var ao = aoresult.BusinessObjects.FirstOrDefault();
                var aol = ao.ApprovalOrderLines.New();
                aol.DocEntry = ao.DocEntry;
                aol.LineNum = ao.ApprovalOrderLines.Count();
                aol.VisibleOrder = aol.LineNum;
                aol.ApprovalNoteEntry = approveNote.DocEntry;
                aol.Originator = ao.Originator;
                aol.Approver = ao.Approver;
                aol.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                aol.ApprovalStage = StageCode;

                var aosaveresult = parser.Save<IApprovalOrder>(ao);
                if (aosaveresult.ResultFlag == false) throw new Exception(aosaveresult.ResultMessage);
                #endregion


                #region 消息推送（后台）（微信）
                #region 给下一个需要审批的用户发消息(后台)
                try
                {
                    string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", Entity.Originator).UserName;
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
                    Logger.Writer(exx);
                }
                #endregion

                #region 微信消息提醒-下一审批人

                SendMessageToWechat(approveNote);

                #endregion
                #endregion
            }
            #endregion
            return true;
        }

        /// <summary>
        /// 根据审批记录号
        /// 测试使用
        /// </summary>
        /// <param name="docentry"></param>
        public void testWeChat(int docentry)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = docentry;
            var parser = new BusinessObjectParser();
            var result = parser.Search<ApprovalNote>(cri);
            var an = result.BusinessObjects.FirstOrDefault();
            SendMessageToWechat(an);
        }

        /// <summary>
        /// 发送审批通知消息
        /// </summary>
        /// <param name="approveNote"></param>
        private static void SendMessageToWechat(ApprovalNote approveNote)
        {
            try
            {
                //获取消息模板
                var tuple = PermanentMemory.messageTemplate(approveNote.BusinessType);
                var businessType = tuple.Item1;
                if (string.IsNullOrEmpty(tuple.Item1))
                {
                    businessType = approveNote.BusinessTypeName;
                }
                PushWeiXinManager.SendApproveMessageToWx(approveNote.OriginatorName, approveNote.DocEntry, approveNote.BusinessOrderNo, approveNote.Approver,
                    "有一个单据申请需要您审批", businessType, tuple.Item2, approveNote.MessageTemplate);
            }
            catch (Exception exx)
            {
                Logger.Writer(exx);
            }
        }

        /// <summary>
        /// 发送审批结果消息
        /// </summary>
        /// <param name="approveNote"></param>
        /// <param name="subject"></param>
        private void SendMessageToWechat(ApprovalNote approveNote, string subject, string status)
        {
            try
            {

                //获取消息模板
                var tuple = PermanentMemory.messageTemplate(approveNote.BusinessType);
                var businessType = tuple.Item1;
                if (string.IsNullOrEmpty(tuple.Item1))
                {
                    businessType = approveNote.BusinessTypeName;
                }
                var templatejson = tuple.Item2;
                if (string.IsNullOrEmpty(tuple.Item2))
                {
                    templatejson = "ResultMessage.json";
                }
                PushWeiXinManager.SendApproveResultMessageToWx(approveNote.DocEntry, approveNote.BusinessOrderNo
                    , status, approveNote.MessageTemplate, approveNote.ApprovalComments,
                    approveNote.Originator, businessType, templatejson, subject);

            }
            catch (Exception exx)
            {
                Logger.Writer(exx);
            }
        }

        /// <summary>
        /// 业务对象进入审批流程
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="Entity"></param>
        /// <param name="sendUserId"></param>
        public static int CreateApproveFlow(BusinessObjectParser parser, FlowEntity Entity, int sendUserId)
        {
            int approveNoteEntry = -1;//审批记录单据号
            #region 根据单据类型获取审批模板
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Activated";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Y";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "BusinessType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.BusinessType;
            var cric = cri.ChildCriterias.New();//过虑子表的创建人是否存在
            cric.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
            cric.BusinessObjectTypeName = "ApprovalTemplateOriginator";
            var conc = cric.Conditions.New();
            conc.FieldName = "UserId";
            conc.Operation = emOperateSymbol.EQUAL;
            conc.ConditionValue = Entity.Creator;
            var approveTempResult = parser.Search<IApprovalTemplate>(cri);
            if (approveTempResult.ResultFlag == false) throw new Exception(approveTempResult.ResultMessage);
            if (approveTempResult.BusinessObjects.Count() > 0)
            {
                bool isRun = false;//判断是否进入审批流程标志
                foreach (var approvalTemp in approveTempResult.BusinessObjects)
                {
                    var sql = string.Empty;
                    if (string.IsNullOrEmpty(approvalTemp.QueryString) == false)
                    {
                        //替换SQL占位符
                        sql = approvalTemp.QueryString
                            .Replace("{ref1}", Entity.ref1)//参考值
                            .Replace("{ref2}", Entity.ref2)//参考值
                            .Replace("{ref3}", Entity.ref3)//参考值
                            .Replace("{ref4}", Entity.ref4)//参考值
                            .Replace("{ref5}", Entity.ref5)//参考值
                            .Replace("{key}", Entity.BusinessOrderNo)//业务单据号
                            ;
                    }
                    if (string.IsNullOrEmpty(approvalTemp.QueryString) || (string.IsNullOrEmpty(approvalTemp.QueryString) == false && Convert.ToInt32(parser.ExecuteScalar(sql)) > 0))
                    {
                        if (approvalTemp.Activated == Core.Data.Enumerator.emYesOrNo.No) { throw new Exception("模板处于关闭状态，请稍后再试!或联系管理员..."); }
                        foreach (var stage in approvalTemp.ApprovalTemplateStages.OrderBy(key => key.LineNum))
                        {
                            //进入审核流程
                            //1、没有设置审批条件，默认全部需要审批
                            //2、审核条件值大于0时进行审批流程

                            //同步阶段
                            var approveStageCode = stage.StageCode;

                            #region approve stage
                            var criStage = new Criteria();
                            var conStage = criStage.Conditions.New();
                            conStage.FieldName = "Code";
                            conStage.Operation = emOperateSymbol.EQUAL;
                            conStage.ConditionValue = approveStageCode;
                            var approveStageResult = parser.Search<IApprovalStage>(criStage);
                            if (approveStageResult.ResultFlag == false) throw new Exception(approveStageResult.ResultMessage);
                            var approveStage = approveStageResult.BusinessObjects.FirstOrDefault();
                            #region 判断是否走此审批步骤
                            sql = string.Empty;
                            if (string.IsNullOrEmpty(approveStage.QueryString) == false)
                            {
                                //替换SQL占位符
                                sql = approveStage.QueryString
                                     .Replace("{ref1}", Entity.ref1)//参考值
                                     .Replace("{ref2}", Entity.ref2)//参考值
                                     .Replace("{ref3}", Entity.ref3)//参考值
                                     .Replace("{ref4}", Entity.ref4)//参考值
                                     .Replace("{ref5}", Entity.ref5)//参考值
                                     .Replace("{key}", Entity.BusinessOrderNo)//业务单据号
                                    ;
                            }
                            if (string.IsNullOrEmpty(approveStage.QueryString) == false && Convert.ToInt32(parser.ExecuteScalar(sql)) <= 0)
                            {
                                continue;
                            }
                            #endregion
                            #region 执行审批步骤
                            try
                            {
                                parser.BeginTransaction();
                                foreach (var handlePerson in approveStage.ApprovalStageLines)
                                {
                                    #region approve note
                                    var approveNote = new ApprovalNote();
                                    approveNote.CompanyId = Entity.CompanyId;
                                    approveNote.ApproveType = Entity.SourceType;//单据来源类型
                                    approveNote.ContentType = Entity.ContentType;
                                    approveNote.ApprovalComments = Entity.ApprovalComments;
                                    approveNote.RequestContent = Entity.RequestContent;
                                    approveNote.MessageTemplate = Entity.messageTemplate;
                                    approveNote.BusinessType = Entity.BusinessType;
                                    approveNote.BusinessOrderNo = Entity.BusinessOrderNo;
                                    #region 内部单据专用
                                    approveNote.AssemblyName = Entity.AssemblyName;
                                    approveNote.BusinessOrderKey = Entity.BusinessOrderKey;
                                    approveNote.BusinessObjectName = Entity.BusinessObjectName;
                                    approveNote.BusinessObjectType = Entity.BusinessObjectType;
                                    approveNote.BusienssObjectHtml = Entity.BusienssObjectHtml;
                                    #endregion
                                    approveNote.Approver = handlePerson.UserId;//审批人
                                    approveNote.CreatorId = approveNote.Approver;

                                    approveNote.CreateDate = DateTime.Now;
                                    approveNote.Template = approvalTemp.Code;//审批模板

                                    approveNote.ApprovalStage = approveStageCode;//审批阶段
                                    approveNote.ApproveStatus = MagicBox.MagicBoxEnumerator.emApproveStatus.Pending;
                                    approveNote.Originator = Entity.Creator;//发起人
                                    approveNote.ref1 = Entity.ref1;
                                    approveNote.ref2 = Entity.ref2;
                                    approveNote.ref3 = Entity.ref3;
                                    approveNote.ref4 = Entity.ref4;
                                    approveNote.ref5 = Entity.ref5;

                                    var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
                                    if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
                                    cri = new Criteria();
                                    con = cri.Conditions.New();
                                    con.FieldName = "DocEntry";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = approveNote.DocEntry;
                                    var searchResult = parser.Search<IApprovalNote>(cri);
                                    approveNote = searchResult.BusinessObjects.FirstOrDefault() as ApprovalNote;
                                    approveNoteEntry = approveNote.DocEntry;

                                    #endregion

                                    #region 审批单据状态表
                                    var appOrder = new ApprovalOrder();
                                    appOrder.Originator = approveNote.Originator;
                                    appOrder.Approver = approveNote.Approver;
                                    appOrder.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                                    appOrder.BusinessType = approveNote.BusinessType;
                                    appOrder.BusinessOrderNo = approveNote.BusinessOrderNo;
                                    appOrder.ApprovalNoteEntry = approveNote.DocEntry;
                                    appOrder.Template = approveNote.Template;
                                    var appOrderLine = appOrder.ApprovalOrderLines.New();
                                    appOrderLine.LineNum = appOrder.ApprovalOrderLines.Count();
                                    appOrderLine.ApprovalNoteEntry = approveNote.DocEntry;
                                    appOrderLine.Originator = appOrder.Originator;
                                    appOrderLine.Approver = appOrder.Approver;
                                    appOrderLine.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                                    appOrderLine.ApprovalStage = approveStageCode;
                                    var appOrderResult = parser.Save<IApprovalOrder>(appOrder);
                                    if (appOrderResult.ResultFlag == false) throw new Exception(appOrderResult.ResultMessage);
                                    #endregion

                                    #region write alert message quanue
                                    AlertMessageManager.SendApproveMessage(parser, sendUserId, approveNote.DocEntry, approveNote.CreatorId, approveNote.BusinessType);
                                    #endregion

                                    #region 微信消息提醒-审批人
                                    SendMessageToWechat(approveNote);
                                    #endregion

                                    #region 微信推送消息-发起人

                                    #endregion
                                }
                                parser.EndTransaction(Database.TransactionOptions.Commit);
                            }
                            catch (Exception ex)
                            {
                                parser.EndTransaction(Database.TransactionOptions.Rollback);
                                throw ex;
                            }
                            #endregion
                            #endregion

                            break;//满足条件后，则不需要进入下一个流程


                        }
                        //模板已执行，存在可用模板
                        isRun = true;
                    }
                }
                if (isRun == false)
                {
                    throw new Exception("错误:无可用模板，请联系管理员");
                }
            }
            else
            {
                throw new Exception("错误:无可用模板，请联系管理员");
            }
            #endregion
            return approveNoteEntry;
        }

        #endregion

        /// <summary>
        /// 新建一个审批
        /// 外部系统审批
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        public WebApiResponse NewApproveNote(FlowEntity Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            Entity.CompanyId = UserManager.GetUser(currentUserId).CompanyId;
            Entity.SourceType = MagicBoxEnumerator.emApproveType.External;
            var approveOrderEntry = CreateApproveFlow(parser, Entity, Entity.Creator);
            return new WebApiResponse
            {
                data = approveOrderEntry,
                RecordCount = 1
            };
        }

        /// <summary>
        /// 流程审批
        /// </summary>
        /// <param name="appContent"></param>
        /// <returns></returns>
        public WebApiResponse Approve(ApproveContent appContent)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = appContent.ApproveEntry;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IApprovalNote>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var an = result.BusinessObjects.FirstOrDefault();
            an.ApproveStatus = appContent.status;
            an.ApprovalComments = appContent.ApproveComment;
            var response = Save(an as ApprovalNote);
            if (response.RecordCount >= 1)
            {
                var appflow = an.DocEntry;
                #region 获取单据状态 
                var cria = new Criteria();
                var conapl = cria.Conditions.New();
                conapl.FieldName = "ApprovalNoteEntry";
                conapl.Operation = emOperateSymbol.EQUAL;
                conapl.ConditionValue = appflow;
                var aolresult = parser.Search<IApprovalOrderLine>(cria);
                if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
                var aol = aolresult.BusinessObjects.FirstOrDefault();
                cria = new Criteria();
                conapl = cria.Conditions.New();
                conapl.FieldName = "DocEntry";
                conapl.Operation = emOperateSymbol.EQUAL;
                conapl.ConditionValue = aol.DocEntry;
                var aoresult = parser.Search<IApprovalOrder>(cria);
                if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
                var ao = aoresult.BusinessObjects.FirstOrDefault();
                if (ao.ApproveStatus != Core.Data.Enumerator.emApproveStatus.Pending)
                {
                    response.data = ao.DocEntry;
                }
                else
                {
                    var currentaol = ao.ApprovalOrderLines.Where(key => key.ApprovalNoteEntry > appflow).OrderBy(key => key.LineNum).FirstOrDefault();
                    response.data = currentaol.ApprovalNoteEntry;
                }
                #endregion
            }
            var jsonString = Newtonsoft.Json.JsonConvert.SerializeObject(appContent);
            MagicBox.Log.Logger.Writer("审批内容：" + jsonString + "\r\n审批完成！");
            return response;
        }

        /// <summary>
        /// 作废审批流
        /// </summary>
        /// <param name="businessOrderNo"></param>
        /// <returns></returns>
        public WebApiResponse CancelApproveFlow(string businessOrderNo)
        {
            var parser = new BusinessObjectParser();

            #region apporvalNote
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "BusinessOrderNo";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = businessOrderNo;
            var result = parser.Search<IApprovalNote>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            try
            {
                parser.BeginTransaction();
                foreach (var an in result.BusinessObjects)
                {
                    an.Canceled = Core.Data.Enumerator.emYesOrNo.Yes;
                    an.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                    an.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                    var ANSaveResult = parser.Save<IApprovalNote>(an);
                    if (ANSaveResult.ResultFlag == false) throw new Exception(ANSaveResult.ResultMessage);
                }
                #endregion
                #region apporvalOrder
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "BusinessOrderNo";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = businessOrderNo;
                var AOresult = parser.Search<IApprovalOrder>(cri);
                if (AOresult.ResultFlag == false) throw new Exception(AOresult.ResultMessage);
                foreach (var ao in AOresult.BusinessObjects)
                {
                    ao.Canceled = Core.Data.Enumerator.emYesOrNo.Yes;
                    ao.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                    ao.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
                    var AOSaveResult = parser.Save<IApprovalOrder>(ao);
                    if (AOSaveResult.ResultFlag == false) throw new Exception(AOSaveResult.ResultMessage);
                }
                #endregion
                parser.EndTransaction(Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(Database.TransactionOptions.Rollback);
                throw ex;
            }
            MagicBox.Log.Logger.Writer($"作废审批流【{businessOrderNo}】操作完成！");
            return new WebApiResponse
            {
                RecordCount = 1,
                data = -1111
            };
        }
    }

    /// <summary>
    /// 审批流实体
    /// </summary>
    public class FlowEntity
    {

        /// <summary>
        /// 所属公司
        /// </summary>
        public string CompanyId { get; set; }

        /// <summary>
        /// 发起人
        /// </summary>
        public int Creator { get; set; }

        /// <summary>
        /// 业务类型
        /// </summary>
        public string BusinessType { get; set; }

        /// <summary>
        /// 业务单据号
        /// </summary>
        public string BusinessOrderNo { get; set; }

        #region 内部单据使用
        /// <summary>
        /// 
        /// </summary>
        internal string AssemblyName { get; set; }
        internal string BusinessOrderKey { get; set; }
        internal string BusinessObjectName { get; set; }
        internal string BusinessObjectType { get; set; }
        internal string BusienssObjectHtml { get; set; }

        #endregion

        /// <summary>
        /// 业务单据来源
        /// 内部、外部
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        internal MagicBoxEnumerator.emApproveType SourceType { get; set; }

        /// <summary>
        /// 审批单据内容的展现形式
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public MagicBoxEnumerator.emContentType ContentType { get; set; }

        /// <summary>
        /// 审批结果备注
        /// </summary>
        public string ApprovalComments { get; set; }

        /// <summary>
        /// 申请审批内容
        /// </summary>
        public string RequestContent { get; set; }


        private string _messageTemplate;
        /// <summary>
        /// 消息模板中需要显示的内容
        /// </summary>
        public string messageTemplate
        {
            get
            {
                if (string.IsNullOrEmpty(_messageTemplate))
                {
                    return RequestContent;
                }
                else
                {
                    return _messageTemplate;
                }
            }
            set
            {
                _messageTemplate = value;
            }
        }

        /// <summary>
        /// 参考值
        /// </summary>
        public string ref1 { get; set; }
        public string ref2 { get; set; }
        public string ref3 { get; set; }
        public string ref4 { get; set; }
        public string ref5 { get; set; }
    }

    public class ApproveContent
    {
        public int ApproveEntry { get; set; }

        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public Core.Data.Enumerator.emApproveStatus status { get; set; }

        public string ApproveComment { get; set; }
    }
}
