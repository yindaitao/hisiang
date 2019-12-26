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
        public void Run()
        {
            try
            {
                var threads = new List<Thread>();
                var parser = new BusinessObjectParser();
                while (true)
                {
                    //var cri = new Criteria();
                    //var con = cri.Conditions.New();
                    //con.FieldName = "Activated";
                    //con.Operation = emOperateSymbol.EQUAL;
                    //con.ConditionValue = "Y";
                    //con.Relationship = Relationship.AND;
                    //con = cri.Conditions.New();
                    //con.FieldName = "isRunning";
                    //con.Operation = emOperateSymbol.EQUAL;
                    //con.ConditionValue = "Y";
                    var result = parser.Search<IAlert>();
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                    foreach (var alert in result.BusinessObjects)
                    {
                        if (alert.Activated == MagicBox.Core.Data.Enumerator.emYesOrNo.No || alert.isRunning == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                        {
                            var thread = threads.Where(key => key.Name == alert.Code).FirstOrDefault();
                            thread.Abort();
                        }
                        if (alert.Activated == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && alert.isRunning == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            var thread = threads.Where(key => key.Name == alert.Code).FirstOrDefault();
                            if (thread != null)
                            {
                                //if (thread.ThreadState == ThreadState.Stopped) threads.Remove(thread);
                                continue;
                            }
                            var sc = new ServiceConfig();
                            sc.UniqueID = alert.Code;
                            sc.ServiceName = alert.Name;
                            sc.FrequencyType = alert.FrequencyType;
                            sc.IntervalType = alert.IntervalType;
                            sc.Frequency = alert.Frequency;
                            sc.ShowType = alert.ShowType;
                            sc.Query = alert.QueryString;
                            sc.AlertLines = alert.AlertLines;
                            thread = new Thread(DoWork);
                            thread.Name = sc.UniqueID;
                            thread.Start(sc);
                            threads.Add(thread);
                        }
                    }

                    Thread.Sleep(1000);
                }

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        object Locker = new object();
        /// <summary>
        /// 获取配置信息指定的频率
        /// </summary>
        /// <returns></returns>
        private long GetFrequecy(ServiceConfig sc)
        {
            double Milliseconds = 0;
            if (sc.IntervalType == null) return long.Parse(Milliseconds.ToString("F0"));
            switch (sc.IntervalType)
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
            return long.Parse((Milliseconds * Convert.ToInt32(sc.Frequency)).ToString("F0"));
        }

        /// <summary>
        /// 延迟时间
        /// </summary>
        /// <returns></returns>
        private long GetDelaytime(ServiceConfig sc)
        {
            long result = 0;
            DateTime startDate;//服务启动时间
            TimeSpan ts;
            double tms;
            switch (sc.FrequencyType)
            {
                case emFrequencyType.Year:
                    #region year
                    startDate = Convert.ToDateTime(Convert.ToDateTime(DateTime.Now.Year.ToString() + "-" + sc.Frequency));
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
                    startDate = Convert.ToDateTime(Convert.ToDateTime(DateTime.Now.Year.ToString() + "-" + DateTime.Now.Month.ToString() + "-" + sc.Frequency));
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
                    var preWeek = Convert.ToInt32(sc.Frequency.Substring(0, 1));//星期几,每周一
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
                    startDate = Convert.ToDateTime(DateTime.Now.AddDays(Convert.ToDouble(day)).ToString("yyyy-MM-dd") + sc.Frequency.Substring(1));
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
                    startDate = Convert.ToDateTime(DateTime.Now.ToString("yyyy-MM-dd") + " " + sc.Frequency);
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


        private void DoWork(object state)
        {
            try
            {
                try
                {
                    lock (Locker)
                    {
                        var sc = state as ServiceConfig;
                        long Delaytime = GetDelaytime(sc);//延迟时间                        
                        long Period = GetFrequecy(sc);//间隔时间                        
                        var tc = new Timer(running, state, Delaytime, Period);
                        //Logger.Writer(this.Setting.ServiceName + " 启动时间：" + Delaytime.ToString() + " 间隔时间：" + Period.ToString());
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
        bool isRunning = false;
        private void running(object state)
        {
            try
            {
                if (isRunning == false)
                {
                    isRunning = true;
                    var sc = (state as ServiceConfig);
                    var db = MagicBox.Database.DatabaseFactory.CreateDatabase();
                    if (sc.ShowType == emShowType.Matrix)
                    {
                        var dt = db.ExecuteDataTable(sc.Query);
                        if (dt.Rows.Count > 0)
                        {
                            sendMessage(sc.AlertLines, dt);
                        }
                    }
                    else
                    {
                        var result = db.ExecuteScalar(sc.Query);
                        if (result != null)
                        {
                            sendMessage(sc.AlertLines, sc.ServiceName, result.ToString());
                        }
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

        private void sendMessage(IAlertLines alertLines, string subject, string content)
        {
            var oaURL = ConfigurationManager.AppSettings["OAURL"];
            var oaUser = ConfigurationManager.AppSettings["oaUser"];
            var oaPwd = ConfigurationManager.AppSettings["oaPwd"];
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
                            keyword1 = subject,
                            keyword2 = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss.fff")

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

        private void sendMessage(IAlertLines alertLines, DataTable dt)
        {

        }

        public void Stop()
        {
        }
    }
}
