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
    /// 联系人
    /// </summary>
    public class ContactManager : MasterData<Contact>
    {
        public ContactManager()
        {
        }

        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<IContact>();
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
        public WebApiResponse Save(Contact entity, int currentUserId)
        {
            if (entity.UIStatus == Enumerator.emUIStatus.Delete)
            {
                if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    throw new Exception("此业务员已使用，不允许删除");
                }
            }
            var parser = new BusinessObjectParser();
            checkCNameInfo(entity, parser);
            return base.Save(entity, currentUserId);
        }

        private void checkCNameInfo(Contact entity, BusinessObjectParser parser)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Phone1";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.Phone1;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CompanyId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CompanyId;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "CustCode";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = entity.CustCode;
            var result = parser.Search<Contact>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var Contact = result.BusinessObjects.FirstOrDefault();
            if (Contact != null&& Contact.ContactCode!= entity.ContactCode) throw new Exception("联系人电话重复，请检查");
        }

        /// <summary>
        /// 验证是否有请求数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ContactEventRequest(ContactRqParam entity, int currentUserId)
        {
            var user = UserManager.GetUser(currentUserId);
            string strSql = "exec P_SELECTCONTACTEVENT '" + entity.CompanyId + "','" + entity.UserId + "'";
            var parser = new BusinessObjectParser();
            var tab = parser.ExecuteDataTable(strSql);
            //if (tab == null || tab.Rows.Count <= 0)
            //{

            //    return new WebApiResponse() { data = "无数据" };
            //}

            return new WebApiResponse() { RecordCount = tab.Rows.Count, data = tab };
        }

    }

    public class ContactRqParam
    {
        public string CompanyId { get; set; }
        public string UserId { get; set; }

    }
}
