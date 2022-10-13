require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryBaseItemModel: "Views/Models/SalaryBaseItemModel"
    }
});
define(['Enumerator', 'SalaryBaseItemModel'],
    function (Enumerator, SalaryBaseItemModel) {
        var SalaryBaseItemViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryBaseItemInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new SalaryBaseItemModel();

            //列表
            self.SalaryBaseItemGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalaryBaseItem = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalaryBaseItemGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.SalaryBaseItemGridView.initializer({
                        objectName: "SalaryBaseItemGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.SalaryBaseItemGridView.dataLoading({
                        url: "api/SalaryBaseItem/GetRecords",
                        model: myModel.SalaryBaseItem,
                        models: self.SalaryBaseItem,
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
                    self.SalaryBaseItemGridView.addRow({
                        Code: null,
                        Name: null,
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
                    if (Common.Utilities.isEmpty(self.SalaryBaseItemGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.SalaryBaseItemGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.SalaryBaseItemGridView.deleteRow();
                            } else {
                                app.loading(true);
                                line.UIStatus("Delete");
                                Common.Utilities.ajax("api/SalaryBaseItem/Save", ko.toJSON([line]), function (response) {
                                    self.SalaryBaseItemGridView.refresh();
                                    toastr.success("操作成功");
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
                    self.SalaryBaseItemGridView.dataLoading({
                        url: "api/SalaryBaseItem/GetRecords",
                        model: myModel.SalaryBaseItem,
                        models: self.SalaryBaseItem,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.SalaryBaseItem()) {
                    var line = self.SalaryBaseItem()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.SalaryBaseItem();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].Code()) || Common.Utilities.isEmpty(sp[item].Name())) {
                            app.message("编码和名称不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var SalaryBaseItem = [];
                    for (var i in self.SalaryBaseItem()) {
                        var line = self.SalaryBaseItem()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            SalaryBaseItem.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/SalaryBaseItem/Save", ko.toJSON(SalaryBaseItem), function (response) {
                        self.SalaryBaseItemGridView.refresh();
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
                    self.SalaryBaseItemGridView.dataLoading({
                        url: "api/SalaryBaseItem/GetRecords",
                        model: myModel.SalaryBaseItem,
                        models: self.SalaryBaseItem,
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
                    var data = ko.toJS(self.SalaryBaseItem());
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
                            app.SalaryBaseItemClose(args);
                        }
                    });
                }
                else {
                    app.SalaryBaseItemClose(args);
                }
            };
        };
        return SalaryBaseItemViewModel;
    });