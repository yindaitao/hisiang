using MagicBox.Core;
using System;
using System.Linq;
using MagicBox.Models;

namespace MagicBox.BusinessLogic
{
    public abstract class DocumentData<IDI> : ObjectData<IDI>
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

        ///// <summary>
        ///// 对象保存时先进入审批流
        ///// </summary>
        ///// <param name="parser"></param>
        ///// <param name="diEntity"></param>
        ///// <param name="currentUserId"></param>
        //public void Save(BusinessObjectParser parser, IDI diEntity, int currentUserId)
        //{
        //    if (parser == null) parser = new BusinessObjectParser();

        //    SaveApprove(parser, diEntity, currentUserId);

        //}

    }
}
