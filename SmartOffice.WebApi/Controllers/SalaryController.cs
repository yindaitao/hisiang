using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Download;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 薪资表
    /// </summary>
    [Authorize]
    public class SalaryController : ApiControllerManager
    {

        /// <summary>
        /// 获取工资项目明细
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取工资审批记录_权限
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetRecords_Auth")]
        public WebApiResponse GetRecords_Auth(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.GetRecords_SSAuth(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取工资列表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryRecords")]
        public WebApiResponse GetSalaryRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var _request = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.Parameter.ToString());
                return manager.GetSalaryRecords(_request.SalaryType, _request.date, _request.InvCompanyId, _request.keyvalue, CurrentUserId, request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 发送工资条
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/SendSalarySlipToUser")]
        public WebApiResponse SendSalarySlipToUser(List<Salary> list)
        {
            try
            {
                var manager = new SalaryManager();
                return manager.SendSalarySlipToUser(list, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 传统方式获取List
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryRecordsBase")]
        public WebApiResponse GetSalaryRecordsBase(WebApiRequest request)
        {
            var manager = new SalaryManager();
            return manager.GetRecords(request);
        }

        /// <summary>
        /// 员工基本薪资维护
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetEmpBaseSalaryRecords")]
        public ReportResult GetEmpBaseSalaryRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<UpdateEmpBaseSalary>(request.Parameter.ToString());
                return manager.GetEmpBaseSalaryRecords(entity.UserName, entity.Organization, entity.SalaryType, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 员工基本薪资维护
        /// </summary>
        /// <param name="list">列表</param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/SaveEmpBaseSalarys")]
        public WebApiResponse SaveEmpBaseSalarys(List<EmpBaseSalary> list)
        {
            var manager = new SalaryManager();
            return manager.SaveEmpBaseSalarys(list, CurrentUserId);
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryDetail")]
        public ReportResult GetSalaryDetail(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.Parameter.ToString());
                return manager.GetSalaryDetail(CurrentUserId, entity.solution, entity.date, entity.keyvalue);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 通过记账公司获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryDetailByAccountingCompany")]
        public ReportResult GetSalaryDetailByAccountingCompany(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.Parameter.ToString());
                return manager.GetSalaryDetailByAccountingCompany(CurrentUserId, entity.solution, entity.date, entity.keyvalue, entity.InvCompanyId, entity.SalaryType, entity.SalarySolutionId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 计算薪资数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/SalaryCalculate")]
        public ReportResult SalaryCalculate(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.Parameter.ToString());
                //如果已经生成,直接查询
                var user = UserManager.GetUser(CurrentUserId);
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Year";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Convert.ToDateTime(entity.date + "-01").ToString("yyyy");
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Month";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Convert.ToDateTime(entity.date + "-01").ToString("MM");
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "SolutionId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.solution;
                var parser = new BusinessObjectParser();
                var ret = parser.Search<Salary>(cri);
                ReportResult retult = null;
                //if (ret.ResultFlag && ret.BusinessObjects.FirstOrDefault() != null)
                //{
                //    retult = manager.GetSalaryDetail(CurrentUserId, entity.solution, entity.date, entity.keyvalue);
                //}
                //else
                //{
                //    retult = manager.SalaryCalculate(CurrentUserId, entity.solution, entity.date);
                //}
                retult = manager.SalaryCalculate(CurrentUserId, entity.solution, entity.date);
                return retult;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 计算薪资数据(不带薪资展示)
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/SalaryCalculateNoShow")]
        public WebApiResponse SalaryCalculateNoShow(List<SalaryCalculate> request)
        {
            try
            {
                var manager = new SalaryManager();
                //var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.ToString());
                //如果已经生成,直接查询
                //var user = UserManager.GetUser(CurrentUserId);
                //var cri = new Criteria();
                //var con = cri.Conditions.New();
                //con.FieldName = "CompanyId";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = user.CompanyId;
                //con.Relationship = Relationship.AND;
                //con = cri.Conditions.New();
                //con.FieldName = "Year";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = Convert.ToDateTime(request.date + "-01").ToString("yyyy");
                //con.Relationship = Relationship.AND;
                //con = cri.Conditions.New();
                //con.FieldName = "Month";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = Convert.ToDateTime(request.date + "-01").ToString("MM");
                //con.Relationship = Relationship.AND;
                //con = cri.Conditions.New();
                //con.FieldName = "SolutionId";
                //con.Operation = emOperateSymbol.EQUAL;
                //con.ConditionValue = request.solution;
                //var parser = new BusinessObjectParser();
                //var ret = parser.Search<Salary>(cri);
                var idxNum = 0;
                foreach (var item in request)
                {
                    if (manager.SalaryCalculateNoShow(CurrentUserId, item.solution, item.date).RecordCount > 0)
                    {
                        idxNum = idxNum + 1;
                    }
                }
                return new WebApiResponse() { RecordCount = idxNum, data = "选择【" + request.Count + "】项方案，成功生成薪资【" + idxNum + "】项" };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 重新计算薪资数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/SalaryRecalculate")]
        public ReportResult SalaryRecalculate(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.Parameter.ToString());
                return manager.SalaryRecalculate(CurrentUserId, entity.solution, entity.date);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 重新计算薪资数据(不带展示)
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/SalaryRecalculateNoShow")]
        public WebApiResponse SalaryRecalculateNoShow(List<SalaryCalculate> request)
        {
            try
            {
                var manager = new SalaryManager();
                var idxNum = 0;
                foreach (var item in request)
                {
                    if (manager.SalaryRecalculateNoShow(CurrentUserId, item.solution, item.date).RecordCount > 0)
                    {
                        idxNum = idxNum + 1;
                    }
                }
                //var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.ToString());
                return new WebApiResponse() { RecordCount = idxNum, data = "选择【" + request.Count + "】项方案，成功生成薪资【" + idxNum + "】项" };//manager.SalaryRecalculateNoShow(CurrentUserId, request.solution, request.date);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取工资项目明细
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryLines")]
        public WebApiResponse GetSalaryLines(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取工资审核提交的内容
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryApproveContent")]
        public WebApiResponse GetSalaryApproveContent(SalaryCalculate entity)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.GetSalaryApproveContent(CurrentUserId, entity.solution, entity.date);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取工资审核提交的内容
        /// </summary>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetSalaryApproveContent4Insure")]
        public WebApiResponse GetSalaryApproveContent4Insure(SalaryCalculate entity)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.GetSalaryApproveContent4Insure(CurrentUserId, entity.solution, entity.date);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 工资项目数据修改
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [Route("api/Salary/Save")]
        [HttpPost]
        public WebApiResponse Save(List<SalaryLine> entities)
        {
            try
            {
                var manager = new SalaryManager();
                return manager.Save(entities, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 用户更新阅读次数
        /// </summary>
        /// <param name="entities"></param>
        /// <returns></returns>
        [Route("api/Salary/SaveReadInfo")]
        [HttpPost]
        public WebApiResponse SaveReadInfo(List<Salary> entities)
        {
            try
            {
                var manager = new SalaryManager();
                return manager.SaveReadInfo(entities, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 工资数据修改
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [Route("api/Salary/SaveMain")]
        [HttpPost]
        public WebApiResponse SaveMain(Salary entity)
        {
            try
            {
                var manager = new SalaryManager();
                #region 新对象
                var _Entity = new Salary();
                _Entity.Canceled = entity.Canceled;
                _Entity.Closed = entity.Closed;
                _Entity.CompanyId = entity.CompanyId;
                _Entity.CompanyName = entity.CompanyName;
                _Entity.CreateDate = entity.CreateDate;
                _Entity.Creator = entity.Creator;
                _Entity.CreatorId = entity.CreatorId;
                _Entity.DocEntry = entity.DocEntry;
                _Entity.DocNum = entity.DocNum;
                _Entity.DocStatus = entity.DocStatus;
                _Entity.EmployeeId = entity.EmployeeId;
                _Entity.EmployeeName = entity.EmployeeName;
                _Entity.Month = entity.Month;
                _Entity.ObjectType = entity.ObjectType;
                _Entity.Remarks = entity.Remarks;
                _Entity.SolutionId = entity.SolutionId;
                _Entity.SolutionName = entity.SolutionName;
                _Entity.UIStatus = entity.UIStatus;
                _Entity.UpdateDate = entity.UpdateDate;
                _Entity.Updator = entity.Updator;
                _Entity.UpdatorId = entity.UpdatorId;
                _Entity.Version = entity.Version;
                _Entity.Year = entity.Year;
                #endregion
                return manager.Save(_Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 工资表审核
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [Route("api/Salary/Approve")]
        [HttpPost]
        public WebApiResponse Save(List<SalaryStatus> Entitys)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.Save(Entitys, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 回写生成的报销单据
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [Route("api/Salary/SaveRequestDocEntry")]
        [HttpPost]
        public WebApiResponse SaveRequestDocEntry(SalaryStatus Entity)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.SaveRequestDocEntry(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 报表列信息
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        [Route("api/Salary/GetTablesFields")]
        [HttpPost]
        public WebApiResponse GetTablesFields(WebApiRequest request)
        {
            try
            {
                return new WebApiResponse() { RecordCount = 1, data = request.Parameter };
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取某人某月工资项目明细
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetPeopleRecords")]
        public WebApiResponse GetPeopleRecords(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryStatusManager();
                return manager.GetPeopleRecords(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取备注明细
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetRemarkDetail")]
        public WebApiResponse GetRemarkDetail(RemarkDetailParam entity)
        {
            var manager = new SalaryManager();
            return manager.GetRemarkDetail(entity.SolutionId, entity.Year, entity.Month, entity.CompanyId, entity.InvCompanyId, entity.FieldCode, entity.SalaryType,entity.spliceID);
        }

        /// <summary>
        /// 获取挂账用户
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/GetBelongToUserGroupArr")]
        public WebApiResponse GetBelongToUserGroupArr(GetBelongToUsersRP Userids)
        {
            var manager = new SalaryManager();
            return manager.GetBelongToUserGroupArr(Userids.Userids);
        }

        /// <summary>
        /// 导出功能
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Salary/DownLoad")]
        public DownloadResult DownLoad(WebApiRequest request)
        {
            try
            {
                var manager = new SalaryManager();
                var entity = Newtonsoft.Json.JsonConvert.DeserializeObject<SalaryCalculate>(request.Parameter.ToString());
                var stream = manager.DownLoad(request, CurrentUserId);

                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }

    public class GetBelongToUsersRP
    {
        public string Userids { get; set; }
    }
    public class SalaryCalculate
    {
        public string solution { get; set; }
        public string date { get; set; }
        public string keyvalue { get; set; }
        public string InvCompanyId { get; set; }
        public string SalaryType { get; set; }
        public string SalarySolutionId { get; set; }
    }

    public class RemarkDetailParam
    {
        public string SolutionId { get; set; }
        public string Year { get; set; }
        public string Month { get; set; }
        public string CompanyId { get; set; }
        public string InvCompanyId { get; set; }
        public string FieldCode { get; set; }
        public string SalaryType { get; set; }
        public string spliceID { get; set; }

    }

    public class UpdateEmpBaseSalary
    {
        public string UserName { get; set; }
        public string Organization { get; set; }
        public string SalaryType { get; set; }
    }
}