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
    /// 业务伙伴
    /// </summary>
    public class QuestionManager : MasterData<Question>
    {
        public QuestionManager()
        {
            ApproveObjectEvent += QuestionManager_ApproveObjectEvent;
        }

        private void QuestionManager_ApproveObjectEvent(Question diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Question";
                approveNote.BusinessObjectType = "QuestionViewModel";
                approveNote.BusienssObjectHtml = "Views/Question/Question.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<IQuestion>();
            result = result == 0 ? 0 : result;
            result++;
            var resourceId = "OA" + result.ToString("0000");
            return resourceId;
        }
        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetQuestionAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "BPCode").Count() <= 0)
            {
                throw new Exception("请选择业务伙伴");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IQuestion>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }


        

    }
}
