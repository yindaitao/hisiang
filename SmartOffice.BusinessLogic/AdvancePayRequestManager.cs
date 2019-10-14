using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.BusinessLogic.Common;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Diagnostics;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 消耗申请管理
    /// </summary>
    public class AdvancePayRequestManager : DocumentData<AdvancePayRequest>
    {
        public AdvancePayRequestManager()
        {
            ApproveObjectEvent += AdvancePayRequestManager_ApproveObjectEvent;
        }

        private void AdvancePayRequestManager_ApproveObjectEvent(AdvancePayRequest diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "AdvancePayRequest";
                approveNote.BusinessObjectType = "AdvancePayRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/AdvancePayRequest/AdvancePayRequest.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        public IList<IV_CheckUserInfoForDividing> GetFullUserInfo(string fullfilename)
        {
            int IsOk = 1;//导入状态

            string IsXls = System.IO.Path.GetExtension(fullfilename).ToString().ToLower();//System.IO.Path.GetExtension获得文件的扩展名
            if (IsXls != ".xls" && IsXls != ".xlsx")
            {
                IsOk = 0;
            }
            else
            {
                try
                {
                    IList<IV_CheckUserInfoForDividing> list = new List<IV_CheckUserInfoForDividing>();
                    DataTable dt = ImportExcel.ExcelToDataTable("Sheet1", fullfilename);
                    var Cri = new Criteria();
                    var con = Cri.Conditions.New();
                    var parser = new BusinessObjectParser();
                    int i = 0;
                    foreach (DataRow item in dt.Rows)
                    {
                        con.FieldName = "UserName";
                        con.ConditionValue = item[0].ToString();
                        con.Operation = emOperateSymbol.EQUAL;
                        var result = parser.Search<V_CheckUserInfoForDividing>(Cri);
                        if (!result.ResultFlag)
                        {
                            throw new Exception("错误:" + result.ResultMessage);
                        }

                        if (result.BusinessObjects.Count <= 0)
                        {
                            throw new Exception("第" + (i + 1) + "行，" + item[0] + "查无此人信息,请核对后重试");
                        }
                        Regex x = new Regex(@"^-?\d+\.\d+$", RegexOptions.IgnoreCase | RegexOptions.Compiled);

                        if (!new Regex(@"^([\+ \-]?(([1-9]\d*)|(0)))([.]\d{2})?$").IsMatch(item[1].ToString()))//是浮点数
                        {
                            throw new Exception("第" + (i + 1) + "行，" + item[1] + "金额格式错误");
                        }
                        list.Add(new V_CheckUserInfoForDividing()
                        {
                            companycode = result.BusinessObjects.FirstOrDefault().companycode,
                            companyname = result.BusinessObjects.FirstOrDefault().companyname,
                            OrganizationCode = result.BusinessObjects.FirstOrDefault().OrganizationCode,
                            Name = result.BusinessObjects.FirstOrDefault().Name,
                            UserId = result.BusinessObjects.FirstOrDefault().UserId,
                            UserName = result.BusinessObjects.FirstOrDefault().UserName,
                            count = Convert.ToInt32(item[2].ToString()).ToString(),
                            dtime = result.BusinessObjects.FirstOrDefault().dtime,
                            Amount = Convert.ToDecimal(item[1].ToString())
                        });
                        i++;
                    }
                    return list;
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message);
                }
            }
            return null;
        }

        /// <summary>
        /// 根据当前用户获取数据列表
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            //超级管理员
            if (currentUserId != 1)
            {
                var con = cri.Conditions.New();
                con.FieldName = "CreatorId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = currentUserId;
                con.Relationship = Relationship.AND;
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(AdvancePayRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 审批阶段更改,审核人修改原始单据操作
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ManagerSave(AdvancePayRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            #region 判断业务单据是否有创建人和更新人
            if ((entity is ISimple) == false)
            {
                if ((entity as IFields).CreatorId == 0)
                {
                    throw new Exception("此单据没有创建人，请检查数据，重新提交。");
                }
                if ((entity as IBusinessObjectStatus).Status != emBusinessObjectStatus.New)
                {
                    if ((entity as IFields).UpdatorId == 0)
                    {
                        throw new Exception("此单据没有更新人，请检查数据，重新提交。");
                    }
                }
            }
            #endregion
            entity.UpdatorId = currentUserId;
            entity.UpdateDate = DateTime.Now;
            var result = parser.Save<AdvancePayRequest>(entity);
            if (!result.ResultFlag) { throw new Exception("失败:" + result.ResultMessage); }
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

        /// <summary>
        /// 更新申请单
        ///     1、先把源单据删除
        ///     2、再进行保存
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse Update(AdvancePayRequest entity, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var resultSearch = parser.Search<IAdvancePayRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                try
                {
                    parser.BeginTransaction();
                    var oldEntity = resultSearch.BusinessObjects.FirstOrDefault();
                    oldEntity.Delete();
                    var resultSave = parser.Save<IAdvancePayRequest>(oldEntity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    foreach (var item in entity.AdvancePayRequestLines)
                        item.UIStatus = Enumerator.emUIStatus.New;


                    var result = Save(entity, currentUserId);

                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw ex;
                }

                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = entity
                };
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        public WebApiResponse Delete(AdvancePayRequest entity)
        {
            if (entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                throw new Exception("申请单已进入审批流程，不允许删除！");
            }
            entity.Delete();
            var parser = new BusinessObjectParser();
            var result = parser.Save<IAdvancePayRequest>(entity);
            if (result.ResultFlag == false)
            {
                throw new Exception(result.ResultMessage);
            }
            return new WebApiResponse
            {
                RecordCount = 1,
                data = "successfully"
            };
        }

        /// <summary>
        /// 查询有权消耗的公用资源
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetAdvancePayRequestLines(WebApiRequest request, int currentUserId)
        {
            try
            {
                Stopwatch watch = CommonHelper.TimerStart();
                var parser = new BusinessObjectParser();
                //主表初筛
                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.Load;
                var con = cri.Conditions.New();
                con.FieldName = "Canceled";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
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
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "FinalState";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "F";
                var result = parser.Search<AdvancePayRequest>(cri);
                if (!result.ResultFlag)
                {
                    throw new Exception("错误:" + result.ResultMessage.ToString());
                }
                var lstMain = result.BusinessObjects.ToList();
                if (lstMain == null || lstMain.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                List<AdvancePayRequestLine> lstapLines = new List<AdvancePayRequestLine>();
                foreach (var item in lstMain)
                {
                    switch (item.CreatorId == currentUserId)
                    {
                        case true:
                            #region 当前用户添加
                            foreach (var itemAPP in item.AdvancePayRequestLines)
                            {
                                lstapLines.Add(itemAPP);
                            }
                            #endregion
                            break;
                        case false:
                            #region 非当前用户添加
                            if (item.AdvanceUseLimit == "Common")
                            {
                                foreach (var itemAPP in item.AdvancePayRequestLines)
                                {
                                    lstapLines.Add(itemAPP);
                                }
                            }
                            else
                            {
                                //验证当前账号是否有权消耗
                                if (item.AdvanceUseLimit == "SomeOrganization")
                                {
                                    //所有子部门及部门下所有用户
                                    cri = new Criteria();
                                    con = cri.Conditions.New();
                                    bool belongOrg = false; DataTable _tab = null;
                                    foreach (var itemOrger in item.AdvancePayRequestOriginators)
                                    {
                                        _tab = MagicBox.BusinessLogic.Common.GetOrganizationUserByOrgCode(itemOrger.OrganizationCode);
                                        if (_tab == null)
                                        {
                                            break;
                                        }
                                        if (_tab.Rows.Count <= 0)
                                        {
                                            break;
                                        }
                                        var findThisItem = _tab.AsEnumerable().Where(c => c.Field<int>("UserId") == currentUserId).Count() > 0;
                                        if (findThisItem)
                                        {
                                            belongOrg = true; break;
                                        }
                                    }
                                    if (belongOrg)
                                    {
                                        foreach (var itemAPP in item.AdvancePayRequestLines)
                                        {
                                            lstapLines.Add(itemAPP);
                                        }
                                    }
                                }
                                if (item.AdvanceUseLimit == "SomePeople")
                                {
                                    var findThisItem = item.AdvancePayRequestOriginators.Where(c => c.UserId == currentUserId).Count() > 0;
                                    if (findThisItem)
                                    {
                                        foreach (var itemAPP in item.AdvancePayRequestLines)
                                        {
                                            lstapLines.Add(itemAPP);
                                        }
                                    }
                                }
                            }
                            #endregion
                            break;
                        default:
                            break;
                    }
                }
                if (lstapLines.Count <= 0)
                {
                    throw new Exception("查无数据信息");
                }
                var _cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                if (_cri == null)
                {
                    _cri = new Criteria();
                }
                if (_cri.Conditions.Count > 0)
                {
                    _cri.Conditions[_cri.Conditions.Count - 1].Relationship = Relationship.AND;
                }
                int i = 0;
                foreach (var itemOld in lstapLines)
                {
                    if (lstapLines.Count == 1)
                    {
                        con = _cri.Conditions.New();
                        con.FieldName = "DocEntry";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.BracketOpenNum = 1;
                        con.ConditionValue = itemOld.DocEntry;
                        con.Relationship = Relationship.AND;
                        con = _cri.Conditions.New();
                        con.Operation = emOperateSymbol.EQUAL;
                        con.BracketCloseNum = 1;
                        con.FieldName = "LineNum";
                        con.ConditionValue = itemOld.LineNum;
                        break;
                    }
                    else
                    {
                        if (i == 0)
                        {
                            con = _cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.BracketOpenNum = 2;
                            con.ConditionValue = itemOld.DocEntry;
                            con.Relationship = Relationship.AND;
                            con = _cri.Conditions.New();
                            con.Operation = emOperateSymbol.EQUAL;
                            con.BracketCloseNum = 1;
                            con.FieldName = "LineNum";
                            con.ConditionValue = itemOld.LineNum;
                            con.Relationship = Relationship.OR;
                        }
                        else if (i == (lstapLines.Count - 1))
                        {
                            con = _cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.BracketOpenNum = 1;
                            con.ConditionValue = itemOld.DocEntry;
                            con.Relationship = Relationship.AND;
                            con = _cri.Conditions.New();
                            con.Operation = emOperateSymbol.EQUAL;
                            con.BracketCloseNum = 2;
                            con.FieldName = "LineNum";
                            con.ConditionValue = itemOld.LineNum;
                        }
                        else
                        {
                            con = _cri.Conditions.New();
                            con.FieldName = "DocEntry";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.BracketOpenNum = 1;
                            con.ConditionValue = itemOld.DocEntry;
                            con.Relationship = Relationship.AND;
                            con = _cri.Conditions.New();
                            con.Operation = emOperateSymbol.EQUAL;
                            con.BracketCloseNum = 1;
                            con.FieldName = "LineNum";
                            con.ConditionValue = itemOld.LineNum;
                            con.Relationship = Relationship.OR;
                        }
                    }
                    i++;
                }
                _cri.PageIndex = request.pageIndex;
                _cri.RowsPerPage = request.rowsPerPage;

                var _result = parser.Search<IAdvancePayRequestLine>(_cri);
                if (!_result.ResultFlag)
                {
                    throw new Exception("错误:" + _result.ResultMessage.ToString());
                }
                var _totalCount = parser.SearchCounter<IAdvancePayRequestLine>(_cri);
                var JsonData = new
                {
                    total = _totalCount,
                    page = request.pageIndex,
                    records = _result.BusinessObjects.ToList().Count,
                    costtime = CommonHelper.TimerEnd(watch),
                    rows = _result.BusinessObjects.ToList(),
                };
                return new WebApiResponse() { RecordCount = _totalCount, data = JsonData };
            }
            catch (Exception exx)
            {
                throw new Exception("异常:" + exx.Message.ToString());
            }
        }
    }
}
