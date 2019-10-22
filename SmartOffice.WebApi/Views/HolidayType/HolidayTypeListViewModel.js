require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        HolidayTypeModel: "Views/Models/HolidayTypeModel"
    }
});
define(['Enumerator', 'HolidayTypeModel'],
    function (Enumerator, HolidayTypeModel) {
        var HolidayTypeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "HolidayTypeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myHolidayTypeModel = new HolidayTypeModel();

            //列表
            self.HolidayTypeGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.HolidayTypeList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.HolidayTypeGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.HolidayTypeGridView.initializer({
                        objectName: "HolidayTypeGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.HolidayTypeGridView.dataLoading({
                        url: "api/HolidayType/GetRecords",
                        model: myHolidayTypeModel.HolidayType,
                        models: self.HolidayTypeList,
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
                    self.HolidayTypeGridView.addRow({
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
                    if (self.HolidayTypeGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.HolidayTypeList(), function (index, data) {
                                    if (data.UIStatus() !== "Original" || data.UIStatus() !== "New") {
                                        data.UIStatus("Delete");
                                        data.Activated = "No";
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                Common.Utilities.ajax("api/HolidayType/Save", ko.toJSON(cacheArr), function (response) {
                                    self.HolidayTypeGridView.refresh();
                                    toastr.success('删除成功!');
                                    app.loading(false);
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } else {
                        app.message("未选中行");
                    }
                } catch (e) {
                    app.message(e);
                }
            };

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }

                    var fieldName = columnName.Code;
                    var a = "p";
                    var b = "s";
                    if (fieldName === "DataType" && fieldValue.indexOf("个") >= 0) {
                        fieldValue = a;
                    } else if (fieldName === "DataType" && fieldValue.indexOf("分") >= 0) {
                        fieldValue = b;
                    }
                    self.Conditions.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.HolidayTypeGridView.dataLoading({
                        url: "api/HolidayType/GetRecords",
                        model: myHolidayTypeModel.HolidayType,
                        models: self.HolidayTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.HolidayTypeList()) {
                    var line = self.HolidayTypeList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.HolidayTypeList();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].Code()) || Common.Utilities.isEmpty(sp[item].Name())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.HolidayTypeList()) {
                        var line = self.HolidayTypeList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            handleDataList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/HolidayType/Save", ko.toJSON(handleDataList), function (response) {
                        self.HolidayTypeGridView.refresh();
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
                    self.HolidayTypeGridView.dataLoading({
                        url: "api/HolidayType/GetRecords",
                        model: myHolidayTypeModel.HolidayType,
                        models: self.HolidayTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.HolidayTypeList());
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
                            app.HolidayTypeListClose(args);
                        }
                    });
                }
                else {
                    app.HolidayTypeListClose(args);
                }
            };
        };
        return HolidayTypeListViewModel;
    });