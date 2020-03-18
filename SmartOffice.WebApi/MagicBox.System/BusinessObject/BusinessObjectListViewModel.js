require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessObjectModel: "MagicBox.System/Models/BusinessObjectModel"
    }
});
define(['Enumerator', 'BusinessObjectModel'],
    function (Enumerator, BusinessObjectModel) {
        var BusinessObjectListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BusinessObjectListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new BusinessObjectModel();

            //列表
            self.BusinessObjectGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ExternalList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinessObjectGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.BusinessObjectGridView.initializer({
                        objectName: "BusinessObjectGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.BusinessObjectGridView.dataLoading({
                        url: "api/BusinessObject/GetBusinessObjects",
                        model: myModel.BusinessObject,
                        models: self.ExternalList,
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
                    self.BusinessObjectGridView.addRow({
                        ObjectCode: null,
                        ObjectName: null,
                        AutoKey: 1,
                        CompanyId: app.user.company(),
                        IsExternal: 'Yes',
                        IsApprove: 'Yes',
                        UIStatus: "New"
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.BusinessObjectGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.BusinessObjectGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.BusinessObjectGridView.deleteRow();
                            } else {
                                app.loading(true);
                                $.ajax("api/BusinessObject/Delete", {
                                    type: "GET",
                                    async: false,
                                    dataType: "json",
                                    contentType: "application/json",
                                    data: { "ObjectCode": line.ObjectCode() }
                                }).done(function (response) {
                                    if (response >= 1) {
                                        self.BusinessObjectGridView.refresh();
                                        toastr.success('操作成功!'); app.loading(false);
                                    }
                                    app.loading(false);
                                }).fail(function (error) {
                                    app.loading(false);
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
                    self.BusinessObjectGridView.dataLoading({
                        url: "api/BusinessObject/GetBusinessObjects",
                        model: myModel.BusinessObject,
                        models: self.ExternalList,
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
                for (var i in self.ExternalList()) {
                    var line = self.ExternalList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.ExternalList();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].ObjectName())) {
                            app.message("名称不能为空！！");
                            return;
                        } else if (Common.Utilities.isEmpty(sp[item].ObjectCode())) {
                            app.message("编码不能为空！！");
                            return;
                        } else if (Common.Utilities.isEmpty(sp[item].AutoKey())) {
                            app.message("键不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var ExternalList = [];
                    for (var i in self.ExternalList()) {
                        var line = self.ExternalList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            ExternalList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/BusinessObject/Save", ko.toJSON(ExternalList), function (response) {
                        self.BusinessObjectGridView.refresh();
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
                    self.BusinessObjectGridView.dataLoading({
                        url: "api/BusinessObject/GetBusinessObjects",
                        model: myModel.BusinessObject,
                        models: self.ExternalList,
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
                    var data = ko.toJS(self.BusinessObjectListClose());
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
                            app.ExternalListClose(args);
                        }
                    });
                }
                else {
                    app.ExternalListClose(args);
                }
            };
        };
        return BusinessObjectListViewModel;
    });