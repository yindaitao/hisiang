using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    [Authorize]
    public class QuestionController : ApiControllerManager
    {

        ///// <summary>
        ///// 返回一个新的编码
        ///// </summary>
        ///// <returns></returns>
        //[Zip]
        //[HttpPost]
        //[Route("api/Question/GetNewCode")]
        //public string GetNewResourceId()
        //{
        //    try
        //    {
        //        var manager = new QuestionManager();
        //        return manager.GetNewCode();
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new MyHttpException(ex);
        //        throw;
        //    }
        //}

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Question/GetRecords")]
        public WebApiResponse GetQuestionList(WebApiRequest request)
        {
            try
            {
                var manager = new QuestionManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        ///// <summary>
        ///// 获取账户信息
        ///// </summary>
        ///// <param name="request"></param>
        ///// <returns></returns>
        /////[Zip]
        //[HttpPost]
        //[Route("api/Question/GetQuestionAccounts")]
        //public WebApiResponse GetQuestionAccounts(WebApiRequest request)
        //{
        //    try
        //    {
        //        var manager = new QuestionManager();
        //        return manager.GetQuestionAccounts(request);
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new MyHttpException(ex);
        //    }
        //}

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Question/Save")]
        public WebApiResponse Save(Question Entity)
        {
            try
            {
                var manager = new QuestionManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}