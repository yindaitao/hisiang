using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using MagicBox.WindowsServices.Common;
using Newtonsoft.Json;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using static MagicBox.MagicBoxEnumerator;

namespace SmartOffice.WindowsServices.Alert
{
    public class AlertHandling : IWindowsService
    {
        bool stop = false;
        object Locker = new object();
        bool isRunning = false;

        public AlertHandling()
        {
            stop = false;
        }

        class stateObj
        {
            public string name { get; set; }
            public Thread thread { get; set; }
            public MagicBox.Models.IAlert alert { get; set; }
            public Timer myTimer { get; set; }
        }

        /// <summary>
        /// 启动
        /// </summary>
        public void Run()
        {
            try
            {
                var stateObjs = new List<stateObj>();
                var parser = new BusinessObjectParser();
                while (true)
                {
                    var result = parser.Search<IAlert>();
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                    foreach (var alert in result.BusinessObjects)
                    {
                        if (alert.Activated == MagicBox.Core.Data.Enumerator.emYesOrNo.No || alert.isRunning == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                        {
                            var stateobj = stateObjs.Where(key => key.name == alert.Code).FirstOrDefault();
                            if (stateobj != null)
                            {
                                stateobj.myTimer.Dispose();
                                stateobj.thread.Abort();
                                stateObjs.Remove(stateobj);
                            }

                        }
                        if (alert.Activated == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && alert.isRunning == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            var stateobj = stateObjs.Where(key => key.name == alert.Code).FirstOrDefault();
                            if (stateobj != null) continue;
                            var thread = new Thread(DoWork);
                            stateobj = new stateObj
                            {
                                name = alert.Code,
                                thread = thread,
                                alert = alert
                            };
                            thread.Name = alert.Code;
                            thread.Start(stateobj);
                            stateObjs.Add(stateobj);
                        }
                    }

                    Thread.Sleep(1000);
                    if (stop) break;
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        #region run
        /// <summary>
        /// 执行
        /// </summary>
        /// <param name="state"></param>
        private void DoWork(object state)
        {
            try
            {
                try
                {
                    lock (Locker)
                    {
                        var obj = state as stateObj;
                        var alert = obj.alert;
                        long Delaytime = GetDelaytime(alert);//延迟时间                        
                        long Period = GetFrequecy(alert);//间隔时间                        
                        var tc = new Timer(Running, alert, Delaytime, Period);
                        obj.myTimer = tc;
                        GC.Collect();
                    }
                }
                catch (Exception ex)
                {
                    throw new Exception("服务处理器中记时器出错误，错误信息：" + ex.Message);
                }
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 获取配置信息指定的频率
        /// </summary>
        /// <returns></returns>
        private long GetFrequecy(MagicBox.Models.IAlert alert)
        {
            double Milliseconds = 0;
            if (alert.IntervalType == null) return long.Parse(Milliseconds.ToString("F0"));
            switch (alert.IntervalType)
            {
                case emIntervalType.Hour:
                    Milliseconds = 60 * 60 * 1000;
                    break;
                case emIntervalType.Minute:
                    Milliseconds = 60 * 1000;
                    break;
                case emIntervalType.Second:
                    Milliseconds = 1000;
                    break;
            }
            return long.Parse((Milliseconds * Convert.ToInt32(alert.Frequency)).ToString("F0"));
        }

        /// <summary>
        /// 延迟时间
        /// </summary>
        /// <returns></returns>
        private long GetDelaytime(MagicBox.Models.IAlert alert)
        {
            long result = 0;
            DateTime startDate;//服务启动时间
            TimeSpan ts;
            double tms;
            switch (alert.FrequencyType)
            {
                case emFrequencyType.Year:
                    #region year
                    startDate = Convert.ToDateTime(Convert.ToDateTime(DateTime.Now.Year.ToString() + "-" + alert.Frequency));
                    if (startDate < DateTime.Now)
                    {
                        startDate = startDate.AddYears(1);
                    }
                    ts = startDate - DateTime.Now;
                    tms = ts.TotalMilliseconds;
                    if (tms <= 0)
                    {
                        tms = (startDate.AddDays(1) - startDate).TotalMilliseconds + tms;
                    }
                    result = long.Parse(tms.ToString("F0"));
                    break;
                #endregion
                case emFrequencyType.Month:
                    #region month
                    startDate = Convert.ToDateTime(Convert.ToDateTime(DateTime.Now.Year.ToString() + "-" + DateTime.Now.Month.ToString() + "-" + alert.Frequency));
                    if (startDate < DateTime.Now)
                    {
                        startDate = startDate.AddMonths(1);
                    }
                    ts = startDate - DateTime.Now;
                    tms = ts.TotalMilliseconds;
                    if (tms <= 0)
                    {
                        tms = (startDate.AddDays(1) - startDate).TotalMilliseconds + tms;
                    }
                    result = long.Parse(tms.ToString("F0"));
                    break;
                #endregion
                case emFrequencyType.Week:
                    #region week
                    var preWeek = Convert.ToInt32(alert.Frequency.Substring(0, 1));//星期几,每周一
                    var curWeek = (Convert.ToInt32(DateTime.Now.DayOfWeek.ToString("D")) + 1);//当前是周几
                    double day;
                    if (preWeek >= curWeek)
                    {
                        day = preWeek - curWeek;
                    }
                    else
                    {
                        day = 7 - curWeek + preWeek;
                    }
                    startDate = Convert.ToDateTime(DateTime.Now.AddDays(Convert.ToDouble(day)).ToString("yyyy-MM-dd") + alert.Frequency.Substring(1));
                    ts = startDate - DateTime.Now;
                    tms = ts.TotalMilliseconds;
                    if (tms <= 0)
                    {
                        tms = (startDate.AddDays(1) - startDate).TotalMilliseconds + tms;
                    }
                    result = long.Parse(tms.ToString("F0"));
                    break;
                #endregion
                case emFrequencyType.Day:
                    #region day
                    startDate = Convert.ToDateTime(DateTime.Now.ToString("yyyy-MM-dd") + " " + alert.Frequency);
                    ts = startDate - DateTime.Now;
                    tms = ts.TotalMilliseconds;
                    if (tms <= 0)
                    {
                        tms = (startDate.AddDays(1) - startDate).TotalMilliseconds + tms;
                    }
                    result = long.Parse(tms.ToString("F0"));
                    break;
                    #endregion
            }
            return result;
        }

        /// <summary>
        /// 执行警报
        /// </summary>
        /// <param name="state"></param>
        private void Running(object state)
        {
            try
            {
                if (isRunning == false)
                {
                    isRunning = true;


                    var alert = (state as MagicBox.Models.Alert);
                    var db = MagicBox.Database.DatabaseFactory.CreateDatabase();
                    if (alert.AlertType == emAlertType.Alert)
                    {
                        #region 需要提醒内容
                        if (alert.ShowType == emShowType.Matrix)
                        {
                            #region 表格显示
                            var dt = db.ExecuteDataTable(alert.QueryString);
                            if (dt.Rows.Count > 0)
                            {
                                sendMessage(alert.Name, dt, alert.ColNameForUser, alert.ColNameForContent, alert.ColNameForEmail);
                            }
                            #endregion
                        }
                        else
                        {
                            #region 文本提示
                            var result = db.ExecuteScalar(alert.QueryString);
                            if (result != null)
                            {
                                sendMessage(alert.AlertLines, alert.Name, result.ToString());
                            }
                            #endregion
                        }
                        #endregion  
                    }
                    else
                    {
                        #region 无需提醒，只需执行即可
                        var result = db.ExecuteScalar(alert.QueryString);
                        #endregion
                    }


                    isRunning = false;
                }
            }
            catch (Exception ex)
            {
                isRunning = false;
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 发送文件消息内容
        /// </summary>
        /// <param name="alertLines"></param>
        /// <param name="subject"></param>
        /// <param name="content"></param>
        private void sendMessage(IAlertLines alertLines, string subject, string content)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {
                foreach (var line in alertLines)
                {
                    try
                    {
                        var entity = new SendMessageEntity
                        {
                            toUser = line.UserId,
                            subject = subject,
                            content = content,
                            currentDate = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                            toMailAddress = line.isEmail == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes ? line.EmailAddress : null
                        };
                        var requestJson = JsonConvert.SerializeObject(entity);
                        Logger.Writer($"===============================================================\r\n推送内容：\r\n" + requestJson);
                        var resultJson = WebApiMethod.PostMethod(oaURL + "/api/MessageRecords/SendMessage", requestJson, "application/json", true);
                        Logger.Writer($"OA操作结果\r\n{resultJson}\r\n===============================================================");

                        var result = JsonConvert.DeserializeObject<WebApiResponse>(resultJson);
                        if (result.RecordCount <= 0)
                        {
                            throw new Exception(result.data.ToString());
                        }

                    }
                    catch (Exception ex)
                    {
                        Logger.Writer($"给【{line.UserName}】推送内容时发生错误：{ex.Message}");
                    }
                }
            }
        }

        /// <summary>
        /// 根据表格数据发送消息
        /// </summary>
        /// <param name="subject"></param>
        /// <param name="dt"></param>
        /// <param name="colNameForUserId"></param>
        /// <param name="colNameForContent"></param>
        private void sendMessage(string subject, DataTable dt, string colNameForUserId, string colNameForContent, string colNameForEmail)
        {
            var oaURL = ConfigurationManager.AppSettings["SOUrl"];
            var oaUser = ConfigurationManager.AppSettings["SOUser"];
            var oaPwd = ConfigurationManager.AppSettings["SOPwd"];
            var headers = new WebHeaderCollection();
            headers.Add("Authorization", "Basic bWFnaWM6MTIzNA==");
            if (WebApiMethod.Login(oaURL + "/Token", oaUser, oaPwd, headers))
            {

                foreach (DataRow row in dt.Rows)
                {
                    try
                    {
                        var entity = new SendMessageEntity
                        {
                            toUser = Convert.ToInt32(row[colNameForUserId].ToString()),
                            subject = subject,
                            content = row[colNameForContent].ToString(),
                            currentDate = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                            toMailAddress = colNameForEmail == null ? null : row[colNameForEmail].ToString()
                        };
                        var requestJson = JsonConvert.SerializeObject(entity);
                        Logger.Writer($"===============================================================\r\n推送内容：\r\n" + requestJson);
                        var resultJson = WebApiMethod.PostMethod(oaURL + "/api/MessageRecords/SendMessage", requestJson, "application/json", true);
                        Logger.Writer($"OA操作结果\r\n{resultJson}\r\n===============================================================");

                        var result = JsonConvert.DeserializeObject<WebApiResponse>(resultJson);
                        if (result.RecordCount <= 0)
                        {
                            throw new Exception(result.data.ToString());
                        }

                    }
                    catch (Exception ex)
                    {
                        Logger.Writer($"给【{row[colNameForUserId].ToString()}】推送内容时发生错误：{ex.Message}");
                    }
                }
            }
        }
        #endregion

        public void Stop()
        {
            try
            {
                stop = true;
            }
            catch (Exception ex)
            {

                Logger.Writer(ex);
            }
        }
    }
}
