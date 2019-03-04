using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web.Http;
using static MagicBox.BusinessLogic.MenuManager;

namespace MagicBox.Controllers
{
    /// <summary>
    /// 菜单
    /// </summary>
    [Authorize]
    public class MenuController : ApiControllerManager
    {
        /// <summary>
        /// 获取当前用户的授权菜单
        /// </summary>
        /// <param name="ParentMenuId"></param>
        /// <returns></returns>
        [Zip]
        [HttpPost]
        [Route("api/Menu/Get")]
        public WebApiResponse GetCurrentAuthMenu([FromBody]string ParentMenuId)
        {
            try
            {
                var manager = new MenuManager();
                return manager.GetMenu(CurrentUserId.Value, ParentMenuId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        
        [HttpPost]
        [Route("api/Menu/GetAllMenu")]
        public List<TreeMenu> GetAllMenu()
        {
            try
            {
                var manager = new MenuManager();
                return manager.GetTreeMenu().ToList();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        [Zip]
        [HttpPost]
        [Route("api/Menu/GetAllMenu1111")]
        public List<TreeMenu> GetAllMenu1111()
        {
            try
            {
                var manager = new MenuManager();
                return manager.GetTreeMenu().ToList();
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        [Zip]
        [HttpPost]
        [Route("api/Menu/Save")]
        public WebApiResponse Save(Menu menu)
        {
            try
            {
               
                var manager = new MenuManager();

                return manager.UpdateMenu(menu,CurrentUserId.Value);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}