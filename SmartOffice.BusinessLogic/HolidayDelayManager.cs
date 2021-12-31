using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using SmartOffice.Models;
using System;
using System.Linq;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 年假延期
    /// </summary>
    public class HolidayDelayManager : DocumentData<HolidayDelay>
    {
        public HolidayDelayManager()
        {
            ApproveObjectEvent += HolidayDelayManager_ApproveObjectEvent;
        }

        private void HolidayDelayManager_ApproveObjectEvent(IHolidayDelay diEntity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "HolidayDelay";
                flowEntity.BusinessObjectType = "HolidayDelayViewModel";
                flowEntity.BusienssObjectHtml = "Views/HolidayDelay/HolidayDelay.html";
                var content = $@"年假延期申请：{diEntity.DocEntry}
申请人员：{diEntity.Creator}
截止时间：{diEntity.StopDate.ToString("yyyy-MM-dd")}
延期事由:{diEntity.Cause}
天数：{diEntity.Days}
备注：{diEntity.Remarks}
申请日期：{diEntity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}
    ";
                flowEntity.RequestContent = content;
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(HolidayDelay entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                BusinessLogic(entity, parser);
                SaveInApprove(parser, entity, currentUserId);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse()
                {
                    RecordCount = 1,
                    data = entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 业务逻辑
        /// </summary>
        public void BusinessLogic(HolidayDelay entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            #region 提交审批时 验证年假天数 扣除申请的时间

            if (entity.UIStatus == Enumerator.emUIStatus.Modify && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
            {
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                con.Relationship = Relationship.AND;
                var res_Old = parser.Search<HolidayDelay>(cri);
                if (!res_Old.ResultFlag)
                {
                    throw new Exception("查询原始单据错误," + res_Old.ResultMessage.ToString());
                }
                if (res_Old.BusinessObjects.Count == 0)
                {
                    throw new Exception("原始单据不存在");
                }
                var Model_Old = res_Old.BusinessObjects.FirstOrDefault();
                if ((Model_Old.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.No
                    && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)//第一次提交审批
                    //|| (Model_Old.Approve == entity.Approve && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                    //    && Model_Old.ApproveStatus != entity.ApproveStatus//第二次提交审批
                    //    )
                    )
                {
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "UserId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CreatorId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Year";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = DateTime.Now.Year.ToString();
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "HolidayType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = "01";
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CompanyId;
                    var retRSHT = parser.Search<RemainSalaryHolidayLog>(cri);
                    if (!retRSHT.ResultFlag)
                    {
                        throw new Exception("查询剩余假期数量异常," + retRSHT.ResultMessage.ToString());
                    }
                    if (retRSHT.BusinessObjects == null || retRSHT.BusinessObjects[0] == null || retRSHT.BusinessObjects.Count <= 0)
                    {
                        throw new Exception("查询不到[" + entity.Creator + "]年假的剩余假期");
                    }
                    var __RSHTEntity = retRSHT.BusinessObjects[0];
                    if (__RSHTEntity.RemainNum < entity.Days)
                    {
                        throw new Exception($"年假剩余天数{__RSHTEntity.RemainNum}小于申请的{entity.Days}");
                    }
                    __RSHTEntity.RemainNum = __RSHTEntity.RemainNum - entity.Days;
                    __RSHTEntity.UIStatus = Enumerator.emUIStatus.Modify;
                    var retInfoRSHT = parser.Save<RemainSalaryHolidayLog>(__RSHTEntity);
                    if (!retInfoRSHT.ResultFlag)
                    {
                        throw new Exception("年假剩余天数回写失败");
                    }
                }
                
            }

            #endregion
            #region HR 首次作废需要回滚剩余假期年假数量
            if (entity.UIStatus == Enumerator.emUIStatus.Modify
                && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                && entity.ISHRCancel == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                && entity.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Approved
                )
            {
                //查询请假类型是否带薪
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var ret = parser.Search<HolidayDelay>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("查询原始单据异常," + ret.ResultMessage.ToString());
                }
                if (ret.BusinessObjects == null || ret.BusinessObjects[0] == null || ret.BusinessObjects.Count <= 0)
                {
                    throw new Exception("查不到该条年假延期单据");
                }
                var __Entity = ret.BusinessObjects[0];
                if (__Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No && __Entity.ISHRCancel == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                {
                    #region 累加假期剩余量,先查询，更新数据再保存
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "UserId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CreatorId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Year";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = DateTime.Now.Year.ToString();
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "HolidayType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = "01";
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CompanyId;
                    var retRSHT = parser.Search<RemainSalaryHolidayLog>(cri);
                    if (!retRSHT.ResultFlag)
                    {
                        throw new Exception("查询剩余假期数量异常," + retRSHT.ResultMessage.ToString());
                    }
                    if (retRSHT.BusinessObjects == null || retRSHT.BusinessObjects[0] == null || retRSHT.BusinessObjects.Count <= 0)
                    {
                        throw new Exception("查询不到[" + entity.Creator + "]年假的剩余假期");
                    }
                    var __RSHTEntity = retRSHT.BusinessObjects[0];

                    __RSHTEntity.RemainNum = __RSHTEntity.RemainNum + entity.Days;
                    __RSHTEntity.UIStatus = Enumerator.emUIStatus.Modify;
                    var retInfoRSHT = parser.Save<RemainSalaryHolidayLog>(__RSHTEntity);
                    if (!retInfoRSHT.ResultFlag)
                    {
                        throw new Exception("回滚假期剩余量失败," + retInfoRSHT.ResultMessage.ToString());
                    }
                    #endregion
                    #region 减去明年的年假
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "UserId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CreatorId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Year";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = (DateTime.Now.Year + 1).ToString();
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "HolidayType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = "01";
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.CompanyId;
                    retRSHT = parser.Search<RemainSalaryHolidayLog>(cri);
                    if (!retRSHT.ResultFlag)
                    {
                        throw new Exception("查询剩余假期数量异常," + retRSHT.ResultMessage.ToString());
                    }
                    if (retRSHT.BusinessObjects == null || retRSHT.BusinessObjects[0] == null || retRSHT.BusinessObjects.Count <= 0)
                    {
                        throw new Exception("查询不到[" + entity.Creator + "]年假的剩余假期");
                    }
                    __RSHTEntity = retRSHT.BusinessObjects[0];

                    __RSHTEntity.RemainNum = __RSHTEntity.RemainNum - entity.Days;
                    __RSHTEntity.UIStatus = Enumerator.emUIStatus.Modify;
                    retInfoRSHT = parser.Save<RemainSalaryHolidayLog>(__RSHTEntity);
                    if (!retInfoRSHT.ResultFlag)
                    {
                        throw new Exception("回滚假期剩余量失败," + retInfoRSHT.ResultMessage.ToString());
                    }
                    #endregion
                }


            }
            #endregion
            #region HR作废需要更新审批记录表的状态  
            if (entity.UIStatus == Enumerator.emUIStatus.Modify
                && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                && entity.ISHRCancel == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                //查询审批记录
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "BusinessOrderNo";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "BusinessType";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.ObjectType;
                var result = parser.Search<ApprovalNote>(cri);
                if (!result.ResultFlag)
                {
                    throw new Exception("没有找到审批记录," + result.ResultMessage.ToString());
                }
                var __EntityApprove = result.BusinessObjects[0];
                result.BusinessObjects[0].Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                var retInfo = parser.Save<ApprovalNote>(__EntityApprove);
                if (!retInfo.ResultFlag)
                {
                    throw new Exception("审批记录更新失败," + retInfo.ResultMessage.ToString());
                }
            }
            #endregion
        }
    }
}
