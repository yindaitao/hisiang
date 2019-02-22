using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using MagicBox.Common.WebApi;
using SmartOffice.Models;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 
    /// </summary>
    public class BusinessObjectManager : BusinessObjectSearch<BusinessObject>
    {
        /// <summary>
        /// 
        /// </summary>
        /// <param name="ObjectCode"></param>
        /// <returns></returns>
        public override WebApiResponse GetRecords(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var response = Search(cri);
            return response;
        }

    }
}
