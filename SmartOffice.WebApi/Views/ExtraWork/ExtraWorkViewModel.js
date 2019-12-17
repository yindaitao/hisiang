require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExtraWorkModel: "Views/Models/ExtraWorkModel"
    }
});
define(['Enumerator', 'ExtraWorkModel'],
    function (Enumerator, ExtraWorkModel) {
        var ExtraWorkViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "ExtraWorkInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ExtraWorkModel();
            //收款核销
            self.ExtraWork = new myModel.ExtraWork({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //标准上班时间和标准下班时间
            self.FirstOnTime = "";
            self.SecondOffTime = "";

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
                                    CreateNewObject(myModel.ExtraWork, "", self.ExtraWork);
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
                                    Common.Utilities.ajax("api/ExtraWork/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.ExtraWork, response.data[0], self.ExtraWork);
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
                            if (self.ExtraWork.UIStatus() === "New" ||
                                (self.ExtraWork.Canceled() === "No" && self.ExtraWork.Approve() === "No" && self.ExtraWork.Closed() === "No") ||
                                (self.ExtraWork.Canceled() === "Yes" && self.ExtraWork.Closed() === "No" && self.ExtraWork.Approve() === "No")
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

                    {
                        //计算时长
                        ko.computed(function () {
                            if (!Common.Utilities.isEmpty(self.ExtraWork.EndDate()) && !Common.Utilities.isEmpty(self.ExtraWork.BeginDate())) {
                                self.getSchedule();
                                var endTime = self.ExtraWork.EndDate();
                                var startTime = self.ExtraWork.BeginDate();
                                if (endTime.slice(0, 4) === startTime.slice(0, 4)) {
                                    if (endTime.slice(5, 7) === startTime.slice(5, 7)) {
                                        if (endTime.slice(8, 10) === startTime.slice(8, 10)) {
                                            endTime = endTime + ':00:00';
                                            startTime = startTime + ':00:00';
                                            var endTimeH = parseInt(endTime.slice(11, 13));
                                            var BeginTimeH = parseInt(startTime.slice(11, 13));
                                            self.ExtraWork.Hours(endTimeH - BeginTimeH);
                                            if (self.ExtraWork.Hours() < 0) {
                                                self.ExtraWork.Hours(0);
                                                self.ExtraWork.EndDate("");
                                            }
                                            if (self.ExtraWork.Hours() > 8) {
                                                self.ExtraWork.Hours(8);
                                            }
                                        } else {
                                            self.ExtraWork.BeginDate("");
                                            self.ExtraWork.EndDate("");
                                            self.ExtraWork.Hours(0);
                                            app.message("只能申请一天");
                                            return;
                                        }
                                    } else {
                                        self.ExtraWork.BeginDate("");
                                        self.ExtraWork.EndDate("");
                                        self.ExtraWork.Hours(0);
                                        app.message("只能申请一天");
                                        return;
                                    }
                                } else {
                                    self.ExtraWork.BeginDate("");
                                    self.ExtraWork.EndDate("");
                                    self.ExtraWork.Hours(0);
                                    app.message("只能申请一天");
                                    return;
                                }
                            }
                        });
                    }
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
                                        self.FirstOnTime(ScheduleLines[j].FirstOnTime);
                                        self.SecondOffTime(ScheduleLines[j].SecondOffTime);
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ExtraWorkClose(args);
                        }
                    });
                }
                else {
                    app.ExtraWorkClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ExtraWork"));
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
                                self.ExtraWork.Canceled("Yes");
                                self.ExtraWork.UIStatus("Modify");
                                Common.Utilities.ajax("api/ExtraWork/Save", ko.toJSON(self.ExtraWork),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.ExtraWork, response.data, self.ExtraWork);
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
                        if (Common.Utilities.isEmpty(self.ExtraWork.Hours())) {
                            app.message("输入加班时长");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExtraWork.BeginDate())) {
                            app.message("请选择开始日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExtraWork.EndDate())) {
                            app.message("请输选择结束日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExtraWork.Cause())) {
                            app.message("请输入加班事由");
                            return false;
                        }
                        self.ExtraWork.Canceled("No");
                        Common.Utilities.ajax("api/ExtraWork/Save", ko.toJSON(self.ExtraWork),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.ExtraWork, response.data, self.ExtraWork);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.ExtraWork(response.data));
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
                        self.ExtraWork.Approve("Yes");
                        self.ExtraWork.ApproveStatus("Pending");
                        self.ExtraWork.ApproveComments(parseInt(self.ExtraWork.ApproveComments()) + 1);
                        self.ExtraWork.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.ExtraWork, "", self.ExtraWork);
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
                            objectType: self.ExtraWork.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.ExtraWork.DocEntry()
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
                        approveNoteEntry: self.ExtraWork.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return ExtraWorkViewModel;
    });