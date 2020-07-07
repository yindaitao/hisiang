require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        GooutModel: "Views/Models/GooutModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel"
    }
});
define(['Enumerator', 'GooutModel','DataAuthorizationModel'],
    function (Enumerator, GooutModel, DataAuthorizationModel) {
        var GooutViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "GooutInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new GooutModel();
            //收款核销
            self.Goout = new myModel.Goout({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //标准上班时间和标准下班时间
            self.FirstOnTime = ko.observable();
            self.SecondOffTime = ko.observable();

            // 系统初始化表里的每天工作时长
            self.InitializeDay = ko.observable();
            self.HolidayScheduleList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    self.getSchedule();
                    self.getHolidaySchedule();
                    self.getInitialize();
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Goout, "", self.Goout);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: !Common.Utilities.isEmpty(options.Method) ? options.Method : "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Goout/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Goout, response.data[0], self.Goout);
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

                    //计算时间差
                    {
                        self.CalcTimeLength = function () {
                            let TimeLength = new Date(self.Goout.EndDate()).valueOf() - new Date(self.Goout.BeginDate()).valueOf();
                            if (self.Goout.GooutHoursText() === 'Hour') {
                                self.Goout.Hours(parseFloat(TimeLength / (60 * 60 * 1000)).toFixed(1));
                            }
                            if (self.Goout.GooutHoursText() === 'Day') {
                                TimeLength = TimeLength + 1 * 24 * 60 * 60 * 1000;
                                self.Goout.Hours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                            }
                            if (self.Goout.GooutHoursText() === 'Week') {
                                self.Goout.Hours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                            }
                            if (self.Goout.GooutHoursText() === 'Month') {
                                self.Goout.Hours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                            }
                            console.log(self.Goout.Hours());
                        };
                    }

                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            if
                                /*(self.Goout.UIStatus() === "New" ||
                                (self.Goout.Canceled() === "No" && self.Goout.Approve() === "No" && self.Goout.Closed() === "No")||
                                (self.Goout.Canceled() === "Yes" && self.Goout.Closed() === "No" && self.Goout.Approve() === "No")
                            )*/
                                ((self.Goout.Canceled() === "Yes"//单据已取消
                                    || self.Goout.DocStatus() === "Close"//单据已关闭
                                    || (self.Goout.DocStatus() === "Open"
                                        && self.Goout.Approve() === "Yes"
                                        && self.Goout.ApproveStatus() !== 'Rejected')
                                    || (self.Goout.UIStatus() !== "New"
                                        && self.Goout.UIStatus() === "Orignal")//进入审核并且示被拒绝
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

                    {
                        //计算外出时长
                        ko.computed(function () {
                            if ((self.Goout.ISHRCancel() === "Yes" || self.Goout.Canceled() === "Yes") && self.Goout.UIStatus() === "Modify") {
                                return;
                            }
                            if (!Common.Utilities.isEmpty(self.Goout.EndDate()) && !Common.Utilities.isEmpty(self.Goout.BeginDate()) && (self.Goout.UIStatus() === 'New' || self.Goout.UIStatus() === 'Modify')) {
                                self.CalcTimeLength();
                                var endTime = self.Goout.EndDate();
                                var startTime = self.Goout.BeginDate();
                                if (self.Goout.GooutHoursText() === 'Hour' && self.Goout.UIStatus() === 'New') {
                                    if (endTime.slice(0, 4) === startTime.slice(0, 4)) {
                                        if (endTime.slice(5, 7) === startTime.slice(5, 7)) {
                                            if (endTime.slice(8, 10) === startTime.slice(8, 10)) {
                                                endTime = endTime + ':00';
                                                startTime = startTime + ':00';
                                            } else {
                                                self.Goout.BeginDate("");
                                                self.Goout.EndDate("");
                                                self.Goout.Hours(0);
                                                app.message("当外出时长为小时，只能选一天");
                                                return;
                                            }
                                        } else {
                                            self.Goout.BeginDate("");
                                            self.Goout.EndDate("");
                                            self.Goout.Hours(0);
                                            app.message("当外出时长为小时，只能选一天");
                                            return;
                                        }
                                    } else {
                                        self.Goout.BeginDate("");
                                        self.Goout.EndDate("");
                                        self.Goout.Hours(0);
                                        app.message("当外出时长为小时，只能选一天");
                                        return;
                                    }
                                } else if (self.Goout.GooutHoursText() === 'Day') {
                                    endTime = endTime + ' 00:00:00';
                                    startTime = startTime + ' 00:00:00';
                                } else if (self.Goout.GooutHoursText() === 'Week') {
                                    endTime = endTime + ' 00:00:00';
                                    startTime = startTime + ' 00:00:00';
                                } else if (self.Goout.GooutHoursText() === 'Month') {
                                    endTime = endTime + '-01 00:00:00';
                                    startTime = startTime + '-01 00:00:00';
                                }
                                endTime = endTime.replace(/-/g, '/');
                                var time2 = new Date(endTime);
                                time2 = time2.getTime();
                                startTime = startTime.replace(/-/g, '/');
                                var time1 = new Date(startTime);
                                time1 = time1.getTime();
                                if (time1 > time2) {
                                    self.Goout.Hours(0);
                                    self.Goout.EndDate("");
                                }
                                //self.computeHours(endTime, startTime);不校验
                            }
                        });
                    }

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
                            app.GooutClose(args);
                        }
                    });
                }
                else {
                    app.GooutClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Goout"));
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
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "Goout", Relationship: "AND" },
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
                    self.Goout.ISHRCancel("Yes");
                    self.cancelEvent();
                };
            }

            //事件处理
            {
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
                }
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

                //当外出时长单位改变时
                self.changeHoursText = function () {
                    self.Goout.BeginDate("");
                    self.Goout.EndDate("");
                    self.Goout.Hours(0);
                    console.log(self.Goout.Hours());
                };

                //计算外出时长
                self.computeHours = function (endTime, startTime) {
                    if (self.Goout.GooutHoursText() === 'Hour') {
                        var ajaxJSON = {};
                        //Common.Utilities.ajax("api/HolidayType/GetCurrentMonthGooutAndTripList", JSON.stringify(ajaxJSON),
                        //    function (res) {
                        //        if (res.RecordCount > 0) {
                        //            for (var i in res.data) {
                        //                var d = new Date(res.data[i].DataDate);
                        //                let MM = d.getMonth() + 1;
                        //                MM = MM < 10 ? ('0' + MM) : MM;
                        //                let DD = d.getDate();
                        //                DD = DD < 10 ? ('0' + DD) : DD;
                        //                var times = d.getFullYear() + '/' + MM + '/' + DD;
                        //                var endTime1 = endTime.slice(0, 10);
                        //                if (times === endTime1) {
                        //                    var type = "";
                        //                    if (!Common.Utilities.isEmpty(res.data[i].Goout)) {
                        //                        type = "外出";
                        //                    } else if (!Common.Utilities.isEmpty(res.data[i].Trip)) {
                        //                        type = "出差";
                        //                    } else if (!Common.Utilities.isEmpty(res.data[i].Goout)) {
                        //                        type = "外出";
                        //                    }
                        //                    if (!Common.Utilities.isEmpty(type)) {
                        //                        app.message(times + "这天你已经申请了" + type);
                        //                        self.Goout.BeginDate("");
                        //                        self.Goout.EndDate("");
                        //                    }
                        //                    self.Goout.Hours(0);
                        //                }
                        //            }
                        //        }
                        //    }, function (error) {
                        //        app.message(error);
                        //    });
                        Common.Utilities.ajax("api/HolidaySchedule/GetRecords", JSON.stringify(ajaxJSON),
                            function (ret) {
                                if (ret.RecordCount > 0) {
                                    for (var n in ret.data) {
                                        var date = endTime.slice(0, 10);
                                        date = date.replace(/\//g, '-');
                                        if (ret.data[n].Date === date) {
                                            self.Goout.Hours(0);
                                            app.message("当前时间为" + ret.data[n].Name + "，不需要申请外出");
                                            self.Goout.BeginDate("");
                                            self.Goout.EndDate("");
                                            return;
                                        } else {
                                            console.log("工作日");
                                        }
                                    }
                                }
                            }, function (error) {
                                app.message(error);
                            });
                        var endTimeH = parseInt(endTime.slice(11, 13));
                        var BeginTimeH = parseInt(startTime.slice(11, 13));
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
                                    var endTimeM = parseInt(endTime.slice(14, 16));
                                    var BeginTimeM = parseInt(startTime.slice(14, 16));
                                    for (var i in self.HolidayScheduleList()) {
                                        var date = endTime.slice(0, 10);
                                        var date1 = self.HolidayScheduleList()[i].Date.replace(/-/g, '/');
                                        if (date1 === date) {
                                            app.message("当前时间不是上班时间，不需要申请外出");
                                            return;
                                        } else {
                                            var FirstOnTime = self.FirstOnTime();
                                            var SecondOffTime = self.SecondOffTime();
                                            FirstOnTime = FirstOnTime.slice(0, 2);
                                            SecondOffTime = SecondOffTime.slice(0, 2);
                                            // 开始时间小于8点
                                            if (startTime.slice(11, 13) <= FirstOnTime) {
                                                if (endTime.slice(11, 13) <= FirstOnTime) {
                                                    app.message("当前时间不是上班时间，不需要申请外出");
                                                    self.Goout.Hours(0);
                                                    return;
                                                } else if (endTime.slice(11, 13) > FirstOnTime && endTime.slice(11, 13) < SecondOffTime) {
                                                    self.Goout.Hours((endTime.slice(11, 13) - FirstOnTime + endTimeM / 60).toFixed(2));
                                                    return;
                                                } else if (endTime.slice(11, 13) >= SecondOffTime) {
                                                    self.Goout.Hours(self.InitializeDay());
                                                    console.log(self.Goout.Hours());
                                                    return;
                                                }
                                            } else if (startTime.slice(11, 13) > FirstOnTime) {
                                                if (endTime.slice(11, 13) > FirstOnTime) {
                                                    if (endTime.slice(11, 13) < SecondOffTime) {
                                                        self.Goout.Hours((endTime.slice(11, 13) - startTime.slice(11, 13) + (endTimeM - BeginTimeM) / 60).toFixed(2));
                                                        return;
                                                    } else if (endTime.slice(11, 13) >= SecondOffTime) {
                                                        self.Goout.Hours((SecondOffTime - startTime.slice(11, 13) - BeginTimeM / 60).toFixed(2));
                                                        return;
                                                    }
                                                } else if (endTime.slice(11, 13) >= SecondOffTime && endTime.slice(11, 13) < SecondOffTime) {
                                                    self.Goout.Hours((SecondOffTime - startTime.slice(11, 13) - BeginTimeM / 60).toFixed(2));
                                                    return;
                                                }
                                            } else if (startTime.slice(11, 13) >= SecondOffTime) {
                                                app.message("当前时间不是上班时间，不需要申请外出");
                                                self.Goout.Hours(0);
                                                return;
                                            }
                                        }
                                    }
                                } else {
                                    self.Goout.BeginDate("");
                                    self.Goout.EndDate("");
                                    self.Goout.Hours(0);
                                    app.message("当前单位为小时，只能申请一天");
                                    return;
                                }
                            } else {
                                self.Goout.BeginDate("");
                                self.Goout.EndDate("");
                                self.Goout.Hours(0);
                                app.message("当前单位为小时，只能申请一天");
                                return;
                            }
                        } else {
                            self.Goout.BeginDate("");
                            self.Goout.EndDate("");
                            self.Goout.Hours(0);
                            app.message("当前单位为小时，只能申请一天");
                            return;
                        }
                        if (self.Goout.Hours() < 0) {
                            self.Goout.Hours(0);
                            self.Goout.EndDate("");
                        }
                        if (self.Goout.Hours() > self.InitializeDay()) {
                            self.Goout.Hours(self.InitializeDay());
                        }
                        return;
                    } else if (self.Goout.GooutHoursText() === 'Day') {
                        var endTimeD = parseInt(endTime.slice(8, 10));
                        var BeginTimeD = parseInt(startTime.slice(8, 10));
                        self.Goout.Hours(endTimeD - BeginTimeD + 1);
                        if (self.Goout.Hours() < 0) {
                            self.Goout.Hours(0);
                            self.Goout.EndDate("");
                        }
                        return;
                    } else if (self.Goout.GooutHoursText() === 'Week') {
                        var endTimeDW = parseInt(endTime.slice(8, 10));
                        var BeginTimeDW = parseInt(startTime.slice(8, 10));
                        self.Goout.Hours(((endTimeDW - BeginTimeDW + 1) / 7).toFixed(2));
                        if (self.Goout.Hours() < 0) {
                            self.Goout.Hours(0);
                            self.Goout.EndDate("");
                        }
                        return;
                    } else if (self.Goout.GooutHoursText() === 'Month') {
                        var endTimeY = parseInt(endTime.slice(0, 4));
                        var beginTimeY = parseInt(startTime.slice(0, 4));
                        var endTimeM1 = parseInt(endTime.slice(5, 7));
                        var beginTimeM1 = parseInt(startTime.slice(5, 7));
                        if (endTimeY === beginTimeY) {
                            self.Goout.Hours(endTimeM1 - beginTimeM1 + 1);
                        } else {
                            var yearM = (endTimeY - beginTimeY) * 12;
                            self.Goout.Hours(yearM + endTimeM1 - beginTimeM1 + 1);
                        }
                        if (self.Goout.Hours() < 0) {
                            self.Goout.Hours(0);
                            self.Goout.EndDate("");
                        }
                        return;
                    }
                };

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Goout.Canceled("Yes");
                                self.Goout.UIStatus("Modify");
                                Common.Utilities.ajax("api/Goout/Save", ko.toJSON(self.Goout),
                                    //执行成功
                                    function (response) {
                                        app.loading(false);
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Goout, response.data, self.Goout);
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
                        if (Common.Utilities.isEmpty(self.Goout.Hours())) {
                            app.message("输入外出时长");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Goout.BeginDate())) {
                            app.message("请选择开始日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Goout.EndDate())) {
                            app.message("请输选择结束日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Goout.Cause())) {
                            app.message("请输入外出事由");
                            return false;
                        }
                        self.Goout.Canceled("No");
                        Common.Utilities.ajax("api/Goout/Save", ko.toJSON(self.Goout),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Goout, response.data, self.Goout);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Goout(response.data));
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
                        self.Goout.Approve("Yes");
                        self.Goout.ApproveStatus("Pending");
                        self.Goout.ApproveComments(parseInt(self.Goout.ApproveComments()) + 1);
                        self.Goout.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Goout, "", self.Goout);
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
                            objectType: self.Goout.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Goout.DocEntry()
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
                        approveNoteEntry: self.Goout.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return GooutViewModel;
    });