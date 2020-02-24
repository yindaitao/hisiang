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
    /// 客户
    /// </summary>
    public class CustomerManager : MasterData<Customer>
    {
        public CustomerManager()
        {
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

            checkNameInfo(entity, parser);
            return base.Save(entity, currentUserId);
        }

        private void checkNameInfo(Customer entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "CustName";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CustName;
            var result = parser.Search<ICustomer>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var Customer = result.BusinessObjects.FirstOrDefault();
            if (Customer != null) throw new Exception("客户名称重复，请检查");
            //throw new NotImplementedException();
        }


        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse CustCodeEventRequest(CustomerRqParam entity,int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            string strSql = "exec P_SELECTCUSTOMEREVENT '" + entity.CompanyId+"','"+ entity.UserId+"'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            if (tab == null || tab.Rows.Count <= 0)
            {
                
                throw new Exception("验证时出现异常,Table为null");
            }
            return new WebApiResponse() { RecordCount = tab.Rows.Count, data = tab};
        }


    }
    public class CustomerRqParam
    {
        public string CompanyId { get; set; }
        public string UserId { get; set; }

    }
}
