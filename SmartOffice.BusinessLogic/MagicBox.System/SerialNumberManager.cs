using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using SmartOffice.Models.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 序列号
    /// </summary>
    public class SerialNumberManager : MasterData<SerialNumber>
    {

        /// <summary>
        /// 获取当前单据流水号
        /// </summary>
        /// <param name="BusinessType"></param>
        /// <returns></returns>
        public WebApiResponse GetDocSerialNumber(string BusinessObjType, BusinessObjectParser parser = null)
        {
            var response = new WebApiResponse();
            //Results<SerialNumber> result;
            #region 重新获取序列号
            #region 查询条件
            Criteria cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "BusinessObjType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = BusinessObjType;
            con.Relationship = Relationship.OR;
            var con1 = cri.Conditions.New();
            con1.FieldName = "BusinessType";
            con1.Operation = emOperateSymbol.EQUAL;
            con1.ConditionValue = BusinessObjType;

            #endregion
            if (parser == null)
            {
                parser = new BusinessObjectParser();
            }
           var result = parser.Search<ISerialNumber>(cri);
            if (result.ResultFlag)
            {
                if (result.BusinessObjects.Count > 0)
                {
                    var obj = result.BusinessObjects.FirstOrDefault();
                    string NewSerialNumber = string.Empty;
                    string year = DateTime.Now.ToString("yy");
                    if (obj.RefreshBy == SmartOffice.Enumerator.emRefreshBy.Year)
                    {
                        #region 生成新号-按年生成序列号
                        if (year != obj.Year)
                        {
                            string Number = "1";
                            NewSerialNumber = obj.BusinessType + year + Number.ToString().PadLeft(obj.FormatCount, '0');
                        }
                        else
                        {
                            NewSerialNumber = obj.BusinessType + obj.Year + obj.SerialNo.ToString().PadLeft(obj.FormatCount, '0');
                        }
                        #endregion
                    }
                    
                    response.RecordCount = 1;
                    response.data = NewSerialNumber;
                }
                else
                {
                    throw new Exception(BusinessObjType + " 单据类型的序列号没有配置，请联系管理员 : " + result.ResultMessage);
                }
            }
            else
            {
                throw new Exception("获取序列号错误 : " + result.ResultMessage);
            }
            #endregion
            return response;
        }

        /// <summary>
        /// 保存当前单据流水号 
        /// </summary>
        /// <param name="DocSerialNumber"></param>
        /// <returns></returns>
        internal WebApiResponse SaveDocSerialNumber(BusinessObjectParser parser, string BusinessObjType, string DocSerialNumber)
        {
            var response = new WebApiResponse();
            #region 查询条件
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.PropertyName = "BusinessObjType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = BusinessObjType;
            con.Relationship = Relationship.OR;
            var con1 = cri.Conditions.New();
            con1.FieldName = "BusinessType";
            con1.Operation = emOperateSymbol.EQUAL;
            con1.ConditionValue = BusinessObjType;
            #endregion
            var result = parser.Search<ISerialNumber>(cri);
            int newNo;
            if (result.ResultFlag)
            {
                if (result.BusinessObjects.Count > 0)
                {
                    var serial = result.BusinessObjects.FirstOrDefault();
                    if (serial.RefreshBy == SmartOffice.Enumerator.emRefreshBy.Year)
                    {
                        newNo = Convert.ToInt32(DocSerialNumber.Substring(serial.BusinessType.Length + 2)) + 1;
                    }
                    else
                    {
                        newNo = Convert.ToInt32(DocSerialNumber.Substring(serial.BusinessType.Length + 4)) + 1;
                    }
                    serial.SerialNo = newNo.ToString("");
                     serial.Year = DateTime.Now.ToString("yy");
                    serial.Month = DateTime.Now.ToString("MM");
                    var saveResult = parser.Save<ISerialNumber>(serial);
                    if (saveResult.ResultFlag == false)
                        throw new Exception("保存业务单流水号时错误：" + saveResult.ResultMessage);
                    response.RecordCount = 1;
                    response.data = saveResult.ResultMessage;
                }
                else
                {
                    throw new Exception(BusinessObjType + " 单据类型的流水号没有配置，请联系管理员 : " + result.ResultMessage);
                }
            }
            else
            {
                throw new Exception("查询业务单流水号时错误：" + result.ResultMessage);
            }
            return response;
        }


        /// <summary>
        /// 修改单据流水号
        /// </summary>
        /// <param name="BusinessType"></param>
        /// <returns></returns>
        public WebApiResponse SetDocSerialNumber(string BusinessObjType, BusinessObjectParser parser)
        {
            lock (this)
            {
                //获取序列号
                var response = GetDocSerialNumber(BusinessObjType, parser);
                //更改序列号
                SaveDocSerialNumber(parser, BusinessObjType, response.data.ToString());
                return response;
            }
        }
    }
}
