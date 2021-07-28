
using MagicBox.Common.WebApi;
using MagicBox.Core;
using Newtonsoft.Json;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Models;
using MagicBox.BusinessLogic;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 薪资计算方案状态视图
    /// </summary>
    public class SalaryComputeViewManager : BusinessObjectSearch<SalaryComputeView>
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var parser = new BusinessObjectParser(); WebApiResponse response;
            try
            {
                var user = UserManager.GetUser(currentUserId);
                var emp = EmployeeManager.GetEmployee(currentUserId);
                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.Load;
                var ccri = cri.ChildCriterias.New();
                ccri.BusinessObjectSearchType = emChildBusinessObjectSearchType.Search;
                ccri.BusinessObjectTypeName = "SalaryAuthorLine";
                var ccon = ccri.Conditions.New();
                ccon.FieldName = "UserId";
                ccon.Operation = emOperateSymbol.EQUAL;
                ccon.ConditionValue = user.UserId;

                var ret = parser.Search<SalarySolution>(cri);
                if (!ret.ResultFlag)
                {
                    throw new Exception("异常:" + ret.ResultMessage.ToString());
                }
                var list = ret.BusinessObjects.ToList();

                if (list == null || list.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }

                cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                con.Relationship = Relationship.AND;
                var i = 0;
                foreach (var item in list)
                {
                    if (list.Count == 1)
                    {
                        con = cri.Conditions.New();
                        con.FieldName = "DocEntry";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = item.DocEntry;
                    }
                    if (list.Count == 2)
                    {
                        if (i == 0)
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.OR;
                            con.BracketOpenNum = 1;
                        }
                        if (i == 1)
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.BracketCloseNum = 1;
                        }
                    }
                    if (list.Count > 2)
                    {
                        if (i == 0)
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.OR;
                            con.BracketOpenNum = 1;
                        }
                        else if (i == list.Count - 1)
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.BracketCloseNum = 1;
                        }
                        else
                        {
                            con = cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = item.DocEntry;
                            con.Relationship = Relationship.OR;
                        }
                    }
                    i++;
                }

                var ret1 = parser.Search<SalaryComputeView>(cri);
                if (!ret1.ResultFlag)
                {
                    throw new Exception("异常:" + ret1.ResultMessage.ToString());
                }

                var _list = ret1.BusinessObjects.ToList();
                if (_list == null || _list.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                /*解析参数*/
                var _cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                var SelectYear = ""; var SelectMonth = "";
                foreach (var item in _cri.Conditions)
                {
                    if (item.FieldName == "Year")
                    {
                        SelectYear = item.ConditionValue.ToString();
                    }
                    if (item.FieldName == "Month")
                    {
                        SelectMonth = item.ConditionValue.ToString();
                    }
                }


                foreach (var item in _list)
                {
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Year";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = SelectYear;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "Month";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = SelectMonth;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "SolutionId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = item.DocEntry;
                    var ret2 = parser.Search<SalaryStatus>(cri);

                    if (!ret2.ResultFlag)
                    {
                        item.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        item.ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;
                        item.ApproveComments = "";
                        item.IsMake = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        item.Year = SelectYear;
                        item.Month = SelectMonth;
                    }
                    //if (ret2.BusinessObjects.Count > 1)
                    //{
                    //    var listline = ret2.BusinessObjects.ToList();
                    //    foreach (var itemline in listline)//查询到多条进行循环赋值，如果有一条是审批中则跳出
                    //    {
                    //        if (itemline.ApproveStatus.ToString() == "P")
                    //        {
                    //            item.Approve = itemline.Approve;
                    //            item.ApproveStatus = itemline.ApproveStatus;
                    //            item.ApproveComments = itemline.ApproveComments;
                    //            item.IsMake = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    //            item.STRemarks = itemline.Remarks;
                    //            item.Year = SelectYear;
                    //            item.Month = SelectMonth;
                    //            break;
                    //        }
                    //        else
                    //        {
                    //            item.Approve = itemline.Approve;
                    //            item.ApproveStatus = itemline.ApproveStatus;
                    //            item.ApproveComments = itemline.ApproveComments;
                    //            item.IsMake = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    //            item.STRemarks = itemline.Remarks;
                    //            item.Year = SelectYear;
                    //            item.Month = SelectMonth;
                    //        }
                    //    }
                    //}
                    //else
                    //{
                    var stEntity = ret2.BusinessObjects.FirstOrDefault();
                    if (stEntity == null || string.IsNullOrEmpty(stEntity.DocEntry.ToString()))
                    {
                        item.Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        item.ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;
                        item.ApproveComments = "";
                        item.IsMake = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                        item.Year = SelectYear;
                        item.Month = SelectMonth;
                    }
                    else
                    {
                        item.Approve = stEntity.Approve;
                        item.ApproveStatus = stEntity.ApproveStatus;
                        item.ApproveComments = stEntity.ApproveComments;
                        item.IsMake = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        item.STRemarks = stEntity.Remarks;
                        item.Year = SelectYear;
                        item.Month = SelectMonth;
                    }
                    //}
                }
                response = new WebApiResponse() { RecordCount = _list.Count, data = _list };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
            return response;
        }

    }

}
