using SmartOffice.BusinessLogic;
using SmartOffice.Models;
using MagicBox.Common.WebApi;
using MagicBox.WebApi;
using System;
using System.Collections.Generic;
using System.Web.Http;
using MagicBox.Models;
using MagicBox.BusinessLogic;
using System.Security.Cryptography;
using System.Text;
using System.Configuration;
using MagicBox.Download;

namespace SmartOffice.Controllers
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    [Authorize]
    public class EmployeeController : ApiControllerManager
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetRecords")]
        public WebApiResponse GetEmployeeList(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.GetOnWorkEmployeeList(request, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }


        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetEmployeeAccounts")]
        public WebApiResponse GetEmployeeAccounts(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                return manager.GetEmployeeAccounts(request);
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
        [Route("api/Employee/Save")]
        public WebApiResponse Save(Employee Entity)
        {
            try
            {
                var manager = new EmployeeManager();
                if (Entity.UIStatus == Enumerator.emUIStatus.New)
                {
                    #region 添加员工前先创建员工账号
                    var curUser = UserManager.GetUser(CurrentUserId);
                    User user = new User();
                    user.UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.New;

                    user.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    user.CreateDate = DateTime.Now;
                    user.IsCFO = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    user.IsFinance = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    user.IsFinanceManager = MagicBox.Core.Data.Enumerator.emYesOrNo.No;
                    user.OrganizationCode = Entity.OrganizationCode;
                    user.Password = GenerateMD5(ConfigurationManager.AppSettings["DefaultPassword"].ToString());
                    user.UserCode = Entity.Account;
                    if (curUser.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager && curUser.UserType != MagicBox.MagicBoxEnumerator.emUserType.OPManager && curUser.UserType != MagicBox.MagicBoxEnumerator.emUserType.OPUser)
                    {
                        user.CompanyId = curUser.CompanyId;
                    }
                    user.UserType = MagicBox.MagicBoxEnumerator.emUserType.User;
                    user.UserName = Entity.EmployeeName;
                    var uManager = new UserManager();
                    WebApiResponse rep = uManager.Save(user, CurrentUserId);
                    if (rep.RecordCount <= 0)
                    {
                        throw new Exception("添加用户出现异常");
                    }
                    Entity.UserId = user.UserId;
                    #endregion
                    manager.AddDefaultAuthorization(Entity, CurrentUserId);
                }
                return manager.Save(Entity, CurrentUserId);
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }

        /// <summary>
        /// 获取默认密码
        /// </summary>
        /// <param name="Entity"></param>
        /// <returns></returns>
        ///[Zip]
        [HttpPost]
        [Route("api/Employee/GetDefaultPassword")]
        public WebApiResponse GetDefaultPassword()
        {
            try
            {
                if (!string.IsNullOrEmpty(ConfigurationManager.AppSettings["DefaultPassword"].ToString()))
                {
                    return new WebApiResponse() { RecordCount = 1, data = ConfigurationManager.AppSettings["DefaultPassword"].ToString() };
                }
                return new WebApiResponse() { RecordCount = 1, data = "" };
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message.ToString());
            }
        }

        /// <summary>
        /// MD5字符串加密
        /// </summary>
        /// <param name="txt"></param>
        /// <returns>加密后字符串</returns>
        public string GenerateMD5(string txt)
        {
            using (MD5 mi = MD5.Create())
            {
                byte[] buffer = Encoding.Default.GetBytes(txt);
                //开始加密
                byte[] newBuffer = mi.ComputeHash(buffer);
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < newBuffer.Length; i++)
                {
                    sb.Append(newBuffer[i].ToString("x2"));
                }
                return sb.ToString();
            }
        }

        /// <summary>
        /// 导出功能
        /// </summary>
        /// <param name="ReportId"></param>
        /// <param name="pars"></param>
        /// <returns></returns>
        [HttpPost]
        [Route("api/Employee/DownLoad")]
        public DownloadResult DownLoad(WebApiRequest request)
        {
            try
            {
                var manager = new EmployeeManager();
                var stream = manager.DownLoad(request, CurrentUserId, Organization);
                var result = new DownloadResult(stream);
                return result;
            }
            catch (Exception ex)
            {
                throw new MyHttpException(ex);
            }
        }
    }
}