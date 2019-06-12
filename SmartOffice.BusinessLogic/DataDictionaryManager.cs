using MagicBox.BusinessLogic;
using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    public class DataDictionaryManager : MasterData<IBase_DataDictionary>
    {
        public List<Base_DataDictionary> GetDataDictionaryList()
        {
            return MagicBox.BusinessLogic.Common.GetDataDictionaryList();
        }

        /// <summary>
        /// 获取对象的最大单据号
        /// </summary>
        /// <returns></returns>
        public int GetMaxDocEntry(string ObjCode)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "ObjectCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = ObjCode;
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
    }
}
