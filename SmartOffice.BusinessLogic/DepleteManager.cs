using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 消耗管理
    /// </summary>
    public class DepleteManager : DocumentData<Deplete>
    {
        /// <summary>
        /// 保存并回写
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Deplete entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                #region 作废处理
                if (entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    #region 回写金额数量管理的报销单
                    if (string.IsNullOrEmpty(entity.BaseType) == false)
                    {
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "DocEntry";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.BaseEntry;
                        var result = parser.Search<IReimbursement>(cri);
                        if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                        var reimburesement = result.BusinessObjects.FirstOrDefault();
                        reimburesement.OpenReimbursementAmount += entity.Amount;
                        var resultSave = parser.Save<IReimbursement>(reimburesement);
                        if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    }
                    #endregion
                }
                #endregion
                else
                #region 添加
                {
                    #region 回写金额数量管理的报销单
                    if (string.IsNullOrEmpty(entity.BaseType) == false)
                    {
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "DocEntry";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.BaseEntry;
                        var result = parser.Search<IReimbursement>(cri);
                        if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                        var reimburesement = result.BusinessObjects.FirstOrDefault();
                        reimburesement.OpenReimbursementAmount -= entity.Amount;
                        var resultSave = parser.Save<IReimbursement>(reimburesement);
                        if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    }
                    #endregion
                }
                #endregion
                var res = base.Save(entity, CurrentUserId, parser);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return res;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }
    }
}
