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
    /// 固定资产
    /// </summary>
    public class FixedAssetsManager : MasterData<FixedAssets>
    {
        public FixedAssetsManager()
        {
            ApproveObjectEvent += FixedAssetsManager_ApproveObjectEvent;
        }

        private void FixedAssetsManager_ApproveObjectEvent(FixedAssets diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "FixedAssets";
                approveNote.BusinessObjectType = "FixedAssetsViewModel";
                approveNote.BusienssObjectHtml = "Views/FixedAssets/FixedAssets.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<IFixedAssets>();
            result = result == 0 ? 0 : result;
            result++;
            var resourceId = "ZH" + result.ToString("0000");
            return resourceId;
        }

        /// <summary>
        /// 固定资产清理
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse cleanAsset(FixedAssets entity, int currentUserId)
        {

            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ItemCode";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.AssetCode;
            con.Relationship = Relationship.AND;
            var result = parser.Search<View_Depreclation>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            decimal amount = 0;
            if (result.BusinessObjects.Count > 0)
            {
                foreach (var item in result.BusinessObjects)
                {
                    if (item.LineStatus == "Y") {
                        amount = amount + item.DepreciationAmount;
                    }
                }
            }
            //固定资产清理  需要生成新的报销申请
            var newObj = new ReimbursementRequest();
            newObj.DocEntry = new ReimbursementRequestManager().GetMaxDocEntry();
            newObj.CreatorId = currentUserId;
            newObj.CreateDate = DateTime.Now;
            newObj.CompanyId = "seajet";
            newObj.DocDate = DateTime.Now;
            newObj.ReimbursementType = Enumerator.emReimbursementType.Share;
            newObj.CostTypeCode = entity.CostTypeCode;//主表费用类型
            newObj.PayType = Enumerator.emPayType.NoPayment;  //无需支付
            newObj.ReimbursementAmount = entity.OrDpAcc - amount;
            newObj.WriteOffAmount = 0;
            newObj.Amount = entity.OrDpAcc - amount;
            newObj.InvCompanyId = entity.InvCompanyId;
            newObj.InvOrganizationCode = entity.InvOrganizationCode;
            newObj.InvDate = DateTime.Now.ToString("yyyy-MM");
            newObj.FixHandle = "资产清理";

            var newLine = newObj.ReimbursementRequestLines.New();
            newLine.LineNum = 1;
            newLine.ReimbursementTypeCode = "GDZCTX"; //固定资产摊销
            newLine.Amount = entity.OrDpAcc - amount;
            newLine.Count = 1;
            newLine.VatCode = "22";
            newLine.VatRate = 0;
            newLine.Currency = "CNY";
            newLine.AmountBeforeVat = entity.OrDpAcc - amount;
            newLine.AmountVat = 0;
            newLine.AssetCode = entity.AssetCode;
            newLine.AssetName = entity.AssetName;
            //查找对应固定资产的分摊明细
            decimal AllTotal = 0;
            var criFSD = new Criteria();
            var conFSD = criFSD.Conditions.New();
            conFSD.FieldName = "AssetCode";
            conFSD.Operation = emOperateSymbol.EQUAL;
            conFSD.ConditionValue = entity.AssetCode;
            conFSD.Relationship = Relationship.AND;
            var resFSD = parser.Search<FixedAssetDividingLine>(criFSD);
            if (resFSD.ResultFlag == false) throw new Exception(resFSD.ResultMessage);
            //分摊明细
            decimal lineAmount = 0;
            if (resFSD.BusinessObjects.Count > 0)
            {
                for (var line = 0; line < resFSD.BusinessObjects.Count(); line++)
                {
                    if (line != resFSD.BusinessObjects.Count() - 1)
                    {    //当月的折旧金额除以分摊人数总额
                        lineAmount = decimal.Round((decimal)((entity.OrDpAcc - amount) / resFSD.BusinessObjects.Count()), 2);
                        AllTotal += lineAmount;
                    }
                    else
                    {
                        lineAmount = (entity.OrDpAcc - amount) - AllTotal;
                    }
                    var newItem = newObj.ReimbursementRequestDividingLines.New();
                    newItem.LineNum = line + 1;
                    newItem.Remarks = resFSD.BusinessObjects[line].Remarks;
                    newItem.Amount = lineAmount;
                    newItem.Count = resFSD.BusinessObjects[line].Count;
                    newItem.InvOrganizationCode = resFSD.BusinessObjects[line].InvOrganizationCode;
                    newItem.EmployeeId = resFSD.BusinessObjects[line].EmployeeId;
                    newItem.DocDate = resFSD.BusinessObjects[line].DocDate;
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

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(FixedAssets entity, int currentUserId)
        {
            
            var parser = new BusinessObjectParser();
            CheckPnameInfo(entity, parser);
            return base.Save(entity, currentUserId);
        }

        private void CheckPnameInfo(FixedAssets entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "AssetName";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.AssetName;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "InvCompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.InvCompanyId;
            var result = parser.Search<FixedAssets>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var FixedAssets = result.BusinessObjects.FirstOrDefault();
            if (FixedAssets != null&& FixedAssets.AssetCode != entity.AssetCode) throw new Exception("资产名称重复，请检查");
        }
    }
}
