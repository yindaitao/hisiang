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
