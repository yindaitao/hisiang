require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        LeaveModel: "Views/Models/LeaveModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel"
    }
});
define(['Enumerator', 'LeaveModel', 'DataAuthorizationModel'],
    function (Enumerator, LeaveModel, DataAuthorizationModel) {
        var LeaveViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "LeaveInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new LeaveModel();
            //收款核销
            self.Leave = new myModel.Leave({});

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //判断是否是带薪假期
            self.isSalary = ko.observable();

            //带薪假期的天数
            self.salaryDays = ko.observable();

            //计算
            self.sum = {
                //请假时长
                hoursText: ko.observable(0)
            };

            //标准上班时间和标准下班时间
            self.FirstOnTime = ko.observable();
            self.SecondOffTime = ko.observable();

            // 系统初始化表里的每天工作时长
            self.InitializeDay = ko.observable();
            self.HolidayScheduleList = ko.observableArray();

            //剩余加班存休总量
            self.RemainHoliday = ko.observable(0);

            //系统初始化表定义带薪假期编码
            /*var criteria = {
                type: "Search",
                Parameter: {
                    Conditions: [
                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" }
                    ]
                }
            };
            var searchRequest = Common.Utilities.ajaxAsync("api/Initialize/GetInitialize", criteria);
            if (searchRequest.RecordCount > 0) {
                self.OpenRequestForm(obj, Arr, RequestRemark + detailRemark, CTCode, CTName, RTCode, RTName, Type, item.ACCode, item.ACName, IsRemarkDetail, "Common", null);
            } else {
                toastr.error("获取出师表数据异常,请联系管理员");
                self.closing();
            }*/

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
                                    CreateNewObject(myModel.Leave, "", self.Leave);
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
                                    Common.Utilities.ajax("api/Leave/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Leave, response.data[0], self.Leave);
                                            self.ValidateIsSalary(self.Leave.HolidayType());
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

                    self.CalcTimeLength = function () {
                        let TimeLength = new Date(self.Leave.EndDate()).valueOf() - new Date(self.Leave.BeginDate()).valueOf();
                        if (self.Leave.LeaveHoursText() === 'Hour') {
                            self.Leave.LeaveHours(parseFloat(TimeLength / (60 * 60 * 1000)).toFixed(1));
                        }
                        if (self.Leave.LeaveHoursText() === 'Day') {
                            TimeLength = TimeLength + 1 * 24 * 60 * 60 * 1000;
                            self.Leave.LeaveHours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                        }
                        if (self.Leave.LeaveHoursText() === 'Week') {
                            self.Leave.LeaveHours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                        }
                        if (self.Leave.LeaveHoursText() === 'Month') {
                            self.Leave.LeaveHours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                        }

                    };

                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            if
                                /*(
                                self.Leave.Canceled() === "Yes" ||
                                (self.Leave.Approve() === "Yes" && self.Leave.ApproveStatus() === "Pending") ||
                                (self.Leave.Approve() === "Yes" && self.Leave.ApproveStatus() === "Approved") ||
                                (self.Leave.Canceled() === "Yes" && self.Leave.Closed() === "No" && self.Leave.Approve() === "No")
                            )*/
                                ((self.Leave.Canceled() === "Yes"//单据已取消
                                    || self.Leave.DocStatus() === "Close"//单据已关闭
                                    || (self.Leave.DocStatus() === "Open"
                                        && self.Leave.Approve() === "Yes"
                                        && self.Leave.ApproveStatus() !== 'Rejected')
                                    || (self.Leave.UIStatus() !== "New"
                                        && self.Leave.UIStatus() === "Orignal")//进入审核并且示被拒绝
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
                        //计算请假时长
                        ko.computed(function () {
                            if (!Common.Utilities.isEmpty(self.Leave.EndDate()) && !Common.Utilities.isEmpty(self.Leave.BeginDate()) && (self.Leave.UIStatus() === 'New' || self.Leave.UIStatus() === 'Modify')) {
                                self.CalcTimeLength();
                                var endTime = self.Leave.EndDate();
                                var startTime = self.Leave.BeginDate();
                                if (self.Leave.LeaveHoursText() === 'Hour' && self.Leave.UIStatus() === 'New') {
                                    if (endTime.slice(0, 4) === startTime.slice(0, 4)) {
                                        if (endTime.slice(5, 7) === startTime.slice(5, 7)) {
                                            if (endTime.slice(8, 10) === startTime.slice(8, 10)) {
                                                endTime = endTime + ':00';
                                                startTime = startTime + ':00';
                                            } else {
                                                self.Leave.BeginDate("");
                                                self.Leave.EndDate("");
                                                self.Leave.LeaveHours(0);
                                                app.message("当请假时长为小时，只能请一天");
                                                return;
                                            }
                                        } else {
                                            self.Leave.BeginDate("");
                                            self.Leave.EndDate("");
                                            self.Leave.LeaveHours(0);
                                            app.message("当请假时长为小时，只能请一天");
                                            return;
                                        }
                                    } else {
                                        self.Leave.BeginDate("");
                                        self.Leave.EndDate("");
                                        self.Leave.LeaveHours(0);
                                        app.message("当请假时长为小时，只能请一天");
                                        return;
                                    }
                                } else if (self.Leave.LeaveHoursText() === 'Day') {
                                    endTime = endTime + ' 00:00:00';
                                    startTime = startTime + ' 00:00:00';
                                } else if (self.Leave.LeaveHoursText() === 'Week') {
                                    endTime = endTime + ' 00:00:00';
                                    startTime = startTime + ' 00:00:00';
                                } else if (self.Leave.LeaveHoursText() === 'Month') {
                                    endTime = endTime + '-01 00:00:00';
                                    startTime = startTime + '-01 00:00:00';
                                }
                                endTime = endTime.replace(/-/g, '/');
                                var time2 = new Date(endTime);
                                time2 = time2.getTime();
                                startTime = startTime.replace(/-/g, '/');
                                var time1 = new Date(startTime);
                                time1 = time1.getTime();
                                //self.computeHours(endTime, startTime);不校验
                            }
                        });
                    }

                }
                catch (e) {
                    app.message(e);
                }
            };

            /*HR作废*/
            {
                self.ValidateDataAuthorization = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "Leave", Relationship: "AND" },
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
                    self.cancelEvent();
                };
            }



            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.LeaveClose(args);
                        }
                    });
                }
                else {
                    app.LeaveClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.IsChangeShifts("No");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Leave"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //当请假时长单位改变时
            self.changeHoursText = function () {
                self.Leave.BeginDate("");
                self.Leave.EndDate("");
                self.Leave.LeaveHours(0);
                console.log(self.Leave.LeaveHours());
            };

            //计算请假时长
            self.computeHours = function (endTime, startTime) {
                if (self.Leave.LeaveHoursText() === 'Hour') {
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
                    //                    } else if (!Common.Utilities.isEmpty(res.data[i].Leave)) {
                    //                        type = "请假";
                    //                    }
                    //                    if (!Common.Utilities.isEmpty(type)) {
                    //                        app.message(times + "这天你已经申请了" + type);
                    //                        self.Leave.BeginDate("");
                    //                        self.Leave.EndDate("");
                    //                    }
                    //                    self.Leave.LeaveHours(0);
                    //                }
                    //            }
                    //        }
                    //    }, function (error) {
                    //        app.message(error);
                    //    });
                    Common.Utilities.ajax("api/HolidaySchedule/GetRecords", JSON.stringify(ajaxJSON),
                        function (ret) {
                            if (ret.RecordCount > 0) {
                                var date = endTime.slice(0, 10);
                                date = date.replace(/\//g, '-');
                                for (var n in ret.data) {
                                    if (ret.data[n].Date === date) {
                                        self.Leave.LeaveHours(0);
                                        app.message("当前时间为" + ret.data[n].Name + "，不需要请假");
                                        self.Leave.BeginDate("");
                                        self.Leave.EndDate("");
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
                                        app.message("当前时间不是上班时间，不需要请假");
                                        return;
                                    } else {
                                        var FirstOnTime = self.FirstOnTime();
                                        var SecondOffTime = self.SecondOffTime();
                                        FirstOnTime = FirstOnTime.slice(0, 2);
                                        SecondOffTime = SecondOffTime.slice(0, 2);
                                        // 开始时间小于8点
                                        if (startTime.slice(11, 13) <= FirstOnTime) {
                                            if (endTime.slice(11, 13) <= FirstOnTime) {
                                                app.message("当前时间不是上班时间，不需要请假");
                                                self.Leave.LeaveHours(0);
                                                return;
                                            } else if (endTime.slice(11, 13) > FirstOnTime && endTime.slice(11, 13) < SecondOffTime) {
                                                self.Leave.LeaveHours((endTime.slice(11, 13) - FirstOnTime + endTimeM / 60).toFixed(2));
                                                return;
                                            } else if (endTime.slice(11, 13) >= SecondOffTime) {
                                                self.Leave.LeaveHours(self.InitializeDay());
                                                console.log(self.Leave.LeaveHours());
                                                return;
                                            }
                                        } else if (startTime.slice(11, 13) > FirstOnTime) {
                                            if (endTime.slice(11, 13) > FirstOnTime) {
                                                if (endTime.slice(11, 13) < SecondOffTime) {
                                                    self.Leave.LeaveHours((endTime.slice(11, 13) - startTime.slice(11, 13) + (endTimeM - BeginTimeM) / 60).toFixed(2));
                                                    return;
                                                } else if (endTime.slice(11, 13) >= SecondOffTime) {
                                                    self.Leave.LeaveHours((SecondOffTime - startTime.slice(11, 13) - BeginTimeM / 60).toFixed(2));
                                                    return;
                                                }
                                            } else if (endTime.slice(11, 13) >= SecondOffTime && endTime.slice(11, 13) < SecondOffTime) {
                                                self.Leave.LeaveHours((SecondOffTime - startTime.slice(11, 13) - BeginTimeM / 60).toFixed(2));
                                                return;
                                            }
                                        } else if (startTime.slice(11, 13) >= SecondOffTime) {
                                            app.message("当前时间不是上班时间，不需要请假");
                                            self.Leave.LeaveHours(0);
                                            return;
                                        }
                                    }
                                }
                            } else {
                                self.Leave.BeginDate("");
                                self.Leave.EndDate("");
                                self.Leave.LeaveHours(0);
                                app.message("当前单位为小时，只能申请一天");
                                return;
                            }
                        } else {
                            self.Leave.BeginDate("");
                            self.Leave.EndDate("");
                            self.Leave.LeaveHours(0);
                            app.message("当前单位为小时，只能申请一天");
                            return;
                        }
                    } else {
                        self.Leave.BeginDate("");
                        self.Leave.EndDate("");
                        self.Leave.LeaveHours(0);
                        app.message("当前单位为小时，只能申请一天");
                        return;
                    }
                    if (self.Leave.LeaveHours() < 0) {
                        self.Leave.LeaveHours(0);
                        self.Leave.EndDate("");
                    }
                    if (self.Leave.LeaveHours() > self.InitializeDay()) {
                        self.Leave.LeaveHours(self.InitializeDay());
                    }
                    return;
                } else if (self.Leave.LeaveHoursText() === 'Day') {
                    var endTimeD = parseInt(endTime.slice(8, 10));
                    var BeginTimeD = parseInt(startTime.slice(8, 10));
                    self.Leave.LeaveHours(endTimeD - BeginTimeD + 1);
                    if (self.Leave.LeaveHours() < 0) {
                        self.Leave.LeaveHours(0);
                        self.Leave.EndDate("");
                    }
                    if (self.isSalary() === "Yes") {
                        if (self.Leave.LeaveHours() > self.salaryDays()) {
                            app.message("您的" + self.Leave.HolidayTypeName() + "只剩" + self.salaryDays() + "天了");
                            self.Leave.LeaveHours(0);
                        }
                    }
                    return;
                } else if (self.Leave.LeaveHoursText() === 'Week') {
                    var endTimeDW = parseInt(endTime.slice(8, 10));
                    var BeginTimeDW = parseInt(startTime.slice(8, 10));
                    self.Leave.LeaveHours(((endTimeDW - BeginTimeDW + 1) / 7).toFixed(2));
                    if (self.Leave.LeaveHours() < 0) {
                        self.Leave.LeaveHours(0);
                        self.Leave.EndDate("");
                    }
                    return;
                } else if (self.Leave.LeaveHoursText() === 'Month') {
                    var endTimeY = parseInt(endTime.slice(0, 4));
                    var beginTimeY = parseInt(startTime.slice(0, 4));
                    var endTimeM1 = parseInt(endTime.slice(5, 7));
                    var beginTimeM1 = parseInt(startTime.slice(5, 7));
                    if (endTimeY === beginTimeY) {
                        self.Leave.LeaveHours(endTimeM1 - beginTimeM1 + 1);
                    } else {
                        var yearM = (endTimeY - beginTimeY) * 12;
                        self.Leave.LeaveHours(yearM + endTimeM1 - beginTimeM1 + 1);
                    }
                    if (self.Leave.LeaveHours() < 0) {
                        self.Leave.LeaveHours(0);
                        self.Leave.EndDate("");
                    }
                    return;
                }
            };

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
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Leave.Canceled("Yes");
                                self.Leave.UIStatus("Modify");
                                Common.Utilities.ajax("api/Leave/Save", ko.toJSON(self.Leave),
                                    //执行成功
                                    function (response) {
                                        app.loading(false);
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Leave, response.data, self.Leave);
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
                //保存前验证
                self.ValidateBeforeSave = function (myself, event, callback) {
                    if (Common.Utilities.isEmpty(self.Leave.HolidayTypeName())) {
                        app.message("请选择请假类型");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.Leave.BeginDate())) {
                        app.message("请选择开始日期");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.Leave.EndDate())) {
                        app.message("请选择结束日期");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.Leave.Cause())) {
                        app.message("请输入请假事由");
                        return false;
                    }
                    if (self.Leave.LeaveHours() <= 0) {
                        app.message("请假时长不得小于等于0");
                        return false;
                    }
                    //if (self.isSalary() === 'Yes') {
                    //    if (self.salaryDays() < self.Leave.LeaveHours()) {
                    //        app.message("请假时长不得大于剩余带薪假天数");
                    //        return false;
                    //    }
                    //}
                    if (self.Leave.LeaveHoursText() === 'Hour') {
                        if (new Date(self.Leave.EndDate()).format("yyyy-MM-dd") !== new Date(self.Leave.BeginDate()).format("yyyy-MM-dd")) {
                            app.message("按小时请假不允许跨天");
                            return false;
                        }
                    }
                    //return false;
                    self.saveEvent(myself, event, callback);
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (self.Leave.Approve() === 'Yes' && self.Leave.ApproveStatus() === 'Rejected') {
                            self.Leave.Approve("No");
                            self.Leave.ApproveStatus("");
                        }
                        self.Leave.Canceled("No");
                        Common.Utilities.ajax("api/Leave/Save", ko.toJSON(self.Leave),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Leave, response.data, self.Leave);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Leave(response.data));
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
                        if (self.Leave.IsChangeShifts() === "Yes") {
                            if (self.Leave.LeaveHours() > self.RemainHoliday()) {
                                app.message("请假时长大于可用存休时长不允许提交审批");
                                return false;
                            }
                        }
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Leave.Approve("Yes");
                        self.Leave.ApproveStatus("Pending");
                        self.Leave.ApproveComments(parseInt(self.Leave.ApproveComments()) + 1);
                        self.Leave.UIStatus("Modify");
                        self.ValidateBeforeSave('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        self.OrderDisable(false);
                        self.isSave(true);
                        CreateNewObject(myModel.Leave, "", self.Leave);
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
                            objectType: self.Leave.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Leave.DocEntry()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //绑定事件IsChangeShiftsChecked
                self.IsChangeShiftsChecked = function (param1, param2) {
                    if (self.Leave.IsChangeShifts() === 'Yes') {
                        self.isSalary("No");
                        self.Leave.HolidayType("IsChangeShifts");
                        self.Leave.HolidayTypeName("加班倒休");
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "Load",
                                Conditions: [{ FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" }, { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }]
                            }
                        };
                        var response = Common.Utilities.ajaxAsync("api/AvailableRemainHoliday/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            self.RemainHoliday(parseFloat(response.data[0].RemainValue).toFixed(1));
                        }
                    }
                    if (self.Leave.IsChangeShifts() === 'No') {
                        self.Leave.HolidayType("");
                        self.Leave.HolidayTypeName("");
                        self.isSalary("No");
                    }
                    self.Leave.LeaveHoursText("Day");
                };

                self.ValidateIsSalary = function (Code) {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "Code", Operation: "EQUAL", ConditionValue: Code, Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/HolidayType/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            if (response.data[0].isSalary === 'Yes') {
                                self.isSalary('Yes');
                                self.salaryDays(0);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "Year", Operation: "CONTAIN", ConditionValue: new Date().getFullYear(), Relationship: "AND" },
                                    { FieldName: "CompanyId", Operation: "CONTAIN", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "HolidayType", Operation: "CONTAIN", ConditionValue: self.Leave.HolidayType(), Relationship: "AND" },
                                    { FieldName: "UserId", Operation: "CONTAIN", ConditionValue: self.Leave.CreatorId(), Relationship: "AND" }
                                ];
                                //获取分支机构
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions
                                    }
                                };
                                Common.Utilities.ajax("api/RemainSalaryHolidayLog/GetRecordsList", JSON.stringify(criteria), function (res) {
                                    if (res.RecordCount > 0) {
                                        self.salaryDays(res.data[0].RemainNum);
                                    }
                                }, function (error) {
                                    app.message(error);
                                });
                                self.Leave.LeaveHoursText("Day");


                                //self.Leave.LeaveHoursText("Day");
                                //self.isSalary('Yes');
                                //var str = { HolidayType: self.Leave.HolidayType(), UserId: self.Leave.CreatorId() };// self.Leave.HolidayType() + '*' + self.Leave.CreatorId();
                                //Common.Utilities.ajax("api/HolidayType/GetRestDays4Sys", JSON.stringify(str), function (res) {
                                //    if (res.RecordCount > 0) {
                                //        self.salaryDays(res.data.restDays);
                                //    }
                                //}, function (error) {
                                //    app.message(error);
                                //});
                            }
                        }
                    }, function (error) {
                        throw error;
                    });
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
                                        { name: "Name", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(branch.Code);
                                    myself.Name = ko.observable(branch.Name);
                                    myself.isSalary = ko.observable(branch.isSalary);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Leave.HolidayType(selectedData.Code);
                                    self.Leave.HolidayTypeName(selectedData.Name);

                                    self.isSalary(selectedData.isSalary);
                                    //如果是带还薪假，则获取当前用户可休的天数
                                    if (self.isSalary() === "Yes") {
                                        self.salaryDays(0);
                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "Year", Operation: "CONTAIN", ConditionValue: new Date().getFullYear(), Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "CONTAIN", ConditionValue: app.user.company(), Relationship: "AND" },
                                            { FieldName: "HolidayType", Operation: "CONTAIN", ConditionValue: self.Leave.HolidayType(), Relationship: "AND" },
                                            { FieldName: "UserId", Operation: "CONTAIN", ConditionValue: self.Leave.CreatorId(), Relationship: "AND" }
                                        ];
                                        //获取分支机构
                                        var criteria = {
                                            type: "Search",
                                            Parameter: {
                                                LoadChildren: "NoLoad",
                                                Conditions: conditions
                                            }
                                        };
                                        Common.Utilities.ajax("api/RemainSalaryHolidayLog/GetRecordsList", JSON.stringify(criteria), function (res) {
                                            if (res.RecordCount > 0) {
                                                self.salaryDays(res.data[0].RemainNum);
                                            }
                                        }, function (error) {
                                            app.message(error);
                                        });
                                        self.Leave.LeaveHoursText("Day");
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Leave.HolidayType(null);
                                        self.Leave.HolidayTypeName(null);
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
                                    self.Leave.HolidayType(response.data[0].Code);
                                    self.Leave.HolidayTypeName(response.data[0].Name);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                self.Leave.HolidayType(null);
                                self.Leave.HolidayTypeName(null);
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

            }

            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.Leave.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    Common.BusinessLogic.ApproveComments("api/Leave/GetRecords", self.Leave.DocEntry());
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return LeaveViewModel;
    });