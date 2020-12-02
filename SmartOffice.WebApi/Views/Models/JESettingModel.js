/**************************************************************
    MagicBox自动生成
    "JESetting" - 凭证模板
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

        //凭证模板行
        myModel.JESettingLine = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //编码
            self.JECode = ko.observable(entity.JECode);
            self.JECode.subscribe(function (oldValue) {
                //todo
            }, self.JECode, "beforeChange");
            self.JECode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JECode);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //报销类型
            self.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
            self.ReimbursementTypeCode.subscribe(function (oldValue) {
                //todo
            }, self.ReimbursementTypeCode, "beforeChange");
            self.ReimbursementTypeCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimbursementTypeCode);

            //报销类型名称
            self.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
            self.ReimbursementTypeName.subscribe(function (oldValue) {
                //todo
            }, self.ReimbursementTypeName, "beforeChange");
            self.ReimbursementTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimbursementTypeName);

            //记账类型（财务费用发生时）
            self.JEType = ko.observable(entity.JEType);
            self.JEType.subscribe(function (oldValue) {
                //todo
            }, self.JEType, "beforeChange");
            self.JEType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JEType);

            ////比例(记账类型选择按比例时)
            //self.Percentage = ko.observable(entity.Percentage);
            //self.Percentage.subscribe(function (oldValue) {
            //    //todo
            //}, self.Percentage, "beforeChange");
            //self.Percentage.subscribe(function (newValue) {
            //    if (self.UIStatus() !== undefined) {
            //        if (self.UIStatus() === "Original") {
            //            self.UIStatus("Modify");
            //            self.Status(true);
            //            myModel.Status(true);
            //        }
            //    }
            //}, self.Percentage);

            //记账科目代码
            self.AcctCode = ko.observable(entity.AcctCode);
            self.AcctCode.subscribe(function (oldValue) {
                //todo
            }, self.AcctCode, "beforeChange");
            self.AcctCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AcctCode);

            //记账科目名称
            self.AcctName = ko.observable(entity.AcctName);
            self.AcctName.subscribe(function (oldValue) {
                //todo
            }, self.AcctName, "beforeChange");
            self.AcctName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AcctName);

            //启用现金流
            self.isCashFlow = ko.observable(entity.isCashFlow);
            self.isCashFlow.subscribe(function (oldValue) {
                //todo
            }, self.isCashFlow, "beforeChange");
            self.isCashFlow.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isCashFlow);

            //启用业务伙伴核算
            self.isBusinessPartner = ko.observable(entity.isBusinessPartner);
            self.isBusinessPartner.subscribe(function (oldValue) {
                //todo
            }, self.isBusinessPartner, "beforeChange");
            self.isBusinessPartner.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isBusinessPartner);

            //启用部门核算
            self.isDepartment = ko.observable(entity.isDepartment);
            self.isDepartment.subscribe(function (oldValue) {
                //todo
            }, self.isDepartment, "beforeChange");
            self.isDepartment.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isDepartment);

            //启用人员核算
            self.isPerson = ko.observable(entity.isPerson);
            self.isPerson.subscribe(function (oldValue) {
                //todo
            }, self.isPerson, "beforeChange");
            self.isPerson.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isPerson);

            //启用项目核算
            self.isProject = ko.observable(entity.isProject);
            self.isProject.subscribe(function (oldValue) {
                //todo
            }, self.isProject, "beforeChange");
            self.isProject.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isProject);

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


        //凭证模板
        myModel.JESetting = function (entity) {
            var self = this;

            self.Status = ko.observable(false);

            //复选框
            self.Choosed = ko.observable(entity.Choosed);
            self.Choosed.subscribe(function (oldValue) {
                //todo
            }, self.Choosed, "beforeChange");
            self.Choosed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Choosed);


            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Activated);

            //创建人
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function (oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreatorId);

            //创建人名称
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdatorId);

            //更新人名称
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //付费的客户公司Id
            self.CompanyId = ko.observable(entity.CompanyId);
            self.CompanyId.subscribe(function (oldValue) {
                //todo
            }, self.CompanyId, "beforeChange");
            self.CompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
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
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyName);

            //编码
            self.JECode = ko.observable(entity.JECode);
            self.JECode.subscribe(function (oldValue) {
                //todo
            }, self.JECode, "beforeChange");
            self.JECode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JECode);

            //名称
            self.JEName = ko.observable(entity.JEName);
            self.JEName.subscribe(function (oldValue) {
                //todo
            }, self.JEName, "beforeChange");
            self.JEName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JEName);

            //记账公司Id
            self.InvCompanyId = ko.observable(entity.InvCompanyId);
            self.InvCompanyId.subscribe(function (oldValue) {
                //todo
            }, self.InvCompanyId, "beforeChange");
            self.InvCompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original"){
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvCompanyId);

            //记账公司
            self.InvCompanyName = ko.observable(entity.InvCompanyName);
            self.InvCompanyName.subscribe(function (oldValue) {
                //todo
            }, self.InvCompanyName, "beforeChange");
            self.InvCompanyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvCompanyName);

            //费用类型Code
            self.CostTypeCode = ko.observable(entity.CostTypeCode);
            self.CostTypeCode.subscribe(function (oldValue) {
                //todo
            }, self.CostTypeCode, "beforeChange");
            self.CostTypeCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CostTypeCode);

            //费用类型名称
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

            //费用类型类型
            self.CostTypeType = ko.observable(entity.CostTypeType);
            self.CostTypeType.subscribe(function (oldValue) {
                //todo
            }, self.CostTypeType, "beforeChange");
            self.CostTypeType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CostTypeType);

            //进项税科目代码
            self.JAcctCode = ko.observable(entity.JAcctCode);
            self.JAcctCode.subscribe(function (oldValue) {
                //todo
            }, self.JAcctCode, "beforeChange");
            self.JAcctCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JAcctCode);

            //进项税科目名称
            self.JAcctName = ko.observable(entity.JAcctName);
            self.JAcctName.subscribe(function (oldValue) {
                //todo
            }, self.JAcctName, "beforeChange");
            self.JAcctName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JAcctName);

            //销项税科目代码
            self.XAcctCode = ko.observable(entity.XAcctCode);
            self.XAcctCode.subscribe(function (oldValue) {
                //todo
            }, self.XAcctCode, "beforeChange");
            self.XAcctCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.XAcctCode);

            //销项税科目名称
            self.XAcctName = ko.observable(entity.XAcctName);
            self.XAcctName.subscribe(function (oldValue) {
                //todo
            }, self.XAcctName, "beforeChange");
            self.XAcctName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.XAcctName);

            //手续费科目代码
            self.CAcctCode = ko.observable(entity.CAcctCode);
            self.CAcctCode.subscribe(function (oldValue) {
                //todo
            }, self.CAcctCode, "beforeChange");
            self.CAcctCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CAcctCode);

            //手续费科目名称
            self.CAcctName = ko.observable(entity.CAcctName);
            self.CAcctName.subscribe(function (oldValue) {
                //todo
            }, self.CAcctName, "beforeChange");
            self.CAcctName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CAcctName);

            //记账科目代码
            self.AcctCode = ko.observable(entity.AcctCode);
            self.AcctCode.subscribe(function (oldValue) {
                //todo
            }, self.AcctCode, "beforeChange");
            self.AcctCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AcctCode);

            //记账科目名称
            self.AcctName = ko.observable(entity.AcctName);
            self.AcctName.subscribe(function (oldValue) {
                //todo
            }, self.AcctName, "beforeChange");
            self.AcctName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AcctName);

            //启用现金流
            self.isCashFlow = ko.observable(entity.isCashFlow);
            self.isCashFlow.subscribe(function (oldValue) {
                //todo
            }, self.isCashFlow, "beforeChange");
            self.isCashFlow.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isCashFlow);

            //启用业务伙伴核算
            self.isBusinessPartner = ko.observable(entity.isBusinessPartner);
            self.isBusinessPartner.subscribe(function (oldValue) {
                //todo
            }, self.isBusinessPartner, "beforeChange");
            self.isBusinessPartner.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isBusinessPartner);

            //启用部门核算
            self.isDepartment = ko.observable(entity.isDepartment);
            self.isDepartment.subscribe(function (oldValue) {
                //todo
            }, self.isDepartment, "beforeChange");
            self.isDepartment.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isDepartment);

            //启用人员核算
            self.isPerson = ko.observable(entity.isPerson);
            self.isPerson.subscribe(function (oldValue) {
                //todo
            }, self.isPerson, "beforeChange");
            self.isPerson.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isPerson);

            //启用项目核算
            self.isProject = ko.observable(entity.isProject);
            self.isProject.subscribe(function (oldValue) {
                //todo
            }, self.isProject, "beforeChange");
            self.isProject.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isProject);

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

            //凭证模板行 - 集合
            self.JESettingLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.JESettingLines, myModel.JESettingLine));
            self.JESettingLines.subscribe(function (oldValue) {
                //todo
            }, self.JESettingLines, "beforeChange");
            self.JESettingLines.subscribe(function (newValue) {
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
            }, self.JESettingLines);

            /***************************************************************************/
        };

    }
    return entityModel;
});
