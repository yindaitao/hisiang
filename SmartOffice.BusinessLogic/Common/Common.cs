using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;
using SmartOffice.Models;
using static SmartOffice.Enumerator;
using MagicBox.BusinessLogic;

namespace SmartOffice
{
    /// <summary>
    /// 存储临时发票使用
    /// </summary>
    public class invList
    {
        public string InvoiceCode { get; set; }
        public string InvoiceNo { get; set; }
    }

    public class Common
    {
        /// <summary>
        /// 检查发票是否存在
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="objType"></param>
        /// <param name="DocEntry"></param>
        /// <param name="invDic"></param>
        public static void CheckInvoiceCodeExists(BusinessObjectParser parser, string objType, int DocEntry, List<invList> invDic)
        {
            if (invDic.Count <= 0) return;
            #region 检查发票号码是否重复           
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.BracketOpenNum = 1;
            con.FieldName = "ObjType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = objType;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = DocEntry;
            con.BracketCloseNum = 1;
            con.Relationship = Relationship.AND;
            foreach (var inv in invDic)
            {
                con = cri.Conditions.New();
                if (invDic.FirstOrDefault() == inv)
                {
                    con.BracketOpenNum = 2;
                }
                else
                {
                    con.BracketOpenNum = 1;
                }
                con.FieldName = "InvoiceCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = inv.InvoiceCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "InvoiceNo";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = inv.InvoiceNo;
                con.BracketCloseNum = 1;
                if (invDic.LastOrDefault() == inv)
                {
                    con.BracketCloseNum = 2;
                }
                con.Relationship = Relationship.OR;
            }
            var resultSearch = parser.Search<InvoiceCodeQuery>(cri);
            if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
            if (resultSearch.BusinessObjects.Count > 0)
            {
                var icq = resultSearch.BusinessObjects.FirstOrDefault();
                throw new Exception($"此发票已在系统中存在，不允许重复使用。发票代码为【{icq.InvoiceCode}】发票号码为【{icq.InvoiceNo}】");
            }
            #endregion
        }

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
        /// 获取预付款单财务信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static IPePrePayment GetPePrePaymentInfo(string PePrePaymentDocEntry, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = PePrePaymentDocEntry;
            var _restltPePrePayment = parser.Search<IPePrePayment>(cri);
            if (_restltPePrePayment.ResultFlag == false) throw new Exception("查询预付款对象时错误：" + _restltPePrePayment.ResultMessage);
            var _entityPePrePayment = _restltPePrePayment.BusinessObjects.FirstOrDefault();
            if (_entityPePrePayment == null) throw new Exception("预付款单据不存在，请检查");
            return _entityPePrePayment;
        }

        /// <summary>
        /// 获取应付款单财务信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static IAccountsPayable GetAccountsPayableInfo(string DocEntry, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = DocEntry;
            var _restlt = parser.Search<IAccountsPayable>(cri);
            if (_restlt.ResultFlag == false) throw new Exception("查询应付款对象时错误：" + _restlt.ResultMessage);
            var _entity = _restlt.BusinessObjects.FirstOrDefault();
            if (_entity == null) throw new Exception("应付款单据不存在，请检查");
            return _entity;
        }

        /// <summary>
        /// 获取预收款单财务信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static IAdvanceReceive GetAdvanceReceiveInfo(string DocEntry, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = DocEntry;
            var _restlt = parser.Search<IAdvanceReceive>(cri);
            if (_restlt.ResultFlag == false) throw new Exception("查询预收款对象时错误：" + _restlt.ResultMessage);
            var _entity = _restlt.BusinessObjects.FirstOrDefault();
            if (_entity == null) throw new Exception("预收款单据不存在，请检查");
            return _entity;
        }

        /// <summary>
        /// 获取收款单财务信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static ICollection GetCollectionInfo(string CollectionDocEntry, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "DocEntry";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = CollectionDocEntry;
            var _restltCollection = parser.Search<ICollection>(cri);
            if (_restltCollection.ResultFlag == false) throw new Exception("查询预付款对象时错误：" + _restltCollection.ResultMessage);
            var _entityCollection = _restltCollection.BusinessObjects.FirstOrDefault();
            if (_entityCollection == null) throw new Exception("收款单据不存在，请检查");
            return _entityCollection;
        }

        /// <summary>
        /// 备用金 - 入
        /// </summary>
        /// <param name="BankCode"></param>
        /// <param name="Amount"></param>
        /// <param name="ObjectType"></param>
        /// <param name="DocEntry"></param>
        /// <param name="parser"></param>
        public static void PettyCashIn(string BankCode, decimal Amount, string ObjectType, string DocEntry, int CurrentUserId, BusinessObjectParser parser, string Remarks = null)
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
                pettyCash.Remarks = Remarks;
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
        public static void PettyCashOut(string BankCode, decimal Amount, string ObjectType, string DocEntry, int CurrentUserId, BusinessObjectParser parser, decimal Commiession = 0, string Remarks = null)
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
            pettyCash.Balance -= Amount + Commiession;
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
            pettyCashDetail.Amount = Amount + Commiession;
            pettyCashDetail.Direction = emDirection.Out;
            pettyCashDetail.Remarks = Remarks;
            var resultSavePCD = parser.Save<IPettyCashDetails>(pettyCashDetail);
            if (resultSavePCD.ResultFlag == false) throw new Exception(resultSavePCD.ResultMessage);
            #endregion
        }

        /// <summary>
        /// 字符串转化为链接标签
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public static string GetApprovalCountString(int? ApprovalCount)
        {
            var str = ApprovalCount.HasValue && ApprovalCount.Value > 1 ? $@"第{ApprovalCount.Value.ToString()}次提交审批，请注意;
" : "";
            return str;
        }

        /// <summary>
        /// 重新获取凭证号，并做更新
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        public static void BankVoucherNoOut<T>(T Entity, BusinessObjectParser parser)
        {
            var bankCode = Entity.GetType().GetProperty("BankCode").GetValue(Entity, null);
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = bankCode;
            var resultBank = parser.Search<IBank>(cri);
            if (resultBank.ResultFlag == false) throw new Exception(resultBank.ResultMessage);
            var bank = resultBank.BusinessObjects.FirstOrDefault();
            if (bank == null) throw new Exception("受理银行信息不存在，请检查");
            var voucherNo = bank.VoucherRoleO;
            #region 生成新号，供下一次使用
            #region 判断是否是新的开始编号
            var year = bank.VoucherRoleO.Substring(0, 2);
            var month = bank.VoucherRoleO.Substring(8, 2);
            if (year != DateTime.Now.ToString("yy"))
            {
                voucherNo = DateTime.Now.ToString("yy") + bank.VoucherRoleO.Substring(2, 6) + DateTime.Now.ToString("MM") + "-0001A";
            }
            else if (month != DateTime.Now.ToString("MM"))
            {
                voucherNo = bank.VoucherRoleO.Substring(0, 8) + DateTime.Now.ToString("MM") + bank.VoucherRoleO.Substring(10);
            }
            #endregion
            var no = Convert.ToInt32(voucherNo.Substring(11, 4));
            no++;
            var serialNo = no.ToString("0000");
            bank.VoucherRoleO = voucherNo.Substring(0, 11) + $"{serialNo}A";
            var resulBankSave = parser.Save<IBank>(bank);
            if (resulBankSave.ResultFlag == false) throw new Exception(resulBankSave.ResultMessage);
            #endregion
            Entity.GetType().GetProperty("VoucherNo").SetValue(Entity, voucherNo, null);
            #region 检查编号是否存在
            cri = new Criteria();
            con = cri.Conditions.New();
            con.FieldName = "VoucherNo";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = voucherNo;
            var reimResult = parser.Search<IReimbursement>(cri);
            if (reimResult.ResultFlag == false) throw new Exception(reimResult.ResultMessage);
            if (reimResult.BusinessObjects.Count >= 1)
            {
                throw new Exception($"凭证号【{voucherNo}】已存在，请联系管理员进行处理");
            }
            #endregion
        }

        /// <summary>
        /// 重新获取凭证号，并做更新
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="Entity"></param>
        /// <param name="parser"></param>
        public static void BankVoucherNoIn<T>(T Entity, BusinessObjectParser parser)
        {
            var bankCode = Entity.GetType().GetProperty("BankCode").GetValue(Entity, null);
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = bankCode;
            var resultBank = parser.Search<IBank>(cri);
            if (resultBank.ResultFlag == false) throw new Exception(resultBank.ResultMessage);
            var bank = resultBank.BusinessObjects.FirstOrDefault();
            if (bank == null) throw new Exception("受理银行信息不存在，请检查");
            var voucherNo = bank.VoucherRoleI;
            #region 生成新号，供下一次使用
            #region 判断是否是新的开始编号
            var year = bank.VoucherRoleI.Substring(0, 2);
            var month = bank.VoucherRoleI.Substring(8, 2);
            if (year != DateTime.Now.ToString("yy"))
            {
                voucherNo = DateTime.Now.ToString("yy") + bank.VoucherRoleI.Substring(2, 6) + DateTime.Now.ToString("MM") + "-0001A";
            }
            else if (month != DateTime.Now.ToString("MM"))
            {
                voucherNo = bank.VoucherRoleI.Substring(0, 8) + DateTime.Now.ToString("MM") + bank.VoucherRoleI.Substring(10);
            }
            #endregion
            var no = Convert.ToInt32(voucherNo.Substring(11, 4));
            no++;
            var serialNo = no.ToString("0000");
            bank.VoucherRoleI = voucherNo.Substring(0, 11) + $"{serialNo}A";
            var resulBankSave = parser.Save<IBank>(bank);
            if (resulBankSave.ResultFlag == false) throw new Exception(resulBankSave.ResultMessage);
            #endregion
            Entity.GetType().GetProperty("VoucherNo").SetValue(Entity, voucherNo, null);
            #region 检查编号是否存在
            cri = new Criteria();
            con = cri.Conditions.New();
            con.FieldName = "VoucherNo";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = voucherNo;
            var reimResult = parser.Search<IReimbursement>(cri);
            if (reimResult.ResultFlag == false) throw new Exception(reimResult.ResultMessage);
            if (reimResult.BusinessObjects.Count >= 1)
            {
                throw new Exception($"凭证号【{voucherNo}】已存在，请联系管理员进行处理");
            }
            #endregion
        }

        /// <summary>
        /// 冲销部分使用
        /// </summary>
        internal class RepaymentBorrow
        {
            public string borrowEntry { get; set; }
            public decimal? Amount { get; set; }
        }

        /// <summary>
        /// 冲预付款部分使用
        /// </summary>
        internal class PeprepaymentRepay
        {
            public string prepayEntry { get; set; }
            public decimal? Amount { get; set; }
        }

    }

}
