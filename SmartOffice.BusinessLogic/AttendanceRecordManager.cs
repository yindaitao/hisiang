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
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using SmartOffice.BusinessLogic.Common.OpenXMl;
using System.Configuration;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 考勤表
    /// </summary>
    public class AttendanceRecordManager : DocumentData<AttendanceRecord>
    {
        /// <summary>
        /// 查询考勤记录
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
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

                //var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
                //cri = new Criteria();
                //MagicBoxSystemUtilities.CreateCriteria(cri, SearchCriteria);
                cri = MagicBoxSystemUtilities.AdpaterCriteria(request);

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
                if (SelOrgType == "Organization" || SelOrgType == "Department" || SelOrgType == "Branch")
                {
                    var response = new UserManager().GetAllUserListForOrganization(SelOrgCode);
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
                //string strSql = @"exec SP_AttendanceRecordTotalLine '" + UEntity.CompanyId + "','" + allUserId + "','M','" + Convert.ToDateTime(SelDate + "-01").ToString("yyyy-MM") + "'," + currentUserId + "";
                //DataTable Tab = parser.ExecuteDataTable(strSql);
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
                foreach (var item in cri.Conditions)
                {
                    if (item.FieldName != "ARDate" && item.FieldName != "SelectOrgCode" && item.FieldName != "SelectOrgType" && item.FieldName != "SelectDate")
                    {
                        con1 = cri1.Conditions.New();
                        con1.FieldName = item.FieldName;
                        con1.Operation = item.Operation;
                        con1.ConditionValue = item.ConditionValue;
                        con1.Relationship = item.Relationship;
                    }
                }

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

        /// <summary>
        /// 生成考勤记录
        /// </summary>
        /// <param name="ARDate">生成年月</param>
        /// <param name="currentUserId">当前操作人Id</param>
        /// <returns></returns>
        public WebApiResponse CreateAttendanceRecord(string ARDate, int currentUserId, string CompanyId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CompanyId;
                var seaUserInfo = parser.Search<ISchedule>(cri);
                if (seaUserInfo.ResultFlag == false) throw new Exception(seaUserInfo.ResultMessage);


                #region 获取参与排班的人员
                var listUser = new List<IUser>();
                foreach (var schecule in seaUserInfo.BusinessObjects)
                {
                    foreach (var line in schecule.ScheduleLines)
                    {
                        listUser.Add(UserManager.GetUser(line.UserId));
                    }

                }

                string allUserId = string.Empty;
                foreach (var item in listUser)
                {
                    if (item.UserId <= 0)
                    {
                        continue;
                    }
                    allUserId += item.UserId.ToString() + ",";
                }
                if (allUserId.Contains(','))
                {
                    allUserId = allUserId.Substring(0, allUserId.Length - 1);
                }
                #endregion

                #region 执行存储过程
                string strSql = @"exec SP_AttendanceRecordTotalLine '" + CompanyId + "','" + allUserId + "','M','" + Convert.ToDateTime(ARDate + "-01").ToString("yyyy-MM") + "'," + currentUserId + "";
                DataTable Tab = parser.ExecuteDataTable(strSql);
                #endregion

                return new WebApiResponse() { RecordCount = 1, data = "完成" };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }

        public WebApiResponse CreateNullAttendanceRecord(AttendanceRecord entity, int CurrentUserId)
        {
            try
            {
                if (string.IsNullOrEmpty(entity.ARDate))
                {
                    throw new Exception("请选择生成考勤月份");
                }
                if (string.IsNullOrEmpty(entity.Remarks))
                {
                    throw new Exception("请选择公司或者部门或者人员");
                }
                string[] DepInfo = entity.Remarks.Split('#');
                if (string.IsNullOrEmpty(DepInfo[0]))
                {
                    throw new Exception("请选择公司或者部门或者人员");
                }
                if (string.IsNullOrEmpty(DepInfo[1]))
                {
                    throw new Exception("请选择公司或者部门或者人员");
                }
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "UserId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = CurrentUserId;
                var seaUserInfo = parser.Search<IUser>(cri);
                if (!seaUserInfo.ResultFlag)
                {
                    throw new Exception("数据异常:" + seaUserInfo.ResultMessage.ToString());
                }
                var UEntity = seaUserInfo.BusinessObjects.FirstOrDefault();

                #region 查询组织架构下所有用户
                string SelOrgCode = string.Empty;
                string SelOrgType = string.Empty;
                string SelDate = string.Empty;
                SelOrgCode = DepInfo[0];
                SelOrgType = DepInfo[1];

                List<User> listUser = new List<User>();
                if (SelOrgType == "Organization" || SelOrgType == "Department" || SelOrgType == "Branch")
                {
                    var response = new UserManager().GetAllUserListForOrganization(SelOrgCode);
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
                string strSql = @"exec SP_AttendanceRecordTotalLineNull '" + UEntity.CompanyId + "','" + allUserId + "','M','" + Convert.ToDateTime(entity.ARDate + "-01").ToString("yyyy-MM") + "'," + CurrentUserId + "";
                DataTable Tab = parser.ExecuteDataTable(strSql);
                #endregion

                return new WebApiResponse() { RecordCount = 1, data = "完成" };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }

            return new WebApiResponse();
        }

        /// <summary>
        /// 存档考勤
        /// </summary>
        /// <param name="ARDate">存档月份</param>
        /// <param name="currentUserId">当前操作用户</param>
        /// <returns></returns>
        public WebApiResponse CloseDocStatus(string ARDate, int currentUserId)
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

                string strSql = "exec P_CloseDocStatus '" + UEntity.CompanyId + "','" + Convert.ToDateTime(ARDate + "-01").ToString("yyyy-MM") + "'," + currentUserId + "";
                DataTable Tab = parser.ExecuteDataTable(strSql);

                #region 查询组织架构下所有用户
                //List<User> listUser = new List<User>();
                //var response = new UserManager().GetUserListForOrganization(UEntity.CompanyId);
                //if (response.RecordCount > 0)
                //{
                //    listUser = Newtonsoft.Json.JsonConvert.DeserializeObject<List<User>>(Newtonsoft.Json.JsonConvert.SerializeObject(response.data).ToString());
                //}
                #endregion

                //cri = new Criteria();
                //con = cri.Conditions.New();
                //con.FieldName = "ARDate";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = ARDate;
                //con.Relationship = Relationship.AND;
                //if (listUser.Count == 0)
                //{
                //    return new WebApiResponse() { RecordCount = 0, data = null };
                //}
                //if (listUser.Count == 1)
                //{
                //    con = cri.Conditions.New();
                //    con.FieldName = "UserId";
                //    con.Operation = emOperateSymbol.EQUAL;
                //    con.ConditionValue = listUser[0].UserId;
                //}
                //if (listUser.Count == 2)
                //{
                //    con = cri.Conditions.New();
                //    con.FieldName = "UserId";
                //    con.Operation = emOperateSymbol.EQUAL;
                //    con.ConditionValue = listUser[0].UserId;
                //    con.BracketOpenNum = 1;
                //    con.Relationship = Relationship.OR;
                //    con = cri.Conditions.New();
                //    con.FieldName = "UserId";
                //    con.Operation = emOperateSymbol.EQUAL;
                //    con.ConditionValue = listUser[1].UserId;
                //    con.BracketCloseNum = 1;
                //}
                //if (listUser.Count > 2)
                //{
                //    con = cri.Conditions.New();
                //    con.FieldName = "UserId";
                //    con.Operation = emOperateSymbol.EQUAL;
                //    con.ConditionValue = listUser[0].UserId;
                //    con.Relationship = Relationship.OR;
                //    con.BracketOpenNum = 1;

                //    for (int i = 1; i < listUser.Count - 1; i++)
                //    {
                //        con = cri.Conditions.New();
                //        con.FieldName = "UserId";
                //        con.Operation = emOperateSymbol.EQUAL;
                //        con.ConditionValue = listUser[i].UserId;
                //        con.Relationship = Relationship.OR;
                //    }

                //    con = cri.Conditions.New();
                //    con.FieldName = "UserId";
                //    con.Operation = emOperateSymbol.EQUAL;
                //    con.ConditionValue = listUser[listUser.Count - 1].UserId;
                //    con.BracketCloseNum = 1;
                //}
                //var ret = parser.Search<AttendanceRecord>(cri);
                //if (!ret.ResultFlag)
                //{
                //    throw new Exception("数据异常:" + ret.ResultMessage.ToString());
                //}
                //parser.BeginTransaction();
                //try
                //{
                //    foreach (var item in ret.BusinessObjects.ToList())
                //    {
                //        item.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                //        item.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                //        item.UpdatorId = currentUserId;
                //        item.UIStatus = Enumerator.emUIStatus.Delete;
                //        foreach (var _item in item.AttendanceRecordTotalLines)
                //        {
                //            _item.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                //            _item.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                //            _item.UIStatus = Enumerator.emUIStatus.Modify;
                //        }
                //        foreach (var _item in item.AttendanceRecordDetailLines)
                //        {
                //            _item.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                //            _item.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                //            _item.UIStatus = Enumerator.emUIStatus.Modify;
                //        }
                //        parser.Save<AttendanceRecord>(item);
                //    }
                //    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                //    return new WebApiResponse() { RecordCount = ret.BusinessObjects.ToList().Count, data = "存档成功" };
                //}
                //catch (Exception)
                //{
                //    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                //}
                return new WebApiResponse() { RecordCount = 1, data = "存档成功" };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }

        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList">实体集合</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse SaveEntity(AttendanceRecord Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                var result = Save(Entity, currentUserId, parser);
                if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                #region 发送警报消息
                SendMessageEntity mrEntity = new SendMessageEntity()
                {
                    toUser = Entity.UserId,
                    subject = "【" + Entity.ARDate + "】考勤确认",
                    content = Entity.Remarks,
                    WechatCurrentDate = DateTime.Now.ToString(),
                    targetentry = Entity.DocEntry,
                    IsAction = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes,
                    ActionModel = "CommonConfirm"
                };
                MessageRecordsManager.SendAlertMessage(mrEntity, currentUserId);
                #endregion
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);

                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = Entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 保存列表
        /// </summary>
        /// <param name="EntityList">实体集合</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse SaveList(IList<AttendanceRecord> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var entity in EntityList)
                {
                    var result = Save(entity, currentUserId, parser);
                    if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = EntityList.Count,
                    data = EntityList
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 发送用户确认
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SendToUserConfirm(WebApiRequest request, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
            var cri = new Criteria();
            MagicBoxSystemUtilities.CreateCriteria(cri, SearchCriteria);

            #region 以记账公司为单位进行发送确认
            var user = EmployeeManager.GetEmployee(CurrentUserId);
            List<Employee> list = new List<Employee>();
            GetOrganizationAllUsers("B", user.InvCompanyId, parser, user.CompanyId, ref list);
            if (list.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            GetCriteria(ref cri, list, "UserId", "UserId");
            #endregion


            var retList = parser.Search<AttendanceRecord>(cri);
            if (!retList.ResultFlag)
            {
                throw new Exception("异常:" + retList.ResultMessage.ToString());
            }
            var EntityList = retList.BusinessObjects.ToList();
            parser.BeginTransaction();
            var index = 0;
            try
            {
                foreach (var item in EntityList)
                {
                    if (item.IsSendToUser == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && (item.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Approved || item.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Pending))
                    {
                        continue;
                    }
                    item.UIStatus = Enumerator.emUIStatus.Modify;
                    item.IsSendToUser = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    item.ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;
                    item.UpdatorId = CurrentUserId;
                    item.UpdateDate = DateTime.Now;
                    item.SendCount = string.IsNullOrEmpty(item.SendCount.ToString()) ? 1 : item.SendCount + 1;
                    parser.Save<AttendanceRecord>(item);
                    #region 发送警报消息
                    SendMessageEntity mrEntity = new SendMessageEntity()
                    {
                        toUser = item.UserId,
                        subject = "【" + item.ARDate + "】考勤确认",
                        content = item.Remarks,
                        WechatCurrentDate = DateTime.Now.ToString(),
                        targetentry = item.DocEntry,
                        IsAction = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes,
                        ActionModel = "CommonConfirm"
                    };
                    MessageRecordsManager.SendAlertMessage(mrEntity, CurrentUserId);
                    #endregion
                    index++;
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("异常:" + ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = EntityList.Count, data = "已发送，发送成功:" + index + "条" };
        }

        /// <summary>
        /// 获取部门下所有的用户
        /// </summary>
        /// <param name="OrgCode"></param>
        /// <param name="list"></param>
        public void GetOrganizationAllUsers(string Type /*D:部门，B：记账公司*/, string OrgCode, BusinessObjectParser parser, string CompanyId, ref List<Employee> list)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = Type == "D" ? "OrganizationCode" : "InvCompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = OrgCode;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = CompanyId;
            var ret = parser.Search<Employee>(cri);
            if (ret.ResultFlag)
            {
                list = ret.BusinessObjects.ToList();
            }
        }


        /// <summary>
        /// 组合查询条件
        /// </summary>
        /// <param name="cri"></param>
        /// <param name="list"></param>
        public void GetCriteria(ref Criteria cri, List<Employee> list, string FieldName, string EqualFieldName)
        {
            var lastCon = cri.Conditions.LastOrDefault();
            if (lastCon != null) lastCon.Relationship = Relationship.AND;
            var index = 0;
            foreach (var item in list)
            {
                if (string.IsNullOrEmpty(item.UserId.ToString()))
                {
                    continue;
                }
                if (list.Count == 1)
                {
                    var con = cri.Conditions.New();
                    con.FieldName = FieldName;
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                    con.Relationship = Relationship.AND;
                }
                if (list.Count == 2)
                {
                    #region index==0
                    if (index == 0)
                    {
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.OR;
                    }
                    #endregion

                    #region index==1
                    if (index == 1)
                    {
                        var con = cri.Conditions.New();
                        con.BracketCloseNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.AND;
                    }
                    #endregion
                }
                if (list.Count > 2)
                {
                    #region index==0
                    if (index == 0)
                    {
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.OR;
                    }
                    #endregion

                    #region index=list.Count-1
                    else if (index == list.Count - 1)
                    {
                        var con = cri.Conditions.New();
                        con.BracketCloseNum = 1;
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.AND;
                    }
                    #endregion

                    #region index>0 and index<list.Count-1
                    else
                    {
                        var con = cri.Conditions.New();
                        con.FieldName = FieldName;
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.GetType().GetProperty(EqualFieldName).GetValue(item, null);
                        con.Relationship = Relationship.OR;
                    }
                    #endregion
                }
                index++;
            }
        }




        /// <summary>
        /// 批量导入考勤
        /// </summary>
        /// <param name="FileName">文件名</param>
        /// <param name="CurrentUserId">当前用户Id</param>
        /// <returns></returns>
        public WebApiResponse SaveImport(string FileName, int CurrentUserId)
        {
            var List = this.ParserExcelData(FileName, CurrentUserId);
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                foreach (var item in List)
                {
                    parser.Save<AttendanceRecord>(item);
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("异常:" + ex.Message.ToString());
            }

            return new WebApiResponse() { RecordCount = List.Count, data = "导入成功" };
        }

        /// <summary>
        /// 小程序获取当前用户选择月份的考勤汇总(计算)
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">当前用户</param>
        /// <returns></returns>
        public WebApiResponse GetAttendanceRecordsBySelectMonth(AttendanceRecord Entity, int currentUserId)
        {
            if (string.IsNullOrEmpty(Entity.ARDate))
            {
                throw new Exception("选择日期为空");
            }
            StringBuilder strSql = new StringBuilder();
            var user = UserManager.GetUser(currentUserId);
            strSql.Append("EXEC SP_AttendanceRecordTotalLineByOneUser '" + user.CompanyId + "'," + user.UserId + ",'M','" + Convert.ToDateTime(Entity.ARDate + "-01").ToString("yyyy-MM") + "'");
            var parser = new BusinessObjectParser();
            var ret = parser.ExecuteDataTable(strSql.ToString());
            if (ret == null || ret.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            #region DataTableToEntity
            /*ReturnAttendanceEntity rEntity = new ReturnAttendanceEntity();*/
            /*rEntity.ActualAttendanceCount = string.IsNullOrEmpty(ret.Rows[0]["实际出勤天数"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["实际出勤天数"].ToString());
            rEntity.Early = string.IsNullOrEmpty(ret.Rows[0]["早退"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["早退"].ToString());
            rEntity.GExtraWorkHours = string.IsNullOrEmpty(ret.Rows[0]["工作日加班"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["工作日加班"].ToString());
            rEntity.GExtraWorkMeal = string.IsNullOrEmpty(ret.Rows[0]["工作日加班费用"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["工作日加班费用"].ToString());
            rEntity.HExtraWorkHours = string.IsNullOrEmpty(ret.Rows[0]["法定假日加班"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["法定假日加班"].ToString());
            rEntity.HExtraWorkMeal = string.IsNullOrEmpty(ret.Rows[0]["法定假日加班费用"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["法定假日加班费用"].ToString());
            rEntity.HoursTotal = string.IsNullOrEmpty(ret.Rows[0]["加班合计"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["加班合计"].ToString());
            rEntity.Late = string.IsNullOrEmpty(ret.Rows[0]["迟到"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["迟到"].ToString());
            rEntity.LeaveWithSalary = string.IsNullOrEmpty(ret.Rows[0]["带薪假"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["带薪假"].ToString());
            rEntity.LeaveWithSalaryLast = string.IsNullOrEmpty(ret.Rows[0]["带薪假剩余"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["带薪假剩余"].ToString());
            rEntity.LeaveWithSalaryTotal = string.IsNullOrEmpty(ret.Rows[0]["带薪假总数"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["带薪假总数"].ToString());
            rEntity.MealsTotal = string.IsNullOrEmpty(ret.Rows[0]["餐费用合计"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["餐费用合计"].ToString());
            rEntity.NeglectWork = string.IsNullOrEmpty(ret.Rows[0]["旷工"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["旷工"].ToString());
            rEntity.PersonLeave = string.IsNullOrEmpty(ret.Rows[0]["事假"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["事假"].ToString());
            rEntity.RExtraWorkHours = string.IsNullOrEmpty(ret.Rows[0]["周末加班"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["周末加班"].ToString());
            rEntity.RExtraWorkMeal = string.IsNullOrEmpty(ret.Rows[0]["周末加班费用"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["周末加班费用"].ToString());
            rEntity.SickLeave = string.IsNullOrEmpty(ret.Rows[0]["病假"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["病假"].ToString());
            rEntity.StandardAttendanceCount = string.IsNullOrEmpty(ret.Rows[0]["应出勤天数"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["应出勤天数"].ToString());
            rEntity.SumNianJia = string.IsNullOrEmpty(ret.Rows[0]["年假总数"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["年假总数"].ToString());
            rEntity.SumDaiXinBingJia = string.IsNullOrEmpty(ret.Rows[0]["带薪病假总数"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["带薪病假总数"].ToString());
            rEntity.SumQinQingJia = string.IsNullOrEmpty(ret.Rows[0]["亲情假总数"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["亲情假总数"].ToString());
            rEntity.LastNianJia = string.IsNullOrEmpty(ret.Rows[0]["年假剩余"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["年假剩余"].ToString());
            rEntity.LastDaiXinBingJia = string.IsNullOrEmpty(ret.Rows[0]["带薪病假剩余"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["带薪病假剩余"].ToString());
            rEntity.LastQinQingJia = string.IsNullOrEmpty(ret.Rows[0]["亲情假剩余"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["亲情假剩余"].ToString());
            rEntity.UseNianJia = string.IsNullOrEmpty(ret.Rows[0]["请年假"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["请年假"].ToString());
            rEntity.UseDaiXinBingJia = string.IsNullOrEmpty(ret.Rows[0]["请带薪病假"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["请带薪病假"].ToString());
            rEntity.UseQinQingJia = string.IsNullOrEmpty(ret.Rows[0]["请亲情假"].ToString()) ? 0 : Convert.ToDecimal(ret.Rows[0]["请亲情假"].ToString());*/
            #endregion
            List<ReturnAttendanceEntity> list = DataTableExtensions.ToEntities<ReturnAttendanceEntity>(ret);
            return new WebApiResponse() { RecordCount = 1, data = list[0] };
        }

        /// <summary>
        /// 按月批量删除
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse DelateByMonth(AttendanceRecord Entity, int currentUserId)
        {
            if (string.IsNullOrEmpty(Entity.ARDate))
            {
                throw new Exception("请选择删除月份");
            }
            var user = UserManager.GetUser(currentUserId);
            var parser = new BusinessObjectParser();
            string sqlStr = "exec P_DeleteByMonth '" + user.CompanyId + "','" + Convert.ToDateTime(Entity.ARDate + "-01").ToString("yyyy-MM") + "'," + currentUserId + "";
            DataTable tab = parser.ExecuteDataTable(sqlStr);
            if (tab == null || tab.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "删除失败" };
            }
            return new WebApiResponse() { RecordCount = tab.Rows.Count, data = "删除成功" };
        }

        public String GetImportTemplatePath()
        {
            return "";
        }

        /// <summary>
        /// 获取考勤汇总明细
        /// </summary>
        /// <param name="Entity">参数实体</param>
        /// <returns></returns>
        public WebApiResponse GetUserAttendanceRecordDetailBySdateEdate(RequestParam4AttendanceRecordDetail Entity, int currentUserId)
        {
            if (string.IsNullOrEmpty(Entity.Sdate) || string.IsNullOrEmpty(Entity.Edate))
            {
                throw new Exception("请选择开始日期及结束日期");
            }
            /*StringBuilder strSql = new StringBuilder();
            var user = UserManager.GetUser(currentUserId);
            strSql.Append("EXEC P_GetUserAttendanceRecordDetailBySdateEdate  " + user.UserId + ",'" + Entity.Sdate + "','" + Entity.Edate + "'");
            var parser = new BusinessObjectParser();
            var ret = parser.ExecuteDataTable(strSql.ToString());
            if (ret == null || ret.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }

            List<AttendanceRecordTotalLine> list = DataTableExtensions.ToEntities<AttendanceRecordTotalLine>(ret);
*/
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ARDate";
            con.Operation = emOperateSymbol.GRATER_EQUAL;
            con.ConditionValue = Entity.Sdate;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "ARDate";
            con.Operation = emOperateSymbol.LESS_EQUAL;
            con.ConditionValue = Entity.Edate;
            con.Relationship = Relationship.AND;

            con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            var parser = new BusinessObjectParser();
            var ret = parser.Search<AttendanceRecordTotalLine>(cri);
            if (!ret.ResultFlag)
            {
                throw new Exception(ret.ResultMessage.ToString());
            }
            return new WebApiResponse() { RecordCount = ret.BusinessObjects.ToList().Count, data = ret.BusinessObjects.ToList() };
        }

        /// <summary>
        /// 获取考勤汇总明细
        /// </summary>
        /// <param name="Entity">参数实体</param>
        /// <returns></returns>
        public WebApiResponse GetUserAttendanceRecordDetailBySdateEdateCurrMonth(RequestParam4AttendanceRecordDetail Entity, int currentUserId)
        {
            if (string.IsNullOrEmpty(Entity.Sdate) || string.IsNullOrEmpty(Entity.Edate))
            {
                throw new Exception("请选择开始日期及结束日期");
            }
            StringBuilder strSql = new StringBuilder();
            var user = UserManager.GetUser(currentUserId);
            strSql.Append("exec SP_AttendanceRecordTotalLineDetailByOneUser '" + user.CompanyId + "'," + user.UserId + ",'M','" + Entity.CurrMonth + "',0");
            var parser = new BusinessObjectParser();
            var ret = parser.ExecuteDataTable(strSql.ToString());
            if (ret == null || ret.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }

            var retData = new
            {
                data = ret
            };

            return new WebApiResponse() { RecordCount = ret.Rows.Count, data = retData };
        }


        #region 解析Excel
        /// <summary>
        /// 解析Excel
        /// </summary>
        /// <param name="strFileName"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public List<AttendanceRecord> ParserExcelData(String strFileName, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            var _tab = new List<AttendanceRecord>();
            var user = UserManager.GetUser(CurrentUserId);
            #region 解析
            using (SpreadsheetDocument doc = SpreadsheetDocument.Open(strFileName, false))
            {
                Sheet sheet1 = doc.WorkbookPart.Workbook.Descendants<Sheet>().First();
                WorksheetPart wsp = (WorksheetPart)doc.WorkbookPart.GetPartById(sheet1.Id);
                Worksheet wsheet = wsp.Worksheet;

                #region 解析数据
                try
                {
                    foreach (Row row in wsheet.Descendants<Row>())
                    {
                        //第一行是标题不解析，直接跳过
                        if (row.RowIndex <= 1) continue;
                        #region 解析列数据
                        var impo = new AttendanceRecord();
                        var rowNum = row.RowIndex.InnerText;
                        #region 用户名称:Col-A
                        var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.UserName = BaseCode;
                        //验证名称，只要有一个不符合就不让导入
                        cri = new Criteria();
                        con = cri.Conditions.New();
                        con.FieldName = "UserName";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = impo.UserName;
                        var ret = parser.Search<User>(cri);
                        if (!ret.ResultFlag)
                        {
                            throw new Exception("异常:" + ret.ResultMessage.ToString());
                        }
                        var seaUser = ret.BusinessObjects.FirstOrDefault();
                        if (seaUser == null)
                        {
                            throw new Exception("系统中查不到:【" + impo.UserName + "】,请先添加用户");
                        }
                        if (string.IsNullOrEmpty(seaUser.UserId.ToString()))
                        {
                            throw new Exception("数据异常:UserId为空");
                        }
                        impo.UserId = ret.BusinessObjects.FirstOrDefault().UserId;
                        #endregion
                        #region 考勤年月:Col-B
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (string.IsNullOrEmpty(BaseCode))
                        {
                            throw new Exception("【考勤年月】不能为空！行号：" + rowNum);
                        }
                        DateTime _ARDate;
                        try
                        {
                            _ARDate = Convert.ToDateTime(BaseCode + "-01");
                        }
                        catch (Exception)
                        {
                            throw new Exception("【考勤年月日期格式不对】要求Excel中日期格式：xxxx-xx！行号：" + rowNum);
                        }
                        impo.ARDate = _ARDate.ToString("yyyy-MM");
                        #endregion
                        #region 请病假时:Col-C
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "C" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【项目名】不能为空！行号：" + rowNum);
                        //}
                        impo.SickLeave = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 请事假值:Col-D
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "D" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.PersonalLeave = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 旷工次数:Col-E
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "E" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【执行人】不能为空！行号：" + rowNum);
                        //}
                        impo.Absence = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 迟到次数:Col-F
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "F" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【执行日期】不能为空！行号：" + rowNum);
                        //}
                        impo.Late = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 早退次数:Col-G
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "G" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【微博/KOL】不能为空！行号：" + rowNum);
                        //}
                        impo.Early = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 出差次数:Col-H
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.GooutDays = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 应勤天数:Col-I
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.StandardAttendanceCount = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 实际天数:Col-J
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "J" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (string.IsNullOrEmpty(BaseCode))
                        {
                            throw new Exception("【平台】不能为空！行号：" + rowNum);
                        }
                        impo.ActualAttendanceCount = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 上班延时:Col-K
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "K" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【服务形式】不能为空！行号：" + rowNum);
                        //}
                        impo.GExtraWorkHours = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 上餐次数:Col-L
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.GExtraWorkMeal = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 周末加时:Col-M
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "M" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.RExtraWorkHours = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 周餐次数:Col-N
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "N" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.RExtraWorkMeal = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 法定加时:Col-O
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "O" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.HExtraWorkHours = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 法餐次数:Col-P
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "P" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.HExtraWorkMeal = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 餐补次数:Col-Q
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "Q" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.Meals = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #endregion

                        #region Not NULL 字段赋值
                        impo.CreatorId = CurrentUserId;
                        impo.CreateDate = DateTime.Now;
                        impo.DataSourceFrom = Enumerator.emDataSourceFrom.C;
                        impo.IsSendToUser = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        impo.CompanyId = user.CompanyId;
                        impo.ARDateYear = _ARDate.ToString("yyyy");
                        impo.ARDateMonth = _ARDate.ToString("MM");
                        #endregion
                        _tab.Add(impo);
                    }
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message.ToString());
                }

                #endregion
            }
            #endregion

            #region 存储
            parser.BeginTransaction();
            try
            {
                foreach (var item in _tab)
                {
                    var retinfo = parser.Save<AttendanceRecord>(item);
                    if (!retinfo.ResultFlag)
                    {
                        throw new Exception("异常:" + retinfo.ResultMessage.ToString());
                    }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("存储数据时发生异常," + ex.Message.ToString());
            }
            #endregion
            return _tab;
        }

        /// <summary>
        /// 解析Excel 亚飞特
        /// </summary>
        /// <param name="strFileName"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public List<AttendanceRecord> ParserExcelData_Yafit(String strFileName, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            var _tab = new List<AttendanceRecord>();
            var user = UserManager.GetUser(CurrentUserId);
            #region 解析
            using (SpreadsheetDocument doc = SpreadsheetDocument.Open(strFileName, false))
            {
                Sheet sheet1 = doc.WorkbookPart.Workbook.Descendants<Sheet>().First();
                WorksheetPart wsp = (WorksheetPart)doc.WorkbookPart.GetPartById(sheet1.Id);
                Worksheet wsheet = wsp.Worksheet;

                #region 解析数据
                try
                {
                    string YearMonth = "";
                    foreach (Row row in wsheet.Descendants<Row>())
                    {
                        //前4行是标题不解析，直接跳过
                        #region 考勤年月:Row 1
                        if (row.RowIndex == 1)
                        {
                            var YMCell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                            string DateTongji = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, YMCell);
                            string DateBegin = DateTongji.Substring(DateTongji.IndexOf("：") + 1, 10);
                            string DateEnd = DateTongji.Substring(DateTongji.IndexOf("至") + 2);
                            YearMonth = DateEnd.Substring(0, 7);
                            if (string.IsNullOrEmpty(YearMonth))
                            {
                                throw new Exception("【考勤年月】不能为空！行号：" + row.RowIndex);
                            }
                        }
                        #endregion
                        if (row.RowIndex <= 4) continue;
                        #region 解析列数据
                        var impo = new AttendanceRecord();
                        var rowNum = row.RowIndex.InnerText;
                        #region 用户名称:Col-A
                        var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "A" + row.RowIndex).FirstOrDefault();
                        var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.UserName = BaseCode;
                        //验证名称，只要有一个不符合就不让导入
                        cri = new Criteria();
                        con = cri.Conditions.New();
                        con.FieldName = "UserName";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = impo.UserName;
                        var ret = parser.Search<User>(cri);
                        if (!ret.ResultFlag)
                        {
                            throw new Exception("异常:" + ret.ResultMessage.ToString());
                        }
                        var seaUser = ret.BusinessObjects.FirstOrDefault();
                        if (seaUser == null)
                        {
                            throw new Exception("系统中查不到:【" + impo.UserName + "】,请先添加用户");
                        }
                        if (string.IsNullOrEmpty(seaUser.UserId.ToString()))
                        {
                            throw new Exception("数据异常:UserId为空");
                        }
                        impo.UserId = ret.BusinessObjects.FirstOrDefault().UserId;
                        #endregion
                        #region 考勤年月:Col-B

                        DateTime _ARDate;
                        try
                        {
                            _ARDate = Convert.ToDateTime(YearMonth + "-01");
                        }
                        catch (Exception)
                        {
                            throw new Exception("【考勤年月日期格式不对】要求Excel中日期格式：xxxx-xx！行号：" + rowNum);
                        }
                        impo.ARDate = _ARDate.ToString("yyyy-MM");
                        #endregion
                        #region 请病假时:Col-X
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "X" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【项目名】不能为空！行号：" + rowNum);
                        //}
                        impo.SickLeave = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 请事假值:Col-W
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "W" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.PersonalLeave = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 旷工次数:Col-T
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "T" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【执行人】不能为空！行号：" + rowNum);
                        //}
                        impo.Absence = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 迟到次数:Col-L
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【执行日期】不能为空！行号：" + rowNum);
                        //}
                        impo.Late = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 早退次数:Col-L
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //if (string.IsNullOrEmpty(BaseCode))
                        //{
                        //    throw new Exception("【微博/KOL】不能为空！行号：" + rowNum);
                        //}
                        impo.Early = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 出差次数:Col-U
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "U" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.GooutDays = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 应勤天数:Col-I
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "I" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.StandardAttendanceCount = 0;
                        #endregion
                        #region 实际天数:Col-H
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "H" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (string.IsNullOrEmpty(BaseCode))
                        {
                            impo.ActualAttendanceCount = 0;
                            //throw new Exception("【平台】不能为空！行号：" + rowNum);
                        }
                        else
                        {
                            impo.ActualAttendanceCount = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        }
                        
                        #endregion
                        #region 上班延时:Col-K
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "K" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        ////if (string.IsNullOrEmpty(BaseCode))
                        ////{
                        ////    throw new Exception("【服务形式】不能为空！行号：" + rowNum);
                        ////}
                        //impo.GExtraWorkHours = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 上餐次数:Col-L
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "L" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.GExtraWorkMeal = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 周末加时:Col-AG
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AG" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.RExtraWorkHours = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 周餐次数:Col-N
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "N" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.RExtraWorkMeal = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 法定加时:Col-AH
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "AH" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        impo.HExtraWorkHours = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 法餐次数:Col-P
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "P" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.HExtraWorkMeal = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #region 餐补次数:Col-Q
                        //ocell = row.Descendants<Cell>().Where(c => c.CellReference == "Q" + row.RowIndex).FirstOrDefault();
                        //BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        //impo.Meals = Convert.ToDecimal(string.IsNullOrEmpty(BaseCode) ? "0" : BaseCode);
                        #endregion
                        #endregion

                        #region Not NULL 字段赋值
                        impo.CreatorId = CurrentUserId;
                        impo.CreateDate = DateTime.Now;
                        impo.DataSourceFrom = Enumerator.emDataSourceFrom.C;
                        impo.IsSendToUser = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        impo.CompanyId = user.CompanyId;
                        impo.ARDateYear = _ARDate.ToString("yyyy");
                        impo.ARDateMonth = _ARDate.ToString("MM");
                        #endregion
                        _tab.Add(impo);
                    }
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message.ToString());
                }

                #endregion
            }
            #endregion

            #region 存储
            parser.BeginTransaction();
            try
            {
                foreach (var item in _tab)
                {
                    var retinfo = parser.Save<AttendanceRecord>(item);
                    if (!retinfo.ResultFlag)
                    {
                        throw new Exception("异常:" + retinfo.ResultMessage.ToString());
                    }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("存储数据时发生异常," + ex.Message.ToString());
            }
            #endregion
            return _tab;
        }

        #endregion
    }

    #region 返回实体
    class ReturnAttendanceEntity
    {
        /// <summary>
        /// 病假
        /// </summary>
        public decimal? SickLeave { get; set; }
        /// <summary>
        /// 事假
        /// </summary>
        public decimal? PersonLeave { get; set; }
        /// <summary>
        /// 带薪假
        /// </summary>
        public decimal? LeaveWithSalary { get; set; }
        /// <summary>
        /// 带薪假剩余
        /// </summary>
        public decimal? LeaveWithSalaryLast { get; set; }
        /// <summary>
        /// 带薪假总数
        /// </summary>
        public decimal? LeaveWithSalaryTotal { get; set; }
        /// <summary>
        /// 迟到
        /// </summary>
        public decimal? Late { get; set; }
        /// <summary>
        /// 早退
        /// </summary>
        public decimal? Early { get; set; }
        /// <summary>
        /// 旷工
        /// </summary>
        public decimal? NeglectWork { get; set; }
        /// <summary>
        /// 应出勤
        /// </summary>
        public decimal? StandardAttendanceCount { get; set; }
        /// <summary>
        /// 实际出勤
        /// </summary>
        public decimal? ActualAttendanceCount { get; set; }
        /// <summary>
        /// 工作日加班(小时)
        /// </summary>
        public decimal? GExtraWorkHours { get; set; }
        /// <summary>
        /// 工作日加班餐补(次数)
        /// </summary>
        public decimal? GExtraWorkMeal { get; set; }
        /// <summary>
        /// 周末加班(小时)
        /// </summary>
        public decimal? RExtraWorkHours { get; set; }
        /// <summary>
        /// 周末加班餐补(次数)
        /// </summary>
        public decimal? RExtraWorkMeal { get; set; }
        /// <summary>
        /// 法定假日加班(小时)
        /// </summary>
        public decimal? HExtraWorkHours { get; set; }
        /// <summary>
        /// 法定假日加班餐补(次数)
        /// </summary>
        public decimal? HExtraWorkMeal { get; set; }
        /// <summary>
        /// 加班小时合计(小时)
        /// </summary>
        public decimal? HoursTotal { get; set; }
        /// <summary>
        /// 餐补次数合计(次数)
        /// </summary>
        public decimal? MealsTotal { get; set; }
        /// <summary>
        /// 请假合计
        /// </summary>
        public decimal? LeaveTotal { get; set; }
        /// <summary>
        /// 国内出差天数
        /// </summary>
        public decimal? DomesticGooutDays { get; set; }
        /// <summary>
        /// 国外出差天数
        /// </summary>
        public decimal? AbroadGooutDays { get; set; }
        /// <summary>
        /// 出差总数
        /// </summary>
        public decimal? GooutDays { get; set; }






        public decimal? SumNianJia { get; set; }
        public decimal? SumDaiXinBingJia { get; set; }
        public decimal? SumQinQingJia { get; set; }
        public decimal? LastNianJia { get; set; }
        public decimal? LastDaiXinBingJia { get; set; }
        public decimal? LastQinQingJia { get; set; }
        public decimal? UseNianJia { get; set; }
        public decimal? UseDaiXinBingJia { get; set; }
        public decimal? UseQinQingJia { get; set; }
    }
    #endregion


    #region 考勤明细查询参数实体
    public class RequestParam4AttendanceRecordDetail
    {
        public string Sdate { get; set; }
        public string Edate { get; set; }
        public string CurrMonth { get; set; }
    }
    #endregion
}
