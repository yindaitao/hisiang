require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReportModel: "MagicBox.System/Models/ReportModel",
    },
});
define(['Enumerator', 'ReportModel',],
    function (Enumerator, ReportModel) {
        var ReportParameterEditorViewModel = function (app, options) {
            var self = this;
            
            //模块信息
            self.myName = "ReportParameterEditor";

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
                    //GridView初始化
                    {
                        //gridView 初始化
                        self.ReportGridView.initializer({
                            objectName: "ReportGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ReportParameter,
                            models: self.Report.ReportParameters,
                        });
                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.ReportGridView.loading();
                            app.loading(true);
                        });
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
                app.ReportParameterEditorClose(args);
            };

            //菜单
            var menu = options.baseObject;

            //业务Model
            var myModel = new ReportModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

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
                    //var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ReportManager/ReportNameDialog.html");
                    ////使用正则全部匹配
                    //var reg = new RegExp("HtmlStringTemplate", "g");
                    //var newString = self.modelId;
                    //htmlContent = htmlContent.replace(reg, newString);

                    //var args = {
                    //    init: {
                    //        title: "请输入报名名称",
                    //        data: {
                    //            reportName: self.Report.ReportName(),
                    //        },
                    //        htmlContent: htmlContent,
                    //    },
                    //    bindEventHandle: {
                    //        confirm: function () {
                    //            var thisSelf = this;

                    //            self.Report.ReportName(thisSelf.reportName);

                                save();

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

            var save = function () {
                var reportObject = {
                    MenuId: menu.Code(),
                    Report: ko.toJS(self.Report)
                }
                app.loading(true);
                Common.Utilities.ajax("api/ReportViewer/Save", JSON.stringify(reportObject), function (response) {
                    Common.Utilities.InitNewObject(myModel.Report, response.data, self.Report);
                    app.message("successfully");
                }, function (error) {
                    app.message(error);
                });
            }

            //保存参数
            self.reportSettingEvent = function () {
                try {

                } catch (e) {
                    app.message(e);
                }
            }


            self.ReportGridView = new MagicBox.GridView();
            //新增
            //添加行、删除行
            ///添加行事件
            self.newLineEvent = function () {
                try {
                    //debugger
                    var lineNum = Common.Utilities.GetNextLineNum(self.Report.ReportParameters());
                    var obj = {
                        DocEntry: self.Report.DocEntry(),
                        LineNum: lineNum,
                        VisOrder: lineNum,
                        Version: lineNum,
                        UIStatus: "New",
                    };
                    console.log(self.ReportGridView)
                    var newLine = self.ReportGridView.addRow(obj);

                } catch (e) {
                    app.message(e);
                }
            }

            ///删除行事件
            self.deleteLineEvent = function () {
                try {
                    var line = self.ReportGridView.selectedRow;
                    self.ReportGridView.deleteRow();
                } catch (e) {
                    app.message(e);
                }
            }
        }
        return ReportParameterEditorViewModel;
    });