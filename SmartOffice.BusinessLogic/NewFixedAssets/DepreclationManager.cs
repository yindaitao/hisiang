using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 折旧运行
    /// </summary>
    public class DepreclationManager : DocumentData<Depreclation>
    {
        public DepreclationManager()
        {
            ApproveObjectEvent += DepreclationManager_ApproveObjectEvent;
        }

        private void DepreclationManager_ApproveObjectEvent(Depreclation diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Depreclation";
                approveNote.BusinessObjectType = "DepreclationViewModel";
                approveNote.BusienssObjectHtml = "Views/Depreclation/Depreclation.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }



        /// <summary>
        /// 单据保存
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(List<Depreclation> entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();

            decimal amount = 0;
            foreach (var line in entity)
            {
                amount = amount + line.DepreciationAmount;//计算折旧总金额
                //创建一条记录，折旧表里
                var EntityNew = new Depreclation();
                EntityNew.CreatorId = currentUserId;
                EntityNew.Canceled = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                EntityNew.Closed = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                EntityNew.CompanyId = "seajet";
                EntityNew.CreateDate = DateTime.Now;
                EntityNew.CreatorId = currentUserId;
                EntityNew.DepreciationAmount = line.DepreciationAmount;
                EntityNew.DepreclationDate = line.DepreclationDate;
                EntityNew.DocEntry = new DepreclationManager().GetMaxDocEntry();
                EntityNew.DocNum = EntityNew.DocEntry.ToString();
                EntityNew.DocStatus = MagicBox.Core.Data.Enumerator.emDocStatus.Open;
                EntityNew.InvCompanyId = line.InvCompanyId;
                EntityNew.InvOrganizationCode = line.InvOrganizationCode;
                EntityNew.ItemCode = line.ItemCode;
                EntityNew.ItemName = line.ItemName;
                EntityNew.ObjectType = "Depreclation";
                EntityNew.UIStatus = Enumerator.emUIStatus.New;
                var result = parser.Save<Depreclation>(EntityNew);
                if (!result.ResultFlag)
                {
                    throw new Exception("单据保存失败,信息:" + result.ResultMessage.ToString());
                }
            }
            //折旧运行需要生成新的报销申请
            var newObj = new ReimbursementRequest();
            newObj.DocEntry = new ReimbursementRequestManager().GetMaxDocEntry();
            newObj.CreatorId = currentUserId;
            newObj.CreateDate = DateTime.Now;
            newObj.CompanyId = "seajet";
            newObj.DocDate = DateTime.Now;
            newObj.ReimbursementType = Enumerator.emReimbursementType.Share;
            newObj.CostTypeCode = entity[0].CostTypeCode;//主表费用类型
            newObj.PayType = Enumerator.emPayType.NoPayment;  //无需支付
            newObj.ReimbursementAmount = amount;
            newObj.WriteOffAmount = 0;
            newObj.Amount = amount;
            newObj.InvCompanyId = entity[0].InvCompanyId;
            newObj.InvOrganizationCode = entity[0].InvOrganizationCode;
            newObj.InvDate = ((DateTime)entity[0].DepreclationDate).ToString("yyyy-MM");

            int i = 0;
            foreach (var item in entity)//报销申请的费用明细
            {
                i = i + 1;
                var newLine = newObj.ReimbursementRequestLines.New();
                newLine.LineNum = i;
                newLine.ReimbursementTypeCode = "GDZCTX"; //固定资产摊销
                newLine.Amount = item.DepreciationAmount;
                newLine.Count = 1;
                newLine.VatCode = "22";
                newLine.VatRate = 0;
                newLine.Currency = "CNY";
                newLine.AmountBeforeVat = item.DepreciationAmount;
                newLine.AmountVat = 0;
                newLine.AssetCode = item.ItemCode;
                newLine.AssetName = item.ItemName;
            }
            //查找对应固定资产的分摊明细
            var LineNum = 0;
            foreach (var item in entity)
            {
                decimal AllTotal = 0;
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "AssetCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = item.ItemCode;
                con.Relationship = Relationship.AND;
                var res = parser.Search<FixedAssetDividingLine>(cri);
                if (res.ResultFlag == false) throw new Exception(res.ResultMessage);
                //分摊明细
                decimal lineAmount = 0;
                if (res.BusinessObjects.Count > 0)
                {
                    for (var line = 0; line < res.BusinessObjects.Count(); line++)
                    {
                        if (line != res.BusinessObjects.Count() - 1)
                        {    //当月的折旧金额除以分摊人数总额
                            lineAmount = decimal.Round((decimal)(item.DepreciationAmount / res.BusinessObjects.Count()), 2);
                            AllTotal += lineAmount;
                        }
                        else
                        {
                            lineAmount = item.DepreciationAmount - AllTotal;
                        }
                        var newItem = newObj.ReimbursementRequestDividingLines.New();
                        newItem.LineNum = LineNum++;
                        newItem.Remarks = res.BusinessObjects[line].Remarks;
                        newItem.Amount = lineAmount;
                        newItem.Count = res.BusinessObjects[line].Count;
                        newItem.InvOrganizationCode = res.BusinessObjects[line].InvOrganizationCode;
                        newItem.EmployeeId = res.BusinessObjects[line].EmployeeId;
                        newItem.DocDate = res.BusinessObjects[line].DocDate;
                    }
                }
            }
            
            var resultRei = parser.Save<ReimbursementRequest>(newObj);
            if (resultRei.ResultFlag == false) throw new Exception(resultRei.ResultMessage);
            return new WebApiResponse()
            {
                RecordCount = 1,
                data = entity
            };
        }

    }
}
