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
    /// 税
    /// </summary>
    [Authorize]
    public class VatController : ApiControllerManager
    {


        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Vat/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new VatManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Vat/Save")]
        public WebApiResponse Save(IList<Vat> EntityList)
        {
            try
            {
                var manager = new VatManager();
                return manager.Save(EntityList, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        ///// <summary>
        ///// 获取单据下一个编号
        ///// </summary>
        ///// <returns></returns>
        /////[Zip]
        //[HttpGet]
        //[Route("api/Vat/GetMaxDocEntry")]
        //public int GetMaxDocEntry()
        //{
        //    try
        //    {
        //        var manager = new VatManager();
        //        return manager.GetMaxDocEntry();
        //    }
        //    catch (Exception ex)
        //    {
        //        throw new MyHttpException(ex);
        //    }
        //}

    }
}