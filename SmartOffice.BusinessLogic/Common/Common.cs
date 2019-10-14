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
        /// 获取组织架构下所有用户
        /// </summary>
        /// <param name="Code"></param>
        /// <returns></returns>
        public static DataTable GetOrganizationUserByOrgCode(string Code)
        {
            var cri = new Criteria();
            StringBuilder sqlStr = new StringBuilder();
            sqlStr.Append("with org (Code,[Name],Parent)");
            sqlStr.Append("as (");
            sqlStr.Append("select Code,[Name],ParentId from Organization where ParentId=(select Code from Organization where Code='" + Code + "') or Code=(select Code from Organization where Code='" + Code + "')");
            sqlStr.Append(" union all ");
            sqlStr.Append(" select o.Code,o.Name,o.ParentId from Organization as o ");
            sqlStr.Append(" join org on o.ParentId=org.Code");
            sqlStr.Append(") ");
            sqlStr.Append(" select * from [User] where OrganizationCode in (select DISTINCT   code from org) ");
            cri.QueryString = sqlStr.ToString();
            var parser = new BusinessObjectParser();
            DataTable dt = parser.Search(cri);
            return dt;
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


        public static List<Base_DataDictionary> GetDataDictionaryList()
        {
            var _cri = new Criteria();
            _cri.QueryString = "select * from Base_DataDictionary ORDER BY SortCode ASC";
            var parser = new BusinessObjectParser();
            return parser.Search<Base_DataDictionary>(_cri).BusinessObjects.ToList();
        }

        public static int GetMaxNum(string TableName)
        {
            var _cri = new Criteria();
            _cri.QueryString = "  select MAX(SortCode) from " + TableName;
            var parser = new BusinessObjectParser();
            DataTable tab = parser.Search(_cri);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return 1;
            }
            if (string.IsNullOrEmpty(tab.Rows[0][0].ToString()))
            {
                return 1;
            }
            return Convert.ToInt32(tab.Rows[0][0].ToString()) + 1;
        }

        /// <summary>
        /// 删除数据
        /// </summary>
        /// <param name="TableName">表名</param>
        /// <param name="PrimaryFieldName">字段名</param>
        /// <param name="PrimaryFieldValue">字段值</param>
        /// <returns></returns>
        public static bool DeleteItem(string TableName, string PrimaryFieldName, string PrimaryFieldValue)
        {
            string QueryString = "DELETE FROM " + TableName + " WHERE " + PrimaryFieldName + "='" + PrimaryFieldValue + "'";
            var parser = new BusinessObjectParser();
            object i = parser.ExecuteScalar(QueryString);
            if (string.IsNullOrEmpty(i.ToString()))
            {
                return false;
            }
            try
            {
                int count = Convert.ToInt32(i);
                if (count > 0)
                {
                    return true;
                }
            }
            catch (Exception)
            {
                return false;
            }
            return false;
        }

        public static DataTable GetDataByViewName(string ViewName, string PrimaryFieldName, object PrimaryFieldValue, string FieldDataType)
        {
            try
            {
                var cri = new Criteria();
                cri.QueryString = "SELECT * FROM " + ViewName;
                if (!string.IsNullOrEmpty(PrimaryFieldName) && !string.IsNullOrEmpty(PrimaryFieldValue.ToString()))
                {
                    string str = "";
                    if (FieldDataType == "Int32")
                    {
                        str = "=" + Convert.ToInt32(PrimaryFieldValue);
                    }
                    else if (FieldDataType == "String")
                    {
                        str = "='" + PrimaryFieldValue.ToString() + "'";
                    }
                    cri.QueryString += " WHERE " + PrimaryFieldName + str;
                }
                var parser = new BusinessObjectParser();
                DataTable result = parser.Search(cri);
                return result;
            }
            catch (Exception exx)
            {
                return null;
            }
            return null;
        }

    }
}
