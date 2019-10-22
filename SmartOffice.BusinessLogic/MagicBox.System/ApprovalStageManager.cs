using MagicBox.Core;
using MagicBox.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 审核阶段
    /// </summary>
    public class ApprovalStageManager : MasterData<IApprovalStage>
    {
        /// <summary>
        /// 获取审批阶段
        /// </summary>
        /// <param name="ApproveNoteEntry">第一条审批记录</param>
        /// <returns></returns>
        public IList<Stage> GetApprovalStage(int? ApproveNoteEntry)
        {
            var stageList = new List<Stage>();

            var parser = new BusinessObjectParser();
            #region 审批记录
            var crii = new Criteria();
            var coni = crii.Conditions.New();
            coni.FieldName = "DocEntry";
            coni.Operation = emOperateSymbol.EQUAL;
            coni.ConditionValue = ApproveNoteEntry ?? throw new Exception("审批流程不存在！");

            var resulti = parser.Search<IApprovalNote>(crii);
            if (resulti.ResultFlag == false) throw new Exception(resulti.ResultMessage);
            var appNote = resulti.BusinessObjects.FirstOrDefault();
            if (appNote == null) throw new Exception("无法找到对应的审批流程！");
            #endregion
            #region 获取单据状态 
            var cria = new Criteria();
            var conapl = cria.Conditions.New();
            conapl.FieldName = "ApprovalNoteEntry";
            conapl.Operation = emOperateSymbol.EQUAL;
            conapl.ConditionValue = ApproveNoteEntry;
            var aolresult = parser.Search<IApprovalOrderLine>(cria);
            if (aolresult.ResultFlag == false) throw new Exception(aolresult.ResultMessage);
            var aol = aolresult.BusinessObjects.FirstOrDefault();
            if (aol == null) throw new Exception("审批单据不存在 ，请联系管理员");
            cria = new Criteria();
            conapl = cria.Conditions.New();
            conapl.FieldName = "DocEntry";
            conapl.Operation = emOperateSymbol.EQUAL;
            conapl.ConditionValue = aol.DocEntry;
            var aoresult = parser.Search<IApprovalOrder>(cria);
            if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
            var ao = aoresult.BusinessObjects.FirstOrDefault();
            #endregion

            var templateId = appNote.Template;
            var bussinessType = appNote.BusinessType;
            var businessOrderNo = appNote.BusinessOrderNo;

            //第一个步骤
            stageList.Add(new Stage
            {
                Code = "First",
                Name = ao.OriginatorName,
                ApproveStatus = Core.Data.Enumerator.emApproveStatus.Approved
            });

            #region
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = templateId;

            var result = parser.Search<IApprovalTemplate>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            //审批模板
            var approvalTemplate = result.BusinessObjects.FirstOrDefault();
            foreach (var line in approvalTemplate.ApprovalTemplateStages)
            {
                var criStage = new Criteria();
                var conStage = criStage.Conditions.New();
                conStage.FieldName = "Code";
                conStage.Operation = emOperateSymbol.EQUAL;
                conStage.ConditionValue = line.StageCode;
                var stageResult = parser.Search<IApprovalStage>(criStage);
                if (stageResult.ResultFlag == false) throw new Exception(stageResult.ResultMessage);
                //审批阶段
                var stage = stageResult.BusinessObjects.FirstOrDefault();
                #region stage   
                var stageObj = new Stage
                {
                    Code = line.StageCode,
                    Name = stage.Name,
                };
                //判断审批阶段是否已处理或正在处理
                foreach (var stageLine in stage.ApprovalStageLines)
                {
                    var aoline = ao.ApprovalOrderLines.Where(key => key.ApprovalStage == stageLine.Code).FirstOrDefault();
                    if (aoline == null) break;

                    #region 审批记录
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = aoline.ApprovalNoteEntry;

                    var approvalNoteSearchResult = parser.Search<IApprovalNote>(cri);
                    if (approvalNoteSearchResult.ResultFlag == false) throw new Exception(approvalNoteSearchResult.ResultMessage);
                    #endregion
                    //获取最后一个审批记录
                    var approvalNote = approvalNoteSearchResult.BusinessObjects.LastOrDefault();
                    if (approvalNote == null) break;
                    //获取审批的发起人
                    if (approvalTemplate.ApprovalTemplateStages.FirstOrDefault().StageCode == line.StageCode)
                    {
                        var user = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", approvalNote.Originator);
                        if (user != null)
                            stageList.FirstOrDefault().Name = user.UserName;
                    }

                    var approveStatus = approvalNote.ApproveStatus;
                    var approveComments = approvalNote.ApprovalComments;
                    var approveDatetime = approvalNote.ApprovalTime;
                    foreach (var item in stageList)
                    {
                        item.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Approved;
                    }
                    stageObj.ApproveStatus = approveStatus;
                    stageObj.ApproveConmments = approveComments;
                    stageObj.ApproveDatetime = approveDatetime;

                    var userId = stageLine.UserId;
                    var userName = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", userId).UserName;
                    stageObj.stageUserList.Add(new StageUser
                    {
                        UserId = userId,
                        UserName = userName,
                        ApproveStatus = approveStatus,
                        ApproveComments = approveComments,
                        ApproveDatetime = approveDatetime
                    });
                }

                stageList.Add(stageObj);

                #endregion
            }
            #endregion
            if (ao.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Approved)
            {
                foreach (var stage in stageList.Where(key => key.ApproveStatus == null))
                {
                    stage.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Approved;
                }
            }
            if (ao.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Rejected)
            {
                foreach (var stage in stageList.Where(key => key.ApproveStatus == null))
                {
                    stage.ApproveStatus = Core.Data.Enumerator.emApproveStatus.Rejected;
                }
            }
            var allApprove = stageList.Where(key => key.Code != "First" && key.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Pending).Count();

            Core.Data.Enumerator.emApproveStatus? status = null;
            if (allApprove == 0)
            {
                status = Core.Data.Enumerator.emApproveStatus.Approved;
            }
            //结束
            stageList.Add(new Stage
            {
                Code = "Finish",
                Name = "完成",
                ApproveStatus = status
            });
            return stageList;
        }

        public class Stage
        {
            private IList<StageUser> _stageUserList;
            public Stage()
            {
                _stageUserList = new List<StageUser>();
            }

            public string Code { get; set; }
            public string Name { get; set; }

            public IList<StageUser> stageUserList { get { return _stageUserList; } }
            public DateTime? ApproveDatetime { get; set; }

            [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
            public MagicBoxEnumerator.emApproveStatus? ApproveStatus { get; set; }

            public string ApproveConmments { get; set; }
        }

        public class StageUser
        {
            public int UserId { get; set; }
            public string UserName { get; set; }

            [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
            public MagicBoxEnumerator.emApproveStatus? ApproveStatus { get; set; }

            public string ApproveComments { get; set; }
            public DateTime? ApproveDatetime { get; set; }
        }
    }
}