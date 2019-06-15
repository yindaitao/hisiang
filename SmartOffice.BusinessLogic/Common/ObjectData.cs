using MagicBox.Core;
using MagicBox.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{

    public delegate void ApproveObject<IDI>(IDI diEntity, IApprovalNote approveNote) where IDI : IBusinessObjectBase;

    public class ObjectData<IDI> : BusinessObject<IDI>
        where IDI : IBusinessObjectBase
    {

        public event ApproveObject<IDI> ApproveObjectEvent;

        //ToDo 增加委托事件，处理流程结束后续操作
        public delegate void ApproveDelegate(string tableName);



        public void SaveApprove(BusinessObjectParser parser, IDI diEntity, int currentUserId)
        {
            #region sava & approve
            parser.BeginTransaction();
            try
            {
                #region first save 审批之前保存
                //审批前保存单据
                var result = parser.Save<IDI>(diEntity);
                if (result.ResultFlag == false)
                {
                    throw new Exception("提交业务对象时错误：" + result.ResultMessage);
                }
                #endregion
                //审批字段为否，则不进行审批
                if ((diEntity is IApprove) && ((diEntity as IApprove).Approve == Core.Data.Enumerator.emYesOrNo.Yes) && (diEntity as IDocument).Canceled != Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    #region approve
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "Activated";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = "Y";
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "BusinessType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = (diEntity as IField).ObjectType;
                    var approveTempResult = parser.Search<IApprovalTemplate>(cri);
                    if (approveTempResult.ResultFlag == false) throw new Exception(approveTempResult.ResultMessage);
                    //var approvalTemp = approveTempResult.BusinessObjects.FirstOrDefault();
                    if (approveTempResult.BusinessObjects.Count() > 0)
                    {
                        var approvalTemp = approveTempResult.BusinessObjects.Where(key => key.ApprovalTemplateOriginators.Where(ckey => ckey.UserId == (diEntity as IFields).CreatorId).Count() > 0).FirstOrDefault();
                        if (approvalTemp == null) { throw new Exception("错误:无可用模板，请联系管理员"); }
                        if (approvalTemp.Activated == Core.Data.Enumerator.emYesOrNo.No) { throw new Exception("模板处于关闭状态，请稍后再试!或联系管理员..."); }
                        if (approvalTemp != null)
                        {
                            //审核模板的查询条件
                            var approveQuery = approvalTemp.QueryString;
                            //进入审核流程
                            //1、没有设置审批条件，默认全部需要审批
                            //2、审核条件值大于0时进行审批流程
                            var primaryValue = diEntity.PropertiesManager.GetPrimaryPropertyInfo().PropertyValue.ToString();
                            if (string.IsNullOrEmpty(approveQuery) || (string.IsNullOrEmpty(approveQuery) == false && Convert.ToInt32(parser.ExecuteScalar(approveQuery.Replace("{key}", primaryValue))) > 0))
                            {
                                (diEntity as IApprove).Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                (diEntity as IApprove).ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;

                                //同步阶段
                                var approveStageCode = approvalTemp.ApprovalTemplateStages.OrderBy(a => a.LineNum).FirstOrDefault().StageCode;

                                #region approve stage
                                var criStage = new Criteria();
                                var conStage = criStage.Conditions.New();
                                conStage.FieldName = "Code";
                                conStage.Operation = emOperateSymbol.EQUAL;
                                conStage.ConditionValue = approveStageCode;
                                var approveStageResult = parser.Search<IApprovalStage>(criStage);
                                if (approveStageResult.ResultFlag == false) throw new Exception(approveStageResult.ResultMessage);
                                var approveStage = approveStageResult.BusinessObjects.FirstOrDefault();

                                foreach (var stage in approveStage.ApprovalStageLines)
                                {
                                    #region approve note
                                    var approveNote = new ApprovalNote();
                                    approveNote.CreatorId = stage.UserId;
                                    approveNote.CreateDate = DateTime.Now;
                                    approveNote.Template = approvalTemp.Code;//审批模板
                                    approveNote.BusinessType = (diEntity as IField).ObjectType;
                                    approveNote.AssemblyName = diEntity.GetType().FullName;
                                    var UniqueKey = (diEntity as IMappingManager).PropertiesManager.GetPrimaryPropertyInfo();
                                    approveNote.BusinessOrderKey = UniqueKey.FieldName;
                                    approveNote.BusinessOrderNo = UniqueKey.PropertyValue.ToString();
                                    approveNote.ApprovalStage = approveStageCode;//审批阶段
                                    approveNote.ApproveStatus = MagicBox.MagicBoxEnumerator.emApproveStatus.Pending;
                                    approveNote.Originator = currentUserId;

                                    ApproveObjectEvent?.Invoke(diEntity, approveNote);

                                    var approveNoteSaveResult = parser.Save<IApprovalNote>(approveNote);
                                    if (approveNoteSaveResult.ResultFlag == false) throw new Exception(approveNoteSaveResult.ResultMessage);
                                    #endregion

                                    #region write alert message quanue
                                    AlertMessageManager.SendApproveMessage(parser, currentUserId, approveNote.DocEntry, stage.UserId, (diEntity as IField).ObjectType);
                                    #endregion

                                    #region 微信消息提醒-审批人
                                    string requestType = "", templatejson = "";
                                    switch ((diEntity as IField).ObjectType)
                                    {
                                        case "ReimbursementRequest":
                                            requestType = "普通报销";
                                            templatejson = "ReimbursementRequest.json";
                                            break;
                                        case "BorrowRequest":
                                            requestType = "借款申请";
                                            templatejson = "BorrowRequest.json";
                                            break;
                                        case "ExpendRequest":
                                            requestType = "分摊报销";
                                            templatejson = "ExpendRequest.json";
                                            break;
                                        case "BusinesstravelRequest":
                                            requestType = "差旅费报销";
                                            templatejson = "BusinesstravelRequest.json";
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
                                    PushWeiXinManager.SendApproveMessageToWx(parser, currentUserId, approveNote.DocEntry, stage.UserId, (diEntity as IField).ObjectType, "有一个单据申请需要您审批", requestType, templatejson);
                                    #endregion

                                    #region 微信推送消息-发起人

                                    #endregion
                                }
                                #endregion


                            }
                        }

                    }

                    #endregion

                    #region seconed save 审批之后保存
                    //需要审批添加审核条件后，再进行保存 不需要审批空保存一边 监听时操作方便
                    diEntity.Status = emBusinessObjectStatus.Update;
                    var businessObjectResult = parser.Save<IDI>(diEntity);
                    if (businessObjectResult.ResultFlag == false)
                    {
                        throw new Exception("提交业务对象时错误：" + businessObjectResult.ResultMessage);
                    }
                    #endregion
                }
                //事务提交
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            #endregion

        }
    }
}
