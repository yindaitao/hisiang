using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 财务凭证
    /// </summary>
    public class FI_JournalEntryManager : DocumentData<FI_JournalEntry>
    {
        public WebApiResponse CreateJournalEntry(CreateJEParaModel para)
        {
            try
            {
                var parser = new BusinessObjectParser();


                object obj = parser.ExecuteScalar($"SELECT 1 FROM dbo.FI_JournalEntry WHERE BaseEntry = '{para.DocEntry}' AND BaseType = '{para.ObjType}'");
                if (obj == null)//没有生成过凭证,存储过程创建一个
                {
                    List<V_FI_JournalEntry> list = new List<V_FI_JournalEntry>();//为了前端代码不改，返回给list
                    V_FI_JournalEntry journalEntry = new V_FI_JournalEntry();//凭证
                    string strPName = "";
                    switch (para.ObjType)
                    {
                        case "Reimbursement"://报销
                            strPName = "[P_CreateJE]";
                            break;
                        case "Payment"://付款
                            strPName = "[P_CreateJE_Payment]";
                            break;
                        case "Cash"://出纳
                            strPName = "[P_CreateJE_Cash]";
                            break;
                        case "Collection"://收款
                            strPName = "[P_CreateJE_Collection]";
                            break;
                        case "Borrow"://借款
                            strPName = "[P_CreateJE_Borrow]";
                            break;
                        case "Repayment"://借款
                            strPName = "[P_CreateJE_Repayment]";
                            break;
                        case "BusinessTravel"://差旅
                            strPName = "[P_CreateJE_BusinessTravel]";
                            break;
                        case "PePrePayment"://预付款
                            strPName = "[P_CreateJE_PePrePayment]";
                            break;
                        case "AdvanceReceive"://预收款
                            strPName = "[P_CreateJE_AdvanceReceive]";
                            break;
                        case "AccountsPayable"://应付款
                            strPName = "[P_CreateJE_AccountsPayable]";
                            break;
                        default:
                            throw new Exception("单据类型未设置财务模板");
                    }
                    DataSet ds = parser.ExecuteDataSet("EXEC " + strPName + para.DocEntry + "," + para.TemplateDocEntry);
                    if (int.Parse(ds.Tables[ds.Tables.Count - 1].Rows[0]["ErrCode"].ToString()) != 0)//有错误信息
                    {
                        return new WebApiResponse
                        {
                            RecordCount = 0,
                            data = ds.Tables[ds.Tables.Count - 1].Rows[0]["ErrMsg"]
                        };
                    }
                    ds.Tables[0].TableName = "FI_JournalEntry";
                    ds.Tables[1].TableName = "FI_JournalEntry_Lines";
                    ds.Tables[2].TableName = "FI_JournalEntry_Prjs";
                    string jeStr = Newtonsoft.Json.JsonConvert.SerializeObject(ds.Tables[0]);
                    journalEntry = Newtonsoft.Json.JsonConvert.DeserializeObject<List<V_FI_JournalEntry>>(jeStr)[0];
                    string jelineStr = Newtonsoft.Json.JsonConvert.SerializeObject(ds.Tables[1]);
                    List<V_FI_JournalEntry_Line> jeLines = Newtonsoft.Json.JsonConvert.DeserializeObject<List<V_FI_JournalEntry_Line>>(jelineStr);
                    string jePrjStr = Newtonsoft.Json.JsonConvert.SerializeObject(ds.Tables[2]);
                    List<V_FI_JournalEntry_Prj> jePrjs = Newtonsoft.Json.JsonConvert.DeserializeObject<List<V_FI_JournalEntry_Prj>>(jePrjStr);

                    foreach (V_FI_JournalEntry_Line line in jeLines)
                    {
                        foreach (V_FI_JournalEntry_Prj prj in jePrjs)
                        {
                            if (line.LineNum == prj.JeLineId)//关联关系
                            {
                                line.FI_JournalEntry_Prjs.Add(prj);
                            }
                        }
                        journalEntry.FI_JournalEntry_Lines.Add(line);
                    }

                    list.Add(journalEntry);
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = list
                    };
                }
                else
                {
                    var cri = new Criteria();

                    var con = cri.Conditions.New();
                    con.FieldName = "BaseEntry";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = para.DocEntry;
                    con.Relationship = Relationship.AND;

                    con = cri.Conditions.New();
                    con.FieldName = "BaseType";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = para.ObjType;
                    con.Relationship = Relationship.AND;

                    var result = parser.Search<V_FI_JournalEntry>(cri);
                    if (!result.ResultFlag)
                    {
                        throw new Exception("无此单据！");
                    }
                    List<V_FI_JournalEntry> list = new List<V_FI_JournalEntry>();
                    list.Add(result.BusinessObjects.FirstOrDefault());
                    return new WebApiResponse
                    {
                        RecordCount = 1,
                        data = list
                    };
                }



            }
            catch (Exception ex)
            {
                return new WebApiResponse { RecordCount = 0, data = ex.Message };
                throw;
            }

        }
        public WebApiResponse Save(FI_JournalEntry entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();

                foreach (FI_JournalEntry_Line line in entity.FI_JournalEntry_Lines)
                {
                    var InvCompanyId = "";
                    if (entity.InvCompanyId == "33")
                    {
                        InvCompanyId = "31";
                    }
                    else
                    {
                        InvCompanyId = entity.InvCompanyId;
                    }
                    var cri_line = new Criteria();
                    var con_line = cri_line.Conditions.New();
                    con_line.FieldName = "Code";
                    con_line.Operation = emOperateSymbol.EQUAL;
                    con_line.ConditionValue = line.ActCode;
                    con_line.Relationship = Relationship.AND;

                    con_line = cri_line.Conditions.New();
                    con_line.FieldName = "InvCompanyId";
                    con_line.Operation = emOperateSymbol.EQUAL;
                    con_line.ConditionValue = InvCompanyId;
                    con_line.Relationship = Relationship.AND;

                    con_line = cri_line.Conditions.New();
                    con_line.FieldName = "CompanyId";
                    con_line.Operation = emOperateSymbol.EQUAL;
                    con_line.ConditionValue = entity.CompanyId;

                    var result_Act = parser.Search<FI_Acco>(cri_line);
                    if (!result_Act.ResultFlag)
                    {
                        throw new Exception("无此单据！");
                    }
                    FI_Acco act = result_Act.BusinessObjects.FirstOrDefault();
                    if (act.Final == MagicBox.Core.Data.Enumerator.emYesOrNo.No)
                    {
                        throw new Exception($"第【{entity.FI_JournalEntry_Lines.IndexOf(line) + 1}】行，不是末级科目");
                    }

                }

                var companyId = UserManager.GetUser(CurrentUserId, parser).CompanyId;
                entity.CompanyId = companyId;
                var result = Save(entity, CurrentUserId, parser);//FI_JE 新表
                if (result.RecordCount <= 0) throw new Exception(result.data.ToString());

                #region 不再用老表
                //je 老表 同步用友用
                //JournalEntry jeModel = new JournalEntry();
                //jeModel.BaseEntry = entity.BaseEntry.ToString();
                //jeModel.BaseType = entity.BaseType;
                //jeModel.CompanyId = companyId;
                //jeModel.CreateDate = entity.CreateDate;
                //jeModel.CreatorId = entity.CreatorId;
                //jeModel.DocDate = entity.JeDate;
                //jeModel.DocNum = entity.JeNo;
                //jeModel.Enter = entity.TallyerName;
                //jeModel.InvCompanyId = entity.InvCompanyId;
                //jeModel.Period = entity.AcctPeriod.ToString();
                //jeModel.Year = entity.AcctYear.ToString();
                //jeModel.Remarks = entity.Remarks;
                //jeModel.VoucherNo = entity.JeNo;
                //jeModel.JeBills = entity.JeBills;
                //foreach (FI_JournalEntry_Line line in entity.FI_JournalEntry_Lines)
                //{
                //    //行
                //    JournalEntryLine jeLine = new JournalEntryLine();
                //    jeLine.AbstractContent = line.Abstract;
                //    jeLine.AcctCode = line.ActCode;
                //    var prjs = line.FI_JournalEntry_Prjs;
                //    if (prjs.Count() > 0)
                //    {
                //        jeLine.CashFlow = line.FI_JournalEntry_Prjs.FirstOrDefault().PrjClass == "CashFlow" ? MagicBox.Core.Data.Enumerator.emYesOrNo.Yes : MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                //    }

                //    jeLine.ccus_id = line.Custom;
                //    jeLine.cperson_id = line.Indivi;
                //    jeLine.Credit = line.Credit;
                //    jeLine.csup_id = line.Vendor;
                //    jeLine.Currency = line.Currency;
                //    jeLine.Debit = line.Debit;
                //    jeLine.dept_id = line.OrganizationCode;
                //    //jeLine.DocumentDate = line.BillDate;
                //    //jeLine.DocumentNo
                //    jeLine.InvCompanyId = entity.InvCompanyId;
                //    jeLine.LineNum = line.LineNum;
                //    jeLine.Price = line.UnitPrice;
                //    jeLine.Quantity = line.Quantity;
                //    jeLine.Remarks = line.Remarks;
                //    jeLine.SaleName = entity.TallyerName;
                //    jeLine.VisibleOrder = line.LineNum;
                //    foreach (FI_JournalEntry_Prj prj in line.FI_JournalEntry_Prjs)
                //    {
                //        //现金流
                //        JournalEntryLineCashFlow cashFlow = new JournalEntryLineCashFlow();
                //        cashFlow.CashItem = prj.PrjCode;
                //        cashFlow.CashConten= prj.PrjName;
                //        cashFlow.LineNum = prj.LineNum;
                //        cashFlow.ParentLineNum = prj.JeLineId;
                //        cashFlow.VisibleOrder = prj.LineNum;
                //        cashFlow.Remarks = prj.Remarks;
                //        jeLine.JournalEntryLineCashFlows.Add(cashFlow);
                //    }
                //    jeModel.JournalEntryLines.Add(jeLine);
                //}
                //var result_JE = parser.Save<JournalEntry>(jeModel);
                //if (!result_JE.ResultFlag) throw new Exception(result_JE.ResultMessage);
                #endregion



                #region 回写付款单据
                var cri = new Criteria();

                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.BaseEntry;
                con.Relationship = Relationship.AND;

                switch (entity.BaseType)//回写是否记账
                {
                    case "Borrow":
                        var result_Bro = parser.Search<Borrow>(cri);
                        if (!result_Bro.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Bro_Molde = result_Bro.BusinessObjects.FirstOrDefault();
                        Bro_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Bro_Molde.JournalEntry = entity.DocEntry.ToString();
                        var jeLine_Bro = entity.FI_JournalEntry_Lines.Where(s => s.LineRef4 == "KM_CXKM()");
                        if (jeLine_Bro.Count() > 0)//有冲销科目，回写借款单
                        {
                            Bro_Molde.WriteoffAco = jeLine_Bro.FirstOrDefault().ActCode;
                        }
                        //Bro_Molde. = entity.DocEntry.ToString();
                        var res_Save_Bro = parser.Save<Borrow>(Bro_Molde);
                        if (!res_Save_Bro.ResultFlag) throw new Exception(res_Save_Bro.ResultMessage);
                        break;
                    case "PePrePayment":
                        var result_Pe = parser.Search<PePrePayment>(cri);
                        if (!result_Pe.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Pe_Molde = result_Pe.BusinessObjects.FirstOrDefault();
                        Pe_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Pe_Molde.JournalEntry = entity.DocEntry.ToString();
                        var jeLine_Pe = entity.FI_JournalEntry_Lines.Where(s => s.LineRef4 == "KM_CXKM()");
                        if (jeLine_Pe.Count() > 0)//有冲销科目，回写借款单
                        {
                            Pe_Molde.WriteoffAco = jeLine_Pe.FirstOrDefault().ActCode;
                        }
                        //Pe_Molde. = entity.DocEntry.ToString();
                        var res_Save_Pe = parser.Save<PePrePayment>(Pe_Molde);
                        if (!res_Save_Pe.ResultFlag) throw new Exception(res_Save_Pe.ResultMessage);
                        break;
                    case "Payment"://付款
                        var result_Pay = parser.Search<Payment>(cri);
                        if (!result_Pay.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Pay_Molde = result_Pay.BusinessObjects.FirstOrDefault();
                        Pay_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Pay_Molde.JournalEntry = entity.DocEntry.ToString();
                        Pay_Molde.FinModelEntry = entity.FinModelEntry;
                        var jeLine_Pay = entity.FI_JournalEntry_Lines.Where(s => s.LineRef4 == "KM_YFKM()");
                        if (jeLine_Pay.Count() > 0)//有应付科目，回写借款单
                        {
                            Pay_Molde.CurrentAco = jeLine_Pay.FirstOrDefault().ActCode;
                        }
                        var res_Save_Pay = parser.Save<Payment>(Pay_Molde);
                        if (!res_Save_Pay.ResultFlag) throw new Exception(res_Save_Pay.ResultMessage);
                        break;
                    case "Cash"://出纳
                        var result_Cash = parser.Search<Cash>(cri);
                        if (!result_Cash.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Cash_Molde = result_Cash.BusinessObjects.FirstOrDefault();
                        Cash_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Cash_Molde.JournalEntry = entity.DocEntry.ToString();
                        var res_Save_Cash = parser.Save<Cash>(Cash_Molde);
                        if (!res_Save_Cash.ResultFlag) throw new Exception(res_Save_Cash.ResultMessage);
                        //回写子表记账状态
                        foreach (var item in Cash_Molde.CashLines)
                        {
                            switch (item.BaseType)
                            {
                                case "Reimbursement":
                                    var cri_Cash_Rei = new Criteria();
                                    var con_Cash_Rei = cri_Cash_Rei.Conditions.New();
                                    con_Cash_Rei.FieldName = "DocEntry";
                                    con_Cash_Rei.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_Rei.ConditionValue = item.BaseEntry;
                                    con_Cash_Rei.Relationship = Relationship.AND;

                                    con_Cash_Rei = cri_Cash_Rei.Conditions.New();//没记账的才回写IsJe
                                    con_Cash_Rei.FieldName = "IsJE";
                                    con_Cash_Rei.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_Rei.ConditionValue = 'N';
                                    con_Cash_Rei.Relationship = Relationship.AND;

                                    var result_Cash_Rei = parser.Search<Reimbursement>(cri_Cash_Rei);
                                    if (!result_Cash_Rei.ResultFlag)
                                    {
                                        throw new Exception(result_Cash_Rei.ResultMessage);
                                    }
                                    if (result_Cash_Rei.BusinessObjects.Count > 0)
                                    {
                                        var Cash_Rei_Molde = result_Cash_Rei.BusinessObjects.FirstOrDefault();
                                        Cash_Rei_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                        Cash_Rei_Molde.JournalEntry = null;
                                        Cash_Rei_Molde.FinModelEntry = entity.FinModelEntry;
                                        var res_Save_Cash_Rei = parser.Save<Reimbursement>(Cash_Rei_Molde);
                                        if (!res_Save_Cash_Rei.ResultFlag) throw new Exception(res_Save_Cash_Rei.ResultMessage);
                                    }

                                    break;
                                case "Payment":
                                    var cri_Cash_Pay = new Criteria();
                                    var con_Cash_Pay = cri_Cash_Pay.Conditions.New();
                                    con_Cash_Pay.FieldName = "DocEntry";
                                    con_Cash_Pay.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_Pay.ConditionValue = item.BaseEntry;
                                    con_Cash_Pay.Relationship = Relationship.AND;

                                    con_Cash_Pay = cri_Cash_Pay.Conditions.New();//没记账的才回写IsJe
                                    con_Cash_Pay.FieldName = "IsJE";
                                    con_Cash_Pay.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_Pay.ConditionValue = 'N';
                                    con_Cash_Pay.Relationship = Relationship.AND;

                                    var result_Cash_Pay = parser.Search<Payment>(cri_Cash_Pay);
                                    if (!result_Cash_Pay.ResultFlag)
                                    {
                                        throw new Exception(result_Cash_Pay.ResultMessage);
                                    }
                                    if (result_Cash_Pay.BusinessObjects.Count > 0)
                                    {
                                        var Cash_Pay_Molde = result_Cash_Pay.BusinessObjects.FirstOrDefault();
                                        Cash_Pay_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                        Cash_Pay_Molde.JournalEntry = null;
                                        Cash_Pay_Molde.FinModelEntry = entity.FinModelEntry;
                                        var res_Save_Cash_Pay = parser.Save<Payment>(Cash_Pay_Molde);
                                        if (!res_Save_Cash_Pay.ResultFlag) throw new Exception(res_Save_Cash_Pay.ResultMessage);
                                    }

                                    break;
                                case "Businesstravel":
                                    var cri_Cash_Bt = new Criteria();
                                    var con_Cash_Bt = cri_Cash_Bt.Conditions.New();
                                    con_Cash_Bt.FieldName = "DocEntry";
                                    con_Cash_Bt.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_Bt.ConditionValue = item.BaseEntry;
                                    con_Cash_Bt.Relationship = Relationship.AND;

                                    con_Cash_Bt = cri_Cash_Bt.Conditions.New();//没记账的才回写IsJe
                                    con_Cash_Bt.FieldName = "IsJE";
                                    con_Cash_Bt.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_Bt.ConditionValue = 'N';
                                    con_Cash_Bt.Relationship = Relationship.AND;

                                    var result_Cash_Bt = parser.Search<BusinessTravel>(cri_Cash_Bt);
                                    if (!result_Cash_Bt.ResultFlag)
                                    {
                                        throw new Exception(result_Cash_Bt.ResultMessage);
                                    }
                                    if (result_Cash_Bt.BusinessObjects.Count > 0)
                                    {
                                        var Cash_Bt_Molde = result_Cash_Bt.BusinessObjects.FirstOrDefault();
                                        Cash_Bt_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                        Cash_Bt_Molde.JournalEntry = null;
                                        Cash_Bt_Molde.FinModelEntry = entity.FinModelEntry;
                                        var res_Save_Cash_BT = parser.Save<BusinessTravel>(Cash_Bt_Molde);
                                        if (!res_Save_Cash_BT.ResultFlag) throw new Exception(res_Save_Cash_BT.ResultMessage);
                                    }

                                    break;
                                case "PePrePayment":

                                    var cri_Cash_PP = new Criteria();
                                    var con_Cash_PP = cri_Cash_PP.Conditions.New();
                                    con_Cash_PP.FieldName = "DocEntry";
                                    con_Cash_PP.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_PP.ConditionValue = item.BaseEntry;
                                    con_Cash_PP.Relationship = Relationship.AND;

                                    con_Cash_PP = cri_Cash_PP.Conditions.New();//没记账的才回写IsJe
                                    con_Cash_PP.FieldName = "IsJE";
                                    con_Cash_PP.Operation = emOperateSymbol.EQUAL;
                                    con_Cash_PP.ConditionValue = 'N';
                                    con_Cash_PP.Relationship = Relationship.AND;

                                    var result_Cash_PP = parser.Search<PePrePayment>(cri_Cash_PP);
                                    if (!result_Cash_PP.ResultFlag)
                                    {
                                        throw new Exception(result_Cash_PP.ResultMessage);
                                    }
                                    if (result_Cash_PP.BusinessObjects.Count > 0)
                                    {
                                        var Cash_PP_Molde = result_Cash_PP.BusinessObjects.FirstOrDefault();
                                        Cash_PP_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                                        Cash_PP_Molde.JournalEntry = null;
                                        var Wheres = entity.FI_JournalEntry_Lines.Where(a => a.IsCurrAcco == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes);
                                        if (Wheres.Count() > 0)
                                        {

                                            Cash_PP_Molde.WriteoffAco = Wheres.FirstOrDefault().ActCode;
                                        }
                                        var res_Save_Cash_PP = parser.Save<PePrePayment>(Cash_PP_Molde);
                                        if (!res_Save_Cash_PP.ResultFlag) throw new Exception(res_Save_Cash_PP.ResultMessage);
                                    }

                                    break;
                            }
                        }
                        break;
                    case "Reimbursement"://报销
                        var result_Rei = parser.Search<Reimbursement>(cri);
                        if (!result_Rei.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Rei_Molde = result_Rei.BusinessObjects.FirstOrDefault();
                        Rei_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Rei_Molde.JournalEntry = entity.DocEntry.ToString();
                        Rei_Molde.FinModelEntry = entity.FinModelEntry;
                        var jeLine_Rei = entity.FI_JournalEntry_Lines.Where(s => s.LineRef4 == "KM_YFKM()");
                        if (jeLine_Rei.Count() > 0)//有应付科目，回写借款单
                        {
                            Rei_Molde.PaymentAco = jeLine_Rei.FirstOrDefault().ActCode;
                        }
                        var res_Save_Rei = parser.Save<Reimbursement>(Rei_Molde);
                        if (!res_Save_Rei.ResultFlag) throw new Exception(res_Save_Rei.ResultMessage);
                        break;
                    case "BusinessTravel"://差旅
                        var result_BT = parser.Search<BusinessTravel>(cri);
                        if (!result_BT.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var BT_Molde = result_BT.BusinessObjects.FirstOrDefault();
                        BT_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        BT_Molde.JournalEntry = entity.DocEntry.ToString();
                        BT_Molde.FinModelEntry = entity.FinModelEntry;
                        var jeLine_BT = entity.FI_JournalEntry_Lines.Where(s => s.LineRef4 == "KM_YFKM()");
                        if (jeLine_BT.Count() > 0)//有应付科目，回写借款单
                        {
                            BT_Molde.PaymentAco = jeLine_BT.FirstOrDefault().ActCode;
                        }
                        var res_Save_BT = parser.Save<BusinessTravel>(BT_Molde);
                        if (!res_Save_BT.ResultFlag) throw new Exception(res_Save_BT.ResultMessage);
                        break;
                    case "Repayment":
                        var result_Rep = parser.Search<Repayment>(cri);
                        if (!result_Rep.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Rep_Molde = result_Rep.BusinessObjects.FirstOrDefault();
                        Rep_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        var res_Save_Rep = parser.Save<Repayment>(Rep_Molde);
                        if (!res_Save_Rep.ResultFlag) throw new Exception(res_Save_Rep.ResultMessage);
                        break;
                    case "AdvanceReceive":
                        var result_Ad = parser.Search<AdvanceReceive>(cri);
                        if (!result_Ad.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Ad_Molde = result_Ad.BusinessObjects.FirstOrDefault();
                        Ad_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Ad_Molde.JournalEntry = entity.DocEntry.ToString();
                        var res_Save_Ad = parser.Save<AdvanceReceive>(Ad_Molde);
                        if (!res_Save_Ad.ResultFlag) throw new Exception(res_Save_Ad.ResultMessage);
                        break;
                    case "Collection"://收款
                        var result_Col = parser.Search<Collection>(cri);
                        if (!result_Col.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var Col_Molde = result_Col.BusinessObjects.FirstOrDefault();
                        Col_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        Col_Molde.JournalEntry = entity.DocEntry.ToString();
                        var res_Save_Col = parser.Save<Collection>(Col_Molde);
                        if (!res_Save_Col.ResultFlag) throw new Exception(res_Save_Col.ResultMessage);
                        break;
                    case "AccountsPayable"://应付款记录
                        var result_Account = parser.Search<AccountsPayable>(cri);
                        if (!result_Account.ResultFlag)
                        {
                            throw new Exception("无此单据！");
                        }
                        var result_Account_Molde = result_Account.BusinessObjects.FirstOrDefault();
                        result_Account_Molde.IsJE = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                        result_Account_Molde.JournalEntry = entity.DocEntry.ToString();
                        var res_Save_Account = parser.Save<AccountsPayable>(result_Account_Molde);
                        if (!res_Save_Account.ResultFlag) throw new Exception(res_Save_Account.ResultMessage);
                        break;
                }
                #endregion

                #region 同步用友
                WindowsServices.U8.Voucher voucher = new WindowsServices.U8.Voucher();
                WebApiResponse resp = voucher.PushJE2U8(entity.DocEntry);
                if (resp.RecordCount != 0)//同步失败
                {
                    //return new WebApiResponse
                    //{
                    //    RecordCount = 0,
                    //    data = resp.data
                    //};
                    throw new Exception(resp.data.ToString());
                }
                #endregion

                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = resp.RecordCount,
                    data = entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }

        }

        /// <summary>
        /// 手动同步用友 某些意外情况导致推送失败
        /// </summary>
        /// <param name="DocEntry"></param>
        /// <returns></returns>
        public WebApiResponse CreateJE_Shoudong(int DocEntry)
        {
            #region 同步用友
            WindowsServices.U8.Voucher voucher = new WindowsServices.U8.Voucher();
            WebApiResponse resp = voucher.PushJE2U8(DocEntry);
            if (resp.RecordCount != 0)//同步失败
            {
                //return new WebApiResponse
                //{
                //    RecordCount = 0,
                //    data = resp.data
                //};
                throw new Exception(resp.data.ToString());
            }
            return new WebApiResponse
            {
                RecordCount = 1,
                data = ""
            };
            #endregion
        }
    }

    //存储过程需要的参数
    public class CreateJEParaModel
    {
        //单据
        public int DocEntry { get; set; }
        //模板
        public int TemplateDocEntry { get; set; }
        //业务单据类型
        public string ObjType { get; set; }
    }
}
