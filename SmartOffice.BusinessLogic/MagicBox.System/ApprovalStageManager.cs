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
        /// 
        /// </summary>
        /// <param name="objType"></param>
        /// <param name="businessOrderNo"></param>
        /// <returns></returns>
        public IList<Stage> GetApprovalStage(string templateId, string bussinessType, int businessOrderNo)
        {
            var stageList = new List<Stage>();
            stageList.Add(new Stage
            {
                Code = "First"
            });

            var parser = new BusinessObjectParser();
            if (string.IsNullOrEmpty(templateId))
            {
                var crii = new Criteria();
                var coni = crii.Conditions.New();
                coni.FieldName = "BusinessType";
                coni.Operation = emOperateSymbol.EQUAL;
                coni.ConditionValue = bussinessType;
                coni.Relationship = Relationship.AND;
                coni = crii.Conditions.New();
                coni.FieldName = "BusinessOrderNo";
                coni.Operation = emOperateSymbol.EQUAL;
                coni.ConditionValue = businessOrderNo;

                var resulti = parser.Search<IApprovalNote>(crii);
                if (resulti.ResultFlag == false) throw new Exception(resulti.ResultMessage);
                var appNote = resulti.BusinessObjects.FirstOrDefault();
                if (appNote == null) throw new Exception("无法找到对应的审批流程！");
                templateId = appNote.Template;
            }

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
                stageList.Add(stageObj);
                //判断审批阶段是否已处理或正在处理
                foreach (var stageLine in stage.ApprovalStageLines)
                {
                    var userId = stageLine.UserId;
                    var userName = MagicBoxSystemUtilities.GetBusinessObject<IUser>(parser, "UserId", userId).UserName;
                    #region 审批记录
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "Template";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = templateId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "BusinessType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = bussinessType;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "BusinessOrderNo";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = businessOrderNo;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "ApprovalStage";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = line.StageCode;

                    con.Relationship = Relationship.AND;

                    /**
                     *cfz 审核节点人员查看流程时  First节点 出现Null  值
                     */
                    //con = cri.Conditions.New();
                    //con.FieldName = "DocStatus";
                    //con.Operation = emOperateSymbol.EQUAL;
                    //con.ConditionValue = "O";
                    //con.Relationship = Relationship.AND;
                    //con = cri.Conditions.New();
                    //con.FieldName = "Closed";
                    //con.Operation = emOperateSymbol.EQUAL;
                    //con.ConditionValue = "N";

                    var approvalNoteSearchResult = parser.Search<IApprovalNote>(cri);
                    if (approvalNoteSearchResult.ResultFlag == false) throw new Exception(approvalNoteSearchResult.ResultMessage);
                    #endregion
                    var approvalNote = approvalNoteSearchResult.BusinessObjects.FirstOrDefault();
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

                    stageObj.ApproveStatus = approveStatus;
                    stageObj.ApproveConmments = approveComments;
                    stageObj.ApproveDatetime = approveDatetime;

                    stageObj.stageUserList.Add(new StageUser
                    {
                        UserId = userId,
                        UserName = userName,
                        ApproveStatus = approveStatus,
                        ApproveComments = approveComments,
                        ApproveDatetime = approveDatetime
                    });
                }
                #endregion
            }
            #endregion
            //结束
            stageList.Add(new Stage
            {
                Code = "Finish",
                Name = "完成"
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

            public MagicBoxEnumerator.emApproveStatus ApproveStatus { get; set; }

            public string ApproveConmments { get; set; }
        }

        public class StageUser
        {
            public int UserId { get; set; }
            public string UserName { get; set; }

            public MagicBoxEnumerator.emApproveStatus ApproveStatus { get; set; }

            public string ApproveComments { get; set; }
            public DateTime? ApproveDatetime { get; set; }
        }
    }
}
