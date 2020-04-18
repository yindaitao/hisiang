require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        StaffTransferModel: "Views/Models/StaffTransferModel"
    }
});
define(['Enumerator', 'StaffTransferModel'],
    function (Enumerator, StaffTransferModel) {
        var StaffTransferViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "LeaveInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new StaffTransferModel();
            //收款核销
            self.StaffTransfer = new myModel.StaffTransfer({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.StaffTransfer, "", self.StaffTransfer);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: options.Method,
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/StaffTransfer/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.StaffTransfer, response.data[0], self.StaffTransfer);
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
                            if (self.StaffTransfer.UIStatus() === "New" ||
                                (self.StaffTransfer.Canceled() === "No" && self.StaffTransfer.Approve() === "No" && self.StaffTransfer.Closed() === "No") ||
                                (self.StaffTransfer.Canceled() === "Yes" && self.StaffTransfer.Closed() === "No" && self.StaffTransfer.Approve() === "No")
                            ) {
                                self.OrderDisable(false);
                            } else {
                                self.OrderDisable(true);
                            }
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });



                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.StaffTransferClose(args);
                        }
                    });
                }
                else {
                    app.StaffTransferClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                console.log(app.user);
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("StaffTransfer"));
                bindUIModel.DocNum(Common.Utilities.GetMaxDocEntry("StaffTransfer"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                //bindUIModel.OrganizationCode(app.user.organization());
                //bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.StaffTransfer.Canceled("Yes");
                                self.StaffTransfer.UIStatus("Modify");
                                Common.Utilities.ajax("api/StaffTransfer/Save", ko.toJSON(self.StaffTransfer),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.StaffTransfer, response.data, self.StaffTransfer);
                                            toastr.success('作废成功!');
                                            self.closing();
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
                        if (Common.Utilities.isEmpty(self.StaffTransfer.TransferDate())) {
                            toastr.warning("请选择调动时间");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.StaffTransfer.EmployeeId())) {
                            toastr.warning("请选择工号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.StaffTransfer.NewJobTitle())) {
                            toastr.warning("请选择新角色/岗位");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.StaffTransfer.WriteJobTitle())) {
                            toastr.warning("请输入新岗位(手填)");
                            return false;
                        }

                        self.StaffTransfer.Canceled("No");
                        Common.Utilities.ajax("api/StaffTransfer/Save", ko.toJSON(self.StaffTransfer),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.StaffTransfer, response.data, self.StaffTransfer);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.StaffTransfer(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    self.closing();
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
                        self.OrderDisable(false);
                        self.StaffTransfer.Approve("Yes");
                        self.StaffTransfer.ApproveStatus("Pending");
                        self.StaffTransfer.ApproveComments(parseInt(self.StaffTransfer.ApproveComments()) + 1);
                        self.StaffTransfer.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.StaffTransfer, "", self.StaffTransfer);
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
                            objectType: self.StaffTransfer.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.StaffTransfer.DocEntry()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
            //漏斗
            {
                {
                    //汇报对象
                    self.selectSuperiorNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "汇报对象",
                                searchField: "汇报对象",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeId", description: "工号", width: 80 },
                                        { name: "EmployeeName", description: "姓名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                    myself.ForeignName = ko.observable(entity.ForeignName);
                                    myself.Mobile1 = ko.observable(entity.Mobile1);
                                    myself.Mobile2 = ko.observable(entity.Mobile2);
                                    myself.RoleId = ko.observable(entity.RoleId);
                                    myself.JobTitle = ko.observable(entity.JobTitle);
                                    myself.WriteJobTitle = ko.observable(entity.WriteJobTitle);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.EmployeeId(selectedData.EmployeeId);
                                    obj.EmployeeName(selectedData.EmployeeName);
                                    obj.ForeignName(selectedData.ForeignName);
                                    obj.Mobile1(selectedData.Mobile1);
                                    obj.Mobile2(selectedData.Mobile2);
                                    obj.RoleId(selectedData.RoleId);
                                    obj.JobTitle(selectedData.JobTitle);
                                    obj.WriteJobTitle(selectedData.WriteJobTitle);
                                    //if (selectedData.Type === "BackupCash") {
                                    //    obj.IsPettyCash("Yes");
                                    //} else {
                                    //    obj.IsPettyCash("No");
                                    //}
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.EmployeeId(null);
                                        obj.EmployeeName(null);
                                        //obj.IsPettyCash(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeSuperiorNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.EmployeeId(null);
                                obj.EmployeeName(null);
                                //obj.IsPettyCash(null);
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
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            //if (response.RecordCount >= 1) {
                            //    if (response.RecordCount === 1) {
                            //        obj.CostTypeCode(response.data[0].Code);
                            //        obj.CostTypeName(response.data[0].Name);
                            //        if (selectedData.Type === "BackupCash") {
                            //            obj.IsPettyCash("Yes");
                            //        } else {
                            //            obj.IsPettyCash("No");
                            //        }
                            //    } else {
                            //        self.selectCostTypeNameEvent(obj, conditions);
                            //    }
                            //} else {
                            //    obj.CostTypeCode(null);
                            //    obj.CostTypeName(null);
                            //    obj.IsPettyCash(null);
                            //    app.message("您输入的值不存在，请重新输入");
                            //}
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
                {
                    //岗位
                    self.selectJobTitleEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Role/GetRecords",
                                isSingle: true,
                                title: "岗位",
                                searchField: "岗位",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "岗位编码", width: 80 },
                                        { name: "Name", description: "岗位名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    //myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.NewRoleId(selectedData.Code);
                                    obj.NewJobTitle(selectedData.Name);
                                    //if (selectedData.Type === "BackupCash") {
                                    //    obj.IsPettyCash("Yes");
                                    //} else {
                                    //    obj.IsPettyCash("No");
                                    //}
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        //obj.CostTypeCode(null);
                                        //obj.CostTypeName(null);
                                        //obj.IsPettyCash(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeJobTitleEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.NewRoleId(null);
                                obj.NewJobTitle(null);
                                //obj.IsPettyCash(null);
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
                            var response = Common.Utilities.ajaxAsync("api/Role/GetRecords", criteria);
                            //if (response.RecordCount >= 1) {
                            //    if (response.RecordCount === 1) {
                            //        obj.CostTypeCode(response.data[0].Code);
                            //        obj.CostTypeName(response.data[0].Name);
                            //        if (selectedData.Type === "BackupCash") {
                            //            obj.IsPettyCash("Yes");
                            //        } else {
                            //            obj.IsPettyCash("No");
                            //        }
                            //    } else {
                            //        self.selectCostTypeNameEvent(obj, conditions);
                            //    }
                            //} else {
                            //    obj.CostTypeCode(null);
                            //    obj.CostTypeName(null);
                            //    obj.IsPettyCash(null);
                            //    app.message("您输入的值不存在，请重新输入");
                            //}
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
            }
            //上传
            self.uploadComplatedEvent = function (line, fileObject) {
                try {
                    var files = "";
                    line.FilePath(files + fileObject[0].filePath);
                    line.Attachment(files + fileObject[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.StaffTransfer.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    var criteria = {
                        DocEntry: self.StaffTransfer.DocEntry()
                    };
                    Common.BusinessLogic.ApproveComments("api/StaffTransfer/GetRecords", criteria);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return StaffTransferViewModel;
    });