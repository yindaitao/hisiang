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
    /// 出差
    /// </summary>
    public class TripManager : DocumentData<Trip>
    {
        public TripManager()
        {
            ApproveObjectEvent += TripManager_ApproveObjectEvent;
        }

        private void TripManager_ApproveObjectEvent(Trip entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Trip";
                flowEntity.BusinessObjectType = "TripViewModel";
                flowEntity.BusienssObjectHtml = "Views/Trip/Trip.html";
                var name = "";
                foreach (var line in entity.TripCompanions)
                {
                    name = name + line.UserName + ' ';
                }
                var TripType = "";
                if (entity.TripType == Enumerator.emTripType.Internal)
                {
                    TripType = "国内出差";
                }
                else if (entity.TripType == Enumerator.emTripType.External)
                {
                    TripType = "国外出差";
                }
                var content = $@"出差申请
单据编号：{entity.DocEntry}
行程及交通工具：{entity.BeginDateAndStartPlace}
出发时间：{entity.BeginDate.ToString("yyyy-MM-dd")} 
到达时间：{entity.EndDate.ToString("yyyy-MM-dd")}
出差类型：{TripType}  出差补贴：{entity.Allowance}
出差事由：{entity.Cause}
申请人：{entity.Creator}
同行人：{name}
所属公司：{entity.CompanyName}；所属部门：{entity.OrganizationName}";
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
        public WebApiResponse Save(Trip entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            #region 验证(作废不去验证)
            if ((entity.UIStatus == Enumerator.emUIStatus.Modify || entity.UIStatus == Enumerator.emUIStatus.New) && entity.Canceled == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
            {
                try
                {
                    var user = UserManager.GetUser(currentUserId);
                    string strSql = "exec P_ValidateTripBeforeSave '" + entity.BeginDate + "','" + entity.EndDate + "',''," + entity.TripHours + "," + currentUserId + ",'" + user.CompanyId + "'";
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
        public WebApiResponse ValidateBeforeSave(Trip Entity, int currentUserId)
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
            string strSql = "exec P_ValidateSaveData 'C','" + Entity.BeginDate + "','" + Entity.EndDate + "'," + currentUserId + ",'" + User.CompanyId + "'";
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
        /// 获取国内外出差补贴
        /// </summary>
        /// <param name="Allowance"></param>
        /// <returns></returns>
        public Decimal GetTripAllowance(string Allowance)
        {
            var sql = $@"EXEC [dbo].[V_TripAllowance] '{Allowance}'";
            var parser = new BusinessObjectParser();
            var dt = parser.ExecuteDataTable(sql);
            var AllowanceAmont = dt.Rows[0]["OptValue"] == DBNull.Value ? 0 : Convert.ToDecimal(dt.Rows[0]["OptValue"]);
            return AllowanceAmont;

        }


        /// <summary>
        /// 获取国内外出差补贴
        /// </summary>
        /// <param name="Allowance"></param>
        /// <returns></returns>
        public WebApiResponse CalcTripDateDiffAndAllowanceByStartEndDateTime(Trip Entity, int curentUserId)
        {
            try
            {
                var sql = $@"exec P_CalcTripDateDiffAndAllowanceByStartEndDateTime {curentUserId},'{Entity.BeginDate}','{Entity.EndDate}','{MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emTripType>(Entity.TripType)}'";
                var parser = new BusinessObjectParser();
                var dt = parser.ExecuteDataTable(sql);
                if (dt == null || dt.Rows.Count <= 0)
                {
                    throw new Exception("计算出差时长失败,请检查选择日期及出差类型");
                }
                var ret = new
                {
                    DayDiff = Convert.ToInt32(dt.Rows[0]["DayDiff"].ToString()),
                    Allowance = Convert.ToDecimal(dt.Rows[0]["Allowance"].ToString()).ToString("0.00")
                };
                return new WebApiResponse() { RecordCount = 1, data = ret };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }

        }
    }
}
