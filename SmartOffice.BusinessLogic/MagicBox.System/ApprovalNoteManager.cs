using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Data;
using MagicBox.Models;
using MagicBox.Log;
using System.Reflection;
using SmartOffice.Models;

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
    public delegate void DelegateApproveNoticeExternal(MagicBoxEnumerator.emApproveStatus approveStatus, IApprovalNote entity, Boolean last);

    /// <summary>
    /// 审核阶段
    /// </summary>
    public class ApprovalNoteManager : DocumentData<ApprovalNote>
    {
        #region events
        /// <summary>
        /// 审批完成后触发
        /// </summary>
        public event DelegateApproveNoticeInternal ApproveNoticeInteralEvent;

        /// <summary>
        /// 系统外事件通知
        /// </summary>
        public event DelegateApproveNoticeExternal ApproveNoticeExternalEvent;
        #endregion

        #region get date records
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
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                if (cri.Conditions.Count > 0)
                {
                    if (cri.Conditions.FirstOrDefault().BracketOpenNum == null)
                        cri.Conditions.FirstOrDefault().BracketOpenNum = 1;
                    else
                        cri.Conditions.FirstOrDefault().BracketOpenNum += 1;
                    if (cri.Conditions.LastOrDefault().BracketCloseNum == null)
                        cri.Conditions.LastOrDefault().BracketCloseNum = 1;
                    else
                        cri.Conditions.LastOrDefault().BracketCloseNum += 1;
                }
                #endregion
                var user = UserManager.GetUser(CurrentUserId);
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
                        if (request.type != RequestType.SearchApproved)
                        {
                            var lastCon = cri.Conditions.LastOrDefault();
                            if (lastCon != null) lastCon.Relationship = Relationship.AND;
                            var con = cri.Conditions.New();
                            con.FieldName = "CreatorId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = CurrentUserId;
                            con.Relationship = Relationship.AND;
                        }
                    }
                }
                #region 响应结果
                var response = Search(cri);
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

        /// <summary>
        /// 获取审批阶段
        /// </summary>
        /// <param name="ApproveNoteEntry">第一条审批记录</param>
        /// <returns></returns>
        public IList<Stage> GetApproveStageFlow(int ApproveNoteEntry)
        {
            var parser = new BusinessObjectParser();

            var cric = new Criteria();
            var conapl = cric.Conditions.New();
            conapl.FieldName = "ApprovalNoteEntry";
            conapl.Operation = emOperateSymbol.EQUAL;
            conapl.ConditionValue = ApproveNoteEntry;
            var aolresult = parser.Search<IApprovalOrderUserLine>(cric);
            if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
            var aol = aolresult.BusinessObjects.FirstOrDefault();
            if (aol == null) throw new Exception("审批单据不存在 ，请联系管理员");

            var asManager = new ApprovalStageManager();
            return asManager.GetApprovalStage(aol.DocEntry);
        }

        #endregion

        #region 创建或进入审批流程
        /// <summary>
        /// 业务对象进入审批流程
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="Entity"></param>
        /// <param name="sendUserId"></param>
        public static int CreateApproveFlow(BusinessObjectParser parser, FlowEntity Entity, int sendUserId)
        {
            int approveOrderEntry = -1;//审批记录单据号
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
                var HasStage = false;//是否有可执行的审批阶段
                foreach (var approvalTemp in approveTempResult.BusinessObjects)
                {
                    var sql = string.Empty;
                    #region sql 替换占位符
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
                            .Replace("{BusinessOrderType}", Entity.BusinessType)// 业务单据类型
                            .Replace("{Creator}", Entity.Creator.ToString())//申请人
                            ;
                    }
                    #endregion
                    if (string.IsNullOrEmpty(approvalTemp.QueryString) || (string.IsNullOrEmpty(approvalTemp.QueryString) == false && Convert.ToInt32(parser.ExecuteScalar(sql)) > 0))
                    {
                        if (approvalTemp.Activated == Core.Data.Enumerator.emYesOrNo.No) throw new Exception("模板处于关闭状态，请稍后再试!或联系管理员...");

                        try
                        {
                            parser.BeginTransaction();
                            #region 审批单据状态表
                            var appOrder = new ApprovalOrder();
                            appOrder.Originator = Entity.Creator;
                            appOrder.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                            appOrder.BusinessType = Entity.BusinessType;
                            appOrder.BusinessOrderNo = Entity.BusinessOrderNo;
                            appOrder.Template = approvalTemp.Code;//审批模板
                            #endregion
                            var firstStage = 1;
                            //部分单据获取不到马总的审批阶段,输出日志查看原因
                            Logger.Writer($"这个申请付款传过来的ref1(金额):【{Entity.ref1}】");
                            Logger.Writer($"这个申请付款传过来的ref2:【{Entity.ref2}】");
                            Logger.Writer($"获取的审批阶段个数:【{approvalTemp.ApprovalTemplateStages.Count()}】");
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
                                         .Replace("{BusinessOrderType}", Entity.BusinessType)// 业务单据类型
                                         .Replace("{Creator}", Entity.Creator.ToString())//申请人
                                        ;
                                }
                                if (string.IsNullOrEmpty(approveStage.QueryString) == false && Convert.ToInt32(parser.ExecuteScalar(sql)) <= 0)
                                {
                                    continue;
                                }
                                #endregion
                                HasStage = true;
                                #region 执行审批步骤

                                var appOrderLine = appOrder.ApprovalOrderLines.New();
                                appOrderLine.LineNum = appOrder.ApprovalOrderLines.Count();
                                appOrderLine.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                                appOrderLine.ApprovalStage = approveStageCode;
                                appOrderLine.ApprovalQty = approveStage.ApprovalQty;
                                appOrderLine.RejectionQty = approveStage.RejectionQty;
                                foreach (var handlePerson in approveStage.ApprovalStageLines)
                                {
                                    #region 审批流订单
                                    var appOrderUserLine = appOrderLine.ApprovalOrderUserLines.New();
                                    appOrderUserLine.ParentLineNum = appOrderLine.LineNum;
                                    appOrderUserLine.LineNum = appOrderLine.ApprovalOrderUserLines.Count();
                                    appOrderUserLine.Approver = handlePerson.UserId;//审批人
                                    appOrderUserLine.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                                    #endregion
                                    if (firstStage == 1)
                                    {
                                        #region approve note
                                        var approveNote = new ApprovalNote();
                                        approveNote.CompanyId = Entity.CompanyId;
                                        approveNote.ApproveType = Entity.SourceType;//单据来源类型
                                        approveNote.ContentType = Entity.ContentType;
                                        approveNote.ApprovalComments = Entity.ApprovalComments;
                                        approveNote.RequestContent = Entity.RequestContent;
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
                                        approveNote.AttachmentName = Entity.AttachmentName;
                                        approveNote.AttachmentPath = Entity.AttachmentPath;
                                        approveNote.ReimTypeName = Entity.ReimTypeName;
                                        approveNote.DocDate = Entity.DocDate;
                                        approveNote.CostTypeName = Entity.CostTypeName;
                                        approveNote.PayAmount = Entity.Amount;

                                        Logger.Writer($"审批模板:【{approveStageCode}】");
                                        Logger.Writer($"审批阶段:【{approvalTemp.Code}】");

                                        var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
                                        if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
                                        #region write alert message quanue
                                        MessageRecordsManager.SendApproveMessage(parser, sendUserId, approveNote.DocEntry, approveNote.CreatorId, approveNote.BusinessType);
                                        #endregion

                                        #region 微信消息提醒-审批人
                                        SendMessageToWechat(approveNote);
                                        #endregion
                                        #endregion

                                        //把审批记录的单据号记录在审批流里
                                        appOrderUserLine.ApprovalNoteEntry = approveNote.DocEntry;
                                    }
                                }
                                #endregion
                                #endregion
                                firstStage++;
                            }
                            var appOrderResult = parser.Save<IApprovalOrder>(appOrder);
                            approveOrderEntry = appOrder.DocEntry;
                            if (appOrderResult.ResultFlag == false) throw new Exception(appOrderResult.ResultMessage);
                            parser.EndTransaction(Database.TransactionOptions.Commit);
                        }
                        catch (Exception ex)
                        {
                            parser.EndTransaction(Database.TransactionOptions.Rollback);
                            throw ex;
                        }
                        //模板已执行，存在可用模板
                        isRun = true;
                    }
                }

                if (HasStage == false)
                {
                    throw new Exception("无可用审批阶段，请检查审批模板！");
                }
                if (isRun == false)
                {
                    throw new Exception("错误:模板审批条件不通过，请联系管理员");
                }
            }
            else
            {
                throw new Exception($"错误:无可用模板，请联系管理员【业务类型:{Entity.BusinessType},创建人{Entity.Creator}】");
            }
            #endregion
            return approveOrderEntry;
        }

        /// <summary>
        /// 系统内部操作审批过程
        /// </summary>
        /// <param name="uiEntity"></param>
        /// <returns></returns>
        public WebApiResponse ApproveProcessHandle(ApprovalNote appNoteEntity)
        {
            var parser = new BusinessObjectParser();
            var an = MagicBoxSystemUtilities.GetBusinessObject<IApprovalNote>(parser, "DocEntry", appNoteEntity.DocEntry);
            if (an.Version != appNoteEntity.Version)
            {
                throw new Exception("审批内容被更新，请重新打开此数据");
            }

            ApproveProcessHandle(parser, appNoteEntity);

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

        #region 第三方系统进入审批流程
        /// <summary>
        /// 新建一个审批
        /// 外部系统审批
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        public WebApiResponse CreateApproveFlow(FlowEntity Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            Entity.CompanyId = UserManager.GetUser(currentUserId).CompanyId;
            Entity.SourceType = MagicBoxEnumerator.emApproveType.External;
            try
            {
                var approveOrderEntry = CreateApproveFlow(parser, Entity, Entity.Creator);
                var res = new WebApiResponse()
                {
                    RecordCount = 1,
                    data = approveOrderEntry

                };
                return res;
            }
            catch (Exception e)
            {
                var res = new WebApiResponse()
                {
                    RecordCount = 0,
                    data = e.Message

                };
                return res;
            }





        }

        #region 第三方系统进入审批流程   合同
        /// <summary>
        /// 新建一个审批
        /// 外部系统审批
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        public WebApiResponse CreateApproveFlowContract(FlowEntity Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            Entity.CompanyId = UserManager.GetUser(currentUserId).CompanyId;
            Entity.SourceType = MagicBoxEnumerator.emApproveType.External;
            try
            {
                var approveOrderEntry = CreateApproveFlow(parser, Entity, Entity.Creator);
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = approveOrderEntry;
                con.Relationship = Relationship.AND;
                var approveNote = parser.Search<IApprovalNote>(cri);
                if (approveNote.ResultFlag == false) throw new Exception(approveNote.ResultMessage);
                var approver = approveNote.BusinessObjects.FirstOrDefault();
                var res = new WebApiResponse()
                {
                    RecordCount = 1,
                    data = approveOrderEntry

                };
                return res;
            }
            catch (Exception e)
            {
                var res = new WebApiResponse()
                {
                    RecordCount = 0,
                    data = e.Message

                };
                return res;
            }
        }
        #endregion



        /// <summary>
        /// 外部审批流程
        /// </summary>
        /// <param name="appContent"></param>
        /// <returns></returns>
        public WebApiResponse ApproveForExternal(ApproveContent appContent)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = appContent.ApproveEntry;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IApprovalOrderUserLine>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var appOrder = result.BusinessObjects.FirstOrDefault();
            if (appOrder == null) throw new Exception("OA中的审批流程不存在，请联系管理员");
            var an = MagicBoxSystemUtilities.GetBusinessObject<IApprovalNote>(parser, "DocEntry", appOrder.ApprovalNoteEntry);
            an.ApproveStatus = appContent.status;
            an.ApprovalComments = appContent.ApproveComment;
            an.Approver = appContent.Approver;
            var response = ApproveProcessHandle(an as ApprovalNote);
            if (response.RecordCount >= 1)
            {
                response.data = appOrder.DocEntry;
            }
            var jsonString = Newtonsoft.Json.JsonConvert.SerializeObject(appContent);
            MagicBox.Log.Logger.Writer("审批内容：\r\n" + jsonString + "\r\n审批完成！");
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
                #region apporvalNote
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
                data = $"作废审批流【{businessOrderNo}】操作完成！"
            };
        }
        #endregion
        #endregion

        #region approve handle
        /// <summary>
        /// 审批过程处理
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceAppNoteEntity"></param>
        /// <param name="approvalTemplate"></param>
        private void ApproveProcessHandle(BusinessObjectParser parser, ApprovalNote sourceAppNoteEntity)
        {
            string message = string.Empty;

            switch (sourceAppNoteEntity.ApproveStatus)
            {
                case Core.Data.Enumerator.emApproveStatus.Pending:
                    break;
                case Core.Data.Enumerator.emApproveStatus.Approved:
                    #region 审批同意
                    parser.BeginTransaction();
                    try
                    {
                        #region 获取当前阶段审批通过的人数
                        //获取审批流对象
                        var ao = GetApproveOrder(parser, sourceAppNoteEntity);
                        var currentAppOrderLine = GetCurrentApproveOrderLine(parser, ao.DocEntry, sourceAppNoteEntity);
                        var ApprovalQty = 0;
                        if (currentAppOrderLine != null)
                        {
                            ApprovalQty = currentAppOrderLine.ApprovalQty.Value;
                        }
                        //var ApprovalQty = currentAppOrderLine.ApprovalQty == null ? 0 : currentAppOrderLine.ApprovalQty.Value;

                        #region 添加临时审批人
                        if (string.IsNullOrEmpty(sourceAppNoteEntity.TempApproverList) == false)
                        {
                            foreach (var approver in sourceAppNoteEntity.TempApproverList.Split(','))
                            {
                                if (string.IsNullOrEmpty(approver)) continue;
                                var newline = ao.ApprovalOrderLines.New();
                                newline.DocEntry = currentAppOrderLine.DocEntry;
                                newline.LineNum = ao.ApprovalOrderLines.Count() + 1;
                                newline.VisibleOrder = currentAppOrderLine.VisibleOrder;
                                newline.isTemp = Core.Data.Enumerator.emYesOrNo.Yes;
                                newline.ApprovalStage = null;
                                newline.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                                var newUserLine = newline.ApprovalOrderUserLines.New();
                                newUserLine.DocEntry = newline.DocEntry;
                                newUserLine.ParentLineNum = newline.LineNum;
                                newUserLine.LineNum = newline.ApprovalOrderUserLines.Count();
                                newUserLine.VisibleOrder = newUserLine.LineNum;
                                newUserLine.Approver = Convert.ToInt32(approver);
                                newline.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Pending;
                            }
                            var resultAO = parser.Save<IApprovalOrder>(ao);
                            if (resultAO.ResultFlag == false) throw new Exception(resultAO.ResultMessage);
                        }
                        #endregion
                        var approvedQty = 0;
                        if (currentAppOrderLine != null)
                        {
                            approvedQty = currentAppOrderLine.ApprovalOrderUserLines.Where(key => key.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved).Count();
                        }

                        #endregion

                        //获取当前审批阶段信息
                        var cri_as = new Criteria();
                        var con_as = cri_as.Conditions.New();
                        con_as.FieldName = "Code";
                        con_as.Operation = emOperateSymbol.EQUAL;
                        con_as.ConditionValue = currentAppOrderLine.ApprovalStage;
                        var result_as = parser.Search<IApprovalStage>(cri_as);
                        if (result_as.ResultFlag == false) throw new Exception(result_as.ResultMessage);
                        var Model_as = result_as.BusinessObjects.FirstOrDefault();

                        if (ApprovalQty > approvedQty + 1)
                        {

                            #region 更新审批单据状态
                            CloseApproveOrderUserLine(parser, currentAppOrderLine.DocEntry, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Approved);

                            #region 验证
                            StageHandle(Model_as, sourceAppNoteEntity, parser);
                            #endregion

                            #region 系统外单据流程 回写审批流程
                            if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.External && Model_as.IsPostBackExternal == Core.Data.Enumerator.emYesOrNo.Yes)
                            {
                                Boolean last = false;
                                ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Approved, sourceAppNoteEntity, last);
                            }
                            #endregion
                            #endregion

                            #region 推送审批结果的消息
                            //推送自己一条消息，表示数据已处理
                            MessageRecordsManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批完成消息", message);

                            #region 给发起人推送微信消息
                            var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + "已审批完成！";
                            SendMessageToWechat(sourceAppNoteEntity, subject, "审批通过");
                            #endregion
                            #endregion
                        }
                        else
                        {
                            //会签通过ed
                            var aollist = GetApproveOrderLines(parser, ao.DocEntry);
                            IApprovalOrderLine nextAppOrderLine = null;
                            var flag = false;
                            foreach (var line in aollist)
                            {
                                if (flag)
                                {
                                    nextAppOrderLine = line;
                                    break;
                                }
                                if (line.ApprovalOrderUserLines.Where(key => key.ApprovalNoteEntry == sourceAppNoteEntity.DocEntry).Count() > 0)
                                {
                                    flag = true;
                                }
                            }
                            if (nextAppOrderLine != null)
                            {
                                List<ApprovalNote> list_an = new List<ApprovalNote>();
                                var nextStage = nextAppOrderLine.ApprovalStage;
                                if (nextStage != null)
                                {
                                    var nextStageList = aollist.Where(key => key.ApprovalStage == nextStage);
                                    foreach (var line in nextStageList)
                                    {
                                        list_an = NextStage(parser, sourceAppNoteEntity, line);
                                    }
                                }
                                else
                                {
                                    list_an = NextStage(parser, sourceAppNoteEntity, nextAppOrderLine);
                                }
                                #region 更新审批记录
                                HandleApproveStatus(parser, currentAppOrderLine, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Approved);

                                #region 验证
                                StageHandle(Model_as, sourceAppNoteEntity, parser);
                                #endregion

                                #region 系统外单据流程 回写审批流程
                                if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.External && Model_as.IsPostBackExternal == Core.Data.Enumerator.emYesOrNo.Yes)
                                {
                                    Boolean last = false;
                                    ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Approved, sourceAppNoteEntity, last);
                                }
                                #endregion
                                #endregion

                                #region NextStage 时应收到提醒的人，在此统一发送
                                foreach (var approveNote in list_an)
                                {
                                    #region 消息推送（后台）（微信）
                                    #region 给下一个需要审批的用户发消息(后台)
                                    try
                                    {
                                        string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", sourceAppNoteEntity.Originator).UserName;
                                        string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", sourceAppNoteEntity.BusinessType).ObjectName;
                                        string approveContent = "【" + Originator
                                            + "】新建一条【"
                                            + BusinessObject + "】；审批单据编码：<a class=\"businessObjectEvent\" data-bo=\""
                                            + "ApprovalNote:DocEntry:"
                                            + approveNote.DocEntry.ToString() + "\" href=\"#\">"
                                            + approveNote.DocEntry.ToString() + "</a>";
                                        string msg = "<h4>您有一条审批需要处理；<span class=\"label label-danger\" data-bind=\"click:onMessage\">New</span></h4><h5>详细信息："
                                            + approveContent + "</h5>";
                                        MessageRecordsManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, approveNote.CreatorId, "审批", message);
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
                                MessageRecordsManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批提醒", content);
                                #endregion

                                #region 给发起人推送微信消息
                                var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + ",【" + sourceAppNoteEntity.Creator + "】已同意您的请求！";
                                SendMessageToWechat(sourceAppNoteEntity, subject, status);
                                #endregion
                                #endregion
                            }
                            else
                            {
                                #region 最后一个步骤

                                #region 审批流程结束，回写源单据信息
                                #region 系统内单据流程
                                Logger.Writer("进入最后一个步骤，审批流程结束，回写源单据信息");
                                if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                                {
                                    var ass = typeof(ApprovalNote).Assembly;
                                    var newObj = ass.CreateInstance(sourceAppNoteEntity.AssemblyName);
                                    var cri = new Criteria();
                                    var coni = cri.Conditions.New();
                                    coni.PropertyName = sourceAppNoteEntity.BusinessOrderKey;
                                    coni.Operation = emOperateSymbol.EQUAL;
                                    coni.ConditionValue = sourceAppNoteEntity.BusinessOrderNo;

                                    var boSearchResult = parser.Search(newObj.GetType(), cri);
                                    if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
                                    if (boSearchResult.BusinessObjects.Count == 0)
                                    {
                                        throw new Exception("申请单据不存在");
                                    }
                                    var bo = boSearchResult.BusinessObjects.FirstOrDefault();

                                    (bo as IApprove).ApproveStatus = sourceAppNoteEntity.ApproveStatus;
                                    (bo as IApprove).ApproveComments = sourceAppNoteEntity.ApprovalComments;
                                    (bo as IBusinessObjectStatus).Status = emBusinessObjectStatus.Update;

                                    ApproveNoticeInteralEvent?.Invoke(parser, bo);

                                    var boSaveResult = parser.Save(newObj.GetType(), bo);
                                    if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);

                                    var BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", (bo as IField).ObjectType).ObjectName;
                                    message = "【" + BusinessObject + "】【" + sourceAppNoteEntity.BusinessOrderNo.ToString() + "】已审批完成";

                                    #region     申请预付款、借款，发送微信消息至【王敏】

                                    ApprovalNote wxxx = new ApprovalNote();
                                    wxxx.ApprovalComments = sourceAppNoteEntity.ApprovalComments;
                                    wxxx.ApprovalStage = sourceAppNoteEntity.ApprovalStage;
                                    wxxx.ApprovalStageName = sourceAppNoteEntity.ApprovalStageName;
                                    wxxx.ApprovalTime = sourceAppNoteEntity.ApprovalTime;
                                    wxxx.Approver = sourceAppNoteEntity.Approver;
                                    wxxx.ApproverName = sourceAppNoteEntity.ApproverName;
                                    wxxx.ApproveStatus = sourceAppNoteEntity.ApproveStatus;
                                    wxxx.ApproveType = sourceAppNoteEntity.ApproveType;
                                    wxxx.AssemblyName = sourceAppNoteEntity.AssemblyName;
                                    wxxx.AttachmentName = sourceAppNoteEntity.AttachmentName;
                                    wxxx.AttachmentPath = sourceAppNoteEntity.AttachmentPath;
                                    wxxx.BusienssObjectHtml = sourceAppNoteEntity.BusinessObjectName;
                                    wxxx.BusinessObjectType = sourceAppNoteEntity.BusinessObjectType;
                                    wxxx.BusinessOrderKey = sourceAppNoteEntity.BusinessOrderKey;
                                    wxxx.BusinessOrderNo = sourceAppNoteEntity.BusinessOrderNo;
                                    wxxx.BusinessType = sourceAppNoteEntity.BusinessType;
                                    wxxx.BusinessTypeName = sourceAppNoteEntity.BusinessTypeName;
                                    wxxx.Canceled = sourceAppNoteEntity.Canceled;
                                    wxxx.Closed = sourceAppNoteEntity.Closed;
                                    wxxx.CompanyId = sourceAppNoteEntity.CompanyId;
                                    wxxx.CompanyName = sourceAppNoteEntity.CompanyName;
                                    wxxx.ContentType = sourceAppNoteEntity.ContentType;
                                    wxxx.CostTypeName = sourceAppNoteEntity.CostTypeName;
                                    wxxx.CreateDate = sourceAppNoteEntity.CreateDate;
                                    wxxx.Creator = sourceAppNoteEntity.Creator;
                                    wxxx.CreatorId = sourceAppNoteEntity.CreatorId;
                                    wxxx.DocDate = sourceAppNoteEntity.DocDate;
                                    wxxx.DocEntry = sourceAppNoteEntity.DocEntry;
                                    wxxx.DocNum = sourceAppNoteEntity.DocNum;
                                    wxxx.DocStatus = sourceAppNoteEntity.DocStatus;
                                    wxxx.isCarbonCopy = sourceAppNoteEntity.isCarbonCopy;
                                    wxxx.ObjectType = sourceAppNoteEntity.ObjectType;
                                    wxxx.Originator = 192;
                                    wxxx.OriginatorName = sourceAppNoteEntity.OriginatorName;
                                    wxxx.PayAmount = sourceAppNoteEntity.PayAmount;
                                    wxxx.ref1 = sourceAppNoteEntity.ref1;
                                    wxxx.ref2 = sourceAppNoteEntity.ref2;
                                    wxxx.ref3 = sourceAppNoteEntity.ref3;
                                    wxxx.ref4 = sourceAppNoteEntity.ref4;
                                    wxxx.ref5 = sourceAppNoteEntity.ref5;
                                    wxxx.ReimTypeName = sourceAppNoteEntity.ReimTypeName;
                                    wxxx.Remarks = sourceAppNoteEntity.Remarks;
                                    wxxx.RequestContent = sourceAppNoteEntity.RequestContent;
                                    //wxxx.TableName = sourceAppNoteEntity.TableName;
                                    wxxx.TempApproverList = sourceAppNoteEntity.TempApproverList;
                                    wxxx.TempCarbonCopyList = sourceAppNoteEntity.TempCarbonCopyList;
                                    wxxx.Template = sourceAppNoteEntity.Template;
                                    wxxx.UIStatus = sourceAppNoteEntity.UIStatus;
                                    wxxx.UpdateDate = sourceAppNoteEntity.UpdateDate;
                                    wxxx.Updator = sourceAppNoteEntity.Updator;
                                    wxxx.UpdatorId = sourceAppNoteEntity.UpdatorId;
                                    wxxx.Version = sourceAppNoteEntity.Version;


                                    if (sourceAppNoteEntity.BusinessObjectName == "PePrePaymentRequest")
                                    {
                                        var subjectppr = "申请单" + wxxx.BusinessOrderNo + "已审批通过！";
                                        SendMessageToWechat(wxxx, subjectppr, "审批通过");
                                    }
                                    if (sourceAppNoteEntity.BusinessObjectName == "BorrowRequest")
                                    {
                                        var subjectppr = "借款单" + wxxx.BusinessOrderNo + "已审批通过！";
                                        SendMessageToWechat(wxxx, subjectppr, "审批通过");
                                    }
                                    #endregion



                                }
                                #endregion

                                #region 更新审批单据状态
                                CloseApproveOrder(parser, currentAppOrderLine, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Approved);
                                #endregion

                                #region 验证

                                StageHandle(Model_as, sourceAppNoteEntity, parser);
                                #endregion

                                #region 系统外单据流程
                                if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.External)
                                {
                                    //调用一个回写方法
                                    Logger.Writer("进入系统外单据流程的回调函数");
                                    Boolean last = true;
                                    ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Approved, sourceAppNoteEntity, last);
                                }
                                #endregion
                                #endregion

                                #region 推送审批结果的消息
                                //推送自己一条消息，表示数据已处理
                                MessageRecordsManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批完成消息", message);

                                #region 给发起人推送微信消息
                                var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + "已审批完成！";
                                SendMessageToWechat(sourceAppNoteEntity, subject, "审批通过");
                                #endregion
                                #endregion



                                #endregion
                            }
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
                        #region 获取当前阶段审批通过的人数
                        var ao = GetApproveOrder(parser, sourceAppNoteEntity);
                        var currentAppOrderLine = GetCurrentApproveOrderLine(parser, ao.DocEntry, sourceAppNoteEntity);
                        var RejectionQty = currentAppOrderLine.RejectionQty == null ? 0 : currentAppOrderLine.RejectionQty.Value;
                        var rejectedQty = currentAppOrderLine.ApprovalOrderUserLines.Where(key => key.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Rejected).Count();
                        #endregion

                        //获取当前审批阶段信息
                        var cri_as = new Criteria();
                        var con_as = cri_as.Conditions.New();
                        con_as.FieldName = "Code";
                        con_as.Operation = emOperateSymbol.EQUAL;
                        con_as.ConditionValue = currentAppOrderLine.ApprovalStage;
                        var result_as = parser.Search<IApprovalStage>(cri_as);
                        if (result_as.ResultFlag == false) throw new Exception(result_as.ResultMessage);
                        var Model_as = result_as.BusinessObjects.FirstOrDefault();

                        if (RejectionQty <= rejectedQty + 1)
                        {
                            #region 回写拒绝、更新审批记录
                            #region 系统内单据流程
                            if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.Internal)
                            {
                                var _Rass = typeof(ApprovalNote).Assembly;
                                var _RnewObj = _Rass.CreateInstance(sourceAppNoteEntity.AssemblyName);

                                var cri = new Criteria();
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

                            #region 更新审批记录
                            CloseApproveOrder(parser, currentAppOrderLine, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Rejected);
                            #endregion

                            #region 验证

                            StageHandle(Model_as, sourceAppNoteEntity, parser);
                            #endregion

                            #region 系统外单据流程
                            if (sourceAppNoteEntity.ApproveType == MagicBoxEnumerator.emApproveType.External)
                            {
                                //调用一个回写方法
                                Boolean last = false;
                                ApproveNoticeExternalEvent.Invoke(MagicBoxEnumerator.emApproveStatus.Rejected, sourceAppNoteEntity, last);
                            }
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
                            MessageRecordsManager.SendMessage(parser, null, sourceAppNoteEntity.Approver, sourceAppNoteEntity.Originator, "审批提醒", _content);
                            #endregion

                            #region 给发起人推送微信消息
                            var subject = "您提交的申请单" + sourceAppNoteEntity.BusinessOrderNo + "【" + sourceAppNoteEntity.Creator + "】已拒绝您的请求！";
                            SendMessageToWechat(sourceAppNoteEntity, subject, status);
                            #endregion
                            #endregion

                        }
                        else
                        {
                            #region 会签流程，更新其中一个审批单据状态
                            CloseApproveOrderUserLine(parser, currentAppOrderLine.DocEntry, sourceAppNoteEntity, Core.Data.Enumerator.emApproveStatus.Rejected);
                            #endregion

                            #region 验证

                            StageHandle(Model_as, sourceAppNoteEntity, parser);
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
                default:
                    break;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="DocEntry"></param>
        /// <param name="StageCode"></param>
        /// <param name="approveStatus"></param>
        private void HandleApproveStatus(BusinessObjectParser parser, IApprovalOrderLine approveOrderLine, IApprovalNote sourceAppNoteEntity, Enumerator.emApproveStatus approveStatus)
        {
            #region 获取approval order docEntry
            foreach (var userline in approveOrderLine.ApprovalOrderUserLines)
            {
                #region 获取 approval note
                var criap = new Criteria();
                var conap = criap.Conditions.New();
                conap.FieldName = "DocEntry";
                conap.Operation = emOperateSymbol.EQUAL;
                conap.ConditionValue = userline.ApprovalNoteEntry;
                var anresult = parser.Search<IApprovalNote>(criap);
                if (anresult.ResultFlag == false) throw new Exception(anresult.ResultMessage);
                var an = anresult.BusinessObjects.FirstOrDefault();
                if (an == null) throw new Exception($"{userline.ApprovalNoteEntry.ToString()} - 审批记录不存在");
                if (an.DocEntry == sourceAppNoteEntity.DocEntry)
                {
                    an.ApprovalComments = sourceAppNoteEntity.ApprovalComments;
                }
                #endregion
                CloseApproveOrderUserLine(parser, approveOrderLine.DocEntry, an, approveStatus);
            }
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = approveOrderLine.DocEntry;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "LineNum";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = approveOrderLine.LineNum;
            var aolresultsearch = parser.Search<IApprovalOrderLine>(cri);
            if (aolresultsearch.ResultFlag == false) throw new Exception(aolresultsearch.ResultMessage);
            approveOrderLine = aolresultsearch.BusinessObjects.FirstOrDefault();
            approveOrderLine.ApproveStatus = approveStatus;
            approveOrderLine.LineStatus = Core.Data.Enumerator.emLineStatus.Close;
            approveOrderLine.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
            var aolresult = parser.Save<IApprovalOrderLine>(approveOrderLine);
            if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
            #endregion
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="DocEntry"></param>
        /// <param name="StageCode"></param>
        /// <param name="approveStatus"></param>
        private void CloseApproveOrder(BusinessObjectParser parser, IApprovalOrderLine approveOrderLine, IApprovalNote sourceAppNoteEntity, Enumerator.emApproveStatus approveStatus)
        {
            HandleApproveStatus(parser, approveOrderLine, sourceAppNoteEntity, approveStatus);
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = approveOrderLine.DocEntry;
            var aoresult = parser.Search<IApprovalOrder>(cri);
            if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
            var ao = aoresult.BusinessObjects.FirstOrDefault();
            if (ao.ApprovalOrderLines.Where(key => key.VisibleOrder <= approveOrderLine.VisibleOrder && key.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Pending).Count() <= 0)
            {
                ao.ApproveStatus = approveStatus;
                ao.Closed = Core.Data.Enumerator.emYesOrNo.Yes;
                ao.DocStatus = Core.Data.Enumerator.emDocStatus.Close;
            }
            var resultSaveAO = parser.Save<IApprovalOrder>(ao);
            if (resultSaveAO.ResultFlag == false) throw new Exception(resultSaveAO.ResultMessage);

        }

        /// <summary>
        /// 关闭审批记录的状态
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceAppNoteEntity"></param>
        private void CloseApproveNoteStatus(BusinessObjectParser parser, IApprovalNote sourceAppNoteEntity, Enumerator.emApproveStatus approveStatus)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();//业务类型
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = sourceAppNoteEntity.DocEntry;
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
                note.ApproveStatus = approveStatus;
                note.ApprovalComments = sourceAppNoteEntity.ApprovalComments;
                note.AttachmentName = sourceAppNoteEntity.AttachmentName;
                note.AttachmentPath = sourceAppNoteEntity.AttachmentPath;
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
                MessageRecordsManager.CloseMessageRecords(parser, note.DocEntry, sourceAppNoteEntity.Approver);
            }
        }

        /// <summary>
        /// 更新审批单据状态
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceAppNoteEntity"></param>
        /// <param name="approveStatus"></param>
        private void CloseApproveOrderUserLine(BusinessObjectParser parser, int approveOrderEntry, IApprovalNote sourceAppNoteEntity, Enumerator.emApproveStatus approveStatus)
        {
            CloseApproveNoteStatus(parser, sourceAppNoteEntity, approveStatus);

            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ApprovalNoteEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = sourceAppNoteEntity.DocEntry;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = approveOrderEntry;
            var aoresult = parser.Search<IApprovalOrderUserLine>(cri);
            if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
            var aol = aoresult.BusinessObjects.FirstOrDefault();
            if (aol == null) throw new Exception($"【{sourceAppNoteEntity.BusinessType} - {sourceAppNoteEntity.BusinessOrderNo} - {sourceAppNoteEntity.Template}】审批记录Approve Order Line不存在");
            aol.ApproveStatus = approveStatus;
            aol.LineStatus = Core.Data.Enumerator.emLineStatus.Close;
            aol.Closed = Core.Data.Enumerator.emYesOrNo.Yes;

            var aosaveresult = parser.Save<IApprovalOrderUserLine>(aol);
            if (aosaveresult.ResultFlag == false) throw new Exception(aosaveresult.ResultMessage);

        }

        /// <summary>
        /// 下一个审批阶段
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceApproveNoteEntity"></param>
        /// <param name="StageCode"></param>
        /// <param name="_NextStageEntity"></param>
        /// <returns></returns>
        private List<ApprovalNote> NextStage(BusinessObjectParser parser, ApprovalNote sourceApproveNoteEntity, IApprovalOrderLine line)
        {
            List<ApprovalNote> list_an = new List<ApprovalNote>();
            foreach (var userline in line.ApprovalOrderUserLines)
            {
                //写入审核记录
                #region  Save Next ApproveNote
                var approveNote = new ApprovalNote();
                approveNote.CompanyId = sourceApproveNoteEntity.CompanyId;
                approveNote.CompanyName = sourceApproveNoteEntity.CompanyName;
                approveNote.ApproveType = sourceApproveNoteEntity.ApproveType;
                approveNote.Approver = userline.Approver;
                approveNote.CreatorId = approveNote.Approver;
                approveNote.CreateDate = DateTime.Now;
                approveNote.Template = sourceApproveNoteEntity.Template;//审批模板
                approveNote.BusinessType = sourceApproveNoteEntity.BusinessType;
                approveNote.BusinessOrderNo = sourceApproveNoteEntity.BusinessOrderNo;
                #region 内部单据专用
                approveNote.AssemblyName = sourceApproveNoteEntity.AssemblyName;
                approveNote.BusinessOrderKey = sourceApproveNoteEntity.BusinessOrderKey;
                approveNote.BusinessObjectName = sourceApproveNoteEntity.BusinessObjectName;
                approveNote.BusinessObjectType = sourceApproveNoteEntity.BusinessObjectType;
                approveNote.BusienssObjectHtml = sourceApproveNoteEntity.BusienssObjectHtml;
                #endregion
                approveNote.ApprovalStage = line.ApprovalStage;//审批阶段
                approveNote.ApproveStatus = MagicBoxEnumerator.emApproveStatus.Pending;
                approveNote.Originator = sourceApproveNoteEntity.Originator;
                approveNote.ContentType = sourceApproveNoteEntity.ContentType;
                approveNote.RequestContent = sourceApproveNoteEntity.RequestContent;
                //补充
                approveNote.BusinessObjectName = sourceApproveNoteEntity.BusinessObjectName;
                approveNote.BusinessObjectType = sourceApproveNoteEntity.BusinessObjectType;
                approveNote.BusienssObjectHtml = sourceApproveNoteEntity.BusienssObjectHtml;

                approveNote.ref1 = sourceApproveNoteEntity.ref1;
                approveNote.ref2 = sourceApproveNoteEntity.ref2;
                approveNote.ref3 = sourceApproveNoteEntity.ref3;
                approveNote.ref4 = sourceApproveNoteEntity.ref4;
                approveNote.ref5 = sourceApproveNoteEntity.ref5;
                approveNote.AttachmentName = sourceApproveNoteEntity.AttachmentName;
                approveNote.AttachmentPath = sourceApproveNoteEntity.AttachmentPath;
                approveNote.DocDate = sourceApproveNoteEntity.DocDate;
                approveNote.ReimTypeName = sourceApproveNoteEntity.ReimTypeName;
                approveNote.CostTypeName = sourceApproveNoteEntity.CostTypeName;
                approveNote.PayAmount = sourceApproveNoteEntity.PayAmount;

                var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
                if (approveNoteSaveResult.ResultFlag == false)
                    throw new Exception(approveNoteSaveResult.ResultMessage);
                #endregion

                userline.ApprovalNoteEntry = approveNote.DocEntry;
                var resultSaveAOline = parser.Save<IApprovalOrderLine>(line);
                if (resultSaveAOline.ResultFlag == false) throw new Exception(resultSaveAOline.ResultMessage);
                list_an.Add(approveNote);
                //#region 消息推送（后台）（微信）    2022年5月6日 刘睿 所有业务逻辑完成后 统一发送消息
                //#region 给下一个需要审批的用户发消息(后台)
                //try
                //{
                //    string Originator = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", sourceApproveNoteEntity.Originator).UserName;
                //    string BusinessObject = MagicBoxSystemUtilities.GetBusinessObject<IBusinessObject>(parser, "ObjectCode", sourceApproveNoteEntity.BusinessType).ObjectName;
                //    string approveContent = "【" + Originator
                //        + "】新建一条【"
                //        + BusinessObject + "】；审批单据编码：<a class=\"businessObjectEvent\" data-bo=\""
                //        + "ApprovalNote:DocEntry:"
                //        + approveNote.DocEntry.ToString() + "\" href=\"#\">"
                //        + approveNote.DocEntry.ToString() + "</a>";
                //    string message = "<h4>您有一条审批需要处理；<span class=\"label label-danger\" data-bind=\"click:onMessage\">New</span></h4><h5>详细信息："
                //        + approveContent + "</h5>";
                //    MessageRecordsManager.SendMessage(parser, null, sourceApproveNoteEntity.Approver, approveNote.CreatorId, "审批", message);
                //}
                //catch (Exception exx)
                //{
                //    Logger.Writer(exx);
                //}
                //#endregion

                //#region 微信消息提醒-下一审批人

                //SendMessageToWechat(approveNote);

                //#endregion
                //#endregion
            }
            return list_an;
        }
        /// <summary>
        /// 审批阶段控制
        /// </summary>
        /// <param name="Model_as"></param>
        /// <param name="AppNote"></param>
        /// <param name="parser"></param>
        private void StageHandle(IApprovalStage Model_as, ApprovalNote AppNote, BusinessObjectParser parser)
        {
            if (Model_as.IsVerify == Core.Data.Enumerator.emYesOrNo.Yes)
            {
                string sql = Model_as.VerifyQueryString
                            .Replace("{key}", AppNote.DocEntry.ToString());//业务单据号
                var ErrMsg = parser.ExecuteScalar(sql);
                if (ErrMsg != null)
                {
                    throw new Exception(ErrMsg.ToString());
                }
            }
        }

        /// <summary>
        /// 获取审批记录
        /// 根据单据类型、单据号、审批模板
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="sourceAppNoteEntity"></param>
        /// <returns></returns>
        private IApprovalOrder GetApproveOrder(BusinessObjectParser parser, IApprovalNote sourceAppNoteEntity)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Approver";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = sourceAppNoteEntity.Approver;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "ApprovalNoteEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = sourceAppNoteEntity.DocEntry;

            var aolresult = parser.Search<IApprovalOrderUserLine>(cri);
            if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
            var aouserline = aolresult.BusinessObjects.FirstOrDefault();

            cri = new Criteria();
            con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = aouserline.DocEntry;
            var aoresult = parser.Search<IApprovalOrder>(cri);
            if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
            var ao = aoresult.BusinessObjects.FirstOrDefault();
            if (ao == null) throw new Exception($"【{sourceAppNoteEntity.BusinessType} - {sourceAppNoteEntity.BusinessOrderNo} - {sourceAppNoteEntity.Template}】审批记录Approve Order不存在");
            return ao;
        }

        /// <summary>
        /// 获取审批记录
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="ApproveOrderEntry"></param>
        /// <param name="stageEntity"></param>
        /// <returns></returns>
        private IApprovalOrderLine GetCurrentApproveOrderLine(BusinessObjectParser parser, int ApproveOrderEntry, IApprovalNote approvalNote)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = ApproveOrderEntry;
            con.Relationship = Relationship.AND;
            var cric = cri.ChildCriterias.New();
            cric.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
            cric.BusinessObjectTypeName = "ApprovalOrderUserLine";
            con = cric.Conditions.New();
            con.FieldName = "Approver";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = approvalNote.Approver;
            con.Relationship = Relationship.AND;
            con = cric.Conditions.New();
            con.FieldName = "ApprovalNoteEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = approvalNote.DocEntry;

            var aolresult = parser.Search<IApprovalOrderLine>(cri);
            if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
            return aolresult.BusinessObjects.FirstOrDefault();
        }

        /// <summary>
        /// 获取审批记录
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="ApproveOrderEntry"></param>
        /// <param name="stageEntity"></param>
        /// <returns></returns>
        private IList<IApprovalOrderLine> GetApproveOrderLines(BusinessObjectParser parser, int ApproveOrderEntry)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = ApproveOrderEntry;
            var sort = cri.Sorts.New();
            sort.FieldName = "DocEntry";
            sort.type = SortType.Ascending;
            sort = cri.Sorts.New();
            sort.FieldName = "VisOrder";
            sort.type = SortType.Ascending;
            sort = cri.Sorts.New();
            sort.FieldName = "LineNum";
            sort.type = SortType.Ascending;
            var aolresult = parser.Search<IApprovalOrderLine>(cri);
            if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
            return aolresult.BusinessObjects;
        }


        /// <summary>
        /// 验证是否设置拒绝接收微信模板消息（不设置默认接收）
        /// </summary>
        /// <param name="Receiver"></param>
        /// <returns></returns>
        public static bool IsRejectReceiveWeChatMessages(int Receiver)
        {
            #region 微信消息提醒-审批人
            try
            {
                var parser = new BusinessObjectParser();
                var userSS = UserManager.GetUser(Receiver);
                var criSS = new Criteria();
                var conSS = criSS.Conditions.New();
                conSS.FieldName = "CompanyId";
                conSS.Operation = emOperateSymbol.EQUAL;
                conSS.ConditionValue = userSS.CompanyId;
                conSS.Relationship = Relationship.AND;
                conSS = criSS.Conditions.New();
                conSS.FieldName = "UserId";
                conSS.Operation = emOperateSymbol.EQUAL;
                conSS.ConditionValue = Receiver;
                conSS.Relationship = Relationship.AND;
                conSS = criSS.Conditions.New();
                conSS.FieldName = "Code";
                conSS.Operation = emOperateSymbol.EQUAL;
                conSS.ConditionValue = "ApproverAlert";
                var retSS = parser.Search<UsersSystemSettings>(criSS);
                if (retSS.ResultFlag)
                {
                    var USSEntity = retSS.BusinessObjects.FirstOrDefault();
                    if (USSEntity != null && USSEntity.Status == Core.Data.Enumerator.emYesOrNo.Yes)
                    {
                        /*不为空，且状态是Yes接收*/
                        return true;
                    }
                    if (USSEntity == null)
                    {
                        /*空-默认接收*/
                        return true;
                    }
                }
            }
            catch (Exception)
            {
                /*出现异常，默认接收，以不影响之前正常流程*/
                return true;
            }
            return false;
            #endregion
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

        #region 发送消息记录

        /// <summary>
        /// 发送审批通知消息
        /// </summary>
        /// <param name="approveNote"></param>
        private static void SendMessageToWechat(ApprovalNote approveNote)
        {
            try
            {
                if (IsRejectReceiveWeChatMessages(approveNote.Approver) == false) return;
                var businessType = BusinessObjectManager.GetBusinessObject(approveNote.BusinessType).ObjectName;
                var template_Id = "OPENTM414066315";
                PushWechatManager.SendApproveMessageToWx(approveNote.OriginatorName,
                    approveNote.DocEntry, approveNote.BusinessOrderNo, approveNote.Approver,
                    "有一个单据申请需要您审批", businessType, template_Id, approveNote.CompanyId, approveNote.RequestContent);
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
                if (IsRejectReceiveWeChatMessages(approveNote.Originator) == false) return;
                var businessType = BusinessObjectManager.GetBusinessObject(approveNote.BusinessType).ObjectName;
                var template_Id = "OPENTM407139553";
                PushWechatManager.SendApproveResultMessageToWx(approveNote.DocEntry, approveNote.BusinessOrderNo
                    , status, approveNote.RequestContent, approveNote.ApprovalComments,
                    approveNote.Originator, businessType, template_Id, approveNote.CompanyId, subject);

            }
            catch (Exception exx)
            {
                Logger.Writer(exx);
            }
        }

        #endregion

        #endregion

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

        /// <summary>
        /// 参考值
        /// </summary>
        public string ref1 { get; set; }
        public string ref2 { get; set; }
        public string ref3 { get; set; }
        public string ref4 { get; set; }
        public string ref5 { get; set; }

        //报销日期，费用类型，费用明细，需支付金额
        public string DocDate { get; set; }
        public string CostTypeName { get; set; }
        public string ReimTypeName { get; set; }
        public string Amount { get; set; }


        /// <summary>
        /// 附件名称
        /// </summary>
        public string AttachmentName { get; set; }

        /// <summary>
        /// 附件路径
        /// </summary>
        public string AttachmentPath { get; set; }

    }

    public class ApproveContent
    {
        /// <summary>
        /// 审批人
        /// </summary>
        public int Approver { get; set; }

        /// <summary>
        /// 审批流号
        /// </summary>
        public int ApproveEntry { get; set; }

        /// <summary>
        /// 审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public Core.Data.Enumerator.emApproveStatus status { get; set; }

        /// <summary>
        /// 审批意见
        /// </summary>
        public string ApproveComment { get; set; }
    }
}
