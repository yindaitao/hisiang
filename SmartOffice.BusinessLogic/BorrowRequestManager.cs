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
    /// 支出申请单
    /// </summary>
    public class BorrowRequestManager : MasterData<IBorrowRequest>
    {
        public BorrowRequestManager()
        {
            ApproveObjectEvent += BorrowRequestManager_ApproveObjectEvent;
        }

        private void BorrowRequestManager_ApproveObjectEvent(IBorrowRequest diEntity, MagicBox.Models.IApprovalNote approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "BorrowRequest";
                approveNote.BusinessObjectType = "BorrowRequestViewModel";
                approveNote.BusienssObjectHtml = "Views/BorrowRequest/BorrowRequest.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var con = cri.Conditions.New();
            con.FieldName = "CreatorId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = currentUserId;
            con.Relationship = Relationship.AND;
            var response = Search(cri);
            return response;
        }

        public WebApiResponse GetRepmentDetailRecords(WebApiRequest request)
        {
            var parser = new BusinessObjectParser();
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);

            var response = parser.Search<IRepaymentBorrowDetailLine>(cri);
            if (!response.ResultFlag) { throw new Exception("错误:" + response.ResultMessage); }
            return new WebApiResponse()
            {
                RecordCount = response.BusinessObjects.ToList().Count,
                data = response.BusinessObjects.ToList()
            };
        }

        /// <summary>
        /// 获取对象的最大单据号
        /// </summary>
        /// <returns></returns>
        public int GetMaxDocEntry()
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ObjectCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ((new BorrowRequest()) as IField).ObjectType;
                var result = parser.Search<IBusinessObject>(cri);
                if (result.ResultFlag == false)
                {
                    throw (new Exception(result.ResultMessage));
                }

                var obj = result.BusinessObjects.FirstOrDefault();
                int? autoKey = -1;
                if (obj != null)
                    autoKey = obj.AutoKey;
                return (int)autoKey;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
