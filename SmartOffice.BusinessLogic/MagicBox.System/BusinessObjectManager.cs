using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Common.WebApi;
using SmartOffice.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 业务对象管理
    /// </summary>
    public class BusinessObjectManager : BusinessObjectSearch<BusinessObject>
    {

        /// <summary>
        /// 获取业务对象
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);

            //只加载外部对象
            var con = cri.Conditions.New();
            con.FieldName = "IsExternal";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Y";
            con.Relationship = Relationship.AND;
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                var lastCon = cri.Conditions.LastOrDefault();
                if (lastCon != null) lastCon.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
            }

            var response = Search(cri);
            return response;

        }


        /// <summary>
        /// 获取审批对象
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetApproveObjects(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            ICondition con = null;
            if (cri.Conditions.Count() > 0)
            {
                con = cri.Conditions.LastOrDefault();
                con.Relationship = Relationship.AND;

            }
            con = cri.Conditions.New();
            con.FieldName = "IsApprove";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = "Y";
            return Search(cri);
        }

        /// <summary>
        /// 获取业务对象
        /// </summary>
        /// <param name="objectType"></param>
        /// <returns></returns>
        public static IBusinessObject GetBusinessObject(string objectType)
        {
            var parser = new BusinessObjectParser();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "ObjectCode";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = objectType;
            var result = parser.Search<IBusinessObject>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return result.BusinessObjects.FirstOrDefault();

        }

        /// <summary>
        /// 保存
        /// </summary>
        /// <param name="EntityList"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse Save(IList<BusinessObject> Entity, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                //开启事务
                parser.BeginTransaction();
                foreach (var item in Entity)
                {
                    var result = parser.Save<IBusinessObject>(item);
                    if (result.ResultFlag == false)
                    {
                        throw new Exception(result.ResultMessage);
                    }
                }
                //结束事务
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = Entity.Count,
                    data = Entity
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

        /// <summary>
        /// 刪除
        /// 判断查询出来的条数
        /// </summary>
        /// <param name="ObjectCode"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public int Delete(string ObjectCode)
        {
            var parser = new BusinessObjectParser();
            try
            {
                #region 检查对象有没有在被使用，如果在使用则不允许删除

                #endregion
                //开启事务
                parser.BeginTransaction();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ObjectCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ObjectCode;
                var data = parser.Search<IBusinessObject>(cri);
                if (data.ResultFlag == false)
                {
                    throw new Exception(data.ResultMessage);
                }
                foreach (var item in data.BusinessObjects)
                {
                    item.Delete();
                    var result = parser.Save<IBusinessObject>(item);
                    if (data.ResultFlag == false) throw new Exception(data.ResultMessage);
                }
                var Count = data.BusinessObjects.Count;
                //结束事务
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return Count;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }
    }
}
