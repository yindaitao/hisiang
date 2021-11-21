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

            //休息时间集合
            self.restlines = ko.observableArray();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            self.ScheduleLineGridView = new MagicBox.GridView();

            self.ExtraLongLatLineGridView = new MagicBox.GridView();

            self.WorkLineGridView = new MagicBox.GridView();

            self.RestLineGridView = new MagicBox.GridView();

            self.checkUserUse = ko.observable(true);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //#region gridView 初始化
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

                    self.WorkLineGridView.initializer({
                        objectName: "WorkLineGridView",
                        tableId: self.modelId + "-schedule-workline-gridview",
                        isNavigator: false,
                        model: myModel.ScheduleWorkLine,
                        models: self.Schedule.ScheduleWorkLines
                    });

                    self.RestLineGridView.initializer({
                        objectName: "RestLineGridView",
                        tableId: self.modelId + "-schedule-restline-gridview",
                        isNavigator: false,
                        model: myModel.ScheduleRestLine,
                        models: self.restlines
                    });
                    //#endregion

                    //#region 初始化数据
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
                    //#endregion

                    //#region gridView 加载数据状态
                    ko.computed(function () {

                        var State1 = self.ScheduleLineGridView.loading();
                        var State2 = self.ExtraLongLatLineGridView.loading();
                        var State3 = self.WorkLineGridView.loading();
                        var State4 = self.RestLineGridView.loading();
                        if (flagData() === true && State1 === false && State2 === false && State3 === false && State4 === false) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });
                    //#endregion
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

                self.newLineEventWork = function () {
                    try {
                        var lineNum = Common.Utilities.GetNextLineNum(self.Schedule.ScheduleWorkLines());
                        var obj = {
                            ScheduleCode: self.Schedule.ScheduleCode(),
                            LineNum: lineNum,
                            VisibleOrder: lineNum,
                            ObjectType: "Schedule",
                            Version: 1,
                            Remarks: null,
                            UIStatus: "New"
                        };
                        self.WorkLineGridView.addRow(obj);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //存储选中行
                self.SelectGridViewIndex = ko.observable(-1);

                //获取行
                self.GetWorkSelectedLine = function (lineRow, lineRow, workline) {
                    self.restlines([]);
                    self.SelectGridViewIndex(lineRow);
                    if (workline === null || workline < 0) {
                        return;
                    }

                    //#region   休息时间

                    ko.utils.arrayForEach(workline.ScheduleRestLines(), function (item, index) {
                        self.restlines.push(item);
                    });

                    //#endregion

                }

                //休息时间段
                self.newLineEventRest = function () {
                    try {

                        if (self.SelectGridViewIndex() < 0) {
                            app.message("请选择工作时段后，再添加相对应的时间");
                            return;
                        }
                        var line = self.WorkLineGridView.selectedRow;
                        var parentLineNum = line.LineNum();
                        if (Common.Utilities.isEmpty(parentLineNum)) {
                            app.message("请选择工作时段后，再添加相对应的时间");
                            return;
                        }

                        var lineNum = Common.Utilities.GetNextLineNum(line.ScheduleRestLines());
                        var obj = {
                            ScheduleCode: self.Schedule.ScheduleCode(),
                            ParentLineNum: line.LineNum(),
                            LineNum: lineNum,
                            VisibleOrder: lineNum,
                            UIStatus: "New",
                            RestStartTimeType: "1",
                            RestStartTime: null,
                            RestEndTimeType: "1",
                            RestEndTime: null
                        };
                        var newObj = self.RestLineGridView.addRow(obj);
                        line.ScheduleRestLines().push(newObj);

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

                self.deleteLineEventWork = function () {
                    try {
                        var line = self.WorkLineGridView.selectedRow;
                        if (line.UIStatus() === 'New') {
                            self.Schedule.ScheduleWorkLine.remove(line);
                        } else {
                            line.UIStatus("Delete");
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                self.deleteLineEventRest = function () {
                    try {
                        var line = self.RestLineGridView.selectedRow;
                        if (line.UIStatus() === 'New') {
                            var workline = self.WorkLineGridView.selectedRow;
                            workline.ScheduleRestLine.remove(line);
                        } else {
                            line.UIStatus("Delete");
                        }
                    } catch (e) {
                        app.message(e);
                    }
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