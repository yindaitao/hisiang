//import { isObject } from "util";

require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        HolidayScheduleModel: "Views/Models/HolidayScheduleModel"
    }
});
define(['Enumerator', 'HolidayScheduleModel'],
    function (Enumerator, HolidayScheduleModel) {
        var HolidayScheduleListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "HolidayScheduleListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new HolidayScheduleModel();

            //列表
            self.HolidayScheduleGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.HolidayScheduleList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.HolidayScheduleGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.HolidayScheduleGridView.initializer({
                        objectName: "HolidayScheduleGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.HolidayScheduleGridView.dataLoading({
                        url: "api/HolidaySchedule/GetRecords",
                        model: myModel.HolidaySchedule,
                        models: self.HolidayScheduleList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.HolidayScheduleGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.HolidayScheduleGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.HolidayScheduleGridView.deleteRow();
                            } else {
                                app.loading(true);
                                line.UIStatus("Delete");
                                Common.Utilities.ajax("api/HolidaySchedule/Save", ko.toJSON([line]), function (response) {
                                    self.HolidayScheduleGridView.refresh();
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
                    self.HolidayScheduleGridView.dataLoading({
                        url: "api/HolidaySchedule/GetRecords",
                        model: myModel.HolidaySchedule,
                        models: self.HolidayScheduleList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.HolidayScheduleList()) {
                    var line = self.HolidayScheduleList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.HolidayScheduleList();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].Year()) || Common.Utilities.isEmpty(sp[item].Name()) || Common.Utilities.isEmpty(sp[item].Date())) {
                            app.message("年度、假期名称、日期不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.HolidayScheduleList()) {
                        var line = self.HolidayScheduleList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            handleDataList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/HolidaySchedule/Save", ko.toJSON(handleDataList), function (response) {
                        self.HolidayScheduleGridView.refresh();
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
                    self.HolidayScheduleGridView.dataLoading({
                        url: "api/HolidaySchedule/GetRecords",
                        model: myModel.HolidaySchedule,
                        models: self.HolidayScheduleList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.HolidayScheduleList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };

            //导入公休时间数据
            self.newEvent = function () {
                try {
                    var date = new Date();
                    var year = date.getFullYear();
                    $.ajax("https://www.mxnzp.com/api/holiday/list/year/" + year +"?app_id=ckoinjjpyumqlkhj&app_secret=ZkJKNXI5cEU3VktnRWdBaTNYbDhxdz09", {
                        type: "GET"
                    }).done(function (onlineUserList) {
                        for (var i in onlineUserList.data) {
                            for (var j in onlineUserList.data[i]) {
                                for (var n in onlineUserList.data[i][j]) {
                                    if (typeof (onlineUserList.data[i][j][n]) === 'object') {
                                        if (onlineUserList.data[i][j][n].typeDes !== '工作日') {
                                            var ScheduleType = "";
                                            if (onlineUserList.data[i][j][n].typeDes !== '休息日') {
                                                ScheduleType = "Holiday";
                                            } else {
                                                ScheduleType = "RestDay";
                                            }
                                            self.HolidayScheduleGridView.addRow({
                                                Year: year,
                                                Name: onlineUserList.data[i][j][n].typeDes,
                                                Date: onlineUserList.data[i][j][n].date,
                                                ScheduleType: ScheduleType,
                                                CreatorId: app.user.userId(),
                                                Creator: app.user.userName(),
                                                CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                                Remarks: null,
                                                UIStatus: "New"
                                            });
                                        } else {
                                            console.log("工作日");
                                        }
                                    } else {
                                        console.log("不是日期");
                                    }
                                }
                            }
                        }
                    }).fail(function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //添加
            self.mySpareEvent1 = function () {
                var date = new Date();
                var year = date.getFullYear();
                self.HolidayScheduleGridView.addRow({
                    Year: year,
                    Name: "",
                    Date: "",
                    ScheduleType: "",
                    CreatorId: app.user.userId(),
                    Creator: app.user.userName(),
                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                    Remarks: null,
                    UIStatus: "New"
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.HolidayScheduleListClose(args);
                        }
                    });
                }
                else {
                    app.HolidayScheduleListClose(args);
                }
            };
        };
        return HolidayScheduleListViewModel;
    });