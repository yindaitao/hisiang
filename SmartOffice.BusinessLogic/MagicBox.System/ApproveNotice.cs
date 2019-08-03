using MagicBox.Core;
using SmartOffice.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    public class ApproveNotice
    {

        public ApproveNotice()
        {
            var manager = new ApprovalNoteManager();
            manager.ApproveNoticeInteralEvent += Manager_ApproveNoticeEvent1;
        }

        private void Manager_ApproveNoticeEvent1(BusinessObjectParser parser, object uiEntity)
        {
            //#region 借货退回
            //var ass = typeof(ApprovalNote).Assembly;
            ////var assName = "DistributorPlatform.Models.DI.";
            //var newObj = ass.CreateInstance(uiEntity.BusinessType);
            ////var primaryKey = (newObj as IBusinessObjectBase).PropertiesManager.GetPrimaryPropertyInfo();

            //var cri = new Criteria();
            //var con = cri.Conditions.New();
            //con.PropertyName = uiEntity.BusinessOrderKey;
            //con.Operation = emOperateSymbol.EQUAL;
            //con.ConditionValue = uiEntity.BusinessOrderNo;

            //var boSearchResult = parser.Search(newObj.GetType(), cri);
            //if (boSearchResult.ResultFlag == false) throw new Exception(boSearchResult.ResultMessage);
            //var bo = boSearchResult.BusinessObjects.FirstOrDefault();
            //(bo as IApprove).ApproveStatus = uiEntity.ApproveStatus;


            //bo.GetType().GetProperty("ApproveStatus").SetValue(bo, uiEntity.ApproveStatus, null);
            //bo.GetType().GetProperty("ApproveComments").SetValue(bo, uiEntity.ApprovalComments, null);

            ////保存业务对象
            //var boSaveResult = parser.Save(newObj.GetType(), bo);
            //if (boSaveResult.ResultFlag == false) throw new Exception(boSaveResult.ResultMessage);


            //#endregion

        }
        
    }
}
