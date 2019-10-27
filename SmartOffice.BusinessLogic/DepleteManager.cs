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
        /// 获取清清的消耗数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOpenDepletes(WebApiRequest request, int CurrentUserId)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "Canceled";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var lastCon = cri.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
            }
            con = cri.Conditions.New();
            con.BracketOpenNum = 2;
            con.FieldName = "AdvanceType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "A";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "OpenAmount";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.BracketCloseNum = 1;
            con.Relationship = Relationship.OR;
            con = cri.Conditions.New();
            con.BracketOpenNum = 1;
            con.FieldName = "AdvanceType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Q";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "OpenQuantity";
            con.Operation = emOperateSymbol.GRATER_THAN;
            con.ConditionValue = 0;
            con.BracketCloseNum = 2;
            con.Relationship = Relationship.AND;


            con = cri.Conditions.New();
            con.BracketOpenNum = 1;
            con.FieldName = "UsedLimit";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "P";
            con.Relationship = Relationship.OR;
            con = cri.Conditions.New();
            con.BracketOpenNum = 1;
            con.FieldName = "UsedLimit";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = "P";
            var ccri = cri.ChildCriterias.New();
            ccri.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
            ccri.BusinessObjectTypeName = "DepleteOriginator";
            con = ccri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = CurrentUserId;
            con.BracketCloseNum = 2;
            var res = Search(cri);
            return res;
        }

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
                    #region 检查单据是否可以作废
                    if (entity.AdvanceType == Enumerator.emAdvanceType.Amount)
                    {
                        if (entity.Amount != entity.OpenAmount)
                        {
                            throw new Exception("此单据已被使用，不允许作废");
                        }
                    }
                    else
                    {
                        if (entity.Quantity != entity.OpenQuantity)
                        {
                            throw new Exception("此单据已被使用，不允许作废");
                        }
                    }
                    #endregion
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
                    if (entity.AdvanceType == Enumerator.emAdvanceType.Amount)
                    {
                        entity.OpenAmount = entity.Amount;
                    }
                    else
                    {
                        entity.OpenQuantity = entity.Quantity;
                    }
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
