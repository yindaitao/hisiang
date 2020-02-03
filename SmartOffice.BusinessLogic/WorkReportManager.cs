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
    public class WorkReportManager : DocumentData<WorkReport>
    {
        public WorkReportManager()
        {
            ApproveObjectEvent += WorkReportManager_ApproveObjectEvent;
        }

        private void WorkReportManager_ApproveObjectEvent(WorkReport diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "WorkReport";
                approveNote.BusinessObjectType = "WorkReportViewModel";
                approveNote.BusienssObjectHtml = "Views/WorkReport/WorkReport.html";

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
        public WebApiResponse GetWorkReportAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "DocEntry").Count() <= 0)
            {
                throw new Exception("请选择一条汇报记录");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IWorkReportLine>(cri);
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
        //public WebApiResponse Save(WorkReport entity, int currentUserId)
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
