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
    /// 加班
    /// </summary>
    public class ExtraWorkManager : DocumentData<ExtraWork>
    {
        public ExtraWorkManager()
        {
            ApproveObjectEvent += ExtraWorkManager_ApproveObjectEvent;
        }

        private void ExtraWorkManager_ApproveObjectEvent(ExtraWork entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "ExtraWork";
                flowEntity.BusinessObjectType = "ExtraWorkViewModel";
                flowEntity.BusienssObjectHtml = "Views/ExtraWork/ExtraWork.html";

                var ExtraWorkType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emExtraWorkType), entity.ExtraWorkType);
                var ExtraWorkHoursText = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emExtraWorkDate), entity.ExtraWorkHoursText);
                var content = $@"加班申请
                                 申请人员：{entity.Creator}
                                 单据编号：{entity.DocEntry}
                                 开始时间：{entity.BeginDate.ToString("yyyy-MM-dd HH:mm:ss")} 
                                 结束时间：{entity.EndDate.ToString("yyyy-MM-dd HH:mm:ss")}
                                 加班时长：{entity.Hours} {ExtraWorkHoursText}
                                 加班事由：{entity.Cause}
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
        public WebApiResponse Save(ExtraWork entity, int currentUserId)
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
                    string strSql = "exec P_ValidateExtraWorkBeforeSave '" + entity.BeginDate + "','" + entity.EndDate + "','" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emExtraWorkDate>(entity.ExtraWorkHoursText) + "'," + entity.Hours + "," + currentUserId + ",'" + MagicBox.Common.ConvertEx.GetEnumValue<Enumerator.emCompensate>(entity.Compensate) + "','" + user.CompanyId + "'";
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
    }
}
