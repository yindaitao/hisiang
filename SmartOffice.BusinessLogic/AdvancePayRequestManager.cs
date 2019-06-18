using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.BusinessLogic.Common;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class AdvancePayRequestManager : DocumentData<AdvancePayRequest>
    {
        public AdvancePayRequestManager()
        {
            ApproveObjectEvent += AdvancePayRequestManager_ApproveObjectEvent;
        }

        private void AdvancePayRequestManager_ApproveObjectEvent(AdvancePayRequest diEntity, MagicBox.Models.IApprovalNote approveNote)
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
        public new WebApiResponse Save(AdvancePayRequest entity, int currentUserId)
        {
            var result = base.Save(entity, currentUserId);
            if (result.RecordCount == 1 && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
            {
                //原来推送
            }
            return result;
        }

        /// <summary>
        /// 审批阶段更改,审核人修改原始单据操作
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public new WebApiResponse ManagerSave(AdvancePayRequest entity, int currentUserId)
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
            if (result.ResultFlag)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            var lstMain = result.BusinessObjects.ToList();
            if (lstMain == null || lstMain.Count <= 0)
            {
                return new WebApiResponse() { RecordCount = 0, data = null };
            }
            List<AdvancePayRequestLine> lstapLines = new List<AdvancePayRequestLine>();
            foreach (var item in lstMain)
            {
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


                    }
                    if (item.AdvanceUseLimit == "SomePeople")
                    {

                    }
                }
            }
            var _cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            return new WebApiResponse() { RecordCount = 0, data = null };
        }
    }
}
