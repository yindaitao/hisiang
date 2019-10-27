
using MagicBox.Common.WebApi;
using MagicBox.Core;
using Newtonsoft.Json;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Models;
using MagicBox.BusinessLogic;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 待办事项
    /// </summary>
    public class BacklogManager : BusinessObjectSearch<Backlog>
    {
        /// <summary>
        /// 获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetRecords(WebApiRequest request, int currentUserId)
        {
            WebApiResponse response;
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var user = UserManager.GetUser(currentUserId);
            if (user.UserType != MagicBox.MagicBoxEnumerator.emUserType.Manager)
            {
                //普通人员
                //只能看到自己相关的单据
                if (user.IsFinance != MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && user.IsCFO != MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = currentUserId;
                    con.Relationship = Relationship.AND;
                }
                //财务人员
                if (user.IsFinance == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && user.IsCFO != MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.BracketOpenNum = 1;
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = 0;
                    con.Relationship = Relationship.OR;
                    con = cri.Conditions.New();
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = currentUserId;
                    con.BracketCloseNum = 1;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "IsInspectAgain";
                    con.ConditionValue = emOperateSymbol.EQUAL;
                    con.ConditionValue = "Y";
                }
                //财务总监
                if (user.IsCFO == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && user.IsFinance != MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.BracketOpenNum = 1;
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = 0;
                    con.Relationship = Relationship.OR;
                    con = cri.Conditions.New();
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = currentUserId;
                    con.BracketCloseNum = 1;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.FieldName = "IsInspectAgain";
                    con.ConditionValue = emOperateSymbol.EQUAL;
                    con.ConditionValue = "N";
                }
                //既是财务总监也是财务人员
                if (user.IsFinance == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes && user.IsCFO == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    var lastCon = cri.Conditions.LastOrDefault();
                    if (lastCon != null) lastCon.Relationship = Relationship.AND;
                    var con = cri.Conditions.New();
                    con.FieldName = "CompanyId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = user.CompanyId;
                    con.Relationship = Relationship.AND;
                    con = cri.Conditions.New();
                    con.BracketOpenNum = 1;
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = 0;
                    con.Relationship = Relationship.OR;
                    con = cri.Conditions.New();
                    con.FieldName = "CreatorId";
                    con.Operation = emOperateSymbol.EQUAL;
                    con.ConditionValue = currentUserId;
                    con.BracketCloseNum = 1;
                    con.Relationship = Relationship.AND;
                }
                response = Search(cri);
                return response;
            }
            response = Search(cri);
            return response;
        }

    }

}
