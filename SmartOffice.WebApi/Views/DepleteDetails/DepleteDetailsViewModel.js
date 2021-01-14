require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DepleteDetailsModel: "Views/Models/DepleteDetailsModel"
    },
});
define(['Enumerator', 'DepleteDetailsModel'],
    function (Enumerator, DepleteDetailsModel) {
        var DepleteDetailsViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "DepleteDetailsInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new DepleteDetailsModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.DepleteDetails = new myModel.DepleteDetails({});


            //ViewModel初始化
            self.initialize = function () {
                try {

                    app.loading(false);
                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {

                                    CreateNewObject(myModel.DepleteDetails, "", self.DepleteDetails);

                                    flagData(true);
                                }
                                break;
                            default://  case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: options.Method,
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/DepleteDetails/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.DepleteDetails, response.data[0], self.DepleteDetails);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    ko.computed(function () {
                        if ((self.DepleteDetails.Canceled() === "Yes"
                            || self.DepleteDetails.Closed() === "Yes"
                            || self.DepleteDetails.DocStatus() === "Closed"
                            || (self.DepleteDetails.Approve() === "Yes" && self.DepleteDetails.ApproveStatus() !== "Rejected")
                        ) && options.baseFrom !== "approveNote"
                        ) {
                            self.OrderDisable(true);
                        } else {
                            self.OrderDisable(false);
                        }
                    });
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.DepleteDetailsClose(args);
                        }
                    });
                }
                else {
                    app.DepleteDetailsClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("DepleteDetails"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.DepleteDetails.Canceled("Yes");
                                self.DepleteDetails.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.DepleteDetails.AmountOrQuantity())) {
                            app.message("请输入金额或数量");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.DepleteDetails.CostTypeName())) {
                            app.message("请选择费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.DepleteDetails.DocDate())) {
                            app.message("请填写申请日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.DepleteDetails.InvCompanyName())) {
                            app.message("请选择所属公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.DepleteDetails.InvOrganizationName())) {
                            app.message("请选择所属部门");
                            return false;
                        }

                        Common.Utilities.ajax("api/DepleteDetails/Save", ko.toJSON(self.DepleteDetails),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.DepleteDetails, response.data, self.DepleteDetails);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.DepleteDetails, response.data, options.baseObject);
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {

                                        options.Models.splice(0, 0, new myModel.DepleteDetails(response.data));
                                        self.isSave(false);
                                    }

                                    toastr.success('保存成功!');
                                    app.loading(false);
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.DepleteDetails.Approve("Yes");
                        self.DepleteDetails.ApproveStatus("Pending");
                        self.DepleteDetails.ApprovalCount(Common.Convert.ToInt(self.DepleteDetails.ApprovalCount()) + 1);
                        self.DepleteDetails.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {

                        CreateNewObject(myModel.DepleteDetails, "", self.DepleteDetails);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.DepleteDetails.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/DepleteDetails/GetRecords", self.DepleteDetails.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.DepleteDetails.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.DepleteDetails.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //水单上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.DepleteDetails.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }


            }

            //漏斗选择器
            {

                /////////////选择原始单据/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectBaseEntryEvent = function (obj, conditions) {
                        try {
                            var conds = [

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Deplete/GetOpenDepletes",
                                isSingle: true,
                                title: "消耗品管理",
                                searchField: "单据号",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "单据号", width: 80 },
                                        { name: "DocDate", description: "单据日期", width: 100 },
                                        { name: "Instructions", description: "用途说明", width: 100 },
                                        { name: "AdvanceType", description: "金额数量管理", width: 100 },
                                        { name: "Amount", description: "金额", width: 100 },
                                        { name: "OpenAmount", description: "未清金额", width: 100 },
                                        { name: "Quantity", description: "数量", width: 100 },
                                        { name: "OpenQuantity", description: "未清数量", width: 100 },
                                        { name: "CostTypeName", description: "费用类型", width: 100 },
                                        { name: "ReimbursementTypeName", description: "费用明细", width: 100 },
                                        { name: "InvCompanyName", description: "所属公司", width: 100 },
                                        { name: "InvOrganizationName", description: "所属部门", width: 100 },
                                        { name: "Creator", description: "创建人", width: 100 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.DocDate = ko.observable(entity.DocDate);
                                    myself.Instructions = ko.observable(entity.Instructions);
                                    myself.AdvanceType = ko.observable(entity.AdvanceType);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.Quantity = ko.observable(entity.Quantity);
                                    myself.OpenQuantity = ko.observable(entity.OpenQuantity);
                                    myself.CostTypeCode = ko.observable(entity.CostTypeCode);
                                    myself.CostTypeName = ko.observable(entity.CostTypeName);
                                    myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                    myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                    myself.InvCompanyName = ko.observable(entity.InvCompanyName);
                                    myself.InvOrganizationName = ko.observable(entity.InvOrganizationName);
                                    myself.Creator = ko.observable(entity.Creator);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BaseType(selectedData.ObjectType);
                                    obj.BaseEntry(selectedData.DocEntry);
                                    obj.Instructions(selectedData.Instructions);
                                    obj.AdvanceType(selectedData.AdvanceType);
                                    if (obj.AdvanceType() === "Amount") {
                                        obj.AmountOrQuantity(selectedData.OpenAmount);
                                    } else {
                                        obj.AmountOrQuantity(selectedData.OpenQuantity);
                                    }
                                    obj.CostTypeCode(selectedData.CostTypeCode);
                                    obj.CostTypeName(selectedData.CostTypeName);
                                    obj.ReimbursementTypeCode(selectedData.ReimbursementTypeCode);
                                    obj.ReimbursementTypeName(selectedData.ReimbursementTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.BaseType(null);
                                        obj.BaseEntry(null);
                                        obj.Instructions(null);
                                        obj.CostTypeName(null);
                                        obj.AdvanceType(null);
                                        obj.AmountOrQuantity(null);
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.ReimbursementTypeCode(null);
                                        obj.ReimbursementTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBaseEntryEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.BaseType(null);
                                obj.BaseEntry(null);
                                obj.Instructions(null);
                                obj.CostTypeName(null);
                                obj.AdvanceType(null);
                                obj.AmountOrQuantity(null);
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.ReimbursementTypeCode(null);
                                obj.ReimbursementTypeName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [

                                { FieldName: "DocEntry", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Deplete/GetOpenDepletes", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BaseType(response.data[0].ObjectType);
                                    obj.BaseEntry(response.data[0].DocEntry);
                                    obj.Instructions(response.data[0].Instructions);
                                    obj.AdvanceType(response.data[0].AdvanceType);
                                    if (obj.AdvanceType() === "Amount") {
                                        obj.AmountOrQuantity(response.data[0].OpenAmount);
                                    } else {
                                        obj.AmountOrQuantity(response.data[0].OpenQuantity);
                                    }
                                    obj.CostTypeCode(response.data[0].CostTypeCode);
                                    obj.CostTypeName(response.data[0].CostTypeName);
                                    obj.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                    obj.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                } else {
                                    self.selectBaseEntryEvent(obj, conditions);
                                }
                            } else {
                                obj.BaseType(null);
                                obj.BaseEntry(null);
                                obj.Instructions(null);
                                obj.CostTypeName(null);
                                obj.AdvanceType(null);
                                obj.AmountOrQuantity(null);
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.ReimbursementTypeCode(null);
                                obj.ReimbursementTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/CostType/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "费用编码", width: 80 },
                                        { name: "Name", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CostTypeCode(selectedData.Code);
                                    obj.CostTypeName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCostTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CostTypeCode(response.data[0].Code);
                                    obj.CostTypeName(response.data[0].Name);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////费用车辆/////////////////////////////////////////////////////////
                {
                    //选择
                    self.selectVehicleEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions > 0) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/VehicleManagement/GetRecords",
                                isSingle: true,
                                title: "请选择费用车辆",
                                searchField: "名称",
                                primaryKey: "PlateNumber",
                                init: {
                                    fields: [
                                        { name: "Name", description: "费用车辆名称", width: 80 },
                                        { name: "PlateNumber", description: "车牌号", width: 100 },
                                        { name: "Code", description: "费用车辆编码", width: 50 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.PlateNumber = ko.observable(entity.PlateNumber);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.VehicleCode(selectedData.Code);
                                    obj.VehicleName(selectedData.PlateNumber);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.VehicleCode(null);
                                        obj.VehicleName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeVehicleEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.VehicleCode(null);
                                obj.VehicleName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "PlateNumber", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/VehicleManagement/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.VehicleCode(response.data[0].Code);
                                    obj.VehicleName(response.data[0].PlateNumber);
                                } else {
                                    self.selectVehicleEvent(obj, conditions);
                                }
                            } else {
                                obj.VehicleCode(null);
                                obj.VehicleName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////费用明细/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectReimbursementTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/ReimbursementType/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "ReimbursementTypeCode", description: "费用编码", width: 80 },
                                        { name: "ReimbursementTypeName", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                    myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                    myself.DataType = ko.observable(entity.DataType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.ReimbursementTypeCode(selectedData.ReimbursementTypeCode);
                                    obj.ReimbursementTypeName(selectedData.ReimbursementTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ReimbursementTypeCode(null);
                                        obj.ReimbursementTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeReimbursementTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ReimbursementTypeCode(null);
                                obj.ReimbursementTypeName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                    obj.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                } else {
                                    self.selectReimbursementTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.ReimbursementTypeCode(null);
                                obj.ReimbursementTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////所属部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        self.DepleteDetails.InvOrganizationCode(line.code());
                                        self.DepleteDetails.InvOrganizationName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.InvOrganizationCode(response.data[0].Code);
                                obj.InvOrganizationName(response.data[0].Name);
                                app.loading(false);
                            } else {
                                self.selectDepartmentEvent(obj, conditions);
                            }
                        } else {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                }

                /////////////使用人员/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectUserEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "选择分摊人员",
                                searchField: "名称",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserName", description: "人员名称", width: 100 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                        { name: "OrganizationCode", description: "部门编码", width: 100 },
                                        { name: "UserId", description: "人员编码", width: 80 },
                                        //{ name: "CompanyId", description: "公司编码", width: 100 },
                                        //{ name: "CompanyName", description: "公司名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserName = ko.observable(entity.UserName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                    //myself.CompanyId = ko.observable(entity.CompanyId);
                                    //myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.UserId(null);
                                        line.UserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.UserId(null);
                                line.UserName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(line, conditions);
                                }
                            } else {
                                line.UserId(null);
                                line.UserName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

            }
        };

        return DepleteDetailsViewModel;
    });