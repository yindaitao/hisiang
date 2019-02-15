require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReportModel: "MagicBox.System/Models/ReportModel",
        ReportParameterEditor: "/MagicBox.System/ReportManager/ReportParameterEditor",
    },
});
define(['Enumerator', 'ReportModel','ReportParameterEditor'],
    function (Enumerator, ReportModel, ReportParameterEditor) {
        var reportEditor = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ReportEditorInfo";

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //模块Id
            self.modelId = options.modelId;
            
            //ViewModel初始化
            self.initialize = function () {
                try {
                    switch (options.Method) {
                        case "New":
                            //创建新订单
                            {
                                CreateNewObject(myModel.Report, "", self.Report);
                                app.loading(false);
                            }
                            break;
                        case "Open":
                            {
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.MenuDataCode() },
                                        ],
                                    },
                                };
                                Common.Utilities.ajax("api/ReportViewer/GetReports", JSON.stringify(criteria), function (response) {
                                    if (response.RecordCount >= 1) {
                                        Common.Utilities.InitNewObject(myModel.Report, response.data[0], self.Report);
                                    }
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                            break;
                    }
                    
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
                app.ReportEditorClose(args);
            };

            //菜单
            var menu = options.baseObject;

            //业务Model
            var myModel = new ReportModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否可以配置参数 保存完以后才能配置
            //self.isConfig = false;

            self.Report = new myModel.Report({});

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);

                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }

            //保存
            self.saveEvent = function () {
                try {
                    var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ReportManager/ReportNameDialog.html");
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");
                    var newString = self.modelId;
                    htmlContent = htmlContent.replace(reg, newString);

                    var args = {
                        init: {
                            title: "请输入报名名称",
                            data: {
                                reportName: self.Report.ReportName(),
                            },
                            htmlContent: htmlContent,
                        },
                        bindEventHandle: {
                            confirm: function () {
                                var thisSelf = this;

                                self.Report.ReportName(thisSelf.reportName);

                                save();

                                thisSelf.closing();
                            },
                            cancel: function () {
                                var thisSelf = this;
                                thisSelf.closing();
                            }
                        }
                    };

                    Common.message.ShowCustomer(app, args);

                } catch (e) {
                    app.message(e);
                }
            }

            var save = function () {


                var reportObject = {
                    MenuId: menu.Code(),
                    Report: ko.toJS(self.Report)
                }
                app.loading(true);
                Common.Utilities.ajax("api/ReportViewer/Save", JSON.stringify(reportObject), function (response) {
                    //self.isConfig = true;
                    Common.Utilities.InitNewObject(myModel.Report, response.data, self.Report);
                    app.message("successfully");
                }, function (error) {
                    app.message(error);
                });
            }

            //保存参数
            self.reportParaSettingEvent = function () {
                try {
                    //debugger
                        var args = {
                            app: app,
                            Method: "Open",
                            BusinessObjectName: "ReportParameterEditor",
                            BusinessObjectType: requirejs("ReportParameterEditor"),
                            html: "MagicBox.System/ReportManager/ReportParameterEditor.html",
                            Models: null,
                            baseObject: menu,
                        };

                        Common.Utilities.show(args);

                    //var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ReportManager/ReportParameterEditor.html");
                    ////使用正则全部匹配
                    //var reg = new RegExp("HtmlStringTemplate", "g");
                    //var newString = self.modelId;
                    //htmlContent = htmlContent.replace(reg, newString);
                    //debugger
                    //var args = {
                    //    init: {
                    //        title: "参数编辑器",
                    //        data: {
                    //            ReportParameters: self.Report.ReportParameters,
                    //        },
                    //        htmlContent: htmlContent,
                    //    },
                    //    bindEventHandle: {
                    //        saveParameterEvent: function () {
                    //            var thisSelf = this;

                    //            self.Report.ReportName(thisSelf.reportName);

                    //            save();

                    //            thisSelf.closing();
                    //        },
                    //        cancel: function () {
                    //            var thisSelf = this;
                    //            thisSelf.closing();
                    //        }
                    //    }
                    //};                    
                    //Common.message.ShowCustomer(app, args);
                } catch (e) {
                    app.message(e);
                }
            }

            
        }
        return reportEditor;
    });