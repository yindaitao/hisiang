require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PrintReportModel: "MagicBox.System/Models/PrintReportModel"
    }
});
define(['Enumerator', 'PrintReportModel'],
    function (Enumerator, PrintReportModel) {
        var PrintReportViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "PrintReportInfo";
            self.myTitle = ko.observable("打印模板管理列表 > 打印模板管理");
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new PrintReportModel();
            //收款核销
            self.PrintReport = new myModel.PrintReport({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.PrintReport, "", self.PrintReport);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ReportId", Operation: "EQUAL", ConditionValue: options.baseObject.ReportId(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/PrintReport/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.PrintReport, response.data[0], self.PrintReport);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }
                    }
                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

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
                            app.PrintReportClose(args);
                        }
                    });
                }
                else {
                    app.PrintReportClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
            };

            //事件处理
            {
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.PrintReport, "", self.PrintReport);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.PrintReport.UIStatus("Delete");
                                self.saveEvent();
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
                        if (Common.Utilities.isEmpty(self.PrintReport.DocType())) {
                            app.message("请输入单据类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.PrintReport.ReportSQL())) {
                            app.message("请输入报表SQL");
                            return false;
                        }
                        Common.Utilities.ajax("api/PrintReport/Save", ko.toJSON(self.PrintReport),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.PrintReport, response.data, self.PrintReport);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.PrintReport(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    self.closing();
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


                //上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        var att = Common.Utilities.isEmpty(self.PrintReport.ReportPath()) ? "" : self.PrintReport.ReportPath();
                        //var fileString = att + fileObject[0].filePath + "|" + fileObject[0].rawFileName + ",";
                        var fileString = fileObject[0].filePath;
                        console.log(fileString);
                        self.PrintReport.ReportPath(fileString);
                    } catch (e) {
                        app.message(e);
                    }
                }


                //m删除文件时使用
                self.deletefileEvent = function (file, filelist) {
                    var str = filelist();
                    str = str.replace(file);
                    var rege = new RegExp("undefined,", "g");
                    str = str.replace(rege, "");
                    filelist(str);
                }

                //获取业务对象
                {
                    //获取业务对象
                    self.selectedBusinessTypeEvent = function (obj, conditions) {
                        try {
                            var conds = [
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessObject/GetBusinessObjects",
                                isSingle: true,
                                title: "请选择单据对象",
                                searchField: "编码",
                                primaryKey: "ObjectCode",
                                init: {
                                    fields: [
                                        { name: "ObjectCode", description: "编码", width: 150 },
                                        { name: "ObjectName", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectCode = ko.observable(entity.ObjectCode);
                                    myself.ObjectName = ko.observable(entity.ObjectName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    console.log(obj);
                                    obj.DocType(selectedData.ObjectCode);
                                    obj.DocTypeName(selectedData.ObjectName);

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        //当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.DocType(null);
                                        obj.DocTypeName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //值改变后触发
                    self.changeBusinessTypeEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.DocType(null);
                                obj.DocTypeName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取业务对象
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessObject/GetBusinessObjects", app.user.ObjectCode);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.DocType(response.data[0].ObjectCode);
                                    obj.DocTypeName(response.data[0].ObjectName);
                                } else {
                                    self.selectedBusinessTypeEvent(obj, conditions);
                                }
                            } else {
                                obj.DocType(null);
                                obj.DocTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
            }

        };
        return PrintReportViewModel;
    });