using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;
using SmartOffice.Models;

namespace MagicBox.BusinessLogic
{
    public class Common
    {
        /// <summary>
        /// 根据当前用户获取部门
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public static string[] GetCustomerId(int CurrentUserId)
        {
            var cri = new Criteria();
            cri.QueryString = @"select CustomerId from Customer where Payee in (select EmployeeId from Employee where UserCode='{0}') or CreatorId='{0}'
                                union
                                select CustomerId from CustomerExerciser where ExerciserUserId in (select EmployeeId from Employee where UserCode='{0}')";
            cri.QueryString = string.Format(cri.QueryString, CurrentUserId.ToString());

            var parser = new BusinessObjectParser();
            DataTable dt = parser.Search(cri);
            string[] ary = Array.ConvertAll<System.Data.DataRow, string>(dt.Rows.Cast<DataRow>().ToArray(), r => r["CustomerId"].ToString());
            return ary;
            //string result = "'"+string.Join("','",ary)+"'";
            //return result;
        }
        /// <summary>
        /// 根据当前用户获取本部门用户
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public static string[] GetOrganizationUser(int CurrentUserId)
        {
            var cri = new Criteria();
            cri.QueryString = @"with org (Code,[Name],Parent)
                                as(
                                    select Code,[Name],Parent from Organization where Parent=(select Organization from [User] where UserId='{0}') or Code=(select Organization from [User] where UserId='{0}')
                                    union all
                                    select o.Code,o.Name,o.Parent from Organization as o
                                    join org on o.Parent=org.Code
                                )
                                select * from [User] where Organization in (select DISTINCT   code from org)";
            cri.QueryString = string.Format(cri.QueryString, CurrentUserId.ToString());
            var parser = new BusinessObjectParser();
            DataTable dt = parser.Search(cri);
            string[] ary = Array.ConvertAll<System.Data.DataRow, string>(dt.Rows.Cast<DataRow>().ToArray(), r => r["UserId"].ToString());
            return ary;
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
        /// 获取模板
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static string GetTemplate(string templateFile)
        {
            var tempfile = AppDomain.CurrentDomain.BaseDirectory + "\\template\\" + templateFile;
            var template = string.Empty;
            using (var sr = new System.IO.StreamReader(tempfile))
            {
                template = sr.ReadToEnd();
            }
            return template;
        }

        /// <summary>
        /// 获取借款申请信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static IBorrowRequest GetBorrowRequest(string BorrowRequestDocEntry, BusinessObjectParser parser)
        {
            var _criBorrow = new Criteria();
            var _conBorrow = _criBorrow.Conditions.New();
            _conBorrow.FieldName = "DocEntry";
            _conBorrow.Operation = emOperateSymbol.EQUAL;
            _conBorrow.ConditionValue = BorrowRequestDocEntry;
            var _restltBorrow = parser.Search<IBorrowRequest>(_criBorrow);
            if (!_restltBorrow.ResultFlag) { throw new Exception("查询借款对象时错误：" + _restltBorrow.ResultMessage); }
            var _entityBorrow = _restltBorrow.BusinessObjects.FirstOrDefault();
            return _entityBorrow;
            //if (_entityBorrow == null) { throw new Exception("查询借款对象为Null"); }
        }

        /// <summary>
        /// 获取借款单财务信息
        /// </summary>
        /// <param name="templateFile"></param>
        /// <returns></returns>
        public static IBorrow GetBorrowInfo(string BorrowDocEntry, BusinessObjectParser parser)
        {
            var _criBorrow = new Criteria();
            var _conBorrow = _criBorrow.Conditions.New();
            _conBorrow.FieldName = "BaseEntry";
            _conBorrow.Operation = emOperateSymbol.EQUAL;
            _conBorrow.ConditionValue = BorrowDocEntry;
            var _restltBorrow = parser.Search<IBorrow>(_criBorrow);
            if (!_restltBorrow.ResultFlag) { throw new Exception("查询借款对象时错误：" + _restltBorrow.ResultMessage); }
            var _entityBorrow = _restltBorrow.BusinessObjects.FirstOrDefault();
            return _entityBorrow;
            //if (_entityBorrow == null) { throw new Exception("查询借款对象为Null"); }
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
