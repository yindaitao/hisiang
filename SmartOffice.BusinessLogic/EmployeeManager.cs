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
using MagicBox.Models;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 业务伙伴
    /// </summary>
    public class EmployeeManager : MasterData<Employee>
    {
        public EmployeeManager()
        {
            ApproveObjectEvent += EmployeeManager_ApproveObjectEvent;
        }

        /// <summary>
        /// 员工第一次添加，默认权限一并创建
        /// </summary>
        /// <param name="entity"></param>
        /// <param name="currentUserId"></param>
        public void AddDefaultAuthorization(Employee entity, int currentUserId)
        {
            if (entity == null || string.IsNullOrEmpty(entity.UserId.ToString()))
            {
                return;
            }
            var user = UserManager.GetUser(currentUserId);
            var parser = new BusinessObjectParser();
            try
            {
                #region 删除之前分配的权限
                var criDel = new Criteria();
                var conDel = criDel.Conditions.New();
                conDel.FieldName = "UserId";
                conDel.Operation = emOperateSymbol.EQUAL;
                conDel.ConditionValue = entity.UserId;
                var retSea = parser.Search<Authorization>(criDel);
                if (retSea.ResultFlag)
                {
                    var seaList = retSea.BusinessObjects.ToList();
                    if (seaList != null && seaList.Count > 0)
                    {
                        foreach (var item in seaList)
                        {
                            item.UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.Delete;
                            var retDel = parser.Save(item);
                            if (!retDel.ResultFlag)
                            {
                                throw new Exception("删除权限错误,请联系管理员");
                            }
                        }
                    }
                }
                #endregion

                var cri = new Criteria();
                cri.LoadChildren = emLoadChildren.Load;
                var con = cri.Conditions.New();
                con.FieldName = "OrgCode";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = entity.OrganizationCode;
                con.Relationship = Relationship.AND;
                con = cri.Conditions.New();
                con.FieldName = "CompanyId";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = user.CompanyId;
                var ret = parser.Search<DepBaseAuthorization>(cri);
                if (ret.ResultFlag)
                {
                    var _Entity = ret.BusinessObjects.FirstOrDefault();
                    if (_Entity != null && !string.IsNullOrEmpty(_Entity.Code.ToString()))
                    {
                        parser.BeginTransaction();
                        foreach (var item in _Entity.DepBaseAuthorizationMenus)
                        {
                            Authorization option = new Authorization();
                            option.UniqueId = -1;
                            option.UIStatus = MagicBox.MagicBoxEnumerator.emUIStatus.New;
                            option.Activated = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.CreatorId = user.UserId;
                            option.CreateDate = DateTime.Now;
                            option.UserId = entity.UserId.Value;
                            option.AuthorizationType = MagicBox.MagicBoxEnumerator.emAuthType.Menu;
                            option.AuthorizationCode = item.MenuCode;
                            option.isVisible = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isNew = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isDelete = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isModify = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isSearch = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isPrint = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isExport = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            option.isImport = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                            var retSave = parser.Save<Authorization>(option);
                        }
                        parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                    }
                }
            }
            catch (Exception)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
            }
        }

        private void EmployeeManager_ApproveObjectEvent(Employee diEntity, FlowEntity approveNote)
        {
            try
            {
                approveNote.BusinessObjectName = "Employee";
                approveNote.BusinessObjectType = "EmployeeViewModel";
                approveNote.BusienssObjectHtml = "Views/Employee/Employee.html";

            }
            catch (Exception ex)
            {
                Logger.Writer(ex);
            }
        }

        /// <summary>
        /// 根据当前用户获取数据
        /// </summary>
        /// <param name="request"></param>
        /// <param name="currentUserId"></param>
        /// <returns></returns>
        public WebApiResponse GetOnWorkEmployeeList(WebApiRequest request, int currentUserId)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            var lastCon = cri.Conditions.LastOrDefault();
            if (lastCon != null) lastCon.Relationship = Relationship.AND;
            var con = cri.Conditions.New();
            con.FieldName = "EmployeeStatus";
            con.Operation = emOperateSymbol.NOT_EQUAL;
            con.ConditionValue = "L";
            con.Relationship = Relationship.AND;
            return base.GetRecordsForCompany(cri, currentUserId);
        }

        /// <summary>
        /// 获取指定员工
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="iParser"></param>
        /// <returns></returns>
        public static IEmployee GetEmployee(int userId, BusinessObjectParser iParser = null)
        {
            var cri = new Criteria();
            cri.PageIndex = 1;
            cri.RowsPerPage = 1;
            var con = cri.Conditions.New();
            con.FieldName = "UserId";
            con.Operation = emOperateSymbol.EQUAL;
            con.ConditionValue = userId;
            BusinessObjectParser parser = null;
            if (iParser == null)
                parser = new BusinessObjectParser();
            else
                parser = iParser;
            var result = parser.Search<IEmployee>(cri);
            if (result.ResultFlag)
            {
                return result.BusinessObjects.FirstOrDefault();
            }
            else
                throw new Exception(result.ResultMessage);
        }

        /// <summary>
        /// 获取账户信息
        /// </summary>
        /// <param name="request"></param>
        /// <returns></returns>
        public WebApiResponse GetEmployeeAccounts(WebApiRequest request)
        {
            var cri = MagicBoxSystemUtilities.AdpaterCriteria(request);
            if (cri.Conditions.Where(key => key.FieldName == "EmployeeId").Count() <= 0)
            {
                throw new Exception("请选择员工");
            }
            var parser = new BusinessObjectParser();
            var result = parser.Search<IEmployeeEduLine>(cri);
            if (result.ResultFlag == false) throw new Exception(result.ResultMessage);
            return new WebApiResponse
            {
                RecordCount = result.BusinessObjects.Count,
                data = result.BusinessObjects
            };
        }


        ///// <summary>
        ///// 根据当前用户获取数据
        ///// </summary>
        ///// <param name="request"></param>
        ///// <param name="currentUserId"></param>
        ///// <returns></returns>
        //public WebApiResponse Save(Employee entity, int currentUserId)
        //{
        //    if (entity.UIStatus == Enumerator.emUIStatus.Delete)
        //    {
        //        if (entity.Used == MagicBox.Core.Data.Enumerator.emYesOrNo.Yes)
        //        {
        //            throw new Exception("此业务伙伴已使用，不允许删除");
        //        }
        //    }
        //    return base.Save(entity, currentUserId);
        //}

    }
}
