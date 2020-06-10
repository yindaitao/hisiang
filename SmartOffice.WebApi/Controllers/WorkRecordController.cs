using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Web.Http;

namespace SmartOffice.WebApi.Controllers
{
    /// <summary>
    /// 出勤记录
    /// </summary>
    [Authorize]
    public class WorkRecordController : ApiControllerManager
    {
        /// <summary>
        /// 获取单据下一个编号
        /// </summary>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/WorkRecord/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.GetMaxDocEntry();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/WorkRecord/GetRecords")]
        [HttpPost]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.APIController(request, CurrentUserId, "WorkRecord", "UserId", "UserId");//.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/WorkRecord/GetRecordsForCurrentUser")]
        [HttpPost]
        public WebApiResponse GetRecordsForCurrentUser(WebApiRequest request)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.GetRecordsForCurrentUser(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/WorkRecord/ValidateIsHaveGooutTripRequest")]
        [HttpPost]
        public WebApiResponse ValidateIsHaveGooutTripRequest(WebApiRequest request)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.ValidateIsHaveGooutTripRequest(CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取数据记录
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        [Route("api/WorkRecord/GetRecordsList")]
        [HttpPost]
        public WebApiResponse GetRecordsList(WebApiRequest request)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 保存集合
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/WorkRecord/Save")]
        public WebApiResponse Save(IList<WorkRecord> Entity)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存实体
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/WorkRecord/SaveEntity")]
        public WebApiResponse SaveEntity(WorkRecord Entity)
        {
            try
            {
                var manager = new WorkRecordManager();
                //以服务器的时间为准记录打卡时间
                if (Entity.DataFrom == Enumerator.emDataFrom.MiniProgram && Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    Entity.CheckDatetime = DateTime.Now;
                }
                return manager.SaveWithGooutRequest(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 仅保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/WorkRecord/OnlySave")]
        public WebApiResponse OnlySave(WorkRecord Entity)
        {
            try
            {
                var manager = new WorkRecordManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 逆地址编码(腾讯地图)
        /// </summary>
        /// <param name="LatLongParams"></param>
        /// <returns></returns>
        [AcceptVerbs("GET", "POST")]
        [AllowAnonymous]
        [Route("api/WorkRecord/GetAddressByLatLong")]
        public WebApiResponse GetAddressByLatLong(LatLongParams LatLong)
        {
            try
            {
                if (LatLong == null || string.IsNullOrEmpty(LatLong.Latitude) || string.IsNullOrEmpty(LatLong.Longitude))
                {
                    throw new Exception("参数异常");
                }
                try
                {
                    WebClient mywebclient = new WebClient();
                    byte[] cheklist;
                    string requestUrl = ConfigurationManager.AppSettings["MapNiurl"].ToString() + "/?location=" + LatLong.Latitude + "," + LatLong.Longitude + "&key=" + ConfigurationManager.AppSettings["MapKey"].ToString();
                    cheklist = mywebclient.DownloadData(requestUrl);
                    string strcheck = Encoding.UTF8.GetString(cheklist);
                    return new WebApiResponse()
                    {
                        RecordCount = 1,
                        data = strcheck
                    };
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message.ToString());
                }
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 计算点对点之间的距离(腾讯地图)
        /// </summary>
        /// <param name="LatLongParams"></param>
        /// <returns></returns>
        [AcceptVerbs("GET", "POST")]
        [AllowAnonymous]
        [Route("api/WorkRecord/GetDistanceToAim")]
        public WebApiResponse GetDistanceToAim(CalacDisToAimLatLongParams LatLongCollection)
        {
            try
            {
                if (LatLongCollection == null ||
                    LatLongCollection.FromLatitudes.Count <= 0 ||
                    LatLongCollection.FromLongitudes.Count <= 0 ||
                    LatLongCollection.ToLatitudes.Count <= 0 ||
                    LatLongCollection.ToLongitudes.Count <= 0)
                {
                    throw new Exception("参数异常");
                }
                if (LatLongCollection.ToLatitudes.Count != LatLongCollection.ToLongitudes.Count)
                {
                    throw new Exception("参数异常,经纬度不完整");
                }
                var From = LatLongCollection.FromLatitudes[0] + "," + LatLongCollection.FromLongitudes[0];
                var To = "";
                for (int i = 0; i < LatLongCollection.ToLatitudes.Count; i++)
                {
                    To = To + LatLongCollection.ToLatitudes[i] + "," + LatLongCollection.ToLongitudes[i] + ";";
                }
                To = To.Substring(0, To.Length - 1);
                try
                {
                    WebClient mywebclient = new WebClient();
                    byte[] cheklist;
                    string requestUrl = "https://apis.map.qq.com/ws/distance/v1/" + "/?mode=walking&from=" + From + "&to=" + To + "&key=" + ConfigurationManager.AppSettings["MapKey"].ToString();
                    cheklist = mywebclient.DownloadData(requestUrl);
                    string strcheck = Encoding.UTF8.GetString(cheklist);
                    return new WebApiResponse()
                    {
                        RecordCount = 1,
                        data = strcheck
                    };
                }
                catch (Exception ex)
                {
                    throw new Exception("异常:" + ex.Message.ToString());
                }
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }

    public class LatLongParams
    {
        public string Latitude { get; set; }
        public string Longitude { get; set; }
    }
    public class CalacDisToAimLatLongParams
    {
        public List<string> FromLatitudes { get; set; }
        public List<string> FromLongitudes { get; set; }
        public List<string> ToLatitudes { get; set; }
        public List<string> ToLongitudes { get; set; }
    }
}