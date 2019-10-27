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
        var WorkRecordListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "WorkRecordListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new WorkRecordModel();

            //列表
            self.WorkRecordGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.WorkRecordList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.WorkRecordGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.WorkRecordGridView.initializer({
                        objectName: "WorkRecordGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.WorkRecordGridView.dataLoading({
                        url: "api/WorkRecord/GetRecords",
                        model: myModel.WorkRecord,
                        models: self.WorkRecordList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                try {
                    self.WorkRecordGridView.addRow({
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
                    if (Common.Utilities.isEmpty(self.WorkRecordGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.WorkRecordGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.WorkRecordGridView.deleteRow();
                            } else {
                                app.loading(true);
                                line.UIStatus("Delete");
                                Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON([line]), function (response) {
                                    self.WorkRecordGridView.refresh();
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
                    self.WorkRecordGridView.dataLoading({
                        url: "api/WorkRecord/GetRecords",
                        model: myModel.WorkRecord,
                        models: self.WorkRecordList,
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
                for (var i in self.WorkRecordList()) {
                    var line = self.WorkRecordList()[i];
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
                    var WorkRecordList = [];
                    for (var i in self.WorkRecordList()) {
                        var line = self.WorkRecordList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            WorkRecordList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON(WorkRecordList), function (response) {
                        self.WorkRecordGridView.refresh();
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
                    self.WorkRecordGridView.dataLoading({
                        url: "api/WorkRecord/GetRecords",
                        model: myModel.WorkRecord,
                        models: self.WorkRecordList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.WorkRecordList());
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
                            app.WorkRecordListClose(args);
                        }
                    });
                }
                else {
                    app.WorkRecordListClose(args);
                }
            };
        };
        return WorkRecordListViewModel;
    });