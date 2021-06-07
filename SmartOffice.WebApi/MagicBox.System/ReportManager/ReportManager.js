require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
    },
});
define(['Enumerator', '/components/MagicBox/tree/js/tree.js'],
    function (Enumerator) {
        var reportManager = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ReportManagerInfo";

            //模块Id
            self.modelId = options.modelId;

            self.ReportManagerList = ko.observableArray();

            //UI菜单 model
            self.treeMenu = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    var flagMenu = ko.observable(false);
                    /*------------------------------------*/
                    MagicBox.Tree.initializer("#" + self.modelId + "-MenuBusinesstree");
                    //加载菜单
                    Common.Utilities.ajax("api/ReportView/GetMenuTree", null, function (result) {
                        //debugger
                        ko.mapping.fromJS(result, {}, self.treeMenu);
                        flagMenu(true);
                    }, function (error) {
                        app.message(error);
                    });
                    /*------------------------------------*/
                    ko.computed(function () {
                        if (flagMenu()) {
                            app.loading(false);
                        } else {
                            app.loading(true);
                        }
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.ReportManagerClose(args);
            };

            self.menuDataType = ko.observable();

            var selectedMenu = null;

            self.newReportEvent = function () {
                try {
                    //debugger
                    if (selectedMenu.MenuDataType() === "Collection") {
                        var args = {
                            app: app,
                            Method: "New",
                            BusinessObjectName: "ReportEditor",
                            BusinessObjectType: requirejs("ReportEditor"),
                            html: "MagicBox.System/ReportManager/ReportEditor.html",
                            Models: null,
                            baseObject: selectedMenu,
                        };

                        Common.Utilities.show(args);
                    }
                } catch (e) {
                    app.message(e);
                }
            }
            //刪除
            self.deleteReportEvent = function () {
                app.message("确认要删除此报表?", "Yes", function (confirm) {
                    if (confirm) {
                        //ToDo
                        //debugger;
                        var treeId = "#" + self.modelId + "-MenuBusinesstree";

                        var element = $(treeId + ".tree .selectedItem");
                        var line = ko.dataFor(element[0]);

                        line.Activated("No");
                        line.UIStatus("Delete");

                        Common.Utilities.ajax("api/Menu/Save", ko.toJSON(line), function (response) {
                            if (response.RecordCount >= 1) {

                                var ReportManager = response.data[0];


                                Common.Utilities.ajax("api/ReportViewer/GetReports", ko.toJSON(ReportManager), function (response) {
                                    if (response.RecordCount >= 1) {

                                        var flagMenu = ko.observable(false);
                                        /*------------------------------------*/
                                        MagicBox.Tree.initializer("#" + self.modelId + "-MenuBusinesstree");
                                        //加载菜单
                                        Common.Utilities.ajax("api/ReportView/GetMenuTree", null, function (result) {

                                            ko.mapping.fromJS(result, {}, self.treeMenu);
                                            flagMenu(true);
                                        }, function (error) {
                                            app.message(error);
                                        });
                                        /*------------------------------------*/
                                        ko.computed(function () {
                                            if (flagMenu()) {
                                                app.loading(false);
                                            } else {
                                                app.loading(true);
                                            }
                                        });
                                    }
                                    else {
                                        throw response.data;
                                    }
                                }, function (e) {
                                    app.message(e);
                                });
                            }
                        }, function (error) {
                            throw error;
                        });
                    }
                });
            }



            //单击菜单
            self.menuClickEvent = function (line, element) {
                try {
                    self.menuDataType(line.MenuDataType());
                    selectedMenu = line;
                    console.log(ko.toJS(line));

                } catch (e) {
                    app.message(e);
                }
            }

            //双击菜单
            self.menuDblClickEvent = function (line, element) {
                try {
                    self.menuDataType(line.MenuDataType());
                    selectedMenu = line;
                    if (selectedMenu.MenuDataType() === "Report") {
                        var args = {
                            app: app,
                            Method: "Open",
                            BusinessObjectName: "ReportEditor",
                            BusinessObjectType: requirejs("ReportEditor"),
                            html: "MagicBox.System/ReportManager/ReportEditor.html",
                            Models: null,
                            baseObject: selectedMenu,
                        };

                        Common.Utilities.show(args);
                    }
                } catch (e) {
                    app.message(e);
                }
            }

        }
        return reportManager;
    });