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
        /// <param name="ApproveOrderEntry">第一条审批记录</param>
        /// <returns></returns>
        public IList<Stage> GetApprovalStage(int? ApproveOrderEntry)
        {
            var stageList = new List<Stage>();

            var parser = new BusinessObjectParser();
            #region 获取单据状态 
            var cria = new Criteria();
            var conapl = cria.Conditions.New();
            conapl.FieldName = "DocEntry";
            conapl.Operation = emOperateSymbol.EQUAL;
            conapl.ConditionValue = ApproveOrderEntry;
            var aoresult = parser.Search<IApprovalOrder>(cria);
            if (aoresult.ResultFlag == false) throw new Exception(aoresult.ResultMessage);
            var ao = aoresult.BusinessObjects.FirstOrDefault();
            #endregion

            //第一个步骤
            stageList.Add(new Stage
            {
                Code = "First",
                Name = ao.OriginatorName,
                ApproveStatus = Core.Data.Enumerator.emApproveStatus.Approved
            });

            #region
            var query = ao.ApprovalOrderLines.OrderBy<ApprovalOrderLine, int>(key => key.DocEntry).ThenBy(key => key.VisibleOrder).ThenBy(key => key.LineNum);
            foreach (var line in query)
            {
                Stage stageObj = null;
                if (line.isTemp == Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    #region stage 临时审批人  
                    stageObj = new Stage
                    {
                        Code = "T" + line.LineNum.ToString(),
                        Name = line.ApprovalOrderUserLines.FirstOrDefault().ApproverName,
                        //ApproveStatus = line.ApproveStatus
                    };
                    stageList.Add(stageObj);
                    #endregion
                }
                else
                {
                    if (stageList.Where(key => key.Code == line.ApprovalStage).Count() <= 0)
                    {
                        var criStage = new Criteria();
                        var conStage = criStage.Conditions.New();
                        conStage.FieldName = "Code";
                        conStage.Operation = emOperateSymbol.EQUAL;
                        conStage.ConditionValue = line.ApprovalStage;
                        var stageResult = parser.Search<IApprovalStage>(criStage);
                        if (stageResult.ResultFlag == false) throw new Exception(stageResult.ResultMessage);
                        //审批阶段
                        var stage = stageResult.BusinessObjects.FirstOrDefault();
                        stageObj = new Stage
                        {
                            Code = stage.Code,
                            Name = stage.Name,
                            //ApproveStatus= line.ApproveStatus
                        };
                        stageList.Add(stageObj);
                    }
                    else
                    {
                        stageObj = stageList.Where(key => key.Code == line.ApprovalStage).FirstOrDefault();
                    }
                }
                foreach (var userline in line.ApprovalOrderUserLines)
                {
                    #region 审批记录
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = userline.ApprovalNoteEntry;

                    var approvalNoteSearchResult = parser.Search<IApprovalNote>(cri);
                    if (approvalNoteSearchResult.ResultFlag == false) throw new Exception(approvalNoteSearchResult.ResultMessage);
                    #endregion
                    //获取最后一个审批记录
                    var approvalNote = approvalNoteSearchResult.BusinessObjects.LastOrDefault();
                    if (approvalNote == null) break;
                    stageObj.ApproveStatus = approvalNote.ApproveStatus;
                    stageObj.stageUserList.Add(new StageUser
                    {
                        UserId = approvalNote.Approver,
                        UserName = approvalNote.ApproverName,
                        ApproveStatus = approvalNote.ApproveStatus,
                        ApproveComments = approvalNote.ApprovalComments,
                        ApproveDatetime = approvalNote.ApprovalTime
                    });
                }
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
            var allApprove = stageList.Where(key => key.Code != "First" && (key.ApproveStatus == Core.Data.Enumerator.emApproveStatus.Pending || key.ApproveStatus == null)).Count();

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

    }

    /// <summary>
    /// 步骤
    /// </summary>
    public class Stage
    {
        private IList<StageUser> _stageUserList;
        public Stage()
        {
            _stageUserList = new List<StageUser>();
        }
        /// <summary>
        /// 步骤代码
        /// </summary>
        public string Code { get; set; }

        /// <summary>
        /// 步骤名称
        /// </summary>
        public string Name { get; set; }

        /// <summary>
        /// 审核列表
        /// </summary>
        public IList<StageUser> stageUserList { get { return _stageUserList; } }

        /// <summary>
        /// 审核时间
        /// </summary>
        public DateTime? ApproveDatetime { get; set; }

        /// <summary>
        /// 审批状态
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public MagicBoxEnumerator.emApproveStatus? ApproveStatus { get; set; }

        /// <summary>
        /// 审核意见
        /// </summary>
        public string ApproveConmments { get; set; }
    }

    public class StageUser
    {
        /// <summary>
        /// 审核人
        /// </summary>
        public int UserId { get; set; }

        /// <summary>
        /// 审核人
        /// </summary>
        public string UserName { get; set; }

        /// <summary>
        /// 
        /// </summary>
        [Newtonsoft.Json.JsonConverter(typeof(MagicBox.Common.JSONConverter.CustomEnumConverter))]
        public MagicBoxEnumerator.emApproveStatus? ApproveStatus { get; set; }

        /// <summary>
        /// 
        /// </summary>
        public string ApproveComments { get; set; }

        /// <summary>
        /// 
        /// </summary>
        public DateTime? ApproveDatetime { get; set; }
    }
}