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
                        xml.SelectSingleNode("//voucher_head/posting_date").InnerText = je.DocDate.ToString("yyyy-MM-dd");
                        xml.SelectSingleNode("//attachment_number").InnerText = je.JeBills.ToString();
                        #endregion
                        #region body
                        var oldNodeString = xml.SelectSingleNode("//voucher_body/entry").OuterXml;
                        var deleteNode = xml.SelectSingleNode("//voucher_body/entry");
                        deleteNode.ParentNode.RemoveChild(deleteNode);
                        foreach (var line in je.JournalEntryLines)
                        {
                            var newNode = new XmlDocument();
                            newNode.LoadXml(oldNodeString);

                            newNode.SelectSingleNode("//entry_id").InnerText = line.LineNum.ToString();
                            newNode.SelectSingleNode("//account_code").InnerText = line.AcctCode;
                            newNode.SelectSingleNode("//abstract").InnerText = line.AbstractContent;
                            newNode.SelectSingleNode("//natural_debit_currency").InnerText = getValue(line.Debit);
                            newNode.SelectSingleNode("//natural_credit_currency").InnerText = getValue(line.Credit);
                            newNode.SelectSingleNode("//settlement").InnerText = line.Settlement;
                            newNode.SelectSingleNode("//document_id").InnerText = line.DocumentNo;
                            newNode.SelectSingleNode("//document_date").InnerText = getValue(line.DocumentDate);
                            newNode.SelectSingleNode("//currency").InnerText = line.Currency;
                            newNode.SelectSingleNode("//unit_price").InnerText = getValue(line.Price);
                            newNode.SelectSingleNode("//exchange_rate2").InnerText = getValue(line.ExchangeRate);
                            newNode.SelectSingleNode("//debit_quantity").InnerText = getValue(line.Quantity);
                            newNode.SelectSingleNode("//debit_quantity").InnerText = getValue(line.Quantity);
                            newNode.SelectSingleNode("//debit_quantity").InnerText = getValue(line.Quantity);
                            newNode.SelectSingleNode("//debit_quantity").InnerText = getValue(line.Quantity);
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='dept_id']").InnerText = line.dept_id;
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='personnel_id']").InnerText = line.cperson_id;
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='cust_id']").InnerText = line.ccus_id;
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='supplier_id']").InnerText = line.csup_id;
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='item_id']").InnerText = line.citem_id;
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='item_class']").InnerText = line.item_class;
                            newNode.SelectSingleNode("//auxiliary_accounting/item[@name='operator']").InnerText = line.SaleName;

                            #region 现金流
                            var oldCashFlowNodeString = newNode.SelectSingleNode("//detail/cash_flow_statement").OuterXml;
                            var deleteLineNode = newNode.SelectSingleNode("//detail/cash_flow_statement");
                            deleteLineNode.ParentNode.RemoveChild(deleteLineNode);
                            foreach (var cashFlow in line.JournalEntryLineCashFlows)
                            {
                                var newCashFlowXml = new XmlDocument();
                                newCashFlowXml.LoadXml(oldCashFlowNodeString);
                                newCashFlowXml.SelectSingleNode("//cash_flow").Attributes["cash_item"].Value = cashFlow.CashItem;
                                newCashFlowXml.SelectSingleNode("//cash_flow").Attributes["natural_debit_currency"].Value = getValue(line.Debit);
                                newCashFlowXml.SelectSingleNode("//cash_flow").Attributes["natural_credit_currency"].Value = getValue(line.Credit);

                                var newCashFlowNode = newNode.SelectSingleNode("//detail/code_remark_statement").OwnerDocument.ImportNode(newCashFlowXml.LastChild, true);
                                newNode.SelectSingleNode("//detail").AppendChild(newCashFlowNode);
                                //newNode.SelectSingleNode("//detail").AppendChild(newCashFlowXml.LastChild);
                            }
                            #endregion

                            var node = xml.SelectSingleNode("//voucher/voucher_body").OwnerDocument.ImportNode(newNode.LastChild, true);
                            xml.SelectSingleNode("//voucher/voucher_body").AppendChild(node);
                        }
                        #endregion
                        #endregion
                        //var xml1 = new XmlDocument();
                        //xml1.Load(@"D:\c财务\Request.xml");
                        //提交数据
                        var resultXml = WebApiMethod.PostMethod(ac.FSInterfase, xml.OuterXml, "application/xml", false);
                        #region 返回结果的处理
                        xml = new XmlDocument();
                        xml.LoadXml(resultXml);
                        var rntCode = xml.SelectSingleNode("//ufinterface/item").Attributes["succeed"].Value;
                        if (rntCode == "0")
                        {
                            je.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            je.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                            var u8voucher_id = xml.SelectSingleNode("//ufinterface/item").Attributes["u8voucher_id"].Value;
                            je.VoucherNo = u8voucher_id;
                        }
                        else
                        {
                            je.Remarks = resultXml;
                        }
                        var resultSaveJE = parser.Save<IJournalEntry>(je);
                        if (resultSaveJE.ResultFlag == false) throw new Exception(resultSaveJE.ResultMessage);
                        #endregion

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
        //同步凭证
        public WebApiResponse PushJE2U8(int DocEntry)
        {
            try
            {
                var parser = new BusinessObjectParser();
                #region 获取凭证数据 je
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = DocEntry;
                var resultSearchJE = parser.Search<V_FI_JournalEntry>(cri);
                if (resultSearchJE.ResultFlag == false) throw new Exception(resultSearchJE.ResultMessage);
                var je = resultSearchJE.BusinessObjects.FirstOrDefault();
                if (je == null) throw new Exception($"【{DocEntry}】凭证不存在");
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
                xml.SelectSingleNode("//voucher_head/fiscal_year").InnerText = je.AcctYear.ToString();
                xml.SelectSingleNode("//voucher_head/accounting_period").InnerText = je.AcctPeriod.ToString();
                xml.SelectSingleNode("//voucher_head/voucher_id").InnerText = je.JeNo;
                xml.SelectSingleNode("//voucher_head/date").InnerText = je.JeDate.ToString("yyyy-MM-dd");
                xml.SelectSingleNode("//voucher_head/enter").InnerText = je.TallyerName;
                xml.SelectSingleNode("//voucher_head/posting_date").InnerText = je.JeDate.ToString("yyyy-MM-dd");
                xml.SelectSingleNode("//attachment_number").InnerText = je.JeBills.ToString();
                #endregion
                #region body
                var oldNodeString = xml.SelectSingleNode("//voucher_body/entry").OuterXml;
                var deleteNode = xml.SelectSingleNode("//voucher_body/entry");
                deleteNode.ParentNode.RemoveChild(deleteNode);
                foreach (var line in je.FI_JournalEntry_Lines)
                {
                    var newNode = new XmlDocument();
                    newNode.LoadXml(oldNodeString);

                    newNode.SelectSingleNode("//entry_id").InnerText = line.LineNum.ToString();
                    newNode.SelectSingleNode("//account_code").InnerText = line.ActCode;
                    newNode.SelectSingleNode("//abstract").InnerText = line.Abstract;
                    newNode.SelectSingleNode("//natural_debit_currency").InnerText = getValue(line.Debit);
                    newNode.SelectSingleNode("//natural_credit_currency").InnerText = getValue(line.Credit);
                    newNode.SelectSingleNode("//settlement").InnerText = line.SettType;
                    newNode.SelectSingleNode("//document_id").InnerText = line.BillNum;
                    newNode.SelectSingleNode("//document_date").InnerText = getValue(line.BillDate);
                    newNode.SelectSingleNode("//bill_date").InnerText = getValue(line.BillDate);
                    newNode.SelectSingleNode("//currency").InnerText = line.Currency;
                    newNode.SelectSingleNode("//unit_price").InnerText = getValue(line.UnitPrice);
                    newNode.SelectSingleNode("//exchange_rate2").InnerText = getValue(line.ExchRate);
                    if (line.Debit == 0 && line.Credit != 0)
                    {
                        newNode.SelectSingleNode("//primary_credit_amount").InnerText = getValue(line.FcMoney);  //贷方原币
                    }
                    else
                    {
                        newNode.SelectSingleNode("//primary_debit_amount").InnerText = getValue(line.FcMoney);  //借方原币
                    }

                    newNode.SelectSingleNode("//debit_quantity").InnerText = getValue(line.Quantity);
                    newNode.SelectSingleNode("//auxiliary_accounting/item[@name='dept_id']").InnerText = line.OrganizationCode;
                    newNode.SelectSingleNode("//auxiliary_accounting/item[@name='personnel_id']").InnerText = line.Indivi;
                    newNode.SelectSingleNode("//auxiliary_accounting/item[@name='cust_id']").InnerText = line.Custom;
                    newNode.SelectSingleNode("//auxiliary_accounting/item[@name='supplier_id']").InnerText = line.Vendor;
                    //newNode.SelectSingleNode("//auxiliary_accounting/item[@name='item_id']").InnerText = line.citem_id;
                    //newNode.SelectSingleNode("//auxiliary_accounting/item[@name='item_class']").InnerText = line.item_class;
                    //newNode.SelectSingleNode("//auxiliary_accounting/item[@name='operator']").InnerText = line.SaleName;

                    #region 现金流
                    var oldCashFlowNodeString = newNode.SelectSingleNode("//detail/cash_flow_statement").OuterXml;
                    var deleteLineNode = newNode.SelectSingleNode("//detail/cash_flow_statement");
                    deleteLineNode.ParentNode.RemoveChild(deleteLineNode);
                    foreach (var cashFlow in line.FI_JournalEntry_Prjs)
                    {
                        var newCashFlowXml = new XmlDocument();
                        newCashFlowXml.LoadXml(oldCashFlowNodeString);
                        newCashFlowXml.SelectSingleNode("//cash_flow").Attributes["cash_item"].Value = cashFlow.PrjCode;
                        newCashFlowXml.SelectSingleNode("//cash_flow").Attributes["natural_debit_currency"].Value = getValue(line.Debit);
                        newCashFlowXml.SelectSingleNode("//cash_flow").Attributes["natural_credit_currency"].Value = getValue(line.Credit);

                        var newCashFlowNode = newNode.SelectSingleNode("//detail/code_remark_statement").OwnerDocument.ImportNode(newCashFlowXml.LastChild, true);
                        newNode.SelectSingleNode("//detail").AppendChild(newCashFlowNode);
                        //newNode.SelectSingleNode("//detail").AppendChild(newCashFlowXml.LastChild);
                    }
                    #endregion

                    var node = xml.SelectSingleNode("//voucher/voucher_body").OwnerDocument.ImportNode(newNode.LastChild, true);
                    xml.SelectSingleNode("//voucher/voucher_body").AppendChild(node);
                }
                #endregion
                #endregion
                //var xml1 = new XmlDocument();
                //xml1.Load(@"D:\c财务\Request.xml");
                //提交数据
                var resultXml = WebApiMethod.PostMethod(ac.FSInterfase, xml.OuterXml, "application/xml", false);
                #region 返回结果的处理
                xml = new XmlDocument();
                xml.LoadXml(resultXml);
                var rntCode = xml.SelectSingleNode("//ufinterface/item").Attributes["succeed"].Value;
                var dsc = xml.SelectSingleNode("//ufinterface/item").Attributes["dsc"].Value;
                return new WebApiResponse
                {
                    RecordCount = int.Parse(rntCode),
                    data = dsc
                };
                //if (rntCode == "0")
                //{
                //    je.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                //    je.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Close;
                //    var u8voucher_id = xml.SelectSingleNode("//ufinterface/item").Attributes["u8voucher_id"].Value;
                //    je.JeNo = u8voucher_id;
                //}
                //else
                //{
                //    je.Remarks = resultXml;
                //}
                //var resultSaveJE = parser.Save<IJournalEntry>(je);
                //if (resultSaveJE.ResultFlag == false) throw new Exception(resultSaveJE.ResultMessage);
                //#endregion

                //#region task handle
                //if (je.Closed == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && je.DocStatus == MagicBox.Core.Data.Enumerator.emDocStatus.Close)
                //{
                //    task.IsHandle = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                //    task.HandleDate = DateTime.Now;
                //    var resultSaveTask = parser.Save<ITasks>(task);
                //    if (resultSaveTask.ResultFlag == false) throw new Exception(resultSaveTask.ResultMessage);
                //}
                #endregion
            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = ex.Message
                };
            }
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




        public void Stop()
        {
        }
    }
}
