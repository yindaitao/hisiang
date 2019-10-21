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
                var content = string.Empty;
                var lineContent = string.Empty;
                foreach (var line in entity.ReimbursementRequestLines)
                {
                    var countString = line.Count == null ? "" : "张数：" + line.Count.ToString() + ";";
                    var vatString = string.IsNullOrEmpty(line.VatCode) ? "" : "发票类型：" + line.VatName + ";";
                    var attString = string.IsNullOrEmpty(line.Imgs) ? "" : "附件：" + line.Imgs + ";";
                    lineContent += $@"费用：{line.ReimbursementTypeName};票据日期：{line.DocDate.ToString()};金额:{countString}{vatString}{attString}
";
                }
                var approveCount = entity.ApprovalCount == null ? "" : $"第{entity.ApprovalCount.Value.ToString()}次提交审批，请注意;";
                //审核内容
                content = $@"报销申请：{entity.DocEntry.ToString()};{approveCount}
报销日期：{entity.DocDate.ToString("yyyy-MM-dd")}
报销类型：{entity.ReimbursementType}
费用明细：{entity.CostTypeName}
支付：{entity.PayType}
金额：{entity.Amount.ToString()}
{lineContent}
备注：{entity.Remarks}
申请人：{entity.Creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.UpdateDate.Value.ToString("yyyy-MM-dd HH:mm:ss.fff")}
$att-{entity.Attachments}$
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
