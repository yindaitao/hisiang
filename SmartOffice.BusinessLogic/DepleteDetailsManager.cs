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

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 借款申请单
    /// </summary>
    public class DepleteDetailsManager : DocumentData<DepleteDetails>
    {
        public DepleteDetailsManager()
        {
            ApproveObjectEvent += DepleteDetailsManager_ApproveObjectEvent;
        }

        private void DepleteDetailsManager_ApproveObjectEvent(IDepleteDetails entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "DepleteDetails";
                flowEntity.BusinessObjectType = "DepleteDetailsViewModel";
                flowEntity.BusienssObjectHtml = "Views/DepleteDetails/DepleteDetails.html";

                var content = string.Empty;
                var approveCount = entity.ApprovalCount == null ? "" : $"第{entity.ApprovalCount.Value.ToString()}次提交审批，请注意;";
                //审核内容
                content = $@"消耗申请：{entity.DocEntry.ToString()};{approveCount}
申请日期：{entity.DocDate.ToString("yyyy-MM-dd")}
用途说明：{entity.Instructions}
费用类型：{entity.CostTypeName}；费用明细：{entity.ReimbursementTypeName}
金额：{entity.AmountOrQuantity.ToString()}
备注：{entity.Remarks}
申请人：{entity.Creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.UpdateDate.Value.ToString("yyyy-MM-dd HH:mm:ss.fff")}";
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
        public WebApiResponse Save(DepleteDetails entity, int currentUserId)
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
