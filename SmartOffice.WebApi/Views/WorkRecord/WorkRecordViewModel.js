require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WorkRecordModel: "Views/Models/WorkRecordModel"
    }
});
define(['Enumerator', 'WorkRecordModel'],
    function (Enumerator, WorkRecordModel) {
        var WorkRecordViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "WorkRecordInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new WorkRecordModel();

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //收款核销
            self.WorkRecord = new myModel.WorkRecord({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //初始化表数据
            self.InitializeEntity = ko.observable();

            //标准上班时间和标准下班时间
            self.FirstOnTime = ko.observable();
            self.SecondOffTime = ko.observable();

            // 系统初始化表里的每天工作时长
            self.InitializeDay = ko.observable();
            self.HolidayScheduleList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    var docEntry = options.baseObject.DocEntry;
                    switch (options.Method) {
                        case "Search":
                            {
                                var criteria = {
                                    type: options.Method,
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/WorkRecord/GetRecords", JSON.stringify(criteria), function (response) {
                                    if (response.RecordCount >= 1) {
                                        Common.Utilities.InitNewObject(myModel.WorkRecord, response.data[0], self.WorkRecord);
                                        self.WorkRecord.DataFrom("BackStage");
                                        self.WorkRecord.UIStatus("New");
                                        self.WorkRecord.CheckType("Repair");
                                        self.WorkRecord.CreatorId(app.user.userId());
                                        self.WorkRecord.Creator(app.user.userName());
                                        self.WorkRecord.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                    }
                                    flagData(true);
                                }, function (error) {
                                    flagData(false);
                                    app.message(error);
                                });
                            }
                            break;
                        case "SearchApproved":
                            {
                                console.log(options.baseObject);
                                console.log(options);
                                var criteria2 = {
                                    type: options.Method,
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/WorkRecord/GetRecords", JSON.stringify(criteria2), function (response) {
                                    if (response.RecordCount >= 1) {
                                        Common.Utilities.InitNewObject(myModel.WorkRecord, response.data[0], self.WorkRecord);
                                        self.WorkRecord.UIStatus("New");
                                        self.WorkRecord.CheckType("Repair");
                                        self.WorkRecord.CreatorId(app.user.userId());
                                        self.WorkRecord.Creator(app.user.userName());
                                        self.WorkRecord.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                    }
                                    flagData(true);
                                }, function (error) {
                                    flagData(false);
                                    app.message(error);
                                });
                            }
                            break;
                        case "Modify":
                            {
                                var criteria1 = {
                                    type: options.Method,
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/WorkRecord/GetRecords", JSON.stringify(criteria1), function (response) {
                                    if (response.RecordCount >= 1) {
                                        Common.Utilities.InitNewObject(myModel.WorkRecord, response.data[0], self.WorkRecord);
                                        self.WorkRecord.UIStatus("Modify");
                                        self.WorkRecord.UpdatorId(app.user.userId());
                                        self.WorkRecord.Updator(app.user.userName());
                                        self.WorkRecord.UpdateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                    }
                                    flagData(true);
                                }, function (error) {
                                    flagData(false);
                                    app.message(error);
                                });
                            }
                            break;
                    }
                    app.loading(false);
                }
                catch (e) {
                    app.message(e);
                }
            };

            //获取标准上班时间和标准下班时间
            self.getSchedule = function () {
                var ajaxJSON = {};
                Common.Utilities.ajax("api/Schedule/GetRecords", ajaxJSON,
                    //执行成功
                    function (res) {
                        if (res.RecordCount >= 1) {
                            for (var i in res.data) {
                                var ScheduleLines = res.data[i].ScheduleLines;
                                for (var j in ScheduleLines) {
                                    if (ScheduleLines[j].UserId.toString() === app.user.userId().toString()) {
                                        self.FirstOnTime(res.data[i].FirstOnTime);
                                        self.SecondOffTime(res.data[i].SecondOffTime);
                                    }
                                }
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
            };
            // 获取公休时间表的数据
            self.getHolidaySchedule = function () {
                var ajaxJSON = {};
                Common.Utilities.ajax("api/HolidaySchedule/GetRecords", ajaxJSON,
                    //执行成功
                    function (res) {
                        if (res.RecordCount >= 1) {
                            self.HolidayScheduleList(res.data);
                        }
                        else {
                            app.message(res.data);
                        }
                    },
                    //执行错误
                    function (e) {
                        app.message(e);
                    }
                );
            };
            // 获取系统初始化表格的数据
            self.getInitialize = function () {
                var ajaxJSON = {};
                Common.Utilities.ajax("api/Initialize/GetInitialize", ajaxJSON,
                    //执行成功
                    function (res) {
                        if (res.RecordCount >= 1) {
                            self.InitializeDay(res.data[0].Day);
                        }
                        else {
                            app.message(res.data);
                        }
                    },
                    //执行错误
                    function (e) {
                        app.message(e);
                    }
                );
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.WorkRecordClose(args);
                        }
                    });
                }
                else {
                    app.WorkRecordClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("WorkRecord"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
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
                                self.WorkRecord.Canceled("Yes");
                                self.WorkRecord.UIStatus("Modify");
                                Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON(self.WorkRecord),
                                    //执行成功
                                    function (response) {
                                        app.loading(false);
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.WorkRecord, response.data, self.WorkRecord);
                                            toastr.success('作废成功!');
                                            if (options.callback) {
                                                options.callback();
                                            }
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
                        if (Common.Utilities.isEmpty(self.WorkRecord.CheckDatetime())) {
                            app.message("请输入打卡时间");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.WorkRecord.DistanceToAim())) {
                            app.message("请输入打卡距离");
                            return false;
                        }
                        self.WorkRecord.Canceled("No");
                        Common.Utilities.ajax("api/WorkRecord/SaveEntity", ko.toJSON(self.WorkRecord),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.WorkRecord, response.data, self.WorkRecord);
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
                        self.OrderDisable(false);
                        self.WorkRecord.Approve("Yes");
                        self.WorkRecord.ApproveStatus("Pending");
                        self.WorkRecord.ApproveComments(parseInt(self.WorkRecord.ApproveComments()) + 1);
                        self.WorkRecord.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.WorkRecord, "", self.WorkRecord);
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
                            objectType: self.WorkRecord.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.WorkRecord.DocEntry()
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

            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.WorkRecord.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    Common.BusinessLogic.ApproveComments("api/WorkRecord/GetRecords", self.WorkRecord.DocEntry());
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return WorkRecordViewModel;
    });