using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Log;
using MagicBox.Models;
using MagicBox.WindowsServices.Common;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Xml;

namespace SmartOffice.WindowsServices.U8
{
    /// <summary>
    /// 供应商同步
    /// </summary>
    public class Vendor : IWindowsService
    {
        public void Run()
        {
            try
            {
                //1、获取可行的任务
                //2、查看业务伙伴是客户还是供应商
                //3、拼接XML
                //3、调用用友的接口
                //4、查看返回结果
                #region 待处理的任务
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = @const.company;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "BusinessType";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "BusinessPartner";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "IsHandle";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                var parser = new BusinessObjectParser();
                var resultSearch = parser.Search<ITasks>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                #endregion
                var usslist = new List<U8SysSetting>();
                #region 获取用友账套配置数据
                cri = new Criteria();
                con = cri.Conditions.New();
                con.FieldName = "Activated";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "Y";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = @const.company;
                var resultSearchAC = parser.Search<IAccountingCompany>(cri);
                if (resultSearchAC.ResultFlag == false) throw new Exception(resultSearchAC.ResultMessage);
                foreach (var ac in resultSearchAC.BusinessObjects)
                {
                    if (string.IsNullOrEmpty(ac.FSInterfase)) continue;

                    usslist.Add(new U8SysSetting
                    {
                        URL = ac.FSInterfase,
                        User = ac.FSUserId
                    });

                }
                #endregion

                foreach (var task in resultSearch.BusinessObjects)
                {
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "BPCode";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = task.BusinessOrderNo;
                    var resultSearchBP = parser.Search<IBusinessPartner>(cri);
                    if (resultSearchBP.ResultFlag == false) throw new Exception(resultSearchBP.ResultMessage);
                    var BP = resultSearchBP.BusinessObjects.FirstOrDefault();
                    if (BP == null) throw new Exception($"【{task.BusinessOrderNo}】业务伙伴不存在");

                    #region run
                    foreach (var uss in usslist)
                    {
                        if (BP.isCustomer == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            #region 客户
                            
                            //读取模板
                            var xml = new XmlDocument();
                            xml.Load(AppDomain.CurrentDomain.BaseDirectory + @"/template/Customer.xml");
                            xml.SelectSingleNode("//ufinterface").Attributes["sender"].Value = uss.User;//发送方,在用户EAI里进行设置
                            xml.SelectSingleNode("//ufinterface").Attributes["receiver"].Value = uss.User;//接收方,在用户EAI里进行设置
                            xml.SelectSingleNode("//ufinterface").Attributes["proc"].Value = "Add";//Add,Delete,Edit
                            xml.SelectSingleNode("//customer/code").InnerText = BP.BPCode;//编码
                            xml.SelectSingleNode("//customer/name").InnerText = "FRP" + BP.BPName;//名称
                            xml.SelectSingleNode("//customer/abbrname").InnerText = "FRP" + BP.BPName;//简称
                                                                                                        //xml.SelectSingleNode("//vendor/sort_code").InnerText = uss.GroupCode;//分类编码

                            var resultXml = WebApiMethod.PostMethod(uss.URL, xml.OuterXml, "application/xml");
                            xml = new XmlDocument();
                            xml.LoadXml(resultXml);
                            var rntCode = xml.SelectSingleNode("//ufinterface/item").Attributes["succeed"].Value;
                            if (rntCode != "0")//101表示此数据已添加过
                            {
                                Logger.Writer(resultXml);
                            }
                            #endregion
                        }
                        if (BP.isSupplier == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                        {
                            #region 供应商 

                            //读取模板
                            var xml = new XmlDocument();
                            xml.Load(AppDomain.CurrentDomain.BaseDirectory + @"/template/Vendor.xml");
                            xml.SelectSingleNode("//ufinterface").Attributes["sender"].Value = uss.User;//发送方,在用户EAI里进行设置
                            xml.SelectSingleNode("//ufinterface").Attributes["receiver"].Value = uss.User;//接收方,在用户EAI里进行设置
                            xml.SelectSingleNode("//ufinterface").Attributes["proc"].Value = "Add";//Add,Delete,Edit
                            xml.SelectSingleNode("//vendor/code").InnerText = BP.BPCode;//编码
                            xml.SelectSingleNode("//vendor/name").InnerText = "OA" + BP.BPName;//名称
                            xml.SelectSingleNode("//vendor/abbrname").InnerText = BP.ShortName;//简称

                            var resultXml = WebApiMethod.PostMethod(uss.URL, xml.OuterXml, "application/xml");
                            xml = new XmlDocument();
                            xml.LoadXml(resultXml);
                            var rntCode = xml.SelectSingleNode("//ufinterface/item").Attributes["succeed"].Value;
                            if (rntCode != "0" && rntCode != "101")//101表示此数据已添加过
                            {
                                Logger.Writer(resultXml);
                            }

                            #endregion
                        }

                    }
                    #endregion

                    task.IsHandle = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    task.HandleDate = DateTime.Now;
                    var resultSaveTask = parser.Save<ITasks>(task);
                    if (resultSaveTask.ResultFlag == false) throw new Exception(resultSaveTask.ResultMessage);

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
