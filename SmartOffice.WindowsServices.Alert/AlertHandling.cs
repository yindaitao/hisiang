using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using MagicBox.WindowsServices.Common;
using Newtonsoft.Json;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Configuration;
using System.Data;
using System.Linq;
using System.Net;
using System.Runtime.CompilerServices;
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


        public AlertHandling()
        {
            stop = false;
        }

        /// <summary>
        /// 启动
        /// </summary>
        public void Run()
        {
            try
            {
                var stateObjs = new alertList();
                stateObjs.PropertyChanged += StateObjs_PropertyChanged;
                var parser = new BusinessObjectParser();
                while (true)
                {
                    var result = parser.Search<IAlert>();
                    if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                    foreach (var alert in result.BusinessObjects)
                    {
                        if (alert.Activated == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && alert.isRunning == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            //判断警报是否已存在内存中
                            var stateobj = stateObjs.Where(key => key.name == alert.Code).FirstOrDefault();
                            if (stateobj == null)
                            {
                                //警报不存在
                                var thread = new Thread(DoWork);
                                stateobj = new stateObj
                                {
                                    name = alert.Code,
                                    description = alert.Name,
                                    thread = thread,
                                    alert = alert
                                };
                                thread.Name = alert.Code;
                                thread.Start(stateobj);
                                stateObjs.Add(stateobj);
                            }
                        }
                        else
                        {
                            var stateobj = stateObjs.Where(key => key.name == alert.Code).FirstOrDefault();
                            if (stateobj != null)
                            {
                                stateobj.myTimer.Dispose();
                                stateobj.thread.Abort();
                                stateObjs.Remove(stateobj);
                            }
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

        private void StateObjs_PropertyChanged(object sender, PropertyChangedEventArgs e)
        {
            try
            {
                var content = string.Empty;
                content += "服务发生变化：" + e.PropertyName + "\r\n";
                var list = sender as alertList;
                foreach (var obj in list)
                {
                    content += "  " + obj.name + " - " + obj.description + "\r\n";
                }
                Logger.Writer(content);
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
                        obj.Delaytime = GetDelaytime(alert);//延迟时间                        
                        obj.Period = GetFrequecy(alert);//间隔时间             
                        obj.isRunning = false;
                        Logger.Writer($"{obj.description}  延迟 & 间隔时间：{obj.Delaytime} & {obj.Period}");
                        var tc = new Timer(Running, obj, obj.Delaytime, obj.Period);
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

        #region 

        /// <summary>
        /// 获取配置信息指定的频率
        /// </summary>
        /// <returns></returns>
        private long GetFrequecy(MagicBox.Models.IAlert alert, bool isNext = false)
        {
            try
            {
                double Milliseconds = 0;
                double frequency = 1;
                switch (alert.FrequencyType)
                {
                    case emFrequencyType.Year:
                        if (isNext)
                        {
                            var startDate = Convert.ToDateTime(Convert.ToDateTime(DateTime.Now.AddYears(1).Year.ToString() + "-" + alert.Frequency));
                            var ts = startDate - DateTime.Now;
                            Milliseconds = ts.TotalMilliseconds;
                        }
                        break;
                    case emFrequencyType.Month:
                        if (isNext)
                        {
                            var currentDate = DateTime.Now.AddMonths(1);
                            var startDate = Convert.ToDateTime(Convert.ToDateTime(currentDate.Year.ToString() + "-" + currentDate.Month.ToString() + "-" + alert.Frequency));
                            var ts = startDate - DateTime.Now;
                            Milliseconds = ts.TotalMilliseconds;
                        }
                        break;
                    case emFrequencyType.Week:
                        if (isNext)
                        {
                            var startDate = Convert.ToDateTime(DateTime.Now.AddDays(7).ToString("yyyy-MM-dd") + alert.Frequency.Substring(1));
                            var ts = startDate - DateTime.Now;
                            Milliseconds = ts.TotalMilliseconds;
                        }
                        break;
                    case emFrequencyType.Day:
                        Milliseconds = 24 * 60 * 60 * 1000;
                        break;
                    case emFrequencyType.Interval:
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
                        frequency = Convert.ToDouble(string.IsNullOrEmpty(alert.Frequency) ? "0" : alert.Frequency);
                        break;
                    default:
                        Milliseconds = 0;
                        break;
                }
                return long.Parse((Milliseconds * frequency).ToString("F0"));
            }
            catch (Exception ex)
            {
                throw ex;
            }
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
                    var curWeek = Convert.ToInt32(DateTime.Now.DayOfWeek.ToString("D"));//当前是周几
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
                    if (startDate < DateTime.Now)
                    {
                        startDate = startDate.AddDays(7);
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
        #endregion 

        /// <summary>
        /// 执行警报
        /// </summary>
        /// <param name="state"></param>
        private void Running(object state)
        {
            var obj = state as stateObj;
            try
            {
                if (obj.isRunning == false)
                {
                    obj.isRunning = true;

                    obj = SendServices.Send(state);
                    Logger.Writer($"{obj.description} 已执行完毕！");

                    switch (obj.alert.FrequencyType)
                    {
                        case emFrequencyType.Year:
                        case emFrequencyType.Month:
                        case emFrequencyType.Week:
                            //间隔时间
                            obj.Period = GetFrequecy(obj.alert, true);
                            obj.myTimer.Change(obj.Period, 0);
                            break;
                    }

                    obj.isRunning = false;
                }

            }
            catch (Exception ex)
            {
                obj.isRunning = false;
                Logger.Writer(ex);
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


    internal class stateObj
    {
        /// <summary>
        /// 运行标志
        /// </summary>
        public bool isRunning { get; set; }

        public string name { get; set; }

        public string description { get; set; }

        public Thread thread { get; set; }
        public MagicBox.Models.IAlert alert { get; set; }
        public Timer myTimer { get; set; }

        /// <summary>
        /// 延迟时间
        /// </summary>
        public long Delaytime { get; set; }

        /// <summary>
        /// 间隔时间
        /// </summary>
        public long Period { get; set; }
    }

    internal class alertList : List<stateObj>, INotifyPropertyChanged
    {
        public event PropertyChangedEventHandler PropertyChanged;

        // This method is called by the Set accessor of each property.  
        // The CallerMemberName attribute that is applied to the optional propertyName  
        // parameter causes the property name of the caller to be substituted as an argument.  
        private void NotifyPropertyChanged([CallerMemberName] String propertyName = "")
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
        }

        public new void Add(stateObj obj)
        {
            base.Add(obj);
            NotifyPropertyChanged();
        }

        public new void Remove(stateObj obj)
        {
            base.Remove(obj);
            NotifyPropertyChanged();
        }
    }

}
