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
    /// 合同
    /// </summary>
    public class ContractManager : DocumentData<Contract>
    {
        public ContractManager()
        {
            ApproveObjectEvent += ContractManager_ApproveObjectEvent;
        }

        private void ContractManager_ApproveObjectEvent(Contract diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Contract";
                approveNote.BusinessObjectType = "ContractViewModel";
                approveNote.BusienssObjectHtml = "Views/Contract/Contract.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetContractAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "BPCode").Count() <= 0)
            {
                throw new Exception("请选择业务伙伴");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IContractPaymentTerm>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }


        ///// <summary>
        ///// 根据当前用户获取数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse Save(Contract entity, int currentUserId)
        //{
        //    if (entity.UIStatus == Enumerator.emUIStatus.Delete)
        //    {
        //        if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
        //        {
        //            throw new Exception("此业务伙伴已使用，不允许删除");
        //        }
        //    }
        //    return base.Save(entity, currentUserId);
        //}

    }
}
