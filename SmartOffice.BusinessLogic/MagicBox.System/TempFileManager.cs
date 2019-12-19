using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 临时文件
    /// </summary>
    public class TempFileManager : MasterData<ITempFilePath>
    {

        /// <summary>
        /// 生成上传文件使用的临时数据
        /// </summary>
        /// <param name="Code"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse CreateTempFile(string Code, int CurrentUserId)
        {
            var tfp = new TempFilePath();
            tfp.Code = Code;
            tfp.CompanyId = UserManager.GetUser(CurrentUserId).CompanyId;
            var parser = new BusinessObjectParser();
            var result = parser.Save<ITempFilePath>(tfp);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = 1,
                data = tfp
            };
        }


        /// <summary>
        /// 获取上传文件的路径
        /// </summary>
        /// <param name="Code"></param>
        /// <param name="CurrentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetTempFile(string Code, int CurrentUserId)
        {
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "Code";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = Code;
            var parser = new BusinessObjectParser();
            var result = parser.Search<ITempFilePath>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            var tfp = result.BusinessObjects.FirstOrDefault();
            if (tfp == null || string.IsNullOrEmpty(tfp.FilePath))
            {
                return new WebApiResponse
                {
                    RecordCount = 0,
                    data = null
                };
            }
            else
            {
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = new
                    {
                        FilePath = tfp.FilePath,
                        FileName = tfp.FileName
                    }
                };
            }
        }

    }
}
