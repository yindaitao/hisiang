using MagicBox.Core;
using System;
using System.Linq;
using MagicBox.Models;

namespace MagicBox.BusinessLogic
{
    public abstract class DocumentData<IDI> : ObjectData<IDI>
        where IDI : IBusinessObjectBase,new()
    {
        //public event ApproveObject<IDI> ApproveObjectEvent;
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

        /// <summary>
        /// 
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        public void Save(BusinessObjectParser parser, IDI diEntity, int currentUserId)
        {
            if (parser == null) parser = new BusinessObjectParser();

            #region 判断业务单据是否有创建人和更新人
            if ((diEntity is ISimple) == false)
            {
                if ((diEntity as IFields).CreatorId == 0)
                {
                    throw new Exception("此单据没有创建人，请检查数据，重新提交。");
                }
                if ((diEntity as IBusinessObjectStatus).Status != emBusinessObjectStatus.New)
                {
                    if ((diEntity as IFields).UpdatorId == 0)
                    {
                        throw new Exception("此单据没有更新人，请检查数据，重新提交。");
                    }
                }
            }
            #endregion

            SaveApprove(parser, diEntity, currentUserId);

        }

        ///// <summary>
        ///// 
        ///// </summary>
        ///// <param name="CurrentUserId"></param>
        ///// <param name="uiObject"></param>
        ///// <param name="PropertyName"></param>
        ///// <param name="parser"></param>
        ///// <returns></returns>
        //public override object UIToDI(int CurrentUserId, object uiObject, string PropertyName, BusinessObjectParser parser)
        //{
        //    return Common.UIToDI(CurrentUserId, uiObject, PropertyName, parser);
        //}

        ///// <summary>
        ///// 
        ///// </summary>
        ///// <param name="diObject"></param>
        ///// <param name="PropertyName"></param>
        ///// <param name="parser"></param>
        ///// <returns></returns>
        //public override object DIToUI(object diObject, string PropertyName, BusinessObjectParser parser)
        //{
        //    return Common.DIToUI(diObject, PropertyName, parser);
        //}

    }
}
