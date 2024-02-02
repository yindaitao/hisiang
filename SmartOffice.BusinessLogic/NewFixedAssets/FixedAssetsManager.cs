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
