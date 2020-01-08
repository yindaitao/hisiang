using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 工资表状态
    /// </summary>
    public class SalaryStatusManager : DocumentData<SalaryStatus>
    {
        public SalaryStatusManager()
        {
            ApproveObjectEvent += SalaryStatusManager_ApproveObjectEvent;
        }

        private void SalaryStatusManager_ApproveObjectEvent(SalaryStatus entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Salary";
                flowEntity.BusinessObjectType = "SalaryViewModel";
                flowEntity.BusienssObjectHtml = "Views/Salary/Salary.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(SalaryStatus entity)
        {
            //审核内容
            var content = $@"
备注：{entity.Remarks}
";
            return content;
        }

        /// <summary>
        /// 提交审批
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(SalaryStatus entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            entity.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
            entity.ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;
            SaveInApprove(parser, entity, CurrentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 获取工资审核提交的内容
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        /// <returns></returns>
        public WebApiResponse GetSalaryApproveContent(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var parser = new BusinessObjectParser();
            var content = parser.ExecuteScalar($"EXEC SP_SalaryApproveContent '{user.CompanyId}','{Solution}','{YearMonth}'");
            if (content == null || string.IsNullOrEmpty(content.ToString()))
            {
                return new WebApiResponse
                {
                    RecordCount = 0,
                    data = "error"
                };
            }
            else
            {
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = content
                };
            }
        }

        /// <summary>
        /// 回写自动生成报销单据的单号
        /// </summary>
        /// <param name="entity">实体</param>
        /// <param name="CurrentUserId">当前用户主键</param>
        /// <returns></returns>
        public WebApiResponse SaveRequestDocEntry(SalaryStatus entity, int CurrentUserId)
        {
            if (string.IsNullOrEmpty(entity.SolutionId.ToString()))
            {
                throw new Exception("无薪资方案数据");
            }
            if (string.IsNullOrEmpty(entity.Year))
            {
                throw new Exception("无计薪年份");
            }
            if (string.IsNullOrEmpty(entity.Month))
            {
                throw new Exception("无计薪月份");
            }
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "SolutionId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.SolutionId;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Year";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.Year;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Month";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.Month;
            con.Relationship = Relationship.AND;
            var parser = new BusinessObjectParser();
            var ret = parser.Search<SalaryStatus>(cri);
            if (!ret.ResultFlag)
            {
                throw new Exception("异常:" + ret.ResultMessage.ToString());
            }
            var _Entity = ret.BusinessObjects.FirstOrDefault();
            if (string.IsNullOrEmpty(_Entity.DocEntry.ToString()))
            {
                throw new Exception("数据查询异常");
            }
            if (entity.Remarks == "A")
            {
                _Entity.SalaryRequestDocEntry = entity.SalaryRequestDocEntry;
            }
            if (entity.Remarks == "P")
            {
                _Entity.PersonalRequestDocEntry = entity.PersonalRequestDocEntry;
            }
            if (entity.Remarks == "C")
            {
                _Entity.AccumulationRequestDocEntry = entity.AccumulationRequestDocEntry;
            }
            if (entity.Remarks == "O")
            {
                _Entity.SocialRequestDocEntry = entity.SocialRequestDocEntry;
            }
            _Entity.UIStatus = Enumerator.emUIStatus.Modify;
            var retSave = parser.Save<SalaryStatus>(_Entity);
            if (!retSave.ResultFlag)
            {
                throw new Exception("异常,请联系管理员。原因:" + retSave.ResultMessage.ToString());
            }
            return new WebApiResponse() { RecordCount = 1, data = "回写成功" };
        }
    }

    /// <summary>
    /// 薪资表
    /// </summary>
    public class SalaryManager : DocumentData<Salary>
    {
        /// <summary>
        /// 获取薪资数据
        /// 1、判断当前月份是否存在，如果不存在，则提示当前月份未生成薪资数据。
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        public ReportResult GetSalaryDetail(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Year";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = YearMonth.Substring(0, 4);
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Month";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = YearMonth.Substring(YearMonth.Length - 2);

            var parser = new BusinessObjectParser();
            var result = parser.Search<ISalary>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var salary = result.BusinessObjects.FirstOrDefault();
            if (salary == null) throw new Exception($"【{YearMonth}】未生成薪资数据，请生成薪资数据");
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{Solution}','{YearMonth}'");

            return ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
        }

        /// <summary>
        /// 获取员工基本薪资各项值
        /// </summary>
        /// <param name="UserName">模糊查询姓名</param>
        /// <param name="Organization">模糊查询部门名称</param>
        /// <returns></returns>
        public ReportResult GetEmpBaseSalaryRecords(string UserName, string Organization)
        {
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable($"EXEC P_GetEveryEmployeeBaseSalaryItem '{UserName}','{Organization}'");
            return ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
        }

        /// <summary>
        /// 薪资项目数据修改
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(List<SalaryLine> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var EntitiyLists in EntityList)
                {
                    var result = parser.Save<ISalaryLine>(EntitiyLists);
                    if (!result.ResultFlag) throw new Exception(result.ResultMessage.ToString());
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
        /// 薪资计算
        /// 1、判断当前月份的考勤数据是否已审核
        /// 2、判断计件工资数据是否已审核
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        /// <returns></returns>
        public ReportResult SalaryCalculate(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var parser = new BusinessObjectParser();
            //计算薪资
            var resultDT = parser.ExecuteDataTable($"EXEC SP_SALARYCALCULATE '{user.CompanyId}','{Solution}','{YearMonth}'");
            if (resultDT.Columns[0].ColumnName == "ErrorNumber")
            {
                throw new Exception(resultDT.Rows[0]["ErrorMessage"].ToString());
            }

            //显示数据
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{Solution}','{YearMonth}'");

            return ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
        }

        /// <summary>
        /// 薪资计算
        /// 1、判断当前月份的考勤数据是否已审核
        /// 2、判断计件工资数据是否已审核
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        /// <returns></returns>
        public ReportResult SalaryRecalculate(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var parser = new BusinessObjectParser();
            //计算薪资
            var resultDT = parser.ExecuteDataTable($"EXEC [SP_SalaryRecalculate] '{user.CompanyId}','{Solution}','{YearMonth}'");
            if (resultDT.Columns[0].ColumnName == "ErrorNumber")
            {
                throw new Exception(resultDT.Rows[0]["ErrorMessage"].ToString());
            }

            //显示数据
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{Solution}','{YearMonth}'");

            return ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
        }

    }

}
