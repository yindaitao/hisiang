using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 请假
    /// </summary>
    public class SalaryAdjustManager : DocumentData<SalaryAdjust>
    {
        public SalaryAdjustManager()
        {
            ApproveObjectEvent += SalaryAdjustManager_ApproveObjectEvent;
        }

        private void SalaryAdjustManager_ApproveObjectEvent(SalaryAdjust entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "SalaryAdjust";
                flowEntity.BusinessObjectType = "SalaryAdjustViewModel";
                flowEntity.BusienssObjectHtml = "Views/SalaryAdjust/SalaryAdjust.html";

//                var SalaryAdjustType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emSalaryAdjustType), entity.SalaryAdjustType);

//                var content = $@"加班申请
//单据编号：{entity.DocEntry}
//加班类型：{SalaryAdjustType}
//开始时间：{entity.BeginDate.ToString("yyyy-MM-dd")} 结束时间{entity.EndDate.ToString("yyyy-MM-dd")}
//加班时长：{entity.Hours}小时
//加班事由：{entity.Cause}
//备注：{entity.Remarks}
//";

//                flowEntity.RequestContent = content;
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
        public WebApiResponse Save(SalaryAdjust entity, int currentUserId)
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
