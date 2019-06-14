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
    public class DataDictionaryDetailManager : MasterData<IBase_DataDictionaryDetail>
    {

        /// <summary>
        /// 获取对象的最大单据号
        /// </summary>
        /// <returns></returns>
        public int GetMaxDocEntry(string ObjCode)
        {
            try
            {
                return MagicBox.BusinessLogic.Common.GetMaxNum("Base_DataDictionaryDetail");
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        /// <summary>
        /// 通过分类Code 得到参数集合
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetRecordsByCategory(WebApiRequest request)
        {
            try
            {
                var parser = new BusinessObjectParser();
                var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
                var _result = parser.Search<IBase_DataDictionary>(cri);
                if (!_result.ResultFlag)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                var _EntityDataDictionary = _result.BusinessObjects.FirstOrDefault();
                if (_EntityDataDictionary == null)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                var _cri = new Criteria();
                var con = _cri.Conditions.New();
                con.FieldName = "DataDictionaryId";
                con.ConditionValue = _EntityDataDictionary.DataDictionaryId;
                con.Operation = emOperateSymbol.EQUAL;
                con.Relationship = Relationship.AND;

                var con1 = _cri.Conditions.New();
                con1.FieldName = "Activated";
                con1.ConditionValue = "Y";
                con1.Operation = emOperateSymbol.EQUAL;

                var result = parser.Search<IBase_DataDictionaryDetail>(_cri);
                if (!result.ResultFlag)
                {
                    return new WebApiResponse() { RecordCount = 0, data = null };
                }
                return new WebApiResponse()
                {
                    RecordCount = result.BusinessObjects.Count,
                    data = result.BusinessObjects.ToList()
                };
            }
            catch (Exception exx)
            {
                throw new Exception("异常:" + exx.Message.ToString());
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
                var flag = MagicBox.BusinessLogic.Common.DeleteItem("Base_DataDictionaryDetail", "DataDictionaryDetailId", cri.Conditions[0].ConditionValue.ToString());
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
