require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        StaffContractModel: "Views/Models/StaffContractModel"
    }
});
define(['Enumerator', 'StaffContractModel'],
    function (Enumerator, StaffContractModel) {
        var StaffContractViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "StaffContractInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new StaffContractModel();
            //收款核销
            self.StaffContract = new myModel.StaffContract({});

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
                                    CreateNewObject(myModel.StaffContract, "", self.StaffContract);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/StaffContract/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.StaffContract, response.data[0], self.StaffContract);
                                            //debugger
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
                            if (self.StaffContract.Canceled() === "No"&& self.StaffContract.Closed() === "No"
                                && ((self.StaffContract.Approve() === "Yes"
                                    && self.StaffContract.ApproveStatus() === "Rejected")
                                || self.StaffContract.Approve()==="No"
                                || self.StaffContract.UIStatus() === "New")//进入审核并且示被拒绝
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
                            app.StaffContractClose(args);
                        }
                    });
                }
                else {
                    app.StaffContractClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("StaffContract"));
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
                                self.StaffContract.Canceled("Yes");
                                self.StaffContract.UIStatus("Modify");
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
                        //if (self.StaffContract.Days()<=0) {
                        //    app.message("天数不能小于0");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.StaffContract.BeginDate())) {
                        //    app.message("请选择开始日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.StaffContract.EndDate())) {
                        //    app.message("请输选择结束日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.StaffContract.Cause())) {
                        //    app.message("请输入请假事由");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.StaffContract.CompanyName())) {
                        //    app.message("请输选择所属公司");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.StaffContract.OrganizationName())) {
                        //    app.message("请输选择所属部门");
                        //    return false;
                        //}
                        Common.Utilities.ajax("api/StaffContract/Save", ko.toJSON(self.StaffContract),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.StaffContract, response.data, self.StaffContract);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.StaffContract(response.data));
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
                        self.StaffContract.Approve("Yes");
                        self.StaffContract.ApproveStatus("Pending");
                        self.StaffContract.ApproveComments(parseInt(self.StaffContract.ApproveComments()) + 1);
                        self.StaffContract.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.StaffContract, "", self.StaffContract);
                    } catch (e) {
                        app.message(e);
                    }
                };
                self.uploadComplatedEvent = function (line, fileObject) {
                    try {
                        var files = "";
                        line.Imgs(files + fileObject[0].filePath);
                        line.ImgName(files + fileObject[0].rawFileName);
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
                            objectType: self.StaffContract.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.StaffContract.DocEntry()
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
                /////////////请假类型/////////////////////////////////////////////////////////
                {
                    //获取请假类型
                    self.selectHolidayType = function (conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/HolidayType/GetRecords",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 200 },
                                        //{ name: "Remarks", description: "类型描述", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(branch.Code);
                                    myself.Name = ko.observable(branch.Name);
                                    //myself.Remarks = ko.observable(branch.Remarks);
                                    myself.Type = ko.observable(branch.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.StaffContract.HolidayType(selectedData.Code);
                                    self.StaffContract.HolidayTypeName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.StaffContract.HolidayType(null);
                                        self.StaffContract.HolidayTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeHolidayType = function (value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "Remarks", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Project/GetProjects", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.StaffContract.HolidayType(response.data[0].Code);
                                    self.StaffContract.HolidayTypeName(response.data[0].Name);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                self.StaffContract.HolidayType(null);
                                self.StaffContract.HolidayTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

                /////////////汇报对象/////////////////////////////////////////////////////////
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
                                    //myself.Type = ko.observable(entity.Type);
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

            }

            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.StaffContract.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return StaffContractViewModel;
    });