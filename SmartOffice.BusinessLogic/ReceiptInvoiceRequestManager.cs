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
    /// 收款开票申请
    /// </summary>
    public class ReceiptInvoiceRequestManager : DocumentData<ReceiptInvoiceRequest>
    {
        public ReceiptInvoiceRequestManager()
        {
            ApproveObjectEvent += ReceiptInvoiceRequestManager_ApproveObjectEvent;
        }

        private void ReceiptInvoiceRequestManager_ApproveObjectEvent(ReceiptInvoiceRequest entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "ReceiptInvoiceRequest";
                flowEntity.BusinessObjectType = "ReceiptInvoiceRequestViewModel";
                flowEntity.BusienssObjectHtml = "Views/ReceiptInvoiceRequest/ReceiptInvoiceRequest.html";

                var content = approveContent(entity);
                flowEntity.RequestContent = content;


            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        private string approveContent(ReceiptInvoiceRequest entity)
        {
            var isFirstMoney = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emInvoiceTP), entity.isFirstMoney);

            #region wechat message template
            var creator = UserManager.GetUser(entity.CreatorId).UserName;
            
            //审核内容
            var content = $@"收款开票申请：{entity.DocEntry.ToString()};
开票类型：{isFirstMoney}   开票公司：{entity.BranchName}
开票金额：{entity.Amount} 
客户公司：{entity.BPName}
发票抬头：{entity.InvoiceTitle}    
纳税人识别号：{entity.TaxNo}
开户银行：{entity.Bank}    银行账号：{entity.CardNo}
注册地址：{entity.AddressTel} 
备注：{entity.Remarks}
申请人：{creator}
提交日期：{entity.CreateDate.ToString("yyyy-MM-dd HH:mm:ss.fff")}
";
            #endregion

            return content;
        }

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(ReceiptInvoiceRequest Entity, int currentUserId)
        {
            var amount = Entity.Amount.ToString();
            return ApproveingSave(Entity, currentUserId, approveContent,amount,null);
        }

        /// <summary>
        /// 添加单据
        /// 进审批流
        /// </summary>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(ReceiptInvoiceRequest entity, int currentUserId)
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
