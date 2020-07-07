require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExtraWorkModel: "Views/Models/ExtraWorkModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel"
    }
});
define(['Enumerator', 'ExtraWorkModel','DataAuthorizationModel'],
    function (Enumerator, ExtraWorkModel, DataAuthorizationModel) {
        var ExtraWorkViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "ExtraWorkInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ExtraWorkModel();

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //收款核销
            self.ExtraWork = new myModel.ExtraWork({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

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
                    /*初始化表数据*/
                    //var ajaxJSON = {
                    //    type: "Search",
                    //    Parameter: {
                    //        Conditions: [
                    //            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    //            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                    //        ]
                    //    }
                    //};
                    //var repRet = Common.Utilities.ajaxAsync("api/Initialize/GetInitialize", ajaxJSON);
                    //if (repRet.RecordCount >= 1) {
                    //    self.InitializeEntity(repRet.data[0]);
                    //}
                    //else {
                    //    app.message(repRet.data);
                    //}
                    //app.loading(false);
                    //self.getSchedule();
                    //self.getHolidaySchedule();
                    //self.getInitialize();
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
                                    self.ValidateDataAuthorization();
                                }
                                break;
                        }
                    }
                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            if
                                /*(self.ExtraWork.UIStatus() === "New" ||
                                (self.ExtraWork.Canceled() === "No" && self.ExtraWork.Approve() === "No" && self.ExtraWork.Closed() === "No") ||
                                (self.ExtraWork.Canceled() === "Yes" && self.ExtraWork.Closed() === "No" && self.ExtraWork.Approve() === "No")
                            )*/
                                ((self.ExtraWork.Canceled() === "Yes"//单据已取消
                                    || self.ExtraWork.DocStatus() === "Close"//单据已关闭
                                    || (self.ExtraWork.DocStatus() === "Open"
                                        && self.ExtraWork.Approve() === "Yes"
                                        && self.ExtraWork.ApproveStatus() !== 'Rejected')
                                    || (self.ExtraWork.UIStatus() !== "New"
                                        && self.ExtraWork.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);
                            }
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    //计算时间差
                    {
                        self.CalcTimeLength = function () {
                            let TimeLength = new Date(self.ExtraWork.EndDate()).valueOf() - new Date(self.ExtraWork.BeginDate()).valueOf();
                            self.ExtraWork.Hours(parseFloat(TimeLength / (60 * 60 * 1000)).toFixed(1));
                        };
                    }

                    {
                        //计算时长
                        ko.computed(function () {
                            if ((self.ExtraWork.ISHRCancel() === "Yes" || self.ExtraWork.Canceled() === "Yes") && self.ExtraWork.UIStatus() === "Modify") {
                                return;
                            }
                            if (!Common.Utilities.isEmpty(self.ExtraWork.EndDate()) && !Common.Utilities.isEmpty(self.ExtraWork.BeginDate()) && flagData() === true && (self.ExtraWork.UIStatus() === 'New' || self.ExtraWork.UIStatus() === 'Modify')) {
                                self.CalcTimeLength();
                                /*var endTime = self.ExtraWork.EndDate();
                                var startTime = self.ExtraWork.BeginDate();
                                endTime = endTime.replace(/-/g, '/');
                                var time2 = new Date(endTime);
                                time2 = time2.getTime();
                                startTime = startTime.replace(/-/g, '/');
                                var time1 = new Date(startTime);
                                time1 = time1.getTime();
                                if (time1 > time2) {
                                    self.ExtraWork.Hours(0);
                                    self.ExtraWork.EndDate("");
                                }
                                if (endTime.slice(0, 4) === startTime.slice(0, 4)) {
                                    if (endTime.slice(5, 7) === startTime.slice(5, 7)) {
                                        if (endTime.slice(8, 10) === startTime.slice(8, 10)) {
                                            var endDate1 = endTime.slice(0, 10) + " " + self.SecondOffTime();
                                            endDate1 = endDate1.replace(/-/g, '/');
                                            var Etime = new Date(endDate1);
                                            Etime = Etime.getTime();
                                            var endOnTime = endTime.slice(0, 10) + " " + self.FirstOnTime();
                                            endOnTime = endOnTime.replace(/-/g, '/');
                                            var EOtime = new Date(endOnTime);
                                            EOtime = EOtime.getTime();
                                            var endTimeH = parseInt(endTime.slice(11, 13));
                                            var BeginTimeH = parseInt(startTime.slice(11, 13));
                                            var endTimeM = parseInt(endTime.slice(14, 16));
                                            var BeginTimeM = parseInt(startTime.slice(14, 16));
                                            for (var i in self.HolidayScheduleList()) {
                                                var date = endTime.slice(0, 10);
                                                var date1 = self.HolidayScheduleList()[i].Date.replace(/-/g, '/');
                                                if (date1 === date) {
                                                    self.ExtraWork.Hours(endTimeH - BeginTimeH + ((endTimeM - BeginTimeM) / 60).toFixed(2));
                                                    if (self.ExtraWork.Hours() > self.InitializeDay()) {
                                                        self.ExtraWork.Hours(self.InitializeDay());
                                                    }
                                                    return;
                                                } else {
                                                    var FirstOnTime = self.FirstOnTime();
                                                    var SecondOffTime = self.SecondOffTime();
                                                    FirstOnTime = FirstOnTime.slice(0, 2);
                                                    SecondOffTime = SecondOffTime.slice(0, 2);
                                                    if (startTime.slice(11, 13) < FirstOnTime && endTime.slice(11, 13) < FirstOnTime) {
                                                        console.log("还没开始上班");
                                                        self.ExtraWork.Hours(0);
                                                        return;
                                                    }
                                                    // 开始时间小于18点
                                                    if (startTime.slice(11, 13) < SecondOffTime) {
                                                        // 结束时间小于18点
                                                        if (endTime.slice(11, 13) < SecondOffTime) {
                                                            app.message("当前时间为上班时间，不算加班");
                                                            return;
                                                        } else if (endTime.slice(11, 13) >= SecondOffTime) {
                                                            //self.ExtraWork.Hours((endTime.slice(11, 13) - SecondOffTime + endTimeM / 60).toFixed(2));
                                                        }
                                                    } else if (startTime.slice(11, 13) >= SecondOffTime) {
                                                        //self.ExtraWork.Hours((endTime.slice(11, 13) - startTime.slice(11, 13) + (endTimeM - BeginTimeM) / 60).toFixed(2));
                                                    }
                                                }
                                            }
                                        } else {
                                            self.ExtraWork.BeginDate("");
                                            self.ExtraWork.EndDate("");
                                            self.ExtraWork.Hours(0);
                                            app.message("一张单据最长只能申请一天");
                                            return;
                                        }
                                    } else {
                                        self.ExtraWork.BeginDate("");
                                        self.ExtraWork.EndDate("");
                                        self.ExtraWork.Hours(0);
                                        app.message("一张单据最长只能申请一天");
                                        return;
                                    }
                                } else {
                                    self.ExtraWork.BeginDate("");
                                    self.ExtraWork.EndDate("");
                                    self.ExtraWork.Hours(0);
                                    app.message("一张单据最长只能申请一天");
                                    return;
                                }*/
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

            /*HR作废*/
            {
                self.ValidateDataAuthorization = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "ExtraWork", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/DataAuthorization/GetDataAuthorizationList", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myDataAuthor.DataAuthorization, response.data[0], self.DataAuthorization);
                        }
                    }, function (error) {
                        throw error;
                    });
                };
                self.APIController = function (obj) {
                    self[obj()]();
                };
                self.HRCancel = function () {
                    self.ExtraWork.ISHRCancel("Yes");
                    self.cancelEvent();
                };
            }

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
                                        app.loading(false);
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.ExtraWork, response.data, self.ExtraWork);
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

            //审批意见
            self.approveComments = function () {
                try {
                    Common.BusinessLogic.ApproveComments("api/ExtraWork/GetRecords", self.ExtraWork.DocEntry());
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return ExtraWorkViewModel;
    });