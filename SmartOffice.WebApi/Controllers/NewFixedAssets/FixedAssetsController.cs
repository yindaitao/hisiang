using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.BusinessLogic;
using MagicBox.Core;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 固定资产
    /// </summary>
    [Authorize]
    public class FixedAssetsController : ApiControllerManager
    {

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/FixedAssets/GetAssetCode")]
        public string GetNewResourceId()
        {
            try
            {
                var manager = new FixedAssetsManager();
                return manager.GetNewCode();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
                throw;
            }
        }

        /// <summary>
        /// 获取数据（）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/FixedAssets/GetRecords")]
        public WebApiResponse GetRecords(WebApiRequest request)
        {
            try
            {
                var manager = new FixedAssetsManager();
                return manager.GetRecordsForCompany(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 固定资产清理
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/FixedAssets/cleanAsset")]
        public WebApiResponse cleanAsset(FixedAssets Entity)
        {
            try
            {
                var manager = new FixedAssetsManager();
                return manager.cleanAsset(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/FixedAssets/Save")]
        public WebApiResponse Save(FixedAssets Entity)
        {
            try
            {
                var manager = new FixedAssetsManager();
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "AssetCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = Entity.AssetCode;
                con.Relationship = Relationship.AND;
                var res = parser.Search<FixedAssets>(cri);
                if (res.BusinessObjects[0].DprStartData > Convert.ToDateTime("1970-01-01") && res.BusinessObjects[0].DprStartData != Entity.DprStartData) //数据库字段不为空并且数据库里存着的和传到后台的不一样，就代表有修改
                {
                    throw new Exception("资产折旧开始日期不允许修改");
                }
                else if (res.BusinessObjects[0].UsefulLife > 0 && res.BusinessObjects[0].UsefulLife != Entity.UsefulLife) {
                    throw new Exception("资产使用年限不允许修改");
                }
                else
                {
                    return manager.Save(Entity, CurrentUserId);
                }
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}