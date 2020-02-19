using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 凭证模板
    /// </summary>
    public class JESettingManager : MasterData<JESetting>
    {
        /// <summary>
        /// 返回一个新的编码
        /// </summary>
        /// <returns></returns>
        public string GetNewCode()
        {
            var parser = new BusinessObjectParser();
            var result = parser.SearchCounter<IJESetting>();
            result = result == 0 ? 0 : result;
            result++;
            var resourceId = "JE" + result.ToString("0000");
            return resourceId;
        }

    }
}
