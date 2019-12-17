using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Data;
using System.Linq;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 薪资表
    /// </summary>
    public class SalaryManager : DocumentData<Salary>
    {
        /// <summary>
        /// 获取薪资数据
        /// 1、判断当前月份是否存在，如果不存在，则提示当前月份未生成薪资数据。
        /// 2、
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="YearMonht"></param>
        public ReportResult GetSalary(int CurrentUserId, string YearMonth)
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
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{YearMonth}'");

            return ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
        }

        /// <summary>
        /// 薪资计算
        /// 1、判断当前月份的考勤数据是否已审核
        /// 2、判断计件工资数据是否已审核
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="YearMonth"></param>
        /// <returns></returns>
        public ReportResult SalaryCalculate(int CurrentUserId, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);

            var parser = new BusinessObjectParser();
            #region 判断选择月份的薪资数据是否已记账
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

            var result = parser.Search<ISalary>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var salary = result.BusinessObjects.FirstOrDefault();
            if (salary != null)
            {
                if (salary.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                        && salary.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Approved
                        && salary.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes
                        && salary.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close
                        )
                {
                    throw new Exception($"【{YearMonth}】月份数据已记账，不允许重新计算");
                }
            }
            #endregion

            #region 考勤
            cri = new Criteria();
            cri.LoadChildren = emLoadChildren.NoLoad;
            con = cri.Conditions.New();
            con.FieldName = "ARDateYear";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = YearMonth.Substring(0, 4);
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "ARDateMonth";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = YearMonth.Substring(YearMonth.Length - 2);
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Closed";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Y";
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "DocStatus";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "C";

            var ARResult = parser.Search<IAttendanceRecord>(cri);
            if (ARResult.ResultFlag == false) throw new Exception(ARResult.ResultMessage);
            var ar = ARResult.BusinessObjects.FirstOrDefault();
            if (ar == null) throw new Exception($"【{YearMonth}】月份未尚未确认考勤数据，请先确认考勤后再计算薪资");
            #endregion
            #region 计件或计时
            #endregion
            //计算薪资
            parser.ExecuteScalar($"EXEC SP_SALARYCALCULATE '{user.CompanyId}','{YearMonth}'");

            //显示数据
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{YearMonth}'");

            return ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
        }

        /// <summary>
        /// 获取指定用户
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetSalaryLines(int CurrentUserId, string EmployeeId, string Year, string Month)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "EmployeeId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = EmployeeId;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Year";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Year.Substring(0, 4);
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "Month";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Month.Substring(Month.Length - 2);

            return base.GetRecordsForCurrentUser(cri, CurrentUserId);
        }

    }
}
