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
using System.Data;
using MagicBox.Models;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 考勤表
    /// </summary>
    public class AttendanceRecordManager : DocumentData<AttendanceRecord>
    {
        public WebApiResponse GetAttendanceRecordList(WebApiRequest request, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                var seaUserInfo = parser.Search<IUser>(cri);
                if (!seaUserInfo.ResultFlag)
                {
                    throw new Exception("数据异常:" + seaUserInfo.ResultMessage.ToString());
                }
                var UEntity = seaUserInfo.BusinessObjects.FirstOrDefault();

                var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
                cri = new Criteria();
                MagicBoxSystemUtilities.CreateCriteria(cri, SearchCriteria);

                string SelOrgCode = string.Empty;
                string SelOrgType = string.Empty;
                string SelDate = string.Empty;
                foreach (var item in cri.Conditions)
                {
                    if (item.FieldName == "SelectOrgCode")
                    {
                        SelOrgCode = item.ConditionValue.ToString();
                    }
                    if (item.FieldName == "SelectOrgType")
                    {
                        SelOrgType = item.ConditionValue.ToString();
                    }
                    if (item.FieldName == "SelectDate")
                    {
                        SelDate = item.ConditionValue.ToString();
                    }
                }
                #region 查询组织架构下所有用户
                List<User> listUser = new List<User>();
                if (SelOrgType == "Organization")
                {
                    var response = new UserManager().GetUserListForOrganization(SelOrgCode);
                    if (response.RecordCount > 0)
                    {
                        listUser = Newtonsoft.Json.JsonConvert.DeserializeObject<List<User>>(Newtonsoft.Json.JsonConvert.SerializeObject(response.data).ToString());
                    }
                }
                if (SelOrgType == "User")
                {
                    listUser.Add(new User() { UserId = Convert.ToInt32(SelOrgCode) });
                }
                string allUserId = string.Empty;
                foreach (var item in listUser)
                {
                    allUserId += item.UserId.ToString() + ",";
                }
                if (allUserId.Contains(','))
                {
                    allUserId = allUserId.Substring(0, allUserId.Length - 1);
                }
                #endregion

                #region 执行存储过程
                string strSql = @"exec SP_AttendanceRecordTotalLine '" + UEntity.CompanyId + "','" + allUserId + "','M','" + Convert.ToDateTime(SelDate + "-01").ToString("yyyy-MM") + "'," + currentUserId + "";
                DataTable Tab = parser.ExecuteDataTable(strSql);
                #endregion

                #region 查询数据
                var cri1 = new Criteria();
                cri1.PageIndex = cri.PageIndex;
                cri1.RowsPerPage = cri.RowsPerPage;
                cri1.LoadChildren = emLoadChildren.Load;
                var con1 = cri1.Conditions.New();
                con1.FieldName = "ARDate";
                con1.Operation = emOperateSymbol.EQUAL;
                con1.ConditionValue = Convert.ToDateTime(SelDate + "-01").ToString("yyyy-MM");
                con1.Relationship = Relationship.AND;
                if (listUser.Count == 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                if (listUser.Count == 1)
                {
                    con1 = cri1.Conditions.New();
                    con1.FieldName = "UserId";
                    con1.Operation = emOperateSymbol.EQUAL;
                    con1.ConditionValue = listUser[0].UserId;
                }
                if (listUser.Count == 2)
                {
                    con1 = cri1.Conditions.New();
                    con1.FieldName = "UserId";
                    con1.Operation = emOperateSymbol.EQUAL;
                    con1.ConditionValue = listUser[0].UserId;
                    con1.BracketOpenNum = 1;
                    con1.Relationship = Relationship.OR;
                    con1 = cri1.Conditions.New();
                    con1.FieldName = "UserId";
                    con1.Operation = emOperateSymbol.EQUAL;
                    con1.ConditionValue = listUser[1].UserId;
                    con1.BracketCloseNum = 1;
                }
                if (listUser.Count > 2)
                {
                    con1 = cri1.Conditions.New();
                    con1.FieldName = "UserId";
                    con1.Operation = emOperateSymbol.EQUAL;
                    con1.ConditionValue = listUser[0].UserId;
                    con1.Relationship = Relationship.OR;
                    con1.BracketOpenNum = 1;

                    for (int i = 1; i < listUser.Count - 1; i++)
                    {
                        con1 = cri1.Conditions.New();
                        con1.FieldName = "UserId";
                        con1.Operation = emOperateSymbol.EQUAL;
                        con1.ConditionValue = listUser[i].UserId;
                        con1.Relationship = Relationship.OR;
                    }

                    con1 = cri1.Conditions.New();
                    con1.FieldName = "UserId";
                    con1.Operation = emOperateSymbol.EQUAL;
                    con1.ConditionValue = listUser[listUser.Count - 1].UserId;
                    con1.BracketCloseNum = 1;

                }

                #endregion

                var result = parser.Search<AttendanceRecord>(cri1);
                if (!result.ResultFlag)
                {
                    throw new Exception("查询数据异常:" + result.ResultMessage.ToString());
                }
                var counter = parser.SearchCounter<AttendanceRecord>(cri1);
                return new WebApiResponse() { RecordCount = counter, data = result.BusinessObjects.ToList() };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }
    }
}
