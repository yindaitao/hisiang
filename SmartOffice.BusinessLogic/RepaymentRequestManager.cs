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
    /// 还款申请单
    /// </summary>
    public class RepaymentRequestManager : DocumentData<RepaymentRequest>
    {
        public RepaymentRequestManager()
        {
            ApproveObjectEvent += RepaymentRequestManager_ApproveObjectEvent;
        }

        private void RepaymentRequestManager_ApproveObjectEvent(RepaymentRequest diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "RepaymentRequest";
                approveNote.BusinessObjectType = "RepaymentRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/RepaymentRequest/RepaymentRequest.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 根据当前用户获取数据记录
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            //超级管理员
            if (currentUserId != 1)
            {
                var con = cri.Conditions.New();
                con.FieldName = "CreatorId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                con.Relationship = Relationship.AND;
            }
            var response = Search(cri);
            return response;
        }


        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(RepaymentRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 审批阶段更改,审核人修改原始单据操作
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ManagerSave(RepaymentRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            #region 判断业务单据是否有创建人和更新人
            if ((entity is ISimple) == false)
            {
                if ((entity as IFields).CreatorId == 0)
                {
                    throw new Exception("此单据没有创建人，请检查数据，重新提交。");
                }
                if ((entity as IBusinessObjectStatus).Status != emBusinessObjectStatus.New)
                {
                    if ((entity as IFields).UpdatorId == 0)
                    {
                        throw new Exception("此单据没有更新人，请检查数据，重新提交。");
                    }
                }
            }
            #endregion
            entity.UpdatorId = currentUserId;
            entity.UpdateDate = DateTime.Now;
            var result = parser.Save<RepaymentRequest>(entity);
            if (!result.ResultFlag) { throw new Exception("失败:" + result.ResultMessage); }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 更新申请单
        ///     1、先把源单据删除
        ///     2、再进行保存
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse Update(RepaymentRequest entity, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var resultSearch = parser.Search<IRepaymentRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                try
                {
                    parser.BeginTransaction();
                    var oldEntity = resultSearch.BusinessObjects.FirstOrDefault();
                    oldEntity.Delete();
                    var resultSave = parser.Save<IRepaymentRequest>(oldEntity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    foreach (var item in entity.RepaymentRequestLines)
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
        public WebApiResponse Delete(RepaymentRequest entity)
        {
            if (entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                throw new Exception("申请单已进入审批流程，不允许删除！");
            }
            entity.Delete();
            var parser = new BusinessObjectParser();
            var result = parser.Save<IRepaymentRequest>(entity);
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
