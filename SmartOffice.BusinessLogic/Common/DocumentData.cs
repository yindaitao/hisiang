using MagicBox.Core;
using System;
using System.Linq;
using MagicBox.Models;
using MagicBox.Common.WebApi;

namespace MagicBox.BusinessLogic
{
    public abstract class DocumentData<IDI> : ObjectSearch<IDI>
        where IDI : IBusinessObjectBase, new()
    {

        /// <summary>
        /// 获取对象的最大单据号
        /// </summary>
        /// <returns></returns>
        public int GetMaxDocEntry()
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ObjectCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ((new IDI()) as IField).ObjectType;
                var result = parser.Search<IBusinessObject>(cri);
                if (result.ResultFlag == false)
                {
                    throw (new Exception(result.ResultMessage));
                }

                var obj = result.BusinessObjects.FirstOrDefault();
                int? autoKey = -1;
                if (obj != null)
                    autoKey = obj.AutoKey;
                return (int)autoKey;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        public delegate string ApproveContentDelegate(IDI Entity);

        /// <summary>
        /// 审批中的保存，此次保存不用再进审批流，所以单独处理
        /// </summary>
        /// <param name="Entity"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse ApproveingSave(IDI Entity, int currentUserId, ApproveContentDelegate ac)
        {
            var parser = new BusinessObjectParser();
            var content = ac(Entity);
            try
            {
                parser.BeginTransaction();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "BusinessOrderNo";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = (Entity as IDocument).DocEntry;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "Canceled";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = "N";
                var result = parser.Search<MagicBox.Models.IApprovalNote>(cri);
                if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
                foreach (var an in result.BusinessObjects)
                {
                    an.RequestContent = content;
                    var anSaveResult = parser.Save<IApprovalNote>(an);
                    if (anSaveResult.ResultFlag == false) throw new Exception(anSaveResult.ResultMessage);
                }
                var saveResult = base.Save(Entity, currentUserId);
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return saveResult;
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }


    }
}
