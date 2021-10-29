using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using Newtonsoft.Json;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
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
                flowEntity.BusinessObjectName = "SalaryList2Request";
                flowEntity.BusinessObjectType = "SalaryList2RequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/Salary/SalaryList2Request.html";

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
        public WebApiResponse Save(List<SalaryStatus> entitys, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            foreach (var item in entitys)
            {
                item.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                item.ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;
            }
            //同步保存其他
            parser.BeginTransaction();
            try
            {
                SaveInApprove(parser, entitys.FirstOrDefault(), CurrentUserId);

                #region 2021年9月27日 刘睿 原来业务流程考虑不全，改成一次审批提交多个SalaryStatus 之前只提交一个的代码干掉 
                //var criSS = new Criteria();
                //var conSS = criSS.Conditions.New();
                //conSS.FieldName = "Year";
                //conSS.Operation = emOperateSymbol.EQUAL;
                //conSS.ConditionValue = entity.Year;
                //conSS.Relationship = Relationship.AND;
                //conSS = criSS.Conditions.New();
                //conSS.FieldName = "Month";
                //conSS.Operation = emOperateSymbol.EQUAL;
                //conSS.ConditionValue = entity.Month;
                //conSS.Relationship = Relationship.AND;
                //conSS = criSS.Conditions.New();
                //conSS.FieldName = "CompanyId";
                //conSS.Operation = emOperateSymbol.EQUAL;
                //conSS.ConditionValue = entity.CompanyId;
                //conSS.Relationship = Relationship.AND;
                //conSS = criSS.Conditions.New();
                //conSS.FieldName = "InvCompanyId";
                //conSS.Operation = emOperateSymbol.EQUAL;
                //conSS.ConditionValue = entity.InvCompanyId;
                //var retSS = parser.Search<SalaryStatus>(criSS);
                //if (!retSS.ResultFlag)
                //{
                //    throw new Exception("查询数据异常:" + retSS.ResultMessage.ToString());
                //}
                //foreach (var item in retSS.BusinessObjects.ToList())
                //{
                //    if (item.DocEntry != entity.DocEntry)
                //    {
                //        item.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                //        item.Approve = entity.Approve;
                //        item.ApproveComments = entity.ApproveComments;
                //        item.ApproveStatus = entity.ApproveStatus;
                //        item.ApproveNoteEntry = entity.ApproveNoteEntry;
                //        item.Canceled = entity.Canceled;
                //        item.Closed = entity.Closed;
                //        item.DocStatus = entity.DocStatus;
                //        item.Remarks = entity.Remarks;
                //        var ret = parser.Save<SalaryStatus>(item);
                //        if (!ret.ResultFlag)
                //        {
                //            throw new Exception("异常:" + ret.ResultMessage.ToString());
                //        }
                //    }
                //}
                #endregion
                #region 2021年9月27日 刘睿 改成一次审批提交多个SalaryStatus
                for (int i = 1; i < entitys.Count; i++)//第一条已经保存过了
                {
                    var item = entitys[i];
                    item.UIStatus = SmartOffice.Enumerator.emUIStatus.Modify;
                    item.Approve = entitys[0].Approve;
                    item.ApproveComments = entitys[0].ApproveComments;
                    item.ApproveStatus = entitys[0].ApproveStatus;
                    item.ApproveNoteEntry = entitys[0].ApproveNoteEntry;
                    item.Canceled = entitys[0].Canceled;
                    item.Closed = entitys[0].Closed;
                    item.DocStatus = entitys[0].DocStatus;
                    item.Remarks = entitys[0].Remarks;
                    var ret = parser.Save<SalaryStatus>(item);
                    if (!ret.ResultFlag)
                    {
                        throw new Exception("异常:" + ret.ResultMessage.ToString());
                    }
                }
                #endregion

                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("异常:" + ex.Message.ToString());
            }

            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entitys[0]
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
            var content = parser.ExecuteScalar($"EXEC SP_SalaryApproveContent '{user.CompanyId}','{Solution}','{YearMonth}','{CurrentUserId}'");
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
        /// 获取工资审核提交的内容
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        /// <returns></returns>
        public WebApiResponse GetSalaryApproveContent4Insure(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var parser = new BusinessObjectParser();
            var content = parser.ExecuteScalar($"EXEC SP_SalaryApproveContent4Insure '{user.CompanyId}','{Solution}','{YearMonth}','{CurrentUserId}'");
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

        /// <summary>
        /// 获取某人某月薪资明细
        /// </summary>
        /// <param name="request"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetPeopleRecords(WebApiRequest request, int CurrentUserId)
        {
            var employee = EmployeeManager.GetEmployee(CurrentUserId);
            var parser = new BusinessObjectParser();
            try
            {
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                foreach (var item in cri.Conditions)
                {
                    if (item.FieldName == "EmployeeId")
                    {
                        item.ConditionValue = employee.EmployeeId;
                    }
                }
                var ret = parser.Search<Salary>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("数据查询异常:" + ret.ResultMessage.ToString());
                }
                var list = ret.BusinessObjects.ToList();
                if (list == null || list.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = "查无数据" };
                }
                #region 分析是否可以展示
                var _list = new List<Salary>();
                foreach (var item in list)
                {
                    if (item.SendType == Enumerator.emSendType.Unavailable)
                    {
                        continue;
                    }
                    if (item.SendType == Enumerator.emSendType.ReadedLimitTimeClose)
                    {
                        /*没有阅读*/
                        if (item.ReadTimes <= 0)
                        {
                            _list.Add(item);
                        }
                        /*已阅读*/
                        if (item.ReadTimes > 0)
                        {
                            if (string.IsNullOrEmpty(Convert.ToDateTime(item.FirstReadDate).ToString()))
                            {
                                continue;
                            }
                            switch (item.LimitTimeType)
                            {
                                case Enumerator.emLimitTimeType.Year:
                                    if (item.FirstReadDate.Value.AddYears(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                    { _list.Add(item); }
                                    break;
                                case Enumerator.emLimitTimeType.Month:
                                    if (item.FirstReadDate.Value.AddMonths(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                    { _list.Add(item); }
                                    break;
                                case Enumerator.emLimitTimeType.Day:
                                    if (item.FirstReadDate.Value.AddDays(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                    { _list.Add(item); }
                                    break;
                                case Enumerator.emLimitTimeType.Hour:
                                    if (item.FirstReadDate.Value.AddHours(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                    { _list.Add(item); }
                                    break;
                                case Enumerator.emLimitTimeType.Second:
                                    if (item.FirstReadDate.Value.AddMinutes(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                    { _list.Add(item); }
                                    break;
                                default:
                                    break;
                            }
                        }
                    }
                    if (item.SendType == Enumerator.emSendType.ReadedClose)
                    {
                        if (item.ReadTimes <= 0 || item.ReadTimes < item.SendSSTimes)
                        {
                            _list.Add(item);
                        }
                    }
                    if (item.SendType == Enumerator.emSendType.PermanentAvailable)
                    {
                        _list.Add(item);
                    }
                    if (item.SendType == Enumerator.emSendType.LimitTimeAvailable)
                    {
                        if (string.IsNullOrEmpty(Convert.ToDateTime(item.SendDate).ToString()))
                        {
                            continue;
                        }
                        switch (item.LimitTimeType)
                        {
                            case Enumerator.emLimitTimeType.Year:
                                if (item.SendDate.Value.AddYears(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                { _list.Add(item); }
                                break;
                            case Enumerator.emLimitTimeType.Month:
                                if (item.SendDate.Value.AddMonths(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                { _list.Add(item); }
                                break;
                            case Enumerator.emLimitTimeType.Day:
                                if (item.SendDate.Value.AddDays(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                { _list.Add(item); }
                                break;
                            case Enumerator.emLimitTimeType.Hour:
                                if (item.SendDate.Value.AddHours(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                { _list.Add(item); }
                                break;
                            case Enumerator.emLimitTimeType.Second:
                                if (item.SendDate.Value.AddMinutes(Convert.ToInt32(item.LimitTime)) > DateTime.Now)
                                { _list.Add(item); }
                                break;
                            default:
                                break;
                        }
                    }
                }
                #endregion

                return new WebApiResponse() { RecordCount = _list.Count, data = _list };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }


        /// <summary>
        /// 根据用户薪资方案权限 获取工资表
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords_SSAuth(WebApiRequest request, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                var cri_SS = new Criteria();
                var user = UserManager.GetUser(currentUserId);
                if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
                {
                    if (cri_SS.Conditions.Count > 0)
                    {
                        var lastCon = cri_SS.Conditions[cri_SS.Conditions.Count - 1];
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        var con_SS = cri_SS.Conditions.New();
                        con_SS.FieldName = "CompanyId";
                        con_SS.Operation = emOperateSymbol.EQUAL;
                        con_SS.ConditionValue = user.CompanyId;
                        con_SS.Relationship = Relationship.AND;
                    }
                    else { }
                }
                var childCri = cri_SS.ChildCriterias.New();
                childCri.BusinessObjectTypeName = "SalaryAuthorLine";
                childCri.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
                var childcon = childCri.Conditions.New();
                childcon.FieldName = "UserId";
                childcon.Operation = emOperateSymbol.EQUAL;
                childcon.ConditionValue = currentUserId;
                var ret = parser.Search<ISalarySolution>(cri_SS);
                if (!ret.ResultFlag)
                {
                    throw new Exception("异常:" + ret.ResultMessage.ToString());
                }
                if (ret.BusinessObjects.Count > 0)
                {
                    for (int i = 0; i < ret.BusinessObjects.Count; i++)
                    {
                        var item = ret.BusinessObjects[i];
                        int MaxCount = ret.BusinessObjects.Count - 1;
                        var con = cri.Conditions.New();
                        con.FieldName = "SolutionId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.DocEntry;
                        if (i == 0)//开始括号
                        {
                            con.BracketOpenNum = 1;
                            con.Relationship = Relationship.OR;
                        }
                        if (i == MaxCount)//结束括号
                        {
                            con.BracketCloseNum = 1;
                            con.Relationship = Relationship.AND;
                        }
                        if (i != 0 && i != MaxCount)//中间
                        {
                            con.Relationship = Relationship.OR;
                        }
                    }
                }
                else
                {
                    throw new Exception("无可查看的薪酬方案");
                }
                var res = parser.Search<SalaryStatus>(cri);
                if (!res.ResultFlag)
                {
                    throw new Exception(res.ResultMessage);
                }
                return new WebApiResponse() { RecordCount = 1, data = res.BusinessObjects };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
        }
    }

    /// <summary>
    /// 薪资表
    /// </summary>
    public class SalaryManager : DocumentData<Salary>
    {
        /// <summary>
        /// 发送工资条
        /// </summary>
        /// <param name="list"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SendSalarySlipToUser(List<Salary> list, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                if (list == null)
                {
                    return new WebApiResponse() { RecordCount = 0, data = "集合为null" };
                }
                var user = UserManager.GetUser(currentUserId);
                parser.BeginTransaction();
                foreach (var item in list)
                {
                    item.UIStatus = Enumerator.emUIStatus.Modify;
                    item.IsSendSS = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    item.SendDate = DateTime.Now;
                    item.SendSSTimes = Convert.ToInt32(string.IsNullOrEmpty(item.SendSSTimes.ToString()) ? 0 : item.SendSSTimes) + 1;
                    item.ReadTimes = Convert.ToInt32(string.IsNullOrEmpty(item.ReadTimes.ToString()) ? 0 : item.ReadTimes);
                    item.UpdatorId = user.UserId;
                    item.UpdateDate = DateTime.Now;
                    var ret = parser.Save<Salary>(item);
                    if (!ret.ResultFlag)
                    {
                        throw new Exception("保存异常:" + ret.ResultMessage.ToString());
                    }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception(ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = list.Count, data = "发送成功" };
        }

        /// <summary>
        /// 用户更新阅读次数
        /// </summary>
        /// <param name="list"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveReadInfo(List<Salary> list, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                if (list == null)
                {
                    return new WebApiResponse() { RecordCount = 0, data = "集合为null" };
                }
                var user = UserManager.GetUser(currentUserId);
                parser.BeginTransaction();
                foreach (var item in list)
                {
                    item.UIStatus = Enumerator.emUIStatus.Modify;
                    item.ReadTimes = Convert.ToInt32(string.IsNullOrEmpty(item.ReadTimes.ToString()) ? 0 : item.ReadTimes) + 1;
                    item.FirstReadDate = (item.FirstReadDate == null ? DateTime.Now : item.FirstReadDate);
                    var ret = parser.Save<Salary>(item);
                    if (!ret.ResultFlag)
                    {
                        throw new Exception("保存异常:" + ret.ResultMessage.ToString());
                    }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception(ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = list.Count, data = "修改成功" };
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="SalaryType"></param>
        /// <param name="YearMonth"></param>
        /// <param name="CompanyId"></param>
        /// <param name="KeyValue"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetSalaryRecords(string SalaryType, string YearMonth, string CompanyId, string KeyValue, int currentUserId, WebApiRequest request1)
        {
            try
            {
                if (string.IsNullOrEmpty(SalaryType))
                {
                    throw new Exception("薪资方案类型为空");
                }
                if (string.IsNullOrEmpty(YearMonth))
                {
                    throw new Exception("薪资年月为空");
                }
                var user = UserManager.GetUser(currentUserId);
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.Load;
                cri.PageIndex = request1.pageIndex.Value;
                cri.RowsPerPage = request1.rowsPerPage.Value;
                var con = cri.Conditions.New();

                #region 根据SalaryType查询出薪资方案
                con.FieldName = "SalaryType";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = SalaryType == "Salary" ? "S" : "I";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                var retSolu = parser.Search<SalarySolution>(cri);
                if (!retSolu.ResultFlag)
                {
                    throw new Exception("查询薪资方案错误:" + retSolu.ResultMessage.ToString());
                }
                var soluList = new List<SalarySolution>();
                foreach (var item in retSolu.BusinessObjects.ToList())
                {
                    if (item.SalaryAuthorLines.Where(c => c.UserId == currentUserId.ToString()).ToList().Count > 0)
                    {
                        soluList.Add(item);
                    }
                }
                if (soluList.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                #endregion
                cri = MagicBoxSystemUtilities.AdpaterCriteria(request1);
                cri.LoadChildren = emLoadChildren.NoLoad;
                if (cri == null)
                {
                    cri = new Criteria();
                }
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                #region 组合薪资方案查询条件
                int i = 0;
                foreach (var item in soluList)
                {
                    if (soluList.Count == 1)
                    {
                        con = cri.Conditions.New();
                        con.FieldName = "SolutionId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.DocEntry;
                        con.Relationship = Relationship.AND;
                    }
                    if (soluList.Count == 2)
                    {
                        if (i == 0)
                        {
                            con = cri.Conditions.New();
                            con.BracketOpenNum = 1;
                            con.FieldName = "SolutionId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.OR;
                        }
                        if (i == 1)
                        {
                            con = cri.Conditions.New();
                            con.BracketCloseNum = 1;
                            con.FieldName = "SolutionId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.AND;
                        }
                    }
                    if (soluList.Count > 2)
                    {
                        if (i == 0)
                        {
                            con = cri.Conditions.New();
                            con.BracketOpenNum = 1;
                            con.FieldName = "SolutionId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.OR;
                        }
                        else if (i == soluList.Count - 1)
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "SolutionId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.AND;
                            con.BracketCloseNum = 1;
                        }
                        else
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "SolutionId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.OR;
                        }
                    }
                    i++;
                }


                #endregion
                con = cri.Conditions.New();
                con.FieldName = "Year";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Convert.ToDateTime(YearMonth + "-01").ToString("yyyy");
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Month";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Convert.ToDateTime(YearMonth + "-01").ToString("MM");
                con.Relationship = Relationship.AND;
                if (!string.IsNullOrEmpty(CompanyId))
                {
                    var criEmp = new Criteria();
                    var conEmp = criEmp.Conditions.New();
                    conEmp.FieldName = "InvCompanyId";
                    conEmp.Operation = emOperateSymbol.EQUAL;
                    conEmp.ConditionValue = CompanyId;
                    conEmp.Relationship = Relationship.AND;
                    conEmp = criEmp.Conditions.New();
                    conEmp.FieldName = "CompanyId";
                    conEmp.Operation = emOperateSymbol.EQUAL;
                    conEmp.ConditionValue = user.CompanyId;
                    var retEmp = parser.Search<Employee>(criEmp);
                    if (retEmp.ResultFlag)
                    {
                        var listEmp = retEmp.BusinessObjects.ToList();
                        #region 组合记账公司条件
                        int j = 0;
                        foreach (var item in listEmp)
                        {
                            if (listEmp.Count == 1)
                            {
                                con = cri.Conditions.New();
                                con.FieldName = "EmployeeId";
                                con.Operation = emOperateSymbol.EQUAL;
                                con.ConditionValue = item.EmployeeId;
                                con.Relationship = Relationship.AND;
                            }
                            if (listEmp.Count == 2)
                            {
                                if (j == 0)
                                {
                                    con = cri.Conditions.New();
                                    con.BracketOpenNum = 1;
                                    con.FieldName = "EmployeeId";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = item.EmployeeId;
                                    con.Relationship = Relationship.OR;
                                }
                                if (j == 1)
                                {
                                    con = cri.Conditions.New();
                                    con.BracketCloseNum = 1;
                                    con.FieldName = "EmployeeId";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = item.EmployeeId;
                                    con.Relationship = Relationship.OR;
                                }
                            }
                            if (listEmp.Count > 2)
                            {
                                if (j == 0)
                                {
                                    con = cri.Conditions.New();
                                    con.BracketOpenNum = 1;
                                    con.FieldName = "EmployeeId";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = item.EmployeeId;
                                    con.Relationship = Relationship.OR;
                                }
                                else if (j == listEmp.Count - 1)
                                {
                                    con = cri.Conditions.New();
                                    con.FieldName = "EmployeeId";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = item.EmployeeId;
                                    con.Relationship = Relationship.AND;
                                    con.BracketCloseNum = 1;
                                }
                                else
                                {
                                    con = cri.Conditions.New();
                                    con.FieldName = "EmployeeId";
                                    con.Operation = emOperateSymbol.EQUAL;
                                    con.ConditionValue = item.EmployeeId;
                                    con.Relationship = Relationship.OR;
                                }
                            }
                            j++;
                        }
                        #endregion
                    }
                }

                var ret = parser.Search<Salary>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("查询数据错误:" + ret.ResultMessage.ToString());
                }
                var counter = parser.SearchCounter<Salary>(cri);
                return new WebApiResponse() { RecordCount = counter, data = ret.BusinessObjects.ToList() };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }

        /// <summary>
        /// 获取薪资数据
        /// 1、判断当前月份是否存在，如果不存在，则提示当前月份未生成薪资数据。
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        public ReportResult GetSalaryDetail(int CurrentUserId, string Solution, string YearMonth, string KeyValue)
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
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{Solution}','{YearMonth}','{KeyValue}'");
            ReportResult rrt = ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
            foreach (Field item in rrt.fields)
            {
                if (item.Name == "工号" || item.Name == "员工" || item.Name == "部门" || item.Name == "部门名称" || item.Name == "记账公司" || item.Name == "公司" || item.Name == "私人记账" || item.Name == "记账人" || item.Name == "备注")
                {
                    item.issum = false;
                }
                else
                {
                    item.issum = true;
                }
            }
            return rrt;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        /// <param name="KeyValue"></param>
        /// <param name="InvCompanyId"></param>
        /// <param name="SalaryType"></param>
        /// <returns></returns>
        public ReportResult GetSalaryDetailByAccountingCompany(int CurrentUserId, string Solution, string YearMonth, string KeyValue, string InvCompanyId, string SalaryType,string SalarySolutionId)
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
            var dt = parser.ExecuteDataTable($"EXEC SP_SalaryShowByAccountingCompany '{user.CompanyId}','{InvCompanyId}','{SalaryType}','{YearMonth}','{KeyValue}','{CurrentUserId}','{SalarySolutionId}'");
            ReportResult rrt = ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
            foreach (Field item in rrt.fields)
            {
                if (item.Name == "工号" || item.Name == "员工" || item.Name == "部门" || item.Name == "部门名称" || item.Name == "记账公司" || item.Name == "公司" || item.Name == "私人记账" || item.Name == "记账人" || item.Name == "备注"|| item.Name == "薪酬计算")
                {
                    item.issum = false;
                }
                else
                {
                    item.issum = true;
                }
            }
            return rrt;
        }

        /// <summary>
        /// 获取员工基本薪资各项值
        /// </summary>
        /// <param name="UserName">模糊查询姓名</param>
        /// <param name="Organization">模糊查询部门名称</param>
        /// <returns></returns>
        public ReportResult GetEmpBaseSalaryRecords(string UserName, string Organization, string SalaryType, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            var user = UserManager.GetUser(CurrentUserId);
            var dt = parser.ExecuteDataTable($"EXEC P_GetEveryEmployeeBaseSalaryItem  '{user.CompanyId}','{UserName}','{Organization}','{SalaryType}','{CurrentUserId}'");
            var rrEntity = ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                foreach (var item in rrEntity.fields)
                {
                    cri = new Criteria();
                    cri.LoadChildren = emLoadChildren.Load;
                    con = cri.Conditions.New();
                    con.FieldName = "UserId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = CurrentUserId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "ModulCode";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = "EmpBaseSalary";
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    var ret = parser.Search<DataAuthorization>(cri);
                    if (ret.ResultFlag && ret.BusinessObjects.FirstOrDefault() != null && !string.IsNullOrEmpty(ret.BusinessObjects.FirstOrDefault().ModulCode))
                    {
                        foreach (var _item in ret.BusinessObjects.FirstOrDefault().DataButtonAuthorizations)
                        {
                            if (item.Name == _item.BtnName)
                            {
                                item.IsEdit = true;
                            }
                        }
                    }
                }
            }
            catch (Exception)
            {
            }
            return rrEntity;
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
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{Solution}','{YearMonth}',''");
            ReportResult rrt = ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
            foreach (Field item in rrt.fields)
            {
                if (item.Name == "工号" || item.Name == "员工" || item.Name == "部门" || item.Name == "部门名称" || item.Name == "记账公司" || item.Name == "公司" || item.Name == "私人记账" || item.Name == "记账人" || item.Name == "备注")
                {
                    item.issum = false;
                }
                else
                {
                    item.issum = true;
                }
            }
            return rrt;
        }

        /// <summary>
        /// 薪资计算(不带展示)
        /// 1、判断当前月份的考勤数据是否已审核
        /// 2、判断计件工资数据是否已审核
        /// </summary>
        /// <param name="CurrentUserId"></param>
        /// <param name="Solution"></param>
        /// <param name="YearMonth"></param>
        /// <returns></returns>
        public WebApiResponse SalaryCalculateNoShow(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var parser = new BusinessObjectParser();
            //计算薪资
            var resultDT = parser.ExecuteDataTable($"EXEC SP_SALARYCALCULATE '{user.CompanyId}','{Solution}','{YearMonth}'");
            if (resultDT.Columns[0].ColumnName == "ErrorNumber")
            {
                throw new Exception(resultDT.Rows[0]["ErrorMessage"].ToString());
            }
            if (resultDT == null || resultDT.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "计算薪资失败" };
            }
            return new WebApiResponse() { RecordCount = resultDT.Rows.Count, data = resultDT };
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
            var dt = parser.ExecuteDataTable($"EXEC SP_SALARYSHOW '{user.CompanyId}','{Solution}','{YearMonth}',''");
            ReportResult rrt = ReportViewerManager.ConvertToReportResult(dt, new MagicBox.Common.WebApi.WebApiRequest());
            foreach (Field item in rrt.fields)
            {
                if (item.Name == "工号" || item.Name == "员工" || item.Name == "部门" || item.Name == "部门名称" || item.Name == "记账公司" || item.Name == "公司" || item.Name == "私人记账" || item.Name == "记账人" || item.Name == "备注")
                {
                    item.issum = false;
                }
                else
                {
                    item.issum = true;
                }
            }
            return rrt;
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
        public WebApiResponse SalaryRecalculateNoShow(int CurrentUserId, string Solution, string YearMonth)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var parser = new BusinessObjectParser();
            //计算薪资
            var resultDT = parser.ExecuteDataTable($"EXEC [SP_SalaryRecalculate] '{user.CompanyId}','{Solution}','{YearMonth}'");
            if (resultDT.Columns[0].ColumnName == "ErrorNumber")
            {
                throw new Exception(resultDT.Rows[0]["ErrorMessage"].ToString());
            }
            if (resultDT == null || resultDT.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "重新计算薪酬失败" };
            }
            return new WebApiResponse() { RecordCount = resultDT.Rows.Count, data = resultDT };
        }

        /// <summary>
        /// 维护员工基本薪资
        /// </summary>
        /// <param name="list">修改数据列表</param>
        /// <param name="CurrentUserId">当前操作用户</param>
        /// <returns></returns>
        public WebApiResponse SaveEmpBaseSalarys(List<EmpBaseSalary> list, int CurrentUserId)
        {
            var user = UserManager.GetUser(CurrentUserId);
            var cri = new Criteria();
            var con = cri.Conditions.New();
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                decimal Amount = 0m;//循环公用
                EmployeeSalary empEntity = null;
                //Action1:删除、添加、更新
                foreach (var item in list)
                {
                    #region 根据名称查询出项目编码
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "Name";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = item.optName;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Activated";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = "Y";
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    var ret = parser.Search<SalaryBaseItem>(cri);
                    if (!ret.ResultFlag)
                    {
                        throw new Exception("异常:" + ret.ResultMessage.ToString());
                    }
                    var entity = ret.BusinessObjects.FirstOrDefault();
                    if (entity == null)
                    {
                        throw new Exception("第" + (item.pIndex + 1) + "行," + item.optName + "找不到对应的Code");
                    }
                    #endregion

                    #region 查询出EmployeeSalary
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "EmployeeId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = item.EmployeeId;
                    con.Relationship = Relationship.AND;
                    //con = cri.Conditions.New();
                    //con.FieldName = "SBICode";
                    //con.Operation = emOperateSymbol.EQUAL;
                    //con.ConditionValue = entity.Code;
                    var retEmp = parser.Search<EmployeeSalary>(cri);
                    if (!retEmp.ResultFlag)
                    {
                        throw new Exception("查询员工薪资项目异常:" + retEmp.ResultMessage.ToString());
                    }
                    var empEntityList = retEmp.BusinessObjects.ToList();
                    if (empEntityList != null && empEntityList.Count > 0)
                    {
                        empEntity = empEntityList.FindAll(c => c.SBICode == entity.Code).FirstOrDefault();
                    }
                    #endregion

                    //验证数值
                    try
                    {
                        Amount = Convert.ToDecimal(item.optValue);

                    }
                    catch (Exception)
                    {
                        throw new Exception("第" + (item.pIndex + 1) + "行," + item.optName + "填写内容错误，应为数值类型");
                    }

                    //如果修改后值为0，表中查无数据→继续循环
                    if (Amount <= 0 && empEntity == null)
                    {
                        continue;
                    }
                    //如果修改后的值为0，表中有该项数据→删除表中的这项数据
                    if (Amount <= 0 && empEntity != null)
                    {
                        empEntity.UIStatus = Enumerator.emUIStatus.Delete;
                        var retDelete = parser.Save<EmployeeSalary>(empEntity);
                        if (!retDelete.ResultFlag)
                        {
                            throw new Exception("删除数据异常:" + retDelete.ResultMessage.ToString() + ",发生位置[第" + (item.pIndex + 1) + "行," + item.optName + "单元格]");
                        }
                        continue;
                    }
                    //如果修改后的值大于0，表中查无数据→新增一条数据
                    if (Amount > 0 && empEntity == null)
                    {
                        #region 查询出最大编号
                        var maxNum = (empEntityList == null || empEntityList.Count <= 0) ? 1 : empEntityList.OrderByDescending(c => c.LineNum).FirstOrDefault().LineNum;
                        #endregion
                        var newEntity = new EmployeeSalary();
                        newEntity.Amount = Amount;
                        newEntity.EmployeeId = item.EmployeeId;
                        newEntity.LineNum = (maxNum + 1);
                        newEntity.VisibleOrder = (maxNum + 1);
                        newEntity.SBICode = entity.Code;
                        newEntity.UIStatus = Enumerator.emUIStatus.New;
                        var retSave = parser.Save<EmployeeSalary>(newEntity);
                        if (!retSave.ResultFlag)
                        {
                            throw new Exception("保存数据异常:" + retSave.ResultMessage.ToString() + ",发生位置[第" + (item.pIndex + 1) + "行," + item.optName + "单元格]");
                        }
                        continue;
                    }
                    //如果修改后的数据值大于0，表中查询有数据→更新该条数据
                    if (Amount > 0 && empEntity != null)
                    {
                        empEntity.UIStatus = Enumerator.emUIStatus.Modify;
                        empEntity.Amount = Amount;
                        var retUpdate = parser.Save<EmployeeSalary>(empEntity);
                        if (!retUpdate.ResultFlag)
                        {
                            throw new Exception("更新数据异常:" + retUpdate.ResultMessage.ToString() + ",发生位置[第" + (item.pIndex + 1) + "行," + item.optName + "单元格]");
                        }
                        //添加变动日志
                        #region 添加变动日志
                        try
                        {
                            cri = new Criteria();
                            con = cri.Conditions.New();
                            con.FieldName = "EmployeeId";
                            con.ConditionValue = item.EmployeeId;
                            con.Operation = emOperateSymbol.EQUAL;
                            cri.LoadChildren = emLoadChildren.Load;
                            var RetEmployeeEntity = parser.Search<Employee>(cri);
                            if (RetEmployeeEntity.ResultFlag)
                            {
                                var EmployeeEntity = RetEmployeeEntity.BusinessObjects.FirstOrDefault();
                                var EmployeeSalaryChangeLogEntity = new EmployeeSalaryChangeLog();
                                EmployeeSalaryChangeLogEntity.EmployeeId = item.EmployeeId;
                                EmployeeSalaryChangeLogEntity.LineNum = EmployeeEntity.EmployeeSalaryChangeLogs.Count() + 1;
                                EmployeeSalaryChangeLogEntity.VisibleOrder = EmployeeEntity.EmployeeSalaryChangeLogs.Count() + 1;
                                EmployeeSalaryChangeLogEntity.OldAmount = -1;
                                EmployeeSalaryChangeLogEntity.Amount = Amount;
                                EmployeeSalaryChangeLogEntity.ChangeDate = DateTime.Now;
                                EmployeeSalaryChangeLogEntity.SBICode = entity.Code;
                                EmployeeSalaryChangeLogEntity.UpdatorId = CurrentUserId;
                                EmployeeSalaryChangeLogEntity.UIStatus = Enumerator.emUIStatus.New;
                                EmployeeEntity.EmployeeSalaryChangeLogs.Add(EmployeeSalaryChangeLogEntity);
                                var retSaveEmployee = parser.Save<EmployeeSalaryChangeLog>(EmployeeSalaryChangeLogEntity);
                            }

                        }
                        catch (Exception)
                        {
                        }
                        #endregion

                        continue;
                    }
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception("异常:" + ex.Message.ToString()); ;
            }
            return new WebApiResponse() { RecordCount = list.Count, data = "保存成功" };
        }

        /// <summary>
        /// 获取备注明细
        /// </summary>
        /// <param name="SolutionId"></param>
        /// <param name="Year"></param>
        /// <param name="Month"></param>
        /// <param name="CompanyId"></param>
        /// <param name="InvCompanyId"></param>
        /// <param name="FieldCode"></param>
        /// <returns></returns>
        public WebApiResponse GetRemarkDetail(string SolutionId, string Year, string Month, string CompanyId, string InvCompanyId, string FieldCode, string SalaryType,string spliceID)
        {
            if (spliceID != "")
            {
                spliceID = spliceID.Substring(1, spliceID.Length-1);
            }
            string strSql = "exec P_GetRemarkDetails '" + SolutionId + "','" + Year + "','" + Month + "','" + CompanyId + "','" + InvCompanyId + "','" + FieldCode + "','" + SalaryType + "','"+ spliceID+"'";
            var parser = new BusinessObjectParser();
            var ret = parser.ExecuteDataTable(strSql);
            if (ret == null || ret.Rows.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "" };
            }
            var result = new
            {
                NormalRemark = ret.Rows[0][0].ToString(),
                PrivateRemark = ret.Rows[0][1].ToString()
            };
            return new WebApiResponse() { RecordCount = 1, data = result };
        }

        /// <summary>
        /// 获取挂账用户
        /// </summary>
        /// <param name="Userids"></param>
        /// <returns></returns>
        public WebApiResponse GetBelongToUserGroupArr(string Userids)
        {
            try
            {
                string strSql = "exec P_GetBelongToUserGroupArr '" + Userids + "'";
                var parser = new BusinessObjectParser();
                var tab = parser.ExecuteDataTable(strSql);
                if (tab == null || tab.Rows.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                var list = new List<BelongToUserEntity>();
                foreach (DataRow item in tab.Rows)
                {
                    BelongToUserEntity entity = new BelongToUserEntity();
                    if (string.IsNullOrEmpty(item["EmployeeId"].ToString()))
                    {
                        continue;
                    }
                    entity.EmployeeId = Convert.ToInt32(item["EmployeeId"].ToString());
                    entity.EmployeeName = item["EmployeeName"].ToString();
                    entity.OrganizationCode = item["OrganizationCode"].ToString();
                    entity.Name = item["Name"].ToString();
                    list.Add(entity);
                }
                return new WebApiResponse() { RecordCount = list.Count, data = list };
            }
            catch (Exception ex)
            {
                throw new Exception("异常:" + ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = 0, data = null };
        }


        public MemoryStream DownLoad(WebApiRequest request,int CurrentUserId)
        {
            try
            {
                var paramExtra = JsonConvert.DeserializeObject<RequestExtraEntity>(request.Parameter.ToString());
                var entity = JsonConvert.DeserializeObject<SalaryCalculate1>(request.Parameter.ToString());
                var user = UserManager.GetUser(CurrentUserId);
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Year";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.date.Substring(0, 4);
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Month";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.date.Substring(entity.date.Length - 2);

                var parser = new BusinessObjectParser();
                var result = parser.Search<ISalary>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                var salary = result.BusinessObjects.FirstOrDefault();
                if (salary == null) throw new Exception($"【{entity.date}】未生成薪资数据，请生成薪资数据");
                var dt = parser.ExecuteDataTable($"EXEC SP_SalaryShowByAccountingCompany '{user.CompanyId}','{entity.InvCompanyId}','{entity.SalaryType}','{entity.date}','{entity.keyvalue}','{CurrentUserId}'");
                #region 重新替换表头
                var nTable = new DataTable();
                /*第一步：创建表头*/
                foreach (var itemPCol in paramExtra.ExtraParamter)
                {
                    nTable.Columns.Add(new DataColumn() { ColumnName = itemPCol.Name });
                }
                foreach (DataRow item in dt.Rows)
                {
                    var nDatarow = nTable.NewRow();
                    foreach (DataColumn itemCol in dt.Columns)
                    {
                        foreach (var itemPCol in paramExtra.ExtraParamter)
                        {
                            if (itemCol.ColumnName == itemPCol.Code)
                            {
                                nDatarow[itemPCol.Name] = item[itemCol.ColumnName];
                            }
                        }
                    }
                    nTable.Rows.Add(nDatarow);
                }
                #endregion

                MemoryStream stream = stream = MagicBox.Common.Export.Excel.ExportToStream(nTable);
                return stream;
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
    }
    public class SalaryCalculate1 : UICriteria
    {
        public string solution { get; set; }
        public string date { get; set; }
        public string keyvalue { get; set; }
        public string InvCompanyId { get; set; }
        public string SalaryType { get; set; }
    }

    public class EmpBaseSalary
    {
        public int pIndex { get; set; }
        public int cIndex { get; set; }
        public string optName { get; set; }
        public string EmployeeId { get; set; }
        public string optValue { get; set; }
    }

    public class BelongToUserEntity
    {
        public int EmployeeId { get; set; }
        public string EmployeeName { get; set; }
        public string OrganizationCode { get; set; }
        public string Name { get; set; }
    }
}
