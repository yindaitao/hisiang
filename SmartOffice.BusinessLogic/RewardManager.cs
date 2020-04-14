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
    /// 奖励
    /// </summary>
    public class RewardManager : DocumentData<Reward>
    {
        public RewardManager()
        {
            ApproveObjectEvent += RewardManager_ApproveObjectEvent;
        }

        private void RewardManager_ApproveObjectEvent(Reward entity, FlowEntity flowEntity)
        {
            try
            {
                flowEntity.BusinessObjectName = "Reward";
                flowEntity.BusinessObjectType = "RewardViewModel";
                flowEntity.BusienssObjectHtml = "Views/Reward/Reward.html";

//                var RewardType = MagicBox.Common.ConvertEx.GetEnumDescription(typeof(SmartOffice.Enumerator.emRewardType), entity.RewardType);

//                var content = $@"加班申请
//单据编号：{entity.DocEntry}
//加班类型：{RewardType}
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
        public WebApiResponse Save(Reward entity, int currentUserId)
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
