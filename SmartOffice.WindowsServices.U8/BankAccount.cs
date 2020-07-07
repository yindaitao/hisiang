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
    public class BankAccount : IWindowsService
    {
        public void Run()
        {
            try
            {
                //1、获取可行的任务
                //2、抓取待同步的对账单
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
                con.ConditionValue = "BankAccount";
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "IsHandle";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                var parser = new BusinessObjectParser();
                var resultSearch = parser.Search<ITasks>(cri);
                if (resultSearch.ResultFlag == false) throw new Exception(resultSearch.ResultMessage);
                #endregion


                foreach (var task in resultSearch.BusinessObjects)
                {
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "DocEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = task.BusinessOrderNo;
                    var resultSearchba = parser.Search<IBankAccount>(cri);
                    if (resultSearchba.ResultFlag == false) throw new Exception(resultSearchba.ResultMessage);
                    var ba = resultSearchba.BusinessObjects.FirstOrDefault();
                    if (ba == null) throw new Exception($"【{task.BusinessOrderNo}】银行对账单不存在");

                    #region 用友账套数据 ac
                    cri = new Criteria();
                    con = cri.Conditions.New();
                    con.FieldName = "ACCode";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = ba.InvCompanyId;
                    var resultSearchAC = parser.Search<IAccountingCompany>(cri);
                    if (resultSearchAC.ResultFlag == false) throw new Exception(resultSearchAC.ResultMessage);
                    var ac = resultSearchAC.BusinessObjects.FirstOrDefault();
                    if (ac == null) throw new Exception($"【{ba.InvCompanyId}】记账公司不存在");
                    if (string.IsNullOrEmpty(ac.FSInterfase) || string.IsNullOrEmpty(ac.FSUserId)) throw new Exception("记账公司的财务系统接口不存在。");
                    #endregion
                    #region run
                    #region 供应商 

                    //读取模板
                    var xml = new XmlDocument();
                    xml.Load(AppDomain.CurrentDomain.BaseDirectory + @"/template/BankAccount.xml");
                    xml.SelectSingleNode("//ufinterface").Attributes["sender"].Value = ac.FSUserId;//发送方,在用户EAI里进行设置
                    xml.SelectSingleNode("//ufinterface").Attributes["receiver"].Value = ac.FSUserId;//接收方,在用户EAI里进行设置
                    xml.SelectSingleNode("//ufinterface").Attributes["proc"].Value = "Add";//Add,Delete,Edit

                    #region body
                    var oldNodeString = xml.SelectSingleNode("//ufinterface/bankaccount").OuterXml;
                    var deleteNode = xml.SelectSingleNode("//ufinterface/bankaccount");
                    deleteNode.ParentNode.RemoveChild(deleteNode);
                    foreach (var line in ba.BankAccountLines)
                    {
                        var newNode = new XmlDocument();
                        newNode.LoadXml(oldNodeString);

                        newNode.SelectSingleNode("//date").InnerText = line.BusinessDate.Value.ToString("yyyy-MM-dd");
                        newNode.SelectSingleNode("//subjectcode").InnerText = MagicBox.Common.ConvertEx.GetEnumValue(ba.AccountCode);
                        newNode.SelectSingleNode("//balancetype").InnerText = null;
                        newNode.SelectSingleNode("//balanceno").InnerText = line.SerialNum;
                        if (line.Debit == 0)
                        {
                            newNode.SelectSingleNode("//debitorcredit").InnerText = "借";//方向            填写“借”或“贷”	
                            newNode.SelectSingleNode("//money").InnerText = getValue(line.Credit);
                        }
                        else
                        {
                            newNode.SelectSingleNode("//debitorcredit").InnerText = "贷";//方向            填写“借”或“贷”	
                            newNode.SelectSingleNode("//money").InnerText = getValue(line.Debit);
                        }

                        newNode.SelectSingleNode("//balance").InnerText = null;
                        newNode.SelectSingleNode("//flag").InnerText = null;//对账标志
                        newNode.SelectSingleNode("//beginflag").InnerText = null;
                        newNode.SelectSingleNode("//bdelete").InnerText = null;

                        var node = xml.SelectSingleNode("//ufinterface").OwnerDocument.ImportNode(newNode.LastChild, true);
                        xml.SelectSingleNode("//ufinterface").AppendChild(node);
                    }
                    #endregion

                    var resultXml = WebApiMethod.PostMethod(ac.FSInterfase, xml.OuterXml, "application/xml");
                    xml = new XmlDocument();
                    xml.LoadXml(resultXml);
                    var rntCode = xml.SelectSingleNode("//ufinterface/item").Attributes["succeed"].Value;
                    if (rntCode != "0" && rntCode != "101")//101表示此数据已添加过
                    {
                        Logger.Writer(resultXml);
                    }

                    #endregion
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


        private string getValue(DateTime? value)
        {
            if (value == null)
                return null;
            else
                return value.Value.ToString("yyyy-MM-dd");
        }

        private string getValue(decimal? value)
        {
            if (value == null)
                return null;
            else
                return value.Value.ToString();
        }

    }
}
