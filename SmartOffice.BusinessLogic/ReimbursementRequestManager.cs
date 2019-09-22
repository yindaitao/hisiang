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
using SmartOffice.BusinessLogic.Common;
using System.Text.RegularExpressions;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 报销申请单
    /// </summary>
    public class ReimbursementRequestManager : DocumentData<ReimbursementRequest>
    {
        public ReimbursementRequestManager()
        {
            ApproveObjectEvent += ReimbursementRequestManager_ApproveObjectEvent;
        }

        private void ReimbursementRequestManager_ApproveObjectEvent(ReimbursementRequest diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "ReimbursementRequest";
                approveNote.BusinessObjectType = "ReimbursementRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/ReimbursementRequest/ReimbursementRequest.html";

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
                        if (item == null || string.IsNullOrEmpty(item[0].ToString()))
                        {
                            continue;
                        }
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

                        //if (!new Regex(@"^([\+ \-]?(([1-9]\d*)|(0)))([.]\d{2})?$").IsMatch(item[1].ToString())&& !new Regex(@"^([\+ \-]?(([1-9]\d*)|(0)))([.]\d{1})?$").IsMatch(item[1].ToString()))//是浮点数//^([\+ \-]?(([1-9]\d*)|(0)))([.]\d{2})?$
                        //{
                        //    throw new Exception("第" + (i + 1) + "行，" + item[1] + "金额格式错误");
                        //}
                        try
                        {
                            item[1] = String.Format("{0:N2}", Convert.ToDecimal(item[1].ToString()).ToString());
                        }
                        catch (Exception)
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
        /// 根据当前用户获取数据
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
        /// 获取审批中的单据(一个单据当有一个审批人审批则进入审批中的状态)
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsIsApproving(WebApiRequest request, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri == null)
            {
                cri = new Criteria();
            }
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;
            var con2 = cri.Conditions.New();
            con2.FieldName = "ApproveStatus";
            con2.Operation = emOperateSymbol.EQUAL;
            con2.ConditionValue = "P";
            con2.Relationship = Relationship.AND;
            var con3 = cri.Conditions.New();
            con3.FieldName = "Canceled";
            con3.Operation = emOperateSymbol.EQUAL;
            con3.ConditionValue = "N";
            var con4 = cri.Conditions.New();
            con4.FieldName = "Approve";
            con4.Operation = emOperateSymbol.EQUAL;
            con4.ConditionValue = "Y";
            var results = parser.Search<ReimbursementRequest>(cri);
            if (!results.ResultFlag)
            {
                throw new Exception("错误:" + results.ResultMessage.ToString());
            }
            if (results.BusinessObjects.Count <= 0)
            {
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            var _cri = new Criteria();
            var _criCon = _cri.Conditions.New();
            _criCon.FieldName = "ApproveStatus";
            _criCon.Operation = emOperateSymbol.EQUAL;
            _criCon.ConditionValue = "A";
            _criCon.Relationship = Relationship.AND;
            int i = 0;
            foreach (var item in results.BusinessObjects.ToList())
            {
                if (i == 0)
                {
                    var _con = _cri.Conditions.New();
                    _con.FieldName = "BusinessOrderNo";
                    _con.Operation = emOperateSymbol.EQUAL;
                    _con.Relationship = Relationship.OR;
                    _con.ConditionValue = item.DocEntry;
                    _con.BracketOpenNum = 1;
                }
                else if (i == (results.BusinessObjects.Count - 1))
                {
                    var _con = _cri.Conditions.New();
                    _con.FieldName = "BusinessOrderNo";
                    _con.Operation = emOperateSymbol.EQUAL;
                    _con.ConditionValue = item.DocEntry;
                    _con.BracketCloseNum = 1;
                }
                else
                {
                    var _con = _cri.Conditions.New();
                    _con.FieldName = "BusinessOrderNo";
                    _con.Operation = emOperateSymbol.EQUAL;
                    _con.Relationship = Relationship.OR;
                    _con.ConditionValue = item.DocEntry;
                }
                i++;
            }
            var _results = parser.Search<MagicBox.Models.ApprovalNote>(_cri);
            if (!_results.ResultFlag)
            {
                throw new Exception("错误:" + _results.ResultMessage);
            }
            if (_results.BusinessObjects.Count <= 0)
            {
                return new WebApiResponse()
                {
                    RecordCount = 0,
                    data = null
                };
            }
            int j = 0;
            foreach (var item in _results.BusinessObjects.ToList())
            {
                if (j == 0)
                {
                    var con7 = cri.Conditions.New();
                    con7.FieldName = "DocEntry";
                    con7.Operation = emOperateSymbol.EQUAL;
                    con7.Relationship = Relationship.OR;
                    con7.ConditionValue = item.BusinessOrderNo;
                    con7.BracketOpenNum = 1;
                }
                else if (j == (_results.BusinessObjects.Count - 1))
                {
                    var con5 = cri.Conditions.New();
                    con5.FieldName = "DocEntry";
                    con5.Operation = emOperateSymbol.EQUAL;
                    con5.ConditionValue = item.BusinessOrderNo;
                    con5.BracketCloseNum = 1;
                }
                else
                {
                    var con6 = cri.Conditions.New();
                    con6.FieldName = "DocEntry";
                    con6.Operation = emOperateSymbol.EQUAL;
                    con6.Relationship = Relationship.OR;
                    con6.ConditionValue = item.BusinessOrderNo;
                }
            }
            var __result = parser.Search<ReimbursementRequest>(cri);
            if (!__result.ResultFlag)
            {
                throw new Exception("错误2:" + __result.ResultMessage);
            }

            return new WebApiResponse()
            {
                RecordCount = __result.BusinessObjects.Count,
                data = __result.BusinessObjects
            };
        }

        /// <summary>
        /// 添加单据
        /// 进审批流
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(ReimbursementRequest entity, int currentUserId)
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
        public WebApiResponse ManagerSave(ReimbursementRequest entity, int currentUserId)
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
            var result = parser.Save<ReimbursementRequest>(entity);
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
        public WebApiResponse Update(ReimbursementRequest entity, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var resultSearch = parser.Search<IReimbursementRequest>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                try
                {
                    parser.BeginTransaction();
                    var oldEntity = resultSearch.BusinessObjects.FirstOrDefault();
                    oldEntity.Delete();
                    var resultSave = parser.Save<IReimbursementRequest>(oldEntity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    entity.UIStatus = Enumerator.emUIStatus.New;
                    foreach (var item in entity.ReimbursementRequestLines)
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
        public WebApiResponse Delete(ReimbursementRequest entity)
        {
            if (entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                throw new Exception("申请单已进入审批流程，不允许删除！");
            }
            entity.Delete();
            var parser = new BusinessObjectParser();
            var result = parser.Save<IReimbursementRequest>(entity);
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
    }
}
