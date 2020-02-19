/**************************************************************
    MagicBox自动生成
    "ApprovalTemplate" - 审批模板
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

        //审批模板-创建者
        myModel.ApprovalTemplateOriginator = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //编码
            self.Code = ko.observable(entity.Code);
            self.Code.subscribe(function (oldValue) {
                //todo
            }, self.Code, "beforeChange");
            self.Code.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Code);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineNum);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VisibleOrder);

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

            //用户Id
            self.UserId = ko.observable(entity.UserId);
            self.UserId.subscribe(function (oldValue) {
                //todo
            }, self.UserId, "beforeChange");
            self.UserId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UserId);

            //用户Name
            self.UserName = ko.observable(entity.UserName);
            self.UserName.subscribe(function (oldValue) {
                //todo
            }, self.UserName, "beforeChange");
            self.UserName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UserName);

            //组织机构
            self.Organization = ko.observable(entity.Organization);
            self.Organization.subscribe(function (oldValue) {
                //todo
            }, self.Organization, "beforeChange");
            self.Organization.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Organization);
            //组织机构
            self.OrganizationName = ko.observable(entity.OrganizationName);
            self.OrganizationName.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationName, "beforeChange");
            self.OrganizationName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationName);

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

        //审批模板-阶段
        myModel.ApprovalTemplateStage = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //编码
            self.Code = ko.observable(entity.Code);
            self.Code.subscribe(function (oldValue) {
                //todo
            }, self.Code, "beforeChange");
            self.Code.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Code);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineNum);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VisibleOrder);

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

            //审批阶段
            self.StageCode = ko.observable(entity.StageCode);
            self.StageCode.subscribe(function (oldValue) {
                //todo
            }, self.StageCode, "beforeChange");
            self.StageCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.StageCode);

            //审批阶段名称
            self.StageName = ko.observable(entity.StageName);
            self.StageName.subscribe(function (oldValue) {
                //todo
            }, self.StageName, "beforeChange");
            self.StageName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.StageName);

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


        //审批模板
        myModel.ApprovalTemplate = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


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

            //可用
            self.Activated = ko.observable(entity.Activated);
            self.Activated.subscribe(function (oldValue) {
                //todo
            }, self.Activated, "beforeChange");
            self.Activated.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Activated);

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

            //编码
            self.Code = ko.observable(entity.Code);
            self.Code.subscribe(function (oldValue) {
                //todo
            }, self.Code, "beforeChange");
            self.Code.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Code);

            //名称
            self.Name = ko.observable(entity.Name);
            self.Name.subscribe(function (oldValue) {
                //todo
            }, self.Name, "beforeChange");
            self.Name.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Name);

            //业务对象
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

            //业务对象名称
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

            //查询名称
            self.QueryString = ko.observable(entity.QueryString);
            self.QueryString.subscribe(function (oldValue) {
                //todo
            }, self.QueryString, "beforeChange");
            self.QueryString.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.QueryString);

            //内外部类型
            self.DocType = ko.observable(entity.DocType);
            self.DocType.subscribe(function (oldValue) {
                //todo
            }, self.DocType, "beforeChange");
            self.DocType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocType);

            //外部连接库名称
            self.ExternalFileName = ko.observable(entity.ExternalFileName);
            self.ExternalFileName.subscribe(function (oldValue) {
                //todo
            }, self.ExternalFileName, "beforeChange");
            self.ExternalFileName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ExternalFileName);

            //外部连接库
            self.ExternalDll = ko.observable(entity.ExternalDll);
            self.ExternalDll.subscribe(function (oldValue) {
                //todo
            }, self.ExternalDll, "beforeChange");
            self.ExternalDll.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ExternalDll);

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

            //审批模板-创建者 - 集合
            self.ApprovalTemplateOriginators = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ApprovalTemplateOriginators, myModel.ApprovalTemplateOriginator));
            self.ApprovalTemplateOriginators.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalTemplateOriginators, "beforeChange");
            self.ApprovalTemplateOriginators.subscribe(function (newValue) {
                for (var i in newValue) {
                    var line = newValue[i];
                    if (line.Status() === true || line.UIStatus() !== "Original") {
                        if (self.UIStatus() !== undefined) {
                            if (self.UIStatus() === "Original") {
                                self.UIStatus("Modify");
                                self.Status(true);
                                myModel.Status(true);
                            }
                        }
                    }
                }
            }, self.ApprovalTemplateOriginators);

            //审批模板-阶段 - 集合
            self.ApprovalTemplateStages = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ApprovalTemplateStages, myModel.ApprovalTemplateStage));
            self.ApprovalTemplateStages.subscribe(function (oldValue) {
                //todo
            }, self.ApprovalTemplateStages, "beforeChange");
            self.ApprovalTemplateStages.subscribe(function (newValue) {
                for (var i in newValue) {
                    var line = newValue[i];
                    if (line.Status() === true || line.UIStatus() !== "Original") {
                        if (self.UIStatus() !== undefined) {
                            if (self.UIStatus() === "Original") {
                                self.UIStatus("Modify");
                                self.Status(true);
                                myModel.Status(true);
                            }
                        }
                    }
                }
            }, self.ApprovalTemplateStages);

            /***************************************************************************/
        };

    }
    return entityModel;
});
