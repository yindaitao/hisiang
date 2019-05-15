using MagicBox.Common.WebApi;
using MagicBox.Core;
using MagicBox.Models;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;

namespace MagicBox.BusinessLogic
{
    /// <summary>
    /// 审核模板
    /// </summary>
    public class ApprovalTemplateManager : MasterData<IApprovalTemplate>
    {
        /// <summary>
        /// 保存审核模板（一次插入多个模板）
        /// </summary>
        /// <param name="Entity">实体</param>
        /// <param name="currentUserId">用户标识</param>
        /// <param name="isArray">业务对象是否是多个</param>
        /// <returns></returns>
        public new WebApiResponse Save(IApprovalTemplate Entity, int currentUserId, bool isArray)
        {
            var parser = new BusinessObjectParser();
            try
            {
                if (string.IsNullOrEmpty(Entity.BusinessType) || !Entity.BusinessType.Contains(","))
                {
                    return new WebApiResponse()
                    {
                        RecordCount = 0,
                        data = null
                    };
                }
                string errMessage = "";
                string[] _array = Entity.BusinessType.Split(',');
                string[] _arrayName = Entity.BusinessTypeName.Split(',');
                parser.BeginTransaction();
                var flag = false;
                IList<ApprovalTemplate> _list = new List<ApprovalTemplate>();
                string commonName = Entity.Name, commonCode = Entity.Code;
                for (int i = 0; i < _array.Length; i++)
                {
                    ApprovalTemplate _newAT = (ApprovalTemplate)Entity;
                    Thread.Sleep(500);//睡眠500毫秒，也就是0.5秒
                    _newAT.Code = commonCode + DateTime.Now.ToString("yyyyMMddHHmmssfff");
                    _newAT.Name = "【" + _arrayName[i] + "】模板-" + commonName + DateTime.Now.ToString("yyyyMMddHHmmssfff");
                    _newAT.BusinessType = _array[i];
                    _newAT.BusinessTypeName = _arrayName[i];
                    _newAT.UIStatus = MagicBoxEnumerator.emUIStatus.New;
                    _newAT.Version = 0;
                    foreach (var item in _newAT.ApprovalTemplateOriginators)
                    {
                        item.UIStatus = MagicBoxEnumerator.emUIStatus.New;
                        item.Version = 0;
                    }
                    foreach (var item in _newAT.ApprovalTemplateStages)
                    {
                        item.UIStatus = MagicBoxEnumerator.emUIStatus.New;
                        item.Version = 0;
                    }
                    var result = parser.Save<ApprovalTemplate>(_newAT);
                    if (!result.ResultFlag)
                    {
                        errMessage = result.ResultMessage;
                        Log.Logger.Writer(_newAT.BusinessType + "失败：" + result.ResultMessage);
                        flag = true;//有插入失败
                        break;
                    }
                    _list.Add(_newAT);
                }
                if (flag)
                {
                    return new WebApiResponse()
                    {
                        RecordCount = 0,
                        data = errMessage
                    };
                }
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                return new WebApiResponse()
                {
                    RecordCount = _list.Count,
                    data = _list
                };
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
        }

    }
}
