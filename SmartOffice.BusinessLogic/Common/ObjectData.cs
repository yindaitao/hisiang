using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{

    public delegate void ApproveObject<IDI>(IDI diEntity, FlowEntity flowEntity) where IDI : IBusinessObjectBase;

    public class ObjectData<IDI> : BusinessObject<IDI>
        where IDI : IBusinessObjectBase
    {

        public event ApproveObject<IDI> ApproveObjectEvent;

        //ToDo 增加委托事件，处理流程结束后续操作
        public delegate void ApproveDelegate(string tableName);


        /// <summary>
        /// 
        /// </summary>
        /// <param name="parser"></param>
        /// <param name="diEntity"></param>
        /// <param name="currentUserId"></param>
        public void SaveInApprove(BusinessObjectParser parser, IDI diEntity, int currentUserId)
        {
            #region sava & approve
            parser.BeginTransaction();
            try
            {
                #region first save 审批之前保存
                //审批前保存单据
                var result = parser.Save<IDI>(diEntity);
                if (result.ResultFlag == false)
                {
                    throw new Exception("提交业务对象时错误：" + result.ResultMessage);
                }
                #endregion

                //审批字段为否，则不进行审批
                if ((diEntity is IApprove)
                    && ((diEntity as IApprove).Approve == Core.Data.Enumerator.emYesOrNo.Yes)
                    && (diEntity as IDocument).Canceled != Core.Data.Enumerator.emYesOrNo.Yes)
                {
                    #region approve handle
                    (diEntity as IApprove).Approve = MagicBox.Core.Data.Enumerator.emYesOrNo.Yes;
                    (diEntity as IApprove).ApproveStatus = MagicBox.Core.Data.Enumerator.emApproveStatus.Pending;

                    var flowEntity = new FlowEntity();
                    flowEntity.SourceType = MagicBoxEnumerator.emApproveType.Internal;
                    flowEntity.BusinessType = (diEntity as IField).ObjectType;
                    flowEntity.Creator = currentUserId;
                    flowEntity.AssemblyName = diEntity.GetType().FullName;
                    var UniqueKey = (diEntity as IMappingManager).PropertiesManager.GetPrimaryPropertyInfo();
                    flowEntity.BusinessOrderKey = UniqueKey.FieldName;
                    flowEntity.BusinessOrderNo = UniqueKey.PropertyValue.ToString();

                    ApproveObjectEvent.Invoke(diEntity, flowEntity);

                    var approveOrderEntry = ApprovalNoteManager.CreateApproveFlow(parser, flowEntity, currentUserId);

                    #endregion

                    #region seconed save 审批之后保存
                    //需要审批添加审核条件后，再进行保存 不需要审批空保存一边 监听时操作方便
                    (diEntity as IApprove).ApproveNoteEntry = approveOrderEntry;
                    diEntity.Status = emBusinessObjectStatus.Update;
                    var businessObjectResult = parser.Save<IDI>(diEntity);
                    if (businessObjectResult.ResultFlag == false)
                    {
                        throw new Exception("提交业务对象时错误：" + businessObjectResult.ResultMessage);
                    }
                    #endregion
                }
                //事务提交
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
            }
            catch (Exception ex)
            {
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                throw ex;
            }
            #endregion

        }
    }
}
