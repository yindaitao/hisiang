require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ScheduleModel: "Views/Models/ScheduleModel",
        GetPositionLatLng: '/components/GetPositionLatLng/GetPositionLatLng'
    }
});
define(['Enumerator', 'ScheduleModel', 'GetPositionLatLng', "/components/ChooseFormList/ChooseFormListManager.js", "/components/GetPositionLatLng/GetPositionLatLngManager.js"],
    function (Enumerator, ScheduleModel, GetPositionLatLng) {
        var ScheduleViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "ScheduleInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ScheduleModel();
            //收款核销
            self.Schedule = new myModel.Schedule({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            self.ScheduleLineGridView = new MagicBox.GridView();

            self.ExtraLongLatLineGridView = new MagicBox.GridView();

            self.checkUserUse = ko.observable(true);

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
                                    CreateNewObject(myModel.Schedule, "", self.Schedule);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ScheduleCode", Operation: "EQUAL", ConditionValue: options.baseObject.ScheduleCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Schedule/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Schedule, response.data[0], self.Schedule);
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

                    self.ScheduleLineGridView.initializer({
                        objectName: "ScheduleLineGridView",
                        tableId: self.modelId + "-schedule-Line-gridview",
                        isNavigator: false,
                        model: myModel.ScheduleLine,
                        models: self.Schedule.ScheduleLines
                    });

                    self.ExtraLongLatLineGridView.initializer({
                        objectName: "ExtraLongLatLineGridView",
                        tableId: self.modelId + "-schedule-LineExtraLongLat-gridview",
                        isNavigator: false,
                        model: myModel.ExtraLongLatLine,
                        models: self.Schedule.ExtraLongLatLines
                    });

                    {
                        //验证是否和其他排班时间有重合
                        ko.computed(function () {
                            if (!Common.Utilities.isEmpty(self.Schedule.EndValidDate()) && !Common.Utilities.isEmpty(self.Schedule.StartValidDate())) {
                                var endTime = self.Schedule.EndValidDate();
                                endTime = endTime.replace(/-/g, '/');
                                var time2 = new Date(endTime);
                                time2 = time2.getTime();
                                var startTime = self.Schedule.StartValidDate();
                                startTime = startTime.replace(/-/g, '/');
                                var time1 = new Date(startTime);
                                time1 = time1.getTime();
                                var criteria = {};
                                Common.Utilities.ajax("api/Schedule/GetRecords", JSON.stringify(criteria),
                                    function (res) {
                                        if (res.RecordCount > 0) {
                                            for (var n in res.data) {
                                                if (res.data[n].ScheduleCode === self.Schedule.ScheduleCode()) {
                                                    return;
                                                } else {
                                                    var endTimeB = res.data[n].EndValidDate;
                                                    endTimeB = endTimeB.replace(/-/g, '/');
                                                    var time4 = new Date(endTimeB);
                                                    time4 = time4.getTime();
                                                    var startTimeB = res.data[n].StartValidDate;
                                                    startTimeB = startTimeB.replace(/-/g, '/');
                                                    var time3 = new Date(startTimeB);
                                                    time3 = time3.getTime();
                                                    if (time1 < time3) {
                                                        if (time2 >= time3) {
                                                            //console.log("该排班的时间与已有排班重合，请重新选择");
                                                        } else {
                                                            //console.log("该排版的时间与已有排班不重合");
                                                            self.checkUserUse(false);
                                                            return;
                                                        }
                                                    } else if (time1 > time3) {
                                                        if (time1 <= time4) {
                                                            //console.log("该排班的时间与已有排班重合，请重新选择");
                                                        } else {
                                                            //console.log("该排班的时间与已有排班不重合");
                                                            self.checkUserUse(false);
                                                            return;
                                                        }
                                                    } else if (time1 === time3 || time2 === time4) {
                                                        //console.log("该排班的时间与已有排班重合，请重新选择");
                                                    }
                                                }
                                            }
                                        }
                                    },
                                    function (err) {
                                        app.message(err);
                                    });
                            } else {
                                return;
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
                            app.ScheduleClose(args);
                        }
                    });
                }
                else {
                    app.ScheduleClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.Activated("Yes");
                //bindUIModel.ScheduleCode(Common.Utilities.GetMaxDocEntry("Schedule"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //控制上班下班时间文本框显示隐藏
            self.visibleSchedule = function () {
                if (self.Schedule.WorkType() === 'First') {
                    self.Schedule.FirstOnTime("08:00:00");
                    self.Schedule.SecondOffTime("18:00:00");
                } else {
                    self.Schedule.FirstOnTime("");
                    self.Schedule.SecondOffTime("");
                }
            };

            self.checkTime = function (time) {
                if (!Common.Utilities.isEmpty(time())) {
                    var reg = /^([0-1][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/;
                    if (!reg.test(time())) {
                        app.message("时间格式输入错误,应为：'xx:xx:xx',请检查格式");
                        time("");
                        return false;
                    }
                } else {
                    //console.log("您还未输入时间");
                }
            };

            //验证在已有排班中是否有选中的这个人
            self.checkUser = function (line) {
                var criteria = {};
                Common.Utilities.ajax("api/Schedule/GetRecords", JSON.stringify(criteria),
                    function (res) {
                        if (res.RecordCount > 0) {
                            for (var i in res.data) {
                                if (res.data[i].ScheduleCode === self.Schedule.ScheduleCode()) {
                                    return;
                                } else {
                                    for (var j in res.data[i].ScheduleLines) {
                                        if (line.UserId() === res.data[i].ScheduleLines[j].UserId) {
                                            app.message("该人员已有排班");
                                            line.CompanyId(null);
                                            line.OrganizationCode(null);
                                            line.CompanyName(null);
                                            line.OrganizationName(null);
                                            line.UserId(null);
                                            line.UserName(null);
                                            return false;
                                        }
                                    }
                                }
                            }
                        }
                    },
                    function (err) {
                        app.message(err);
                    });
            };

            //添加行
            self.newLineEvent = function () {
                try {
                    var lineNum = Common.Utilities.GetNextLineNum(self.Schedule.ScheduleLines());
                    var obj = {
                        ScheduleCode: self.Schedule.ScheduleCode(),
                        LineNum: lineNum,
                        VisibleOrder: lineNum,
                        ObjType: "Schedule",
                        Version: 1,
                        Remarks: null,
                        UIStatus: "New"
                    };
                    self.ScheduleLineGridView.addRow(obj, true);
                } catch (e) {
                    app.message(e);
                }
            };

            self.newLineEvent4ExtraLongLat = function () {
                try {
                    var lineNum = Common.Utilities.GetNextLineNum(self.Schedule.ExtraLongLatLines());
                    var obj = {
                        ScheduleCode: self.Schedule.ScheduleCode(),
                        LineNum: lineNum,
                        VisibleOrder: lineNum,
                        ObjType: "Schedule",
                        Version: 1,
                        Remarks: null,
                        UIStatus: "New"
                    };
                    self.ExtraLongLatLineGridView.addRow(obj);
                } catch (e) {
                    app.message(e);
                }
            };

            //删除行
            self.deleteLineEvent = function () {
                try {
                    var line = self.ScheduleLineGridView.selectedRow;
                    if (line.UIStatus() === 'New') {
                        self.Schedule.ScheduleLines.remove(line);
                    } else {
                        line.UIStatus("Delete");
                    }
                } catch (e) {
                    app.message(e);
                }
            };

            self.deleteLineEvent4ExtraLongLat = function () {
                try {
                    var line = self.ExtraLongLatLineGridView.selectedRow;
                    if (line.UIStatus() === 'New') {
                        self.Schedule.ExtraLongLatLines.remove(line);
                    } else {
                        line.UIStatus("Delete");
                    }
                } catch (e) {
                    app.message(e);
                }
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要删除此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Schedule.UIStatus("Delete");
                                Common.Utilities.ajax("api/Schedule/Save", ko.toJSON(self.Schedule),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Schedule, response.data, self.Schedule);
                                            self.isSave(false);
                                            self.closing();
                                            toastr.success('删除成功!');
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

                        if (Common.Utilities.isEmpty(self.Schedule.ScheduleName())) {
                            app.message("请输入排班编号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Schedule.ScheduleCode())) {
                            app.message("请输入排班名称");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Schedule.AttendanceAccording())) {
                            app.message("请选择考勤打卡方式");
                            return false;
                        }
                        if (self.Schedule.AttendanceAccording() === "LatLng") {
                            if (Common.Utilities.isEmpty(self.Schedule.Longitude())) {
                                app.message("请输入经度");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Schedule.Latitude())) {
                                app.message("请输入纬度");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Schedule.LimitRadius()) || parseFloat(self.Schedule.LimitRadius()) <= 0 || parseFloat(self.Schedule.LimitRadius()).toString() === 'NaN') {
                                app.message("请输入有效限制半径，可以为小数");
                                return false;
                            }
                            if (self.Schedule.IsExtraLongLat() === "Yes") {
                                if (self.Schedule.ExtraLongLatLines().length <= 0) {
                                    app.message("请添加其他打卡地点");
                                    return false;
                                }
                                var isRetun = false;
                                ko.utils.arrayForEach(self.Schedule.ExtraLongLatLines(), function (item, index) {
                                    if (Common.Utilities.isEmpty(item.Longitude())) {
                                        app.message("第"+(index + 1) + "行,请输入经度");
                                        isRetun = true;
                                        return false;
                                    }
                                    if (Common.Utilities.isEmpty(item.Latitude())) {
                                        app.message("第" + (index + 1) + "行,请输入纬度");
                                        isRetun = true;
                                        return false;
                                    }
                                    if (Common.Utilities.isEmpty(item.LimitRadius()) || parseFloat(item.LimitRadius()) <= 0 || parseFloat(item.LimitRadius()).toString() === 'NaN') {
                                        app.message("第" + (index + 1) + "行,请输入有效限制半径，可以为小数");
                                        isRetun = true;
                                        return false;
                                    }
                                });
                                if (isRetun) {
                                    return false;
                                }
                            }
                        }
                        if (self.Schedule.AttendanceAccording() === "Wifi") {
                            if (Common.Utilities.isEmpty(self.Schedule.WifiMac())) {
                                app.message("请输入路由器MAC地址");
                                return false;
                            }
                        }
                        Common.Utilities.ajax("api/Schedule/Save", ko.toJSON(self.Schedule),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Schedule, response.data, self.Schedule);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Schedule(response.data));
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

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Schedule, "", self.Schedule);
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
                            objectType: self.Schedule.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{ScheduleCode}',
                                    'ParameterValue': self.Schedule.ScheduleCode()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复制排班
                self.copyEvent = function () {
                    self.Schedule.UIStatus("New");
                    self.Schedule.ScheduleLines(null);
                    self.Schedule.ScheduleCode("");
                    self.Schedule.ScheduleLines([]);
                };
            }

            //漏斗
            {
                ///////////////////////////////获取职工名称（Role）///////////////////////////////////////
                {
                    //获取请假类型
                    self.selectRole = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "CompanyName", description: "公司", width: 80 },
                                        { name: "OrganizationName", description: "部门", width: 80 },
                                        { name: "UserName", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CompanyName = ko.observable(branch.CompanyName);
                                    myself.OrganizationName = ko.observable(branch.OrganizationName);
                                    myself.UserName = ko.observable(branch.UserName);
                                    myself.UserId = ko.observable(branch.UserId);
                                    myself.Type = ko.observable(branch.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    for (var i = 0; i < self.Schedule.ScheduleLines().length; i++) {
                                        if (self.Schedule.ScheduleLines()[i].UIStatus() !== "Delete") {
                                            if (self.Schedule.ScheduleLines()[i].UserId() === selectedData.UserId) {
                                                app.message("人员信息重复!");
                                                return;
                                            }
                                        }
                                    }
                                    line.CompanyName(selectedData.CompanyName);
                                    line.OrganizationName(selectedData.OrganizationName);
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                    if (self.checkUserUse() === true) {
                                        //self.checkUser(line);
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        line.CompanyName(null);
                                        line.OrganizationName(null);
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

                    //类型名称发生改变时触发
                    self.changeRole = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyName", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "OrganizationName", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "UserId", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.CompanyName(response.data[0].CompanyName);
                                    line.OrganizationName(response.data[0].Name);
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                line.CompanyName(null);
                                line.OrganizationName(null);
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
                    };
                }

            }

            //坐标拾取
            {
                self.GetPosLatLng = function () {
                    try {
                        Common.GetPositionLatLng.show(app, {});
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
        };
        return ScheduleViewModel;
    });