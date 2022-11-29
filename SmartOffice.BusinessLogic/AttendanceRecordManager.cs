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

                return new WebApiResponse { RecordCount = 1, data = "完成" };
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

                return new WebApiResponse { RecordCount = 1, data = "完成" };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }

        /// <summary>
        /// 存档考勤
        /// </summary>
        /// <param name="ARDate"></param>
        /// <param name="CompanyId"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        /// <exception cref="Exception"></exception>
        public WebApiResponse AttendanceRecordCloseDocStatus(string ARDate, string CompanyId, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                string strSql = $@"exec [SP_AttendanceRecordCloseDocStatus] '{CompanyId}','{ARDate}','{currentUserId}'";
                var result = parser.ExecuteScalar(strSql);
                return new WebApiResponse { RecordCount = 1, data = "存档成功" };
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
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var retList = parser.Search<AttendanceRecord>(cri);
            if (retList.ResultFlag == false) throw new Exception("异常:" + retList.ResultMessage.ToString());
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
            return new WebApiResponse { RecordCount = EntityList.Count, data = "已发送，发送成功:" + index + "条" };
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
                return new WebApiResponse { RecordCount = 0, data = null };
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
            return new WebApiResponse { RecordCount = 1, data = list[0] };
        }

        /// <summary>
        /// 按月批量删除
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse AttendanceRecordDeleteByMonth(AttendanceRecord Entity, int currentUserId)
        {
            if (string.IsNullOrEmpty(Entity.ARDate))
            {
                throw new Exception("请选择删除月份");
            }
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "IsKeepOnFiles";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "N";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "ARDate";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Entity.ARDate;
            var result = parser.Search<IAttendanceRecord>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            if (result.BusinessObjects.Count <= 0)
            {
                throw new Exception("考勤数据已封存，不能直接删除！");
            }
            var user = UserManager.GetUser(currentUserId);
            string sqlStr = $@"exec [SP_AttendanceRecordDeleteByMonth] '{user.CompanyId}','{Entity.ARDate}'";
            var rntCode = parser.ExecuteScalar(sqlStr);
            return new WebApiResponse { RecordCount = 1, data = "删除成功" };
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
                return new WebApiResponse { RecordCount = 0, data = null };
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
            return new WebApiResponse { RecordCount = ret.BusinessObjects.ToList().Count, data = ret.BusinessObjects.ToList() };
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
                return new WebApiResponse { RecordCount = 0, data = null };
            }

            var retData = new
            {
                data = ret
            };

            return new WebApiResponse { RecordCount = ret.Rows.Count, data = retData };
        }


        #region 解析Excel

        /// <summary>
        /// 解析Excel
        /// </summary>
        /// <param name="strFileName"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public List<AttendanceRecord> ParserExcelData(String strFileName, int CurrentUserId, string YearMonth = "", string sheetName = null, int startRow = 1)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            var ARlist = new List<AttendanceRecord>();
            var user = UserManager.GetUser(CurrentUserId);
            var ExcelStartRow = startRow;

            #region 获取Excel开始行
            cri = new Criteria();
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = user.CompanyId;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "InitKey";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "ExcelStartRow";

            var result = parser.Search<IInitialize>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var init = result.BusinessObjects.FirstOrDefault();
            ExcelStartRow = Convert.ToInt32(init.InitValue);
            #endregion

            #region 获取配置表信息
            cri = new Criteria();
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = user.CompanyId;
            con.Relationship = Relationship.AND;

            var resultSetting = parser.Search<IAttendanceItem>(cri);
            if (resultSetting.ResultFlag == false) throw new Exception(resultSetting.ResultMessage);
            #endregion

            #region 解析
            using (SpreadsheetDocument doc = SpreadsheetDocument.Open(strFileName, false))
            {
                Sheet sheet1 = sheetName == null ? doc.WorkbookPart.Workbook.Descendants<Sheet>().First() : doc.WorkbookPart.Workbook.Descendants<Sheet>().Where(key => key.Name == sheetName).FirstOrDefault();
                WorksheetPart wsp = (WorksheetPart)doc.WorkbookPart.GetPartById(sheet1.Id);
                Worksheet wsheet = wsp.Worksheet;

                #region 解析数据
                try
                {
                    foreach (Row row in wsheet.Descendants<Row>())
                    {
                        //前4行是标题不解析，直接跳过
                        if (row.RowIndex < ExcelStartRow) continue;
                        var ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        var BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (string.IsNullOrEmpty(BaseCode)) break;
                        #region 解析列数据
                        var impo = new AttendanceRecord();
                        var rowNum = row.RowIndex.InnerText;
                        #region 用户名称:Col-B
                        ocell = row.Descendants<Cell>().Where(c => c.CellReference == "B" + row.RowIndex).FirstOrDefault();
                        BaseCode = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, ocell);
                        if (string.IsNullOrEmpty(BaseCode)) break;
                        impo.EmployeeName = BaseCode.Trim();
                        //验证名称，只要有一个不符合就不让导入
                        cri = new Criteria();
                        cri.noLoadChild = true;
                        con = cri.Conditions.New();
                        con.FieldName = "EmployeeName";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = impo.EmployeeName;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "CompanyId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = user.CompanyId;
                        var ret = parser.Search<IEmployee>(cri);
                        if (ret.ResultFlag == false) throw new Exception("异常:" + ret.ResultMessage.ToString());
                        var emp = ret.BusinessObjects.FirstOrDefault();
                        if (emp == null) throw new Exception("员工信息中查不到【" + impo.EmployeeName + "】,请先添加用户");
                        impo.EmployeeId = emp.EmployeeId;
                        impo.UserId = emp.UserId;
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

                        #region Excel列
                        foreach (var obj in resultSetting.BusinessObjects)
                        {
                            #region 获取列数据
                            var iCell = row.Descendants<Cell>().Where(c => c.CellReference == obj.ExcelCol + row.RowIndex).FirstOrDefault();
                            var CellValue = OpenXmlUtilities.GetCellValue(doc.WorkbookPart, iCell);
                            var type = impo.GetType().GetProperty(obj.FieldCode).PropertyType;
                            impo.GetType().GetProperty(obj.FieldCode).SetValue(impo, ConvertionExtensions.ChangeType(CellValue, type), null);
                            #endregion
                        }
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
                        ARlist.Add(impo);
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
                foreach (var item in ARlist)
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
                throw ex;
            }
            #endregion
            return ARlist;
        }

        #endregion


        /// <summary>
        /// 获取获取考勤
        /// </summary>
        /// <param name="UserName">模糊查询姓名</param>
        /// <param name="Organization">模糊查询部门名称</param>
        /// <returns></returns>
        public ReportResult GetAttendanceRecord(string CompanyId, string ARDate)
        {
            var parser = new BusinessObjectParser();
            var sql = $"EXEC [SP_GetAttendanceRecord] '{CompanyId}','{ARDate}'";
            var dt = parser.ExecuteDataTable(sql);
            var result = ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
            return result;
        }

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

    public static class ConvertionExtensions
    {
        public static object ChangeType(object value, Type conversion)
        {
            var t = conversion;

            if (t.IsGenericType && t.GetGenericTypeDefinition().Equals(typeof(Nullable<>)))
            {
                if (value == null)
                {
                    return null;
                }

                t = Nullable.GetUnderlyingType(t);
            }

            return Convert.ChangeType(value, t);
        }

        public static T ConvertTo<T>(this IConvertible convertibleValue)
        {
            if (string.IsNullOrEmpty(convertibleValue.ToString()))
            {
                return default(T);
            }
            if (!typeof(T).IsGenericType)
            {
                return (T)Convert.ChangeType(convertibleValue, typeof(T));
            }
            else
            {
                Type genericTypeDefinition = typeof(T).GetGenericTypeDefinition();
                if (genericTypeDefinition == typeof(Nullable<>))
                {
                    return (T)Convert.ChangeType(convertibleValue, Nullable.GetUnderlyingType(typeof(T)));
                }
            }
            throw new InvalidCastException(string.Format("Invalid cast from type \"{0}\" to type \"{1}\".", convertibleValue.GetType().FullName, typeof(T).FullName));
        }

    }

}
