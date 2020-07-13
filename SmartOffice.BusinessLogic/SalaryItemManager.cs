using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 工资项目
    /// </summary>
    public class SalaryItemManager : DocumentData<SalaryItem>
    {
        /// <summary>
        /// 给工资项目排序
        /// </summary>
        /// <param name="SolutionId"></param>
        /// <returns></returns>
        public WebApiResponse VisOrderSalaryItem(WebApiRequest request, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            Criteria cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId, parser);
            var temp = cri.Conditions.LastOrDefault();
            if (temp != null)
            {
                temp.Relationship = Relationship.AND;
            }
            var con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = user.CompanyId;
            con.Relationship = Relationship.AND;
            var sort = cri.Sorts.New();
            sort.FieldName = "VisOrder";
            sort.type = SortType.Ascending;
            var result = parser.Search<SalaryItem>(cri);
            if (result.BusinessObjects.Count > 0)
            {
                var resultn = result.BusinessObjects.ToList();
                var index = 0;
                parser.BeginTransaction();
                try
                {
                    foreach (var item in resultn)
                    {
                        index = index + 1;
                        item.VisibleOrder = index;
                        item.UIStatus = Enumerator.emUIStatus.Modify;
                        //if (item.Status == emBusinessObjectStatus.Original) continue;
                        var ret = parser.Save<ISalaryItem>(item);
                        if (!ret.ResultFlag)
                        {
                            throw new Exception("更新数据异常:" + ret.ResultMessage.ToString());
                        }
                    }
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    return new WebApiResponse() { RecordCount = resultn.Count, data = "排序成功" };
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw new Exception(ex.Message.ToString());
                }
            }
            return new WebApiResponse() { RecordCount = 1, data = "排序成功" };
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(SalaryItem entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            if (entity.UIStatus != Enumerator.emUIStatus.Delete)
            {
                var user = UserManager.GetUser(currentUserId, parser);
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "FieldCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.FieldCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "SolutionId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.SolutionId.ToString();
                if (entity.UIStatus == Enumerator.emUIStatus.Modify)
                {
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.NOT_EQUAL;
                    con.ConditionValue = entity.DocEntry;
                }
                var result = parser.SearchCounter<ISalaryItem>(cri);
                if (result > 0) throw new Exception($"【{entity.FieldCode}】项目代码在系统中已存在，请更换一个");
            }
            return base.Save(entity, currentUserId, parser);
        }


        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveList(List<SalaryItem> entityList, int currentUserId)
        {
            if (entityList == null || entityList.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = "集合为空" };
            }
            var parser = new BusinessObjectParser();
            try
            {
                #region 查询薪资方案
                var _cri = new Criteria();
                var _con = _cri.Conditions.New();
                _con.FieldName = "DocEntry";
                _con.Operation = emOperateSymbol.EQUAL;
                _con.ConditionValue = entityList[0].SolutionId;
                var retSolution = parser.Search<SalarySolution>(_cri);
                if (!retSolution.ResultFlag)
                {
                    throw new Exception("查询薪资方案错误," + retSolution.ResultMessage.ToString());
                }
                var solution = retSolution.BusinessObjects.FirstOrDefault();
                if (string.IsNullOrEmpty(solution.DocEntry.ToString()))
                {
                    throw new Exception("薪资方案为空");
                }
                #endregion
                foreach (var entity in entityList)
                {
                    if (entity.UIStatus != Enumerator.emUIStatus.Delete)
                    {
                        #region 保存前先验证
                        if (entity.SalaryItemType == Enumerator.emSalaryItemType.B)
                        {
                            var criSBI = new Criteria();
                            var conCBI = criSBI.Conditions.New();
                            conCBI.FieldName = "CompanyId";
                            conCBI.Operation = emOperateSymbol.EQUAL;
                            conCBI.ConditionValue = entity.CompanyId;
                            conCBI.Relationship = Relationship.AND;
                            conCBI = criSBI.Conditions.New();
                            conCBI.FieldName = "Code";
                            conCBI.Operation = emOperateSymbol.EQUAL;
                            conCBI.ConditionValue = entity.Value;
                            var retSBI = parser.Search<SalaryBaseItem>(criSBI);
                            if (!retSBI.ResultFlag)
                            {
                                throw new Exception("查询基本薪资项目错误," + retSBI.ResultMessage.ToString());
                            }
                            var entSBI = retSBI.BusinessObjects.FirstOrDefault();
                            if (entSBI == null || string.IsNullOrEmpty(entSBI.Code))
                            {
                                SalaryBaseItem SBI = new SalaryBaseItem();
                                SBI.UIStatus = Enumerator.emUIStatus.New;
                                SBI.CompanyId = entity.CompanyId;
                                SBI.Code = entity.CompanyId.ToString().Substring(0, 1) + DateTime.Now.ToString("yyyyMMddHHmmssfff");
                                SBI.SalaryType = solution.SalaryType;
                                SBI.Name = entity.FieldName;
                                SBI.CreatorId = entity.CreatorId;
                                SBI.CreateDate = DateTime.Now;
                                SBI.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                var retSave = parser.Save<SalaryBaseItem>(SBI);
                                if (!retSave.ResultFlag)
                                {
                                    throw new Exception("保存薪资基本项目失败," + retSave.ResultMessage.ToString());
                                }
                                entity.Value = SBI.Code;
                            }
                        }
                        #endregion
                        var user = UserManager.GetUser(currentUserId, parser);
                        var cri = new Criteria();
                        var con = cri.Conditions.New();
                        con.FieldName = "CompanyId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = user.CompanyId;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "FieldCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.FieldCode;
                        con.Relationship = Relationship.AND;
                        con = cri.Conditions.New();
                        con.FieldName = "SolutionId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.SolutionId.ToString();
                        if (entity.UIStatus == Enumerator.emUIStatus.Modify)
                        {
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.NOT_EQUAL;
                            con.ConditionValue = entity.DocEntry;
                        }
                        var result = parser.SearchCounter<ISalaryItem>(cri);
                        if (result > 0) throw new Exception($"【{entity.FieldCode}】项目代码在系统中已存在，请更换一个");
                    }
                    var ret = parser.Save(entity);
                    if (!ret.ResultFlag)
                    {
                        throw new Exception("错误:" + ret.ResultMessage.ToString());
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
            return new WebApiResponse() { RecordCount = entityList.Count, data = "保存薪资项目成功" };

        }
    }
}
