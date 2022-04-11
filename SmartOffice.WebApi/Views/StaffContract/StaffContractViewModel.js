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

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //初始化数据
                    {

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.StaffContract, "", self.StaffContract);
                                    flagData(true);
                                }
                                break;
                            default:// "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }
                    }
                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            if (self.StaffContract.Canceled() === "No" && self.StaffContract.Closed() === "No"
                                && ((self.StaffContract.Approve() === "Yes"
                                    && self.StaffContract.ApproveStatus() === "Rejected")
                                    || self.StaffContract.Approve() === "No"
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

            var dataloading = function (value) {
                var docEntry = "";
                if (Common.Utilities.isEmpty(options.from)) {
                    docEntry = value ? value : options.baseObject.DocEntry();
                } else if (options.from === "StaffContractList") {
                    docEntry = value ? value : options.baseObject.DocEntry;
                }
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/StaffContract/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.StaffContract, response.data[0], self.StaffContract);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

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
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.ContractStatus("Draft");
                bindUIModel.IsReceiveMsg("No");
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
                        Common.Utilities.ajax("api/StaffContract/Save", ko.toJSON(self.StaffContract),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    dataloading(response.data.DocEntry);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.StaffContract(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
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

                //复制
                self.copyEvent = function () {
                    try {
                        self.StaffContract.UIStatus("New");
                        self.StaffContract.DocEntry(Common.Utilities.GetMaxDocEntry("StaffContract"));
                        self.StaffContract.CreatorId(app.user.userId());
                        self.StaffContract.Creator(app.user.userName());
                        self.StaffContract.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        //如果不清除这三个字段，复制出来的单据会获取到被复制的单据的修改时间，修改人
                        self.StaffContract.Updator("");
                        self.StaffContract.UpdatorId("");
                        self.StaffContract.UpdateDate("");

                        self.StaffContract.CompanyId(app.user.company());
                        self.StaffContract.CompanyName(app.user.companyname());
                        self.StaffContract.ContractStatus("Draft");
                        self.StaffContract.Qty(self.StaffContract.Qty()+1);

                        self.StaffContract.Canceled("No");
                        self.StaffContract.DocStatus("Open");
                        self.StaffContract.Closed("No");
                        self.StaffContract.Approve(null);
                        self.StaffContract.ApproveStatus(null);
                        self.StaffContract.ApproveNoteEntry(null);

                    } catch (e) {
                        app.message(e);
                    }
                }
                //确认提醒 点击设置未已确认状态
                self.ReceiveEvent = function () {
                    try {
                        app.loading(true);
                        self.StaffContract.IsReceive("Yes");
                        Common.Utilities.ajax("api/StaffContract/Save", ko.toJSON(self.StaffContract),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    dataloading(response.data.DocEntry);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.StaffContract(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('确认成功!');
                                    app.loading(false);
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
                }

                //确认提醒
                self.ReceiveEvent = function () {
                    try {
                        app.loading(true);
                        self.StaffContract.ReceiveMsg("Yes");
                        Common.Utilities.ajax("api/StaffContract/Save", ko.toJSON(self.StaffContract),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    dataloading(response.data.DocEntry);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.StaffContract(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('确认成功!');
                                    app.loading(false);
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
                }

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

                //上传文件
                self.uploadComplatedEvent = function (obj, files) {
                    try {
                        console.log(files);
                        obj.FilePath(files[0].filePath);
                        obj.Attachment(files[0].rawFileName);
                    } catch (e) {
                        app.message(e);
                    }
                };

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

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/StaffContract/GetRecords", self.StaffContract.DocEntry());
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

                /////////////汇报对象/////////////////////////////////////////////////////////
                {
                    //汇报对象
                    self.selectEmployeeEvent = function (obj, conditions) {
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
                                title: "工号",
                                searchField: "姓名",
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
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.EmployeeId(null);
                                        obj.EmployeeName(null);
                                        obj.ForeignName(null);
                                        obj.Mobile1(null);
                                        obj.Mobile2(null);
                                        obj.RoleId(null);
                                        obj.JobTitle(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeEmployeeEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.EmployeeId(null);
                                obj.EmployeeName(null);
                                obj.ForeignName(null);
                                obj.Mobile1(null);
                                obj.Mobile2(null);
                                obj.RoleId(null);
                                obj.JobTitle(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value }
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
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.EmployeeId(response.data[0].EmployeeId);
                                    obj.EmployeeName(response.data[0].EmployeeName);
                                    obj.ForeignName(response.data[0].ForeignName);
                                    obj.Mobile1(response.data[0].Mobile1);
                                    obj.Mobile2(response.data[0].Mobile2);
                                    obj.RoleId(response.data[0].RoleId);
                                    obj.JobTitle(response.data[0].JobTitle);
                                } else {
                                    self.selectEmployeeEvent(obj, conditions);
                                }
                            } else {
                                obj.EmployeeId(null);
                                obj.EmployeeName(null);
                                obj.ForeignName(null);
                                obj.Mobile1(null);
                                obj.Mobile2(null);
                                obj.RoleId(null);
                                obj.JobTitle(null);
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
        return StaffContractViewModel;
    });