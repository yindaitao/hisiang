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
    public class BorrowRequestManager : DocumentData<BorrowRequest>
    {
        public BorrowRequestManager()
        {
            ApproveObjectEvent += BorrowRequestManager_ApproveObjectEvent;
        }

        private void BorrowRequestManager_ApproveObjectEvent(IBorrowRequest entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "BorrowRequest";
                flowEntity.BusinessObjectType = "BorrowRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/BorrowRequest/BorrowRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;
                flowEntity.ref1 = entity.Amount.ToString();
                flowEntity.DocDate = entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss");
                flowEntity.CostTypeName = entity.CostTypeName;
                //借款没有费用明细
                flowEntity.Amount = entity.Amount.ToString();
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(IBorrowRequest entity)
        {
            var approveCount = SmartOffice.Common.GetApprovalCountString(entity.ApprovalCount);
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            var pettyCash = string.Empty;
            var costtype = MagicBoxSystemUtilities.GetBusinessObject<ICostType>(new BusinessObjectParser(), "Code", entity.CostTypeCode);
            if (costtype.Type == Enumerator.emCostType.BackupCash)
            {
                if (string.IsNullOrEmpty(entity.PettyCashFromName) == false)
                {
                    pettyCash = $@"
备用金来源：{entity.PettyCashFromName};";
                }
                if (string.IsNullOrEmpty(entity.PettyCashName) == false)
                {
                    pettyCash += $@"
备用金账户：{entity.PettyCashName};";
                }
            }
            //审核内容
            string content = $@"{approveCount}借款申请：{entity.DocEntry.ToString()};
还款日期：{entity.BackDate.Value.ToString("yyyy-MM-dd")}
费用类型：{entity.CostTypeName}{pettyCash}
借款金额：{entity.Amount.ToString()}
备注：{entity.Remarks}
申请人：{creator}
所属公司：{entity.InvCompanyName}；所属部门：{entity.InvOrganizationName}
提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}";
            return content;
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(BorrowRequest Entity, int currentUserId)
        {
            var amount = Entity.Amount.ToString();
            return ApproveingSave(Entity, currentUserId, approveContent, amount,null);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流程
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(BorrowRequest entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            if (string.IsNullOrEmpty(entity.CostTypeCode))
            {
                throw new Exception("费用类型不允许为空，请检查");
            }
            if (string.IsNullOrEmpty(entity.InvCompanyId))
            {
                throw new Exception("请选择所属公司");
            }
            if (string.IsNullOrEmpty(entity.InvOrganizationCode))
            {
                throw new Exception("请选择所属部门");
            }
            if (entity.Amount < 0)
            {
                throw new Exception("借款不能小于0，请检查");
            }
            SaveInApprove(parser, entity, currentUserId);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }


    }
}
