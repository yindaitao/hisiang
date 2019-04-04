//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Text;
//using System.Threading.Tasks;
//using MagicBox.Common.WebApi;
//using MagicBox.BusinessLogic;
//using MagicBox.Core;

//namespace NewMediaOperationalPlatform.BusinessLogic.LinkTableCondition
//{
//    public class LinkConditionHelper
//    {
//        public WebApiRequest BulidLinkConditions<T>(WebApiRequest request, int CurrentUserId, IList<FieldMapping> FieldDictionary)
//        {
//            if (request.Parameter == null) return request;

//            //检索条件
//            var SearchCriteria = Newtonsoft.Json.JsonConvert.DeserializeObject<UICriteria>(request.Parameter.ToString());
//            if (SearchCriteria.Conditions == null) return request;

//            foreach (var item in SearchCriteria.Conditions)
//            {
//                var fieldMapping = FieldDictionary.Where(key => key.UIField == item.FieldName).FirstOrDefault();
//                if (fieldMapping == null) continue;

//                item.FieldName = fieldMapping.DIField;
//                item.Operation = fieldMapping.Operation;// emOperateSymbol.EQUAL;

//                switch (fieldMapping.ConvertType)
//                {
//                    case FieldConvertType.FieldValue:
//                        //递归获取字段映射值
//                        item.ConditionValue = GetFieldMappingValue(item.ConditionValue, fieldMapping);
//                        break;
//                    case FieldConvertType.FieldName:
//                        #region 检查值
//                        item.ConditionValue = item.ConditionValue;
//                        #endregion
//                        break;
//                }

//            }

//            var SearchCriteriaJson = Newtonsoft.Json.JsonConvert.SerializeObject(SearchCriteria);
//            request.Parameter = SearchCriteriaJson;

//            return request;
//        }

//        private object GetFieldMappingValue(object ConditionValue, FieldMapping mapping)
//        {
//            #region 获取UI值对应的DI字段的值
//            var cri = new Criteria();
//            var con = cri.Conditions.New();
//            con.FieldName = mapping.SearchField;
//            con.Operation = mapping.Operation;
//            con.ConditionValue = ConditionValue;
//            var parser = new BusinessObjectParser();
//            var uiresult = parser.Search(mapping.BusinessObject, cri);
//            if (uiresult.ResultFlag == false) throw new Exception(uiresult.ResultMessage);

//            var obj = uiresult.BusinessObjects.FirstOrDefault();
//            if (obj == null) throw new Exception("对象不存在");

//            //判断指定字段的值
//            var diValue = obj.GetType().GetProperty(mapping.GetFieldValue).GetValue(obj);

//            #endregion
//            return diValue;
//        }

//    }
//}
