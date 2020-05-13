using MagicBox.Common.WebApi;
using MagicBox.Log;
using MagicBox.WindowsServices.Common;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.WindowsServices.BakEveryUserDaySchedule
{
    public class Program : IWindowsService
    {
        public void Run()
        {
            try
            {
                var oaURL = ConfigurationManager.AppSettings["SOUrl"];
                var oaUser = ConfigurationManager.AppSettings["SOUser"];
                var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
                var headers = new WebHeaderCollection();
                headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
                if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
                {
                    var cli = new WebClient();
                    cli.Headers[HttpRequestHeader.ContentType] = "application/json";
                    cli.Encoding = Encoding.UTF8;
                    string response = cli.UploadString(oaURL + "/api/EveryUserDayScheduleLog/BakEveryUserDayScheduleLog", "");
                    Logger.Writer("备份每人每天排班已执行:" + response);
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        public void Stop()
        {

        }
    }
}
