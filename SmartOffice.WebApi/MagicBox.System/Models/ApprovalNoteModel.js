/**************************************************************
    MagicBox自动生成
    "ApprovalNote" - 审批记录
***************************************************************/
require.config({
    //版本号
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {

    },
});
define([], function () {
    var entityModel = function () {
        //数据model
        var myModel = this;

        //Model状态
        myModel.Status = ko.observable(false);

        //审批记录
        myModel.ApprovalNote = function (entity) {
            var self = this;

            self.Status = ko.observable(false);

            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function (oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocEntry);

            //单据编码
            self.DocNum = ko.observable(entity.DocNum);
            self.DocNum.subscribe(function (oldValue) {
                //todo
            }, self.DocNum, "beforeChange");
            self.DocNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocNum);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //创建人Id
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function (oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreatorId);

            //创建人
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Creator);

            //创建时间
            self.CreateDate = ko.observable(entity.CreateDate);
            self.CreateDate.subscribe(function (oldValue) {
                //todo
            }, self.CreateDate, "beforeChange");
            self.CreateDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreateDate);

            //更新人Id
            self.UpdatorId = ko.observable(entity.UpdatorId);
            self.UpdatorId.subscribe(function (oldValue) {
                //todo
            }, self.UpdatorId, "beforeChange");
            self.UpdatorId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdatorId);

            //更新人
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Updator);

            //更新时间
            self.UpdateDate = ko.observable(entity.UpdateDate);
            self.UpdateDate.subscribe(function (oldValue) {
                //todo
            }, self.UpdateDate, "beforeChange");
            self.UpdateDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdateDate);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Version);

            //付费的客户公司Id
            self.CompanyId = ko.observable(entity.CompanyId);
            self.CompanyId.subscribe(function (oldValue) {
                //todo
            }, self.CompanyId, "beforeChange");
            self.CompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyId);

            //付费的客户公司
            self.CompanyName = ko.observable(entity.CompanyName);
            self.CompanyName.subscribe(function (oldValue) {
                //todo
            }, self.CompanyName, "beforeChange");
            self.CompanyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyName);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //业务类型
            self.BusinessType = ko.observable(entity.BusinessType);
            self.BusinessType.subscribe(function (oldValue) {
                //todo
            }, self.BusinessType, "beforeChange");
            self.BusinessType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessType);

            //业务类型
            self.BusinessTypeName = ko.observable(entity.BusinessTypeName);
            self.BusinessTypeName.subscribe(function (oldValue) {
                //todo
            }, self.BusinessTypeName, "beforeChange");
            self.BusinessTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessTypeName);

            //业务类型
            self.AssemblyName = ko.observable(entity.AssemblyName);
            self.AssemblyName.subscribe(function (oldValue) {
                //todo
            }, self.AssemblyName, "beforeChange");
            self.AssemblyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AssemblyName);

            //业务类型名称
            self.BusinessTypeName = ko.observable(entity.BusinessTypeName);
            self.BusinessTypeName.subscribe(function (oldValue) {
                //todo
            }, self.BusinessTypeName, "beforeChange");
            self.BusinessTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessTypeName);

            //单据主键字段
            self.BusinessOrderKey = ko.observable(entity.BusinessOrderKey);
            self.BusinessOrderKey.subscribe(function (oldValue) {
                //todo
            }, self.BusinessOrderKey, "beforeChange");
            self.BusinessOrderKey.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessOrderKey);

            //单据编号
            self.BusinessOrderNo = ko.observable(entity.BusinessOrderNo);
            self.BusinessOrderNo.subscribe(function (oldValue) {
                //todo
            }, self.BusinessOrderNo, "beforeChange");
            self.BusinessOrderNo.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessOrderNo);

            //发起人
            self.Originator = ko.observable(entity.Originator);
            self.Originator.subscribe(function (oldValue) {
                //todo
            }, self.Originator, "beforeChange");
            self.Originator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Originator);

            //发起人
            self.OriginatorName = ko.observable(entity.OriginatorName);
            self.OriginatorName.subscribe(function (oldValue) {
                //todo
            }, self.OriginatorName, "beforeChange");
            self.OriginatorName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OriginatorName);

            //模板
            self.Template = ko.observable(entity.Template);
            self.Template.subscribe(function (oldValue) {
                //todo
            }, self.Template, "beforeChange");
            self.Template.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Template);

            //模板
            self.TemplateName = ko.observable(entity.TemplateName);
            self.TemplateName.subscribe(function (oldValue) {
                //todo
            }, self.TemplateName, "beforeChange");
            self.TemplateName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TemplateName);

            //审批阶段
            self.ApprovalStage = ko.observable(entity.ApprovalStage);
            self.ApprovalStage.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalStage, "beforeChange");
            self.ApprovalStage.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApprovalStage);

            //审批阶段
            self.ApprovalStageName = ko.observable(entity.ApprovalStageName);
            self.ApprovalStageName.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalStageName, "beforeChange");
            self.ApprovalStageName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApprovalStageName);


            //审批人
            self.Approver = ko.observable(entity.Approver);
            self.Approver.subscribe(function (oldValue) {
                //todo
            }, self.Approver, "beforeChange");
            self.Approver.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Approver);

            //审批人
            self.ApproverName = ko.observable(entity.ApproverName);
            self.ApproverName.subscribe(function (oldValue) {
                //todo
            }, self.ApproverName, "beforeChange");
            self.ApproverName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproverName);

            //审批状态
            self.ApproveStatus = ko.observable(entity.ApproveStatus);
            self.ApproveStatus.subscribe(function (oldValue) {
                //todo
            }, self.ApproveStatus, "beforeChange");
            self.ApproveStatus.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveStatus);

            //审批时间
            self.ApprovalTime = ko.observable(entity.ApprovalTime);
            self.ApprovalTime.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalTime, "beforeChange");
            self.ApprovalTime.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApprovalTime);

            //审批意见
            self.ApprovalComments = ko.observable(entity.ApprovalComments);
            self.ApprovalComments.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalComments, "beforeChange");
            self.ApprovalComments.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApprovalComments);

            //业务对象名称
            self.BusinessObjectName = ko.observable(entity.BusinessObjectName);
            self.BusinessObjectName.subscribe(function (oldValue) {
                //todo
            }, self.BusinessObjectName, "beforeChange");
            self.BusinessObjectName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessObjectName);

            //业务对象Model类型
            self.BusinessObjectType = ko.observable(entity.BusinessObjectType);
            self.BusinessObjectType.subscribe(function (oldValue) {
                //todo
            }, self.BusinessObjectType, "beforeChange");
            self.BusinessObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessObjectType);

            //业务对象模板路径
            self.BusienssObjectHtml = ko.observable(entity.BusienssObjectHtml);
            self.BusienssObjectHtml.subscribe(function (oldValue) {
                //todo
            }, self.BusienssObjectHtml, "beforeChange");
            self.BusienssObjectHtml.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusienssObjectHtml);

            //取消
            self.Canceled = ko.observable(entity.Canceled);
            self.Canceled.subscribe(function (oldValue) {
                //todo
            }, self.Canceled, "beforeChange");
            self.Canceled.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Canceled);

            //关闭
            self.Closed = ko.observable(entity.Closed);
            self.Closed.subscribe(function (oldValue) {
                //todo
            }, self.Closed, "beforeChange");
            self.Closed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Closed);

            //单据状态
            self.DocStatus = ko.observable(entity.DocStatus);
            self.DocStatus.subscribe(function (oldValue) {
                //todo
            }, self.DocStatus, "beforeChange");
            self.DocStatus.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocStatus);

            //审批单据类型
            self.ApproveType = ko.observable(entity.ApproveType);
            self.ApproveType.subscribe(function (oldValue) {
                //todo
            }, self.ApproveType, "beforeChange");
            self.ApproveType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveType);

            //内容类型
            self.ContentType = ko.observable(entity.ContentType);
            self.ContentType.subscribe(function (oldValue) {
                //todo
            }, self.ContentType, "beforeChange");
            self.ContentType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ContentType);

            //申请审批内容
            self.RequestContent = ko.observable(entity.RequestContent);
            self.RequestContent.subscribe(function (oldValue) {
                //todo
            }, self.RequestContent, "beforeChange");
            self.RequestContent.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.RequestContent);

            //ref1
            self.ref1 = ko.observable(entity.ref1);
            self.ref1.subscribe(function (oldValue) {
                //todo
            }, self.ref1, "beforeChange");
            self.ref1.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ref1);

            //ref2
            self.ref2 = ko.observable(entity.ref2);
            self.ref2.subscribe(function (oldValue) {
                //todo
            }, self.ref2, "beforeChange");
            self.ref2.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ref2);

            //ref3
            self.ref3 = ko.observable(entity.ref3);
            self.ref3.subscribe(function (oldValue) {
                //todo
            }, self.ref3, "beforeChange");
            self.ref3.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ref3);

            //ref4
            self.ref4 = ko.observable(entity.ref4);
            self.ref4.subscribe(function (oldValue) {
                //todo
            }, self.ref4, "beforeChange");
            self.ref4.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ref4);

            //ref5
            self.ref5 = ko.observable(entity.ref5);
            self.ref5.subscribe(function (oldValue) {
                //todo
            }, self.ref5, "beforeChange");
            self.ref5.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ref5);

            //报销日期--FRP类型单据不一定展示
            self.DocDate = ko.observable(entity.DocDate);
            self.DocDate.subscribe(function (oldValue) {
                //todo
            }, self.DocDate, "beforeChange");
            self.DocDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocDate);

            //费用类型--FRP类型单据不一定展示
            self.CostTypeName = ko.observable(entity.CostTypeName);
            self.CostTypeName.subscribe(function (oldValue) {
                //todo
            }, self.CostTypeName, "beforeChange");
            self.CostTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CostTypeName);

            //费用明细--FRP类型单据不一定展示
            self.ReimTypeName = ko.observable(entity.ReimTypeName);
            self.ReimTypeName.subscribe(function (oldValue) {
                //todo
            }, self.ReimTypeName, "beforeChange");
            self.ReimTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimTypeName);

            //需支付金额--FRP类型单据不一定展示
            self.PayAmount = ko.observable(entity.PayAmount);
            self.PayAmount.subscribe(function (oldValue) {
                //todo
            }, self.PayAmount, "beforeChange");
            self.PayAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayAmount);

            //附件名称
            self.AttachmentName = ko.observable(entity.AttachmentName);
            self.AttachmentName.subscribe(function (oldValue) {
                //todo
            }, self.AttachmentName, "beforeChange");
            self.AttachmentName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AttachmentName);

            //附件路径
            self.AttachmentPath = ko.observable(entity.AttachmentPath);
            self.AttachmentPath.subscribe(function (oldValue) {
                //todo
            }, self.AttachmentPath, "beforeChange");
            self.AttachmentPath.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AttachmentPath);

            //抄送
            self.isCarbonCopy = ko.observable(entity.isCarbonCopy);
            self.isCarbonCopy.subscribe(function (oldValue) {
                //todo
            }, self.isCarbonCopy, "beforeChange");
            self.isCarbonCopy.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isCarbonCopy);

            //临时审批人
            self.TempApproverList = ko.observable(entity.TempApproverList);
            self.TempApproverList.subscribe(function (oldValue) {
                //todo
            }, self.TempApproverList, "beforeChange");
            self.TempApproverList.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TempApproverList);

            //临时抄送人
            self.TempCarbonCopyList = ko.observable(entity.TempCarbonCopyList);
            self.TempCarbonCopyList.subscribe(function (oldValue) {
                //todo
            }, self.TempCarbonCopyList, "beforeChange");
            self.TempCarbonCopyList.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TempCarbonCopyList);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original") {
                    self.Status(false);
                    myModel.Status(false);
                }
                else {
                    self.Status(true);
                    myModel.Status(true);
                }
            }, self.UIStatus);

            /***************************************************************************/

            /***************************************************************************/
        };

    }
    return entityModel;
});
