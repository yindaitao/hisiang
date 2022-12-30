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
using MagicBox;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 客户
    /// </summary>
    public class CustomerManager : MasterData<Customer>
    {
        /// <summary>
        /// 有权限
        ///     1、客户创建者
        ///     2、业务负责人
        ///     3、名下所有业务员
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCustomerList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //用户管理员
                if (user.UserType == MagicBoxEnumerator.emUserType.UserManager)
                {
                    #region 管理员
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    #endregion
                }
                else
                {
                    if (request.type != RequestType.SearchApproved)
                    {
                        var lastCon = cri.Conditions.LastOrDefault();
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        #region 创建人
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = "CreatorId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 业务负责人
                        con.Relationship = Relationship.OR;
                        con = cri.Conditions.New();
                        con.FieldName = "OwnerId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 当前权限下的所有业务的数据
                        var list = AuthorityManager.GetAuthUserList(currentUserId, "CRM");
                        foreach (var au in list)
                        {

                            con.Relationship = Relationship.OR;
                            con = cri.Conditions.New();
                            con.FieldName = "OwnerId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = au.Code;

                        }
                        #endregion
                        con.BracketCloseNum = 1;
                    }
                }
            }
            var response = Search(cri);
            return response;
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<ICustomer>();
            result = result == 0 ? 0 : result;
            result++;
            var resourceId = "C" + result.ToString("0000");
            return resourceId;
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode_LR()
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var sort = cri.Sorts.New();
            sort.FieldName = "CreateDate";
            sort.type = SortType.Descending;
            cri.PageIndex = 1;
            cri.RowsPerPage = 1;
            cri.LoadChildren = emLoadChildren.Load;

            //var con = cri.Conditions.New();
            //con.FieldName = "CustCode";
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = "aaaaaaaaa";
            //con.Relationship = Relationship.AND;

            var result = parser.Search<ICustomer>(cri);
            if (!result.ResultFlag)
            {
                throw new Exception(result.ResultMessage);
            }
            var CutMode = result.BusinessObjects.FirstOrDefault();
            var NewCount = CutMode.CustCode.Substring(1);
            var NewCode = "C" + (Convert.ToInt32(NewCount) + 1).ToString("00000");
            return NewCode;
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(Customer entity, int currentUserId)
        {
            if (entity.UIStatus == Enumerator.emUIStatus.Delete)
            {
                if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    throw new Exception("此业务伙伴已使用，不允许删除");
                }
            }
            var parser = new BusinessObjectParser();

            if (entity.UIStatus == Enumerator.emUIStatus.New) checkNameInfo(entity, parser);

            return base.Save(entity, currentUserId);
        }

        /// <summary>
        /// 检查客户名称是否已存在
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="parser"></param>
        private void checkNameInfo(Customer entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "CustName";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CustName;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CompanyId;
            var result = parser.Search<ICustomer>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var Customer = result.BusinessObjects.FirstOrDefault();
            if (Customer != null && Customer.CustCode != entity.CustCode)
            {
                if (string.IsNullOrEmpty(Customer.OwnerId))
                {

                    throw new Exception("公海客户");
                }
                else
                {
                    throw new Exception("客户已存在系统中");
                }
            }

            //throw new NotImplementedException();
        }


        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse SaveList(List<Customer> entities, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var entity in entities)
                {
                    var result = base.Save(entity, currentUserId, parser);
                    if (result.RecordCount <= 0) throw new Exception(result.data.ToString());
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = "successfully"
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetCustomerAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "CustCode").Count() <= 0)
            {
                throw new Exception("请选择客户公司");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<ICustomerInvoice>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }


        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse CustCodeEventRequest(CustomerRqParam entity, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            string strSql = "exec P_SELECTCUSTOMEREVENT '" + entity.CompanyId + "','" + entity.UserId + "'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            //if (tab == null || tab.Rows.Count <= 0)
            //{

            //    return new WebApiResponse() { data = "无数据" };
            //}

            return new WebApiResponse() { RecordCount = tab.Rows.Count, data = tab };
        }


    }

    /// <summary>
    /// 
    /// </summary>
    public class VCustomerManager : BusinessObject<VCustomer>
    {

        /// <summary>
        /// 有权限
        ///     1、客户创建者
        ///     2、业务负责人
        ///     3、名下所有业务员
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetCustomerList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //用户管理员
                if (user.UserType == MagicBoxEnumerator.emUserType.UserManager)
                {
                    #region 管理员
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    #endregion
                }
                else
                {
                    if (request.type != RequestType.SearchApproved)
                    {
                        var lastCon = cri.Conditions.LastOrDefault();
                        if (lastCon != null) lastCon.Relationship = Relationship.AND;
                        #region 创建人
                        var con = cri.Conditions.New();
                        con.BracketOpenNum = 1;
                        con.FieldName = "CreatorId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 业务负责人
                        con.Relationship = Relationship.OR;
                        con = cri.Conditions.New();
                        con.FieldName = "OwnerId";
                        con.Operation = emOperateSymbol.EQUAL;
                        con.ConditionValue = currentUserId;
                        #endregion
                        #region 当前权限下的所有业务的数据
                        var list = AuthorityManager.GetAuthUserList(currentUserId, "CRM");
                        foreach (var au in list)
                        {

                            con.Relationship = Relationship.OR;
                            con = cri.Conditions.New();
                            con.FieldName = "OwnerId";
                            con.Operation = emOperateSymbol.EQUAL;
                            con.ConditionValue = au.Code;

                        }
                        #endregion
                        con.BracketCloseNum = 1;
                    }
                }
            }
            var response = Search(cri);
            return response;
        }

    }

    public class CustomerRqParam
    {
        public string CompanyId { get; set; }
        public string UserId { get; set; }

    }
}
