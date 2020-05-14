require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ScheduleChangingPlanModel: "Views/Models/ScheduleChangingPlanModel"
    }
});
define(['Enumerator', 'ScheduleChangingPlanModel'],
    function (Enumerator, ScheduleChangingPlanModel) {
        var ScheduleChangingPlanViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ScheduleChangingPlanListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new ScheduleChangingPlanModel();

            //列表
            self.ScheduleChangingPlanGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ScheduleChangingPlanList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ScheduleChangingPlanGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.ScheduleChangingPlanGridView.initializer({
                        objectName: "ScheduleChangingPlanGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.ScheduleChangingPlanGridView.dataLoading({
                        url: "api/ScheduleChangingPlan/GetRecords",
                        model: myModel.ScheduleChangingPlan,
                        models: self.ScheduleChangingPlanList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                        //dataLoadCompleted: {
                        //    state: "",
                        //    Callback: function (state, module) {
                        //        self.isSave(false);
                        //    }
                        //}
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                try {
                    self.ScheduleChangingPlanGridView.addRow({
                        Year: null,
                        Name: null,
                        Date: null,
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New"
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.ScheduleChangingPlanGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.ScheduleChangingPlanGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.ScheduleChangingPlanGridView.deleteRow();
                            } else {
                                app.loading(true);
                                line.UIStatus("Delete");
                                Common.Utilities.ajax("api/ScheduleChangingPlan/Save", ko.toJSON([line]), function (response) {
                                    self.ScheduleChangingPlanGridView.refresh();
                                    app.message("操作成功！");
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.ScheduleChangingPlanGridView.dataLoading({
                        url: "api/ScheduleChangingPlan/GetRecords",
                        model: myModel.ScheduleChangingPlan,
                        models: self.ScheduleChangingPlanList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                        //dataLoadCompleted: {
                        //    state: "",
                        //    Callback: function (state, module) {
                        //        self.isSave(false);
                        //    }
                        //}
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.ScheduleChangingPlanList()) {
                    var line = self.ScheduleChangingPlanList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.ScheduleChangingPlanList();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].UserName()) || Common.Utilities.isEmpty(sp[item].ImplDate()) || Common.Utilities.isEmpty(sp[item].FromScheduleName()) || Common.Utilities.isEmpty(sp[item].ToScheduleName())) {
                            app.message("调整人员、执行时间、来自排班、去向排班不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var ScheduleChangingPlanList = [];
                    for (var i in self.ScheduleChangingPlanList()) {
                        var line = self.ScheduleChangingPlanList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            ScheduleChangingPlanList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/ScheduleChangingPlan/SaveList", ko.toJSON(ScheduleChangingPlanList), function (response) {
                        self.ScheduleChangingPlanGridView.refresh();
                        app.loading(false);
                        toastr.success('保存成功!'); app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.ScheduleChangingPlanGridView.dataLoading({
                        url: "api/ScheduleChangingPlan/GetRecords",
                        model: myModel.ScheduleChangingPlan,
                        models: self.ScheduleChangingPlanList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.ScheduleChangingPlanList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ScheduleChangingPlanClose(args);
                        }
                    });
                }
                else {
                    app.ScheduleChangingPlanClose(args);
                }
            };

            var line = null;
            //复制
            self.copyEvent1 = function () {
                var i = 0;
                ko.utils.arrayForEach(self.ScheduleChangingPlanList(), function (item, index) {
                    console.log(item.Choosed());
                    if (item.Choosed()) { i++; line = item; line = item; }
                });
                if (i !== 1) {
                    toastr.warning("请选择一条数据进行复制操作");
                    return false;
                }
                toastr.success("复制成功");
                self.ScheduleChangingPlanGridView.addRow({
                    UserName: line.UserName(),
                    CheckDatetime: line.CheckDatetime(),
                    DistanceToAim: line.DistanceToAim(),
                    RecordIsEffective: line.RecordIsEffective(),
                    CheckType: "Repair",
                    RecordAddress: line.RecordAddress(),
                    RecordRemarks: line.RecordRemarks(),
                    Year: null,
                    Name: null,
                    Date: null,
                    CreatorId: line.CreatorId(),
                    Creator: app.user.userName(),
                    CompanyId: app.user.company(),
                    Canceled: line.Canceled(),
                    Closed: line.Closed(),
                    DocStatus: line.DocStatus(),
                    DataFrom: line.DataFrom(),
                    RecordPicPath: line.RecordPicPath(),
                    AttendanceAccording: line.AttendanceAccording(),
                    ScheduleLat: line.ScheduleLat(),
                    ScheduleLng: line.ScheduleLng(),
                    ScheduleLmt: line.ScheduleLmt(),
                    CurentLat: line.CurentLat(),
                    CurentLng: line.CurentLng(),
                    UserId: line.UserId(),
                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                    Remarks: null,
                    UIStatus: "New"
                }, true);
            };

            //黏贴
            self.pasteEvent2 = function () {
                self.ScheduleChangingPlanGridView.addRow({
                    UserName: line.UserName(),
                    CheckDatetime: line.CheckDatetime(),
                    DistanceToAim: line.DistanceToAim(),
                    RecordIsEffective: line.RecordIsEffective(),
                    CheckType: line.CheckType(),
                    RecordAddress: line.RecordAddress(),
                    RecordRemarks: line.RecordRemarks(),
                    Year: null,
                    Name: null,
                    Date: null,
                    CreatorId: line.CreatorId(),
                    Creator: app.user.userName(),
                    CompanyId: app.user.company(),
                    Canceled: line.Canceled(),
                    Closed: line.Closed(),
                    DocStatus: line.DocStatus(),
                    DataFrom: line.DataFrom(),
                    RecordPicPath: line.RecordPicPath(),
                    AttendanceAccording: line.AttendanceAccording(),
                    ScheduleLat: line.ScheduleLat(),
                    ScheduleLng: line.ScheduleLng(),
                    ScheduleLmt: line.ScheduleLmt(),
                    CurentLat: line.CurentLat(),
                    CurentLng: line.CurentLng(),
                    UserId: line.UserId(),
                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                    Remarks: null,
                    UIStatus: "New"
                });
            };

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
                                        { name: "UserId", description: "编码", width: 80 },
                                        { name: "UserName", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(branch.UserId);
                                    myself.UserName = ko.observable(branch.UserName);
                                    myself.Type = ko.observable(branch.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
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
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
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

                /*选择从哪个排班*/
                {
                    //获取请假类型
                    self.selectFromSchedule = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Schedule/GetRecords",
                                isSingle: true,
                                title: "请选择排班",
                                searchField: "排班名称",
                                primaryKey: "ScheduleCode",
                                init: {
                                    fields: [
                                        { name: "ScheduleCode", description: "排班编码", width: 80 },
                                        { name: "ScheduleName", description: "排班名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ScheduleCode = ko.observable(branch.ScheduleCode);
                                    myself.ScheduleName = ko.observable(branch.ScheduleName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.FromSchedule(selectedData.ScheduleCode);
                                    line.FromScheduleName(selectedData.ScheduleName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        line.FromSchedule(null);
                                        line.FromScheduleName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeFromSchedule = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ScheduleCode", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "ScheduleName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Schedule/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.FromSchedule(response.data[0].ScheduleCode);
                                    line.FromScheduleName(response.data[0].ScheduleName);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                line.FromSchedule(null);
                                line.FromScheduleName(null);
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

                /*选择去哪个排班*/
                {
                    //获取请假类型
                    self.selectToSchedule = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Schedule/GetRecords",
                                isSingle: true,
                                title: "请选择排班",
                                searchField: "排班名称",
                                primaryKey: "ScheduleCode",
                                init: {
                                    fields: [
                                        { name: "ScheduleCode", description: "排班编码", width: 80 },
                                        { name: "ScheduleName", description: "排班名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ScheduleCode = ko.observable(branch.ScheduleCode);
                                    myself.ScheduleName = ko.observable(branch.ScheduleName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.ToSchedule(selectedData.ScheduleCode);
                                    line.ToScheduleName(selectedData.ScheduleName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        line.ToSchedule(null);
                                        line.ToScheduleName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeToSchedule = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ScheduleCode", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "ScheduleName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Schedule/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.ToSchedule(response.data[0].ScheduleCode);
                                    line.ToScheduleName(response.data[0].ScheduleName);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                line.ToSchedule(null);
                                line.ToScheduleName(null);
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

            /*查看图片*/
            self.showImgList = function (data, data2) {
                if (!Common.Utilities.isEmpty(data.RecordPicPath())) {
                    var reg = new RegExp(",", "g");
                    var newString = "|";
                    var _RecordPicPath = data.RecordPicPath().replace(reg, newString);
                    var param = { url: _RecordPicPath };
                    Common.ImageListShow.show(app, param);
                }
            };
        };
        return ScheduleChangingPlanViewModel;
    });