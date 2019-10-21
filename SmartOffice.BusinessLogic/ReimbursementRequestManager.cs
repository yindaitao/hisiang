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

        private void ReimbursementRequestManager_ApproveObjectEvent(ReimbursementRequest entity, FlowEntity flowEntity)
        {
            try
            {
                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                var message = approveContent(entity, true);
                flowEntity.messageTemplate = message;
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(ReimbursementRequest entity, bool isTemplate = false)
        {
            var ReimbursementType = entity.ReimbursementType;
            var payType = entity.PayType;
            var content = string.Empty;
            #region 行字段串
            var lineContent = string.Empty;
            foreach (var line in entity.ReimbursementRequestLines)
            {
                var countString = line.Count == null ? "" : "张数：" + line.Count.ToString() + ";";
                var vatString = string.IsNullOrEmpty(line.VatCode) ? "" : "发票类型：" + line.VatName + ";";
                lineContent += $@"    {line.LineNum.ToString()}-费用：{line.ReimbursementTypeName};票据日期：{line.DocDate.ToString("yyyy-MM-dd")};金额:{line.Amount.ToString()};{countString}{vatString}{MagicBox.BusinessLogic.Common.GetLinkTag(line.Imgs)}<hr/>";
            }
            #endregion
            var approveCount = entity.ApprovalCount == null ? "" : $"<span class='text-danger'>第{entity.ApprovalCount.Value.ToString()}次提交审批，请注意;</span><br/>";
            //审核内容
            content = $@"{approveCount}报销申请：{entity.DocEntry.ToString()};
报销日期：{entity.DocDate.ToString("yyyy-MM-dd")}
报销类型：{ReimbursementType}
费用明细：{entity.CostTypeName}
支付：{payType}
金额：{entity.Amount.ToString()}
{lineContent}
备注：{entity.Remarks}
申请人：{entity.Creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.UpdateDate.Value.ToString("yyyy-MM-dd HH:mm:ss.fff")}
{MagicBox.BusinessLogic.Common.GetLinkTag(entity.Attachments)}
";
            #region wechat message template
            if (isTemplate)
            {
                approveCount = entity.ApprovalCount == null ? "" : $@"第{entity.ApprovalCount.Value.ToString()}次提交审批，请注意;
";
                //审核内容
                content = $@"{approveCount}报销申请：{entity.DocEntry.ToString()};
报销日期：{entity.DocDate.ToString("yyyy-MM-dd")}
报销类型：{ReimbursementType}
费用明细：{entity.CostTypeName}
支付：{payType}
金额：{entity.Amount.ToString()}
备注：{entity.Remarks}
申请人：{entity.Creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.UpdateDate.Value.ToString("yyyy-MM-dd HH:mm:ss.fff")}
{MagicBox.BusinessLogic.Common.GetLinkTag(entity.Attachments)}
";
                #endregion
            }
            return content;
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

    }
}
