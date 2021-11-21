using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using SmartOffice.Models;
using System;
using System.Linq;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 请假
    /// </summary>
    public class LeaveManager : DocumentData<Leave>
    {
        public LeaveManager()
        {
            ApproveObjectEvent += LeaveManager_ApproveObjectEvent;
        }

        private void LeaveManager_ApproveObjectEvent(Leave entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Leave";
                flowEntity.BusinessObjectType = "LeaveViewModel";
                flowEntity.BusienssObjectHtml = "Views/Leave/Leave.html";

                var LeaveHoursText = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emLeaveDate), entity.LeaveHoursText);

                var content = $@"请假申请
                                 申请人员：{entity.Creator}
                                 单据编号：{entity.DocEntry}
                                 请假类型：{entity.HolidayTypeName}
                                 开始时间：{entity.BeginDate.ToString("yyyy-MM-dd HH:mm:ss")} 
                                 结束时间：{entity.EndDate.ToString("yyyy-MM-dd HH:mm:ss")}
                                 请假时长：{entity.LeaveHours}{LeaveHoursText}
                                 请假事由：{entity.Cause}
                                 ";
                flowEntity.RequestContent = content;
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Leave entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            parser.BeginTransaction();
            try
            {
                if (entity.BeginDate > entity.EndDate)
                {
                    throw new Exception("开始时间不能大于结束时间，请检查");
                }
                #region 验证(作废不去验证)
                if ((entity.UIStatus == Enumerator.emUIStatus.Modify || entity.UIStatus == Enumerator.emUIStatus.New) && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                {
                    try
                    {
                        var user = UserManager.GetUser(currentUserId);
                        string strSql = "exec P_ValidateLeaveBeforeSave '" + entity.BeginDate + "','" + entity.EndDate + "','" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emLeaveDate>(entity.LeaveHoursText) + "'," + entity.LeaveHours + "," + currentUserId + ",'" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emYesOrNo>(entity.IsChangeShifts) + "','" + entity.HolidayType + "','" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emYesOrNo>(entity.Approve) + "','" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emApproveStatus>((entity.ApproveStatus is null) ? MagicBox.Core.Data.Enumerator.emApproveStatus.Pending : entity.ApproveStatus.Value) + "','" + user.CompanyId + "','" + entity.Attachment + "'";
                        var tab = parser.ExecuteDataTable(strSql);
                        if (tab == null || tab.Rows.Count <= 0)
                        {
                            throw new Exception("验证失败,请联系管理员");
                        }
                        if (tab.Rows[0]["Status"].ToString() == "N")
                        {
                            throw new Exception(tab.Rows[0]["ErrMsg"].ToString());
                        }
                    }
                    catch (Exception ex)
                    {
                        throw new Exception(ex.Message.ToString());
                    }

                }
                #endregion

                #region HR 首次作废需要回滚剩余假期带薪假期数量
                if (entity.UIStatus == Enumerator.emUIStatus.Modify && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && entity.ISHRCancel == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && entity.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Approved)
                {
                    //查询请假类型是否带薪
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "Code";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.HolidayType;
                    var retHT = parser.Search<IHolidayType>(cri);
                    if (!retHT.ResultFlag)
                    {
                        throw new Exception("查询假期类型异常," + retHT.ResultMessage.ToString());
                    }
                    if (retHT.BusinessObjects == null || retHT.BusinessObjects[0] == null || retHT.BusinessObjects.Count <= 0)
                    {
                        throw new Exception("查不到可用的假期类型");
                    }
                    var __EntityHT = retHT.BusinessObjects[0];
                    if (__EntityHT.isSalary == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                    {
                        cri = new Criteria();
                        con = cri.Conditions.New();
                        con.FieldName = "DocEntry";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = entity.DocEntry;
                        var ret = parser.Search<Leave>(cri);
                        if (!ret.ResultFlag)
                        {
                            throw new Exception("查询原始单据异常," + ret.ResultMessage.ToString());
                        }
                        if (ret.BusinessObjects == null || ret.BusinessObjects[0] == null || ret.BusinessObjects.Count <= 0)
                        {
                            throw new Exception("查不到该条请假单据");
                        }
                        var __Entity = ret.BusinessObjects[0];
                        if (__Entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No && __Entity.ISHRCancel == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                        {
                            #region 系统初始化表
                            var initCri = new Criteria();
                            var initCon = initCri.Conditions.New();
                            initCon.FieldName = "CompanyId";
                            initCon.Operation = emOperateSymbol.EQUAL;
                            initCon.ConditionValue = entity.CompanyId;
                            initCon.Relationship = Relationship.AND;
                            initCon = initCri.Conditions.New();
                            initCon.FieldName = "Activated";
                            initCon.Operation = emOperateSymbol.EQUAL;
                            initCon.ConditionValue = "Y";
                            var retInit = parser.Search<IInitialize>(initCri);
                            if (!retInit.ResultFlag)
                            {
                                throw new Exception("查询系统初始化表异常，" + retInit.ResultMessage.ToString());
                            }
                            var init = retInit.BusinessObjects.Where(key => key.InitKey == "Day").FirstOrDefault();
                            if (init == null)
                            {
                                throw new Exception("初始表中每天工作时长数据异常");
                            }
                            #endregion
                            var day = Convert.ToDecimal(init.InitValue);
                            #region 累加假期剩余量,先查询，更新数据再保存
                            cri = new Criteria();
                            con = cri.Conditions.New();
                            con.FieldName = "UserId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = entity.CreatorId;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "Year";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = DateTime.Now.Year.ToString();
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "HolidayType";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = entity.HolidayType;
                            con.Relationship = Relationship.AND;
                            con = cri.Conditions.New();
                            con.FieldName = "CompanyId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = entity.CompanyId;
                            var retRSHT = parser.Search<RemainSalaryHolidayLog>(cri);
                            if (!retRSHT.ResultFlag)
                            {
                                throw new Exception("查询剩余假期数量异常," + retRSHT.ResultMessage.ToString());
                            }
                            if (retRSHT.BusinessObjects == null || retRSHT.BusinessObjects[0] == null || retRSHT.BusinessObjects.Count <= 0)
                            {
                                throw new Exception("查询不到[" + entity.Creator + "]" + entity.HolidayTypeName + "的剩余假期");
                            }
                            var __RSHTEntity = retRSHT.BusinessObjects[0];

                            if (__RSHTEntity.UnitText == Enumerator.emUnitText.Day && entity.LeaveHoursText == Enumerator.emLeaveDate.Day)
                            {
                                __RSHTEntity.RemainNum = __RSHTEntity.RemainNum + entity.LeaveHours;
                            }
                            if (__RSHTEntity.UnitText == Enumerator.emUnitText.Hour && entity.LeaveHoursText == Enumerator.emLeaveDate.Hour)
                            {
                                __RSHTEntity.RemainNum = __RSHTEntity.RemainNum + entity.LeaveHours;
                            }
                            if (__RSHTEntity.UnitText == Enumerator.emUnitText.Hour && entity.LeaveHoursText == Enumerator.emLeaveDate.Day)
                            {
                                __RSHTEntity.RemainNum = __RSHTEntity.RemainNum + entity.LeaveHours * day;
                            }
                            if (__RSHTEntity.UnitText == Enumerator.emUnitText.Day && entity.LeaveHoursText == Enumerator.emLeaveDate.Hour)
                            {
                                __RSHTEntity.RemainNum = __RSHTEntity.RemainNum + entity.LeaveHours / day;
                            }
                            __RSHTEntity.UIStatus = Enumerator.emUIStatus.Modify;
                            var retInfoRSHT = parser.Save<RemainSalaryHolidayLog>(__RSHTEntity);
                            if (!retInfoRSHT.ResultFlag)
                            {
                                throw new Exception("回滚假期剩余量失败," + retInfoRSHT.ResultMessage.ToString());
                            }
                            #endregion
                        }
                    }
                    //查询数据原来的状态


                }
                #endregion

                #region HR作废需要更新审批记录表的状态
                if (entity.UIStatus == Enumerator.emUIStatus.Modify && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && entity.ISHRCancel == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    //查询审批记录
                    var cri = new Criteria();
                    var con = cri.Conditions.New();
                    con.FieldName = "BusinessOrderNo";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.DocEntry;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "BusinessType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = entity.ObjectType;
                    var result = parser.Search<ApprovalNote>(cri);
                    if (!result.ResultFlag)
                    {
                        throw new Exception("没有找到审批记录," + result.ResultMessage.ToString());
                    }
                    var __EntityApprove = result.BusinessObjects[0];
                    result.BusinessObjects[0].Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    var retInfo = parser.Save<ApprovalNote>(__EntityApprove);
                    if (!retInfo.ResultFlag)
                    {
                        throw new Exception("审批记录更新失败," + retInfo.ResultMessage.ToString());
                    }
                }
                #endregion
                //保存及审批处理
                SaveInApprove(parser, entity, currentUserId);

                //提交事务
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse()
                {
                    RecordCount = 1,
                    data = entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw new Exception(ex.Message.ToString());
            }
        }

        /// <summary>
        /// 保存前验证
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ValidateBeforeSave(Leave Entity, int currentUserId)
        {
            if (string.IsNullOrEmpty(Entity.BeginDate.ToString()))
            {
                throw new Exception("开始时间不允许为NUll");
            }
            if (string.IsNullOrEmpty(Entity.EndDate.ToString()))
            {
                throw new Exception("结束时间不允许为NUll");
            }
            var User = UserManager.GetUser(currentUserId);
            string strSql = "exec P_ValidateSaveData 'A','" + Convert.ToDateTime(Entity.BeginDate.ToString("yyyy-MM-dd HH:mm:ss")) + "','" + Convert.ToDateTime(Entity.EndDate.ToString("yyyy-MM-dd HH:mm:ss")) + "'," + currentUserId + ",'" + User.CompanyId + "'";
            var psrser = new BusinessObjectParser();
            var Tab = psrser.ExecuteDataTable(strSql);
            if (Tab == null || Tab.Rows.Count <= 0)
            {
                throw new Exception("验证失败,数据为NULL");
            }
            if (string.IsNullOrEmpty(Tab.Rows[0]["Status"].ToString()))
            {
                throw new Exception("验证失败,状态数据为NULL");
            }
            if (Tab.Rows[0]["Status"].ToString() == "Y")
            {
                return new WebApiResponse() { RecordCount = 1, data = 'Y' };
            }
            if (Tab.Rows[0]["Status"].ToString() == "N")
            {
                return new WebApiResponse() { RecordCount = 0, data = Tab.Rows[0]["RetMsg"].ToString() };
            }
            return new WebApiResponse() { RecordCount = 0, data = "验证无效" };
        }

        /// <summary>
        /// 计算时间差
        /// </summary>
        /// <param name="Entity">参数实体</param>
        /// <param name="currentUserId">当前用户Id</param>
        /// <returns></returns>
        public WebApiResponse CalcDateDiffByStartEndDateTime(DateDiffParam Entity, int currentUserId)
        {
            try
            {
                DateTime Sdt = Convert.ToDateTime(Entity.StartDateTime);
                DateTime Edt = Convert.ToDateTime(Entity.EndDateTime);
                int OperatorId = Convert.ToInt32(Entity.OperatorId);
                var user = UserManager.GetUser(currentUserId);
                var HolidayType = Entity.HolidayType;
                string sqlstr = "exec P_CalcDateDiffByStartEndDateTime '" + Sdt + "','" + Edt + "','" + HolidayType + "'," + OperatorId + "," + currentUserId + ",'" + user.CompanyId + "'";
                var parser = new BusinessObjectParser();
                var tab = parser.ExecuteDataTable(sqlstr);
                if (tab == null || tab.Rows.Count <= 0)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                var RetInfo = new
                {
                    Num = Convert.ToDecimal(tab.Rows[0]["Num"].ToString()).ToString("0.0"),
                    Unit = tab.Rows[0]["Unit"].ToString(),
                    UnitText = tab.Rows[0]["UnitText"].ToString()
                };
                return new WebApiResponse() { RecordCount = 1, data = RetInfo };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }
    }
    public class DateDiffParam
    {
        public string StartDateTime { get; set; }
        public string EndDateTime { get; set; }
        public string OperatorId { get; set; }
        public string HolidayType { get; set; }
    }
}
