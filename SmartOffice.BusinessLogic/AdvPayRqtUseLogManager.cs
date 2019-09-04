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
    public class AdvPayRqtUseLogManager : DocumentData<AdvPayRqtUseLog>
    {
        public AdvPayRqtUseLogManager()
        {
            ApproveObjectEvent += AdvPayRqtUseLogManager_ApproveObjectEvent;
        }

        private void AdvPayRqtUseLogManager_ApproveObjectEvent(AdvPayRqtUseLog diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "AdvPayRqtUseLog";
                approveNote.BusinessObjectType = "AdvPayRqtUseLogViewModel";
                approveNote.BusienssObjectHtml = "Views/AdvPayRqtUseLog/AdvPayRqtUseLog.html";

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
        /// 按数据权限获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 添加单据
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<AdvPayRqtUseLog> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                if (EntityList.Count <= 0)
                {
                    throw new Exception("错误:没有要保存的数据");
                }
                if (string.IsNullOrEmpty(EntityList[0].BaseEntry.ToString()))
                {
                    throw new Exception("错误:数据异常,请查证后再次提交保存");
                }
                #region 申请单据信息
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = EntityList[0].BaseEntry;
                var retRequest = parser.Search<AdvancePayRequest>(cri);
                if (!retRequest.ResultFlag)
                {
                    throw new Exception("错误:" + retRequest.ResultMessage.ToString());
                }
                var RequestEntity = retRequest.BusinessObjects.FirstOrDefault();

                if (RequestEntity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    throw new Exception("主数据已被删除");
                }
                if (RequestEntity.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.No || RequestEntity.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Open || RequestEntity.FinalState != Enumerator.emFinalState.Finish)
                {
                    throw new Exception("主数据目前状态不允许填写消耗");
                }
                #endregion

                #region 财务单据信息
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "BaseEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = EntityList[0].BaseEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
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
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "IsInspectAgain";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                var _retCWRequestResult = parser.Search<AdvancePay>(cri);
                if (!_retCWRequestResult.ResultFlag)
                {
                    throw new Exception("错误:" + _retCWRequestResult.ResultMessage.ToString());
                }
                var _cwRequestEntity = _retCWRequestResult.BusinessObjects.FirstOrDefault();
                if (string.IsNullOrEmpty(_cwRequestEntity.DocEntry.ToString()))
                {
                    throw new Exception("错误:财务单据异常");
                }
                #endregion

                #region 申请单据明细
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = EntityList[0].BaseEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "LineNum";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = EntityList[0].BaseLineNum;

                var retLine = parser.Search<AdvancePayRequestLine>(cri);
                if (!retLine.ResultFlag)
                {
                    throw new Exception("错误:" + retLine.ResultMessage.ToString());
                }
                var RequestLineEntity = retLine.BusinessObjects.FirstOrDefault();
                if (RequestLineEntity.LineStatus == MagicBox.Core.Data.Enumerator.emLineStatus.Close)
                {
                    throw new Exception("单据已清");
                }
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount && RequestLineEntity.OpenTotalAmount <= 0)
                {
                    throw new Exception(RequestLineEntity.ItemName + "金额已用完");
                }
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount && RequestLineEntity.OpenTotalCount <= 0)
                {
                    throw new Exception(RequestLineEntity.ItemName + "数量已用完");
                }
                #endregion

                #region 财务单据明细
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = _cwRequestEntity.DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "LineNum";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = EntityList[0].BaseLineNum;

                var _retLine = parser.Search<AdvancePayLine>(cri);
                if (!_retLine.ResultFlag)
                {
                    throw new Exception("错误:" + _retLine.ResultMessage.ToString());
                }
                var _cwRequestLineEntity = _retLine.BusinessObjects.FirstOrDefault();
                if (_cwRequestLineEntity.LineStatus == MagicBox.Core.Data.Enumerator.emLineStatus.Close)
                {
                    throw new Exception("单据已清");
                }
                if (_cwRequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount && _cwRequestLineEntity.OpenTotalAmount <= 0)
                {
                    throw new Exception(_cwRequestLineEntity.ItemName + "金额已用完");
                }
                if (_cwRequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount && _cwRequestLineEntity.OpenTotalCount <= 0)
                {
                    throw new Exception(_cwRequestLineEntity.ItemName + "数量已用完");
                }
                #endregion

                //计算总金额
                decimal total = 0;
                foreach (var Entity in EntityList)
                {
                    if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount)
                    {
                        total += Entity.Amount;
                    }
                    if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount)
                    {
                        total += Entity.Count;
                    }
                }
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount && total > RequestLineEntity.OpenTotalAmount)
                {
                    throw new Exception("剩余可消耗金额不足");
                }
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount && total > RequestLineEntity.OpenTotalCount)
                {
                    throw new Exception("剩余可消耗数量不足");
                }
                parser.BeginTransaction();
                foreach (var Entity in EntityList)
                {
                    var result = parser.Save<IAdvPayRqtUseLog>(Entity);
                    if (!result.ResultFlag) throw new Exception(result.ResultMessage.ToString());
                }



                //更新line
                #region 申请单据明细更新line
                RequestLineEntity.UIStatus = Enumerator.emUIStatus.Modify;
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount)
                {
                    RequestLineEntity.OpenTotalAmount = RequestLineEntity.OpenTotalAmount - total;

                    if (RequestLineEntity.OpenTotalAmount == 0)
                    {
                        RequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                    }
                }
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount)
                {
                    RequestLineEntity.OpenTotalCount = RequestLineEntity.OpenTotalCount - total;
                    if (RequestLineEntity.OpenTotalCount == 0)
                    {
                        RequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                    }
                }
                var retModifyLine = parser.Save<AdvancePayRequestLine>(RequestLineEntity);
                if (!retModifyLine.ResultFlag)
                {
                    throw new Exception("错误:" + retModifyLine.ResultMessage.ToString());
                }
                #endregion

                #region 财务单据明细更新line
                _cwRequestLineEntity.UIStatus = Enumerator.emUIStatus.Modify;
                if (_cwRequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount)
                {
                    _cwRequestLineEntity.OpenTotalAmount = _cwRequestLineEntity.OpenTotalAmount - total;

                    if (_cwRequestLineEntity.OpenTotalAmount == 0)
                    {
                        _cwRequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                    }
                }
                if (_cwRequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount)
                {
                    _cwRequestLineEntity.OpenTotalCount = _cwRequestLineEntity.OpenTotalCount - total;
                    if (_cwRequestLineEntity.OpenTotalCount == 0)
                    {
                        _cwRequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Close;
                    }
                }
                var _retModifyLine = parser.Save<AdvancePayLine>(_cwRequestLineEntity);
                if (!_retModifyLine.ResultFlag)
                {
                    throw new Exception("错误:" + _retModifyLine.ResultMessage.ToString());
                }
                #endregion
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
        /// 审批阶段更改,审核人修改原始单据操作
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ManagerSave(AdvPayRqtUseLog entity, int currentUserId)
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
            var result = parser.Save<AdvPayRqtUseLog>(entity);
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
        public WebApiResponse Update(AdvPayRqtUseLog entity, int currentUserId)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.DocEntry;
                var resultSearch = parser.Search<IAdvPayRqtUseLog>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                try
                {
                    parser.BeginTransaction();
                    var oldEntity = resultSearch.BusinessObjects.FirstOrDefault();
                    oldEntity.Delete();
                    var resultSave = parser.Save<IAdvPayRqtUseLog>(oldEntity);
                    if (resultSave.ResultFlag == false) throw new Exception(resultSave.ResultMessage);
                    entity.UIStatus = Enumerator.emUIStatus.New;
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
        public WebApiResponse Delete(AdvPayRqtUseLog entity)
        {
            var parser = new BusinessObjectParser();
            try
            {
                if (string.IsNullOrEmpty(entity.BaseEntry.ToString()))
                {
                    throw new Exception("错误:数据异常,请查证后再次提交保存");
                }
                #region 申请单据信息
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseEntry;
                var retRequest = parser.Search<AdvancePayRequest>(cri);
                if (!retRequest.ResultFlag)
                {
                    throw new Exception("错误:" + retRequest.ResultMessage.ToString());
                }
                var RequestEntity = retRequest.BusinessObjects.FirstOrDefault();

                if (RequestEntity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    throw new Exception("主数据已被删除");
                }
                if (RequestEntity.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.No || RequestEntity.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Open || RequestEntity.FinalState != Enumerator.emFinalState.Finish)
                {
                    throw new Exception("主数据目前状态不允许填写消耗");
                }
                #endregion

                #region 财务单据信息
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "BaseEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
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
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "IsInspectAgain";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                var _retCWRequestResult = parser.Search<AdvancePay>(cri);
                if (!_retCWRequestResult.ResultFlag)
                {
                    throw new Exception("错误:" + _retCWRequestResult.ResultMessage.ToString());
                }
                var _cwRequestEntity = _retCWRequestResult.BusinessObjects.FirstOrDefault();
                if (string.IsNullOrEmpty(_cwRequestEntity.DocEntry.ToString()))
                {
                    throw new Exception("错误:财务单据异常");
                }
                #endregion

                #region 申请单据明细
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "LineNum";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseLineNum;

                var retLine = parser.Search<AdvancePayRequestLine>(cri);
                if (!retLine.ResultFlag)
                {
                    throw new Exception("错误:" + retLine.ResultMessage.ToString());
                }
                var RequestLineEntity = retLine.BusinessObjects.FirstOrDefault();
                #endregion

                #region 财务单据明细
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = _cwRequestEntity.DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "LineNum";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseLineNum;

                var _retLine = parser.Search<AdvancePayLine>(cri);
                if (!_retLine.ResultFlag)
                {
                    throw new Exception("错误:" + _retLine.ResultMessage.ToString());
                }
                var _cwRequestLineEntity = _retLine.BusinessObjects.FirstOrDefault();
                #endregion

                parser.BeginTransaction();

                var result = parser.Save<IAdvPayRqtUseLog>(entity);
                if (!result.ResultFlag) throw new Exception(result.ResultMessage.ToString());

                //更新line
                #region 申请单据明细更新line
                RequestLineEntity.UIStatus = Enumerator.emUIStatus.Modify;
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount)
                {
                    RequestLineEntity.OpenTotalAmount = RequestLineEntity.OpenTotalAmount + entity.Amount;

                    if (RequestLineEntity.OpenTotalAmount > 0)
                    {
                        RequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Open;
                    }
                }
                if (RequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount)
                {
                    RequestLineEntity.OpenTotalCount = RequestLineEntity.OpenTotalCount + entity.Count;
                    if (RequestLineEntity.OpenTotalCount > 0)
                    {
                        RequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Open;
                    }
                }
                var retModifyLine = parser.Save<AdvancePayRequestLine>(RequestLineEntity);
                if (!retModifyLine.ResultFlag)
                {
                    throw new Exception("错误:" + retModifyLine.ResultMessage.ToString());
                }
                #endregion

                #region 财务单据明细更新line
                _cwRequestLineEntity.UIStatus = Enumerator.emUIStatus.Modify;
                if (_cwRequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByAmount)
                {
                    _cwRequestLineEntity.OpenTotalAmount = _cwRequestLineEntity.OpenTotalAmount + entity.Amount;

                    if (_cwRequestLineEntity.OpenTotalAmount > 0)
                    {
                        _cwRequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Open;
                    }
                }
                if (_cwRequestLineEntity.DetailType == Enumerator.emAdvancePayDetailType.ByCount)
                {
                    _cwRequestLineEntity.OpenTotalCount = _cwRequestLineEntity.OpenTotalCount + entity.Count;
                    if (_cwRequestLineEntity.OpenTotalCount > 0)
                    {
                        _cwRequestLineEntity.LineStatus = MagicBox.Core.Data.Enumerator.emLineStatus.Open;
                    }
                }
                var _retModifyLine = parser.Save<AdvancePayLine>(_cwRequestLineEntity);
                if (!_retModifyLine.ResultFlag)
                {
                    throw new Exception("错误:" + _retModifyLine.ResultMessage.ToString());
                }
                #endregion
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }
    }
}
