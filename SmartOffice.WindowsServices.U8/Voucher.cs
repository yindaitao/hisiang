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
    /// 凭证接口
    /// </summary>
    public class Voucher : IWindowsService
    {
        public void Run()
        {
            try
            {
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
                con.ConditionValue = "JournalEntry";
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
                    try
                    {
                        #region 获取凭证数据 je
                        cri = new Criteria();
                        con = cri.Conditions.New();
                        con.FieldName = "DocEntry";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = task.BusinessOrderNo;
                        var resultSearchJE = parser.Search<IJournalEntry>(cri);
                        if (resultSearchJE.ResultFlag == false) throw new Exception(resultSearchJE.ResultMessage);
                        var je = resultSearchJE.BusinessObjects.FirstOrDefault();
                        if (je == null) throw new Exception($"【{task.BusinessOrderNo}】凭证不存在");
                        #endregion
                        #region 用友账套数据 ac
                        cri = new Criteria();
                        con = cri.Conditions.New();
                        con.FieldName = "ACCode";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = je.InvCompanyId;
                        var resultSearchAC = parser.Search<IAccountingCompany>(cri);
                        if (resultSearchAC.ResultFlag == false) throw new Exception(resultSearchAC.ResultMessage);
                        var ac = resultSearchAC.BusinessObjects.FirstOrDefault();
                        if (ac == null) throw new Exception($"【{je.InvCompanyId}】记账公司不存在");
                        if (string.IsNullOrEmpty(ac.FSInterfase) || string.IsNullOrEmpty(ac.FSUserId)) throw new Exception("记账公司的财务系统接口不存在。");
                        #endregion

                        #region voucher xml
                        //读取模板
                        var xml = new XmlDocument();
                        xml.Load(AppDomain.CurrentDomain.BaseDirectory + @"/template/Voucher.xml");
                        xml.SelectSingleNode("//ufinterface").Attributes["sender"].Value = ac.FSUserId;//发送方,在用户EAI里进行设置
                        xml.SelectSingleNode("//ufinterface").Attributes["receiver"].Value = ac.FSUserId;//接收方,在用户EAI里进行设置
                        xml.SelectSingleNode("//ufinterface").Attributes["proc"].Value = "Add";//Add,Delete,Edit

                        #region head
                        xml.SelectSingleNode("//voucher_head/fiscal_year").InnerText = je.Year;
                        xml.SelectSingleNode("//voucher_head/accounting_period").InnerText = je.Period;
                        xml.SelectSingleNode("//voucher_head/voucher_id").InnerText = je.VoucherNo;
                        xml.SelectSingleNode("//voucher_head/date").InnerText = je.DocDate.ToString("yyyy-MM-dd");
                        xml.SelectSingleNode("//voucher_head/enter").InnerText = je.Enter;
                        #endregion
                        #region body
                        var oldNote = xml.SelectSingleNode("//voucher_body/entry");
                        xml.SelectSingleNode("//voucher_body/entry").RemoveAll();
                        foreach (var line in je.JournalEntryLines)
                        {
                            oldNote.SelectSingleNode("entry_id").InnerText = line.LineNum.ToString();
                            oldNote.SelectSingleNode("account_code").InnerText = line.AcctCode;
                            oldNote.SelectSingleNode("abstract").InnerText = line.AbstractContent;
                            oldNote.SelectSingleNode("natural_debit_currency").InnerText = line.Debit.ToString();
                            oldNote.SelectSingleNode("natural_credit_currency").InnerText = line.Credit.ToString();
                            oldNote.SelectSingleNode("settlement").InnerText = line.Settlement;
                            oldNote.SelectSingleNode("document_id").InnerText = line.DocumentNo;
                            oldNote.SelectSingleNode("document_date").InnerText = line.DocumentDate.Value.ToString("yyyy-MM-dd");
                            oldNote.SelectSingleNode("currency").InnerText = line.Currency;
                            oldNote.SelectSingleNode("unit_price").InnerText = line.Price.ToString();
                            oldNote.SelectSingleNode("exchange_rate2").InnerText = line.ExchangeRate.ToString();
                            oldNote.SelectSingleNode("debit_quantity").InnerText = line.Quantity.ToString();
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='dept_id']").InnerText = line.dept_id;
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='personnel_id']").InnerText = line.cperson_id;
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='cust_id']").InnerText = line.ccus_id;
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='supplier_id']").InnerText = line.csup_id;
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='item_id']").InnerText = line.citem_id;
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='item_class']").InnerText = line.item_class;
                            oldNote.SelectSingleNode("auxiliary_accounting/item[name='operator']").InnerText = line.SaleName;
                            #region 现金流
                            var oldCashFlowNote = oldNote.SelectSingleNode("detail/cash_flow_statement");
                            oldNote.SelectSingleNode("detail/cash_flow_statement").RemoveAll();
                            foreach (var cashFlow in line.JournalEntryLineCashFlows)
                            {

                                oldCashFlowNote.SelectSingleNode("cash_flow").Attributes["cash_item"].Value = cashFlow.cash_item;
                                oldCashFlowNote.SelectSingleNode("cash_flow").Attributes["natural_debit_currency"].Value = cashFlow.Debit.ToString();
                                oldCashFlowNote.SelectSingleNode("cash_flow").Attributes["natural_credit_currency"].Value = cashFlow.Credit.ToString();

                                oldNote.SelectSingleNode("detail/cash_flow_statement").AppendChild(oldCashFlowNote);
                            }
                            #endregion
                            xml.SelectSingleNode("voucher").AppendChild(oldNote);
                        }
                        #endregion
                        #endregion

                        //提交数据
                        var resultXml = WebApiMethod.PostMethod(ac.FSInterfase, xml.OuterXml, "application/xml");
                        #region 返回结果的处理
                        xml = new XmlDocument();
                        xml.LoadXml(resultXml);
                        var rntCode = xml.SelectSingleNode("//ufinterface/item").Attributes["succeed"].Value;
                        if (rntCode == "0")
                        {
                            je.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            je.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                        }
                        else if (rntCode == "1")
                        {
                            Console.WriteLine("凭证已经存在,不能保存");
                        }
                        else
                        {
                            je.Remarks = resultXml;
                        }
                        #endregion

                        var resultSaveJE = parser.Save<IJournalEntry>(je);
                        if (resultSaveJE.ResultFlag == false) throw new Exception(resultSaveJE.ResultMessage);

                        #region task handle
                        if (je.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && je.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close)
                        {
                            task.IsHandle = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            task.HandleDate = DateTime.Now;
                            var resultSaveTask = parser.Save<ITasks>(task);
                            if (resultSaveTask.ResultFlag == false) throw new Exception(resultSaveTask.ResultMessage);
                        }
                        #endregion
                    }
                    catch (Exception ex)
                    {
                        Logger.Writer(ex);
                    }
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
