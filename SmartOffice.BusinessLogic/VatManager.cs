using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 支出类型
    /// </summary>
    public class VatManager : MasterData<IVat>
    {
        public WebApiResponse Save(IList<Vat> EntityList, int currentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                foreach (var EntitiyLists in EntityList)
                {
                    var result = parser.Save<IVat>(EntitiyLists);
                    if (!result.ResultFlag) throw new Exception(result.ResultMessage.ToString());
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse
                {
                    RecordCount = EntityList.Count,
                    data = EntityList
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }

        }
        ///// <summary>
        ///// 获取对象的最大单据号
        ///// </summary>
        ///// <returns></returns>
        //public int GetMaxDocEntry()
        //{
        //    try
        //    {
        //        var parser = new BusinessObjectParser();
        //        var cri = new Criteria();
        //        var con = cri.Conditions.New();
        //        con.FieldName = "ObjectCode";
        //        con.Operation = emOperateSymbol.EQUAL;
        //        con.ConditionValue = ((new Vat()) as IField).ObjectType;
        //        var result = parser.Search<IBusinessObject>(cri);
        //        if (result.ResultFlag == false)
        //        {
        //            throw (new Exception(result.ResultMessage));
        //        }

        //        var obj = result.BusinessObjects.FirstOrDefault();
        //        int? autoKey = -1;
        //        if (obj != null)
        //            autoKey = obj.AutoKey;
        //        return (int)autoKey;
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }
        //}

    }
}
