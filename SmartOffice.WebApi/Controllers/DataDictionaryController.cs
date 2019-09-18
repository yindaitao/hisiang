using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using SmartOffice.Utilities;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 报销类型
    /// </summary>
    [Authorize]
    public class DataDictionaryController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据（报销类型）
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpGet]
        [Route("api/DataDictionary/GetMaxDocEntry")]
        public int GetMaxDocEntry()
        {
            var manager = new DataDictionaryManager();
            return manager.GetMaxDocEntry("Base_DataDictionary");
        }

        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/DataDictionary/GetRecords")]
        public WebApiResponse GetCustomerList(WebApiRequest request)
        {
            try
            {
                var manager = new DataDictionaryManager();
                return manager.GetRecords(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 删除数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/DataDictionary/DeleteItem")]
        public WebApiResponse DeleteItem(WebApiRequest request)
        {
            try
            {
                var manager = new DataDictionaryManager();
                return manager.DeleteItem(request);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取树形数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/DataDictionary/TreeJson")]
        public WebApiResponse TreeJson(WebApiRequest request)
        {
            try
            {
                var manager = new DataDictionaryManager();
                List<Base_DataDictionary> list = manager.GetDataDictionaryList();
                List<TreeJsonEntity> TreeList = new List<TreeJsonEntity>();
                foreach (Base_DataDictionary item in list)
                {
                    string DataDictionaryId = item.DataDictionaryId;
                    bool hasChildren = false;
                    List<Base_DataDictionary> childnode = list.FindAll(t => t.ParentId == DataDictionaryId);
                    if (childnode.Count > 0)
                    {
                        hasChildren = true;
                    }
                    TreeJsonEntity tree = new TreeJsonEntity();
                    tree.id = DataDictionaryId;
                    tree.text = item.FullName;
                    tree.value = item.Code;
                    tree.Attribute = "IsTree";
                    tree.AttributeValue = item.IsTree.ToString();
                    tree.isexpand = true;
                    tree.complete = true;
                    tree.hasChildren = hasChildren;
                    tree.parentId = item.ParentId;
                    TreeList.Add(tree);
                }
                return new WebApiResponse() {
                    RecordCount = list.Count,
                    data = SmartOffice.Utilities.TreeJson.TreeToJson(TreeList)
                };  //Content(TreeList.TreeToJson()); 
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
        [Route("api/DataDictionary/Save")]
        public WebApiResponse Save(Base_DataDictionary Entity)
        {
            try
            {
                var manager = new DataDictionaryManager();
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

    }
}