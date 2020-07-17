using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 外出/出差
    /// </summary>
    public class GooutManager : DocumentData<Goout>
    {
        public GooutManager()
        {
            ApproveObjectEvent += GooutManager_ApproveObjectEvent;
        }

        private void GooutManager_ApproveObjectEvent(Goout entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Goout";
                flowEntity.BusinessObjectType = "GooutViewModel";
                flowEntity.BusienssObjectHtml = "Views/Goout/Goout.html";

                var GooutType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emGooutType), entity.GooutType);
                var GooutHoursText = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emLeaveDate), entity.GooutHoursText);
                var content = $@"{GooutType}申请
                                            申请人员：{entity.Creator}
                                            单据编号：{entity.DocEntry}
                                            单据类型：{GooutType}
                                            开始时间：{entity.BeginDate.ToString("yyyy-MM-dd HH:mm:ss")} 
                                            结束时间：{entity.EndDate.ToString("yyyy-MM-dd HH:mm:ss")}
                                            {GooutType}时长：{entity.Hours}{GooutHoursText}
                                            {GooutType}事由：{entity.Cause}
                                            备注：{entity.Remarks}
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
        public WebApiResponse Save(Goout entity, int currentUserId)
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
                    string strSql = "exec P_ValidateGooutBeforeSave '" + entity.BeginDate + "','" + entity.EndDate + "','" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emGooutType>(entity.GooutType) + "'," + entity.Hours + "," + currentUserId + ",'" + user.CompanyId + "'";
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
        public WebApiResponse ValidateBeforeSave(Goout Entity, int currentUserId)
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
            string strSql = "exec P_ValidateSaveData 'B','" + Entity.BeginDate + "','" + Entity.EndDate + "'," + currentUserId + ",'" + User.CompanyId + "'";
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
    }
}
