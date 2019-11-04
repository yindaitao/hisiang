using SmartOffice.Models;
using MagicBox.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Core;
using MagicBox.Common.WebApi;
using static SmartOffice.Enumerator;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 备用金明细
    /// </summary>
    public class PettyCashDetailsManager : DocumentData<PettyCashDetails>
    {
        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(PettyCashDetails entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                if (entity.Direction == Enumerator.emDirection.In)
                {
                    PettyCashIn(entity.PettyCashCode, entity.Amount, entity.ObjectType, entity.DocEntry.ToString(),entity.Remarks, currentUserId, parser);
                }
                else 
                {
                    PettyCashOut(entity.PettyCashCode, entity.Amount, entity.ObjectType, entity.DocEntry.ToString(),entity.Remarks, currentUserId, parser);
                }

                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw;
            }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        #region 计算备用余额
        /// <summary>
        /// 备用金 - 入
        /// </summary>
        /// <param name="BankCode"></param>
        /// <param name="Amount"></param>
        /// <param name="ObjectType"></param>
        /// <param name="DocEntry"></param>
        /// <param name="parser"></param>
        public static void PettyCashIn(string BankCode, decimal Amount, string ObjectType, string DocEntry, string Remarks, int CurrentUserId, BusinessObjectParser parser)
        {
            var user = UserManager.GetUser(CurrentUserId);
            #region 备用金账户
            var criPC = new Criteria();
            var conPC = criPC.Conditions.New();
            conPC.FieldName = "PettyCashCode";
            conPC.Operation = emOperateSymbol.EQUAL;
            conPC.ConditionValue = BankCode;
            var resultPC = parser.Search<IPettyCash>(criPC);
            if (resultPC.ResultFlag == false) throw new Exception(resultPC.ResultMessage);
            var pettyCash = resultPC.BusinessObjects.FirstOrDefault();
            if (pettyCash == null)
            {
                pettyCash = new PettyCash();
                pettyCash.CreatorId = user.UserId;
                pettyCash.CreateDate = DateTime.Now;
                pettyCash.CompanyId = user.CompanyId;
                pettyCash.PettyCashCode = BankCode;
            }
            pettyCash.Balance += Amount;
            var resultSavePC = parser.Save<IPettyCash>(pettyCash);
            if (resultSavePC.ResultFlag == false) throw new Exception(resultSavePC.ResultMessage);
            #endregion
            #region 备用金明细
            var pettyCashDetail = new PettyCashDetails();
            pettyCashDetail.CreatorId = user.UserId;
            pettyCashDetail.CreateDate = DateTime.Now;
            pettyCashDetail.CompanyId = user.CompanyId;
            pettyCashDetail.BaseType = ObjectType;
            pettyCashDetail.BaseEntry = DocEntry;
            pettyCashDetail.PettyCashCode = pettyCash.PettyCashCode;
            pettyCashDetail.Amount = Amount;
            pettyCashDetail.Direction = emDirection.In;
            pettyCashDetail.Remarks = Remarks;
            var resultSavePCD = parser.Save<IPettyCashDetails>(pettyCashDetail);
            if (resultSavePCD.ResultFlag == false) throw new Exception(resultSavePCD.ResultMessage);
            #endregion
        }

        /// <summary>
        /// 备用金 - 出
        /// </summary>
        /// <param name="BankCode"></param>
        /// <param name="Amount"></param>
        /// <param name="ObjectType"></param>
        /// <param name="DocEntry"></param>
        /// <param name="parser"></param>
        public static void PettyCashOut(string BankCode, decimal Amount, string ObjectType, string DocEntry, string Remarks, int CurrentUserId, BusinessObjectParser parser)
        {
            var user = UserManager.GetUser(CurrentUserId);
            #region 备用金账户
            var criPC = new Criteria();
            var conPC = criPC.Conditions.New();
            conPC.FieldName = "PettyCashCode";
            conPC.Operation = emOperateSymbol.EQUAL;
            conPC.ConditionValue = BankCode;
            var resultPC = parser.Search<IPettyCash>(criPC);
            if (resultPC.ResultFlag == false) throw new Exception(resultPC.ResultMessage);
            var pettyCash = resultPC.BusinessObjects.FirstOrDefault();
            if (pettyCash == null) throw new Exception("备用金账户不存在，请检查");
            pettyCash.Balance -= Amount;
            if (pettyCash.Balance < 0) throw new Exception("备用金余额不足，请检查");
            var resultSavePC = parser.Save<IPettyCash>(pettyCash);
            if (resultSavePC.ResultFlag == false) throw new Exception(resultSavePC.ResultMessage);
            #endregion
            #region 备用金明细
            var pettyCashDetail = new PettyCashDetails();
            pettyCashDetail.CreatorId = user.UserId;
            pettyCashDetail.CreateDate = DateTime.Now;
            pettyCashDetail.CompanyId = user.CompanyId;
            pettyCashDetail.BaseType = ObjectType;
            pettyCashDetail.BaseEntry = DocEntry;
            pettyCashDetail.PettyCashCode = pettyCash.PettyCashCode;
            pettyCashDetail.Amount = Amount;
            pettyCashDetail.Direction = emDirection.Out;
            pettyCashDetail.Remarks = Remarks;
            var resultSavePCD = parser.Save<IPettyCashDetails>(pettyCashDetail);
            if (resultSavePCD.ResultFlag == false) throw new Exception(resultSavePCD.ResultMessage);
            #endregion
        }

        #endregion


    }
}
