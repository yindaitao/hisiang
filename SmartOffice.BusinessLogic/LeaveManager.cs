using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using SmartOffice.Models;
using System;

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

            //如果是提交审批，验证剩余带薪假是否冲突
            /*if (entity.UIStatus == Enumerator.emUIStatus.Modify && entity.Approve == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && entity.ApproveStatus == MagicBox.Core.Data.Enumerator.emApproveStatus.Pending)
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "Code";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.HolidayType;
                var retHolidayType = parser.Search<IHolidayType>(cri);
                if (retHolidayType.ResultFlag && retHolidayType.BusinessObjects.Count > 0)
                {
                    var HolidayTypeEntity = retHolidayType.BusinessObjects[0];
                    if (!string.IsNullOrEmpty(HolidayTypeEntity.Code))
                    {
                        //如果带薪
                        if (HolidayTypeEntity.isSalary == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            var user = UserManager.GetUser(currentUserId);
                            var sql = $@"EXEC GetRestDaysForHolidayTypeAndUser '{HolidayTypeEntity.Code}',{currentUserId},'{user.CompanyId}'";
                            var dt = parser.ExecuteDataTable(sql);

                            var holidays = dt.Rows[0]["Holidays"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["Holidays"]);
                            var restDays = dt.Rows[0]["RestDays"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["RestDays"]);
                            //剩余带薪假是按天计数的
                            //请假可能按小时请、可能按天请、可能按月请

                            cri = new Criteria();
                            con = cri.Conditions.New();
                            con.FieldName = "CompanyId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = user.CompanyId;
                            var retInit = parser.Search<IInitialize>(cri);
                            if (!retInit.ResultFlag)
                            {
                                throw new Exception("系统初始化数据异常:" + retInit.ResultMessage.ToString());
                            }
                            var initEntity = retInit.BusinessObjects[0];
                            if (string.IsNullOrEmpty(initEntity.Day.ToString()))
                            {
                                throw new Exception("系统初始化数据异常:标准上班时间为NULL");
                            }
                            var newLeaveHours = 0.0m;
                            //换算成统一的单位进行比较
                            #region 换算成统一的单位进行比较
                            if (entity.LeaveHoursText == Enumerator.emLeaveDate.Hour)
                            {
                                newLeaveHours = entity.LeaveHours / initEntity.Day;
                            }
                            else
                            {
                                newLeaveHours = entity.LeaveHours;
                            }
                            #endregion
                            //判断如果剩余天数小于单据请假日期，不允许提交审批
                            if (newLeaveHours > restDays)
                            {
                                throw new Exception("剩余请假天数:" + restDays + ",当前请假天数:" + newLeaveHours.ToString("0.00"));
                            }
                        }
                    }
                }
            }*/
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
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
