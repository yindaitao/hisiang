using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;
using SmartOffice.Models;
using static SmartOffice.Enumerator;

namespace MagicBox.BusinessLogic
{
    public class Common
    {
        /// <summary>
        /// 保存方法
        /// </summary>
        public enum emSaveMethod
        {
            Canceled,
            Finish
        }

        /// <summary>
        /// 获取借款单财务信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static IBorrow GetBorrowInfo(string BorrowDocEntry, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = BorrowDocEntry;
            var _restltBorrow = parser.Search<IBorrow>(cri);
            if (_restltBorrow.ResultFlag == false) throw new Exception("查询借款对象时错误：" + _restltBorrow.ResultMessage);
            var _entityBorrow = _restltBorrow.BusinessObjects.FirstOrDefault();
            if (_entityBorrow == null) throw new Exception("借款单据不存在，请检查");
            return _entityBorrow;
        }

        /// <summary>
        /// 备用金 - 入
        /// </summary>
        /// <param name="BankCode"></param>
        /// <param name="Amount"></param>
        /// <param name="ObjectType"></param>
        /// <param name="DocEntry"></param>
        /// <param name="parser"></param>
        public static void PettyCashIn(string BankCode, decimal Amount, string ObjectType, string DocEntry, int CurrentUserId, BusinessObjectParser parser)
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
        public static void PettyCashOut(string BankCode, decimal Amount, string ObjectType, string DocEntry, int CurrentUserId, BusinessObjectParser parser)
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
            var resultSavePCD = parser.Save<IPettyCashDetails>(pettyCashDetail);
            if (resultSavePCD.ResultFlag == false) throw new Exception(resultSavePCD.ResultMessage);
            #endregion
        }

        /// <summary>
        /// 字符串转化为链接标签
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public static string GetLinkTag(string value)
        {
            var attString = string.Empty;
            if (string.IsNullOrEmpty(value) == false)
            {
                var fileName = value.Split('/').LastOrDefault();
                attString = "<a target='view_window' href='" + value + "'>" + fileName + "</a>";
            }
            return attString;
        }
    }
}
