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
    /// 报销申请单
    /// </summary>
    public class ReimbursementRequestManager : DocumentData<ReimbursementRequest>
    {
        public ReimbursementRequestManager(){
            ApproveObjectEvent += ReimbursementRequestManager_ApproveObjectEvent;
}

        private void ReimbursementRequestManager_ApproveObjectEvent(ReimbursementRequest diEntity, MagicBox.Models.IApprovalNote approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "ReimbursementRequest";
                approveNote.BusinessObjectType = "ReimbursementRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/ReimbursementRequest/ReimbursementRequest.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 更新申请单
        ///     1、先把源单据删除
        ///     2、再进行保存
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse Update(ReimbursementRequest entity)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var resultSearch = parser.Search<IReimbursementRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                try
                {
                    parser.BeginTransaction();
                    var oldEntity = resultSearch.BusinessObjects.FirstOrDefault();
                    oldEntity.Delete();
                    var resultSave = parser.Save<IReimbursementRequest>(oldEntity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    foreach (var item in entity.ReimbursementRequestLines)
                        item.UIStatus = Enumerator.emUIStatus.New;

                    resultSave = parser.Save<IReimbursementRequest>(entity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);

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
    }
}
