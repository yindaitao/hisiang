using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;
using MagicBox;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// CRM数据权限
    /// </summary>
    public class AuthorityManager : MasterData<Authority>
    {
        public static IList<AuthUser> GetAuthUserList(int userId, string docType, IList<AuthUser> list = null)
        {
            if (list == null) list = new List<AuthUser>();
            var cri = new Criteria();
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;
            con.Relationship = Relationship.AND;
            con = cri.Conditions.New();
            con.FieldName = "DocType";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = docType;
            var parser = new BusinessObjectParser();
            var result = parser.Search<IAuthority>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            foreach (var authority in result.BusinessObjects)
            {
                list.Add(new AuthUser
                {
                    isUser = false,
                    Code = authority.AuthCode,
                    Name = authority.AuthName
                });
                foreach (var user in authority.AuthorityUserLines)
                {
                    list.Add(new AuthUser
                    {
                        isUser = true,
                        Code = user.UserId.ToString(),
                        Name = user.UserName
                    });
                    GetAuthUserList(user.UserId, docType, list);
                }
            }

            return list;
        }

    }

    public class AuthUser
    {
        public bool isUser { get; set; }
        public string Code { get; set; }
        public string Name { get; set; }
    }
}
