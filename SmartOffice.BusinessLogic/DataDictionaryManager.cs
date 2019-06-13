using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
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
                return MagicBox.BusinessLogic.Common.GetMaxNum("Base_DataDictionary");
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 删除一条数据
        /// </summary>
        /// <returns></returns>
        public WebApiResponse DeleteItem(WebApiRequest request)
        {
            try
            {
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                if (string.IsNullOrEmpty(cri.Conditions[0].ConditionValue.ToString()))
                {
                    throw new Exception("错误:删除时数据异常");
                }
                var flag = MagicBox.BusinessLogic.Common.DeleteItem("Base_DataDictionary", "DataDictionaryId", cri.Conditions[0].ConditionValue.ToString());
                if (!flag)
                {
                    return new WebApiResponse()
                    {
                        RecordCount = 0,
                        data = false
                    };
                }
                return new WebApiResponse()
                {
                    RecordCount = 1,
                    data = true
                };
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
