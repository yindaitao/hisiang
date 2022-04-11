require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        EmployeeModel: "Views/Models/EmployeeModel",
        EmployeeViewModel: "Views/Employee/EmployeeViewModel"
    },
});
define(['Enumerator', 'EmployeeModel', 'EmployeeViewModel'],
    function (Enumerator, EmployeeModel, EmployeeViewModel) {
        var EmployeeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "EmployeeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myEmployeeModel = new EmployeeModel();

            //列表
            self.EmployeeListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.EmployeeList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.EmployeeListGridView.initializer({
                        objectName: "EmployeeListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.EmployeeListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.EmployeeListGridView.dataLoading({
                        url: "api/Employee/GetRecords",
                        model: myEmployeeModel.Employee,
                        models: self.EmployeeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L" }
                            ]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                    /*监听窗体大小变化*/
                    $("#" + self.modelId + "Form").resize(function () {
                        var h1 = $("#" + self.modelId + "-WindowContentPanelRow").height();
                        var hfooter = $("#" + self.modelId + "-ToolBarPanelRow").height();
                        $("#" + self.modelId + "-gridview").setGridHeight(h1 - hfooter - 66);
                        $("#" + self.modelId + "-gridview").setGridWidth($("#" + self.modelId + "Form").width() - 22);
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.EmployeeListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Employee",
                        BusinessObjectType: EmployeeViewModel,
                        html: "Views/Employee/Employee.html",
                        Models: self.EmployeeList,
                        baseObject: value,
                        callback: function () {
                            self.EmployeeListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.SelectRowItem)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.SelectRowItem;
                            app.loading(true);
                            var employee = line.EmployeeId;
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "EmployeeId", Operation: "EQUAL", ConditionValue: employee }
                                    ]
                                }
                            };
                            Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria), function (response) {
                                if (response.RecordCount >= 1) {
                                    response.data[0].UIStatus = "Delete";
                                    console.log(response.data[0]);
                                    Common.Utilities.ajax("api/Employee/Save", ko.toJSON(response.data[0]), function (response) {
                                        $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                                            postData: initParams([])
                                        }).trigger("reloadGrid");
                                        app.message("删除成功！");
                                        app.loading(false);
                                    }, function (error) {
                                        app.message(error);
                                    });
                                }
                            }, function (error) {
                                app.message(error);
                            });
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //刷新
            self.refreshEvent1 = function () {
                $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                    postData: initParams([])
                }).trigger("reloadGrid");
            };

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Employee",
                        BusinessObjectType: EmployeeViewModel,
                        html: "Views/Employee/Employee.html",
                        Method: "New",//New And Search
                        Models: self.EmployeeList,
                        baseObject: null,
                        callback: function () {
                            self.refreshEvent1();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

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
                    $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                        postData: initParams(Conditions)
                    }).trigger("reloadGrid");
                    //var conds = [];
                    //if (!Common.Utilities.isEmpty(fieldValue)) {
                    //    if (Common.Utilities.isEmpty(columnName.Code)) {
                    //        app.message("请选择查询依据的字段名称");
                    //        return;
                    //    }
                    //    conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //}
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    ////gridView 加载数据
                    //self.EmployeeListGridView.dataLoading({
                    //    url: "api/Employee/GetRecords",
                    //    model: myEmployeeModel.Employee,
                    //    models: self.EmployeeList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: conds,
                    //    }
                    //});
                } catch (e) {
                    app.message(e);
                }
            };

            //时间区间查找时间
            self.seTimeSearchEvent = function (columnName, Stime, Etime) {
                try {

                    self.Conditions = [];
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(Stime) || Common.Utilities.isEmpty(Etime)) {
                        Conditions;
                    } else {
                        var thCondS = { FieldName: fieldName, Operation: "GRATER_EQUAL", ConditionValue: Stime, Relationship: "AND" };
                        var thCondE = { FieldName: fieldName, Operation: "LESS_EQUAL", ConditionValue: Etime, Relationship: "AND" };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCondS);
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCondE);
                        self.Conditions = Common.Utilities.ConnectConditions(self.Conditions, thCondS);
                        self.Conditions = Common.Utilities.ConnectConditions(self.Conditions, thCondE);
                    }
                    $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                        postData: initParams(Conditions)
                    }).trigger("reloadGrid");
                } catch (e) {
                    app.message(e);
                }
            };

            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));

                    $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                        postData: initParams(cons)
                    }).trigger("reloadGrid");

                    //gridView 加载数据
                    //self.WorkRecordGridView.dataLoading({
                    //    url: "api/WorkRecord/GetRecords",
                    //    model: myModel.WorkRecord,
                    //    models: self.WorkRecordList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: cons,
                    //        Sorts: [
                    //            { FieldName: "CheckDatetime", type: "Descending" }
                    //        ]
                    //    }
                    //});
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            //self.exportEvent = function () {
            //    try {
            //        /* get array of arrays */
            //        var data = ko.toJS(self.EmployeeList());

            //        Common.Utilities.downloadForJS(data);

            //    } catch (e) {
            //        app.message(e);
            //    }
            //}
            var ajax = function (options) {
                if (options === undefined) {
                    throw ("AJAX请求，请指定请求参数！");
                    return;
                }
                var xhr = new XMLHttpRequest();
                if (options.async === undefined)
                    options.async = true;
                xhr.open(options.type, options.url, options.async);
                xhr.responseType = "blob";// "ms-stream";
                xhr.setRequestHeader("Accept", options.dataType);
                xhr.setRequestHeader("Content-Type", options.contentType);
                xhr.withCredentials = true;

                xhr.onreadystatechange = function () {
                    if (xhr.readyState === xhr.DONE) {
                        if (xhr.status === 200) {
                            options.done(this);
                        }
                        else {
                            options.fail(this);
                        }
                    }
                };
                xhr.onerror = function (error) {
                    options.fail(error);
                };
                xhr.send(options.data);

            };

            self.exportEvent = function () {
                try {
                    console.log(self.modelId);
                    var conds = [];
                    var args = {
                        isSingle: false,
                        title: "请选择导出列",
                        parentModelId: self.modelId,
                        GridViewType: "jqGrid",
                        primaryKey: "EmployeeId",
                        init: {
                            fields: [
                                { name: "ColumnName", description: "列名", width: 100 },
                                { name: "FieldName", description: "字段名", width: 80 }
                            ]
                        },
                        model: function (entity) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.ColumnName = ko.observable(entity.Code);
                            myself.FieldName = ko.observable(entity.Name);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: []
                        },
                        selectedCallBack: function (selectedDatas) {
                            //选中执行
                            var criteria = {
                                type: "Download",
                                Parameter: {
                                    Conditions: self.Conditions,
                                    EmployeeParamter: selectedDatas
                                }
                            };
                            console.log(criteria);
                            //向服务器提交请求
                            ajax({
                                url: "api/Employee/DownLoad",
                                type: "POST",
                                data: JSON.stringify(criteria),
                                dataType: "json",
                                contentType: "application/json",
                                async: true,
                                done: function (result) {
                                    app.loading(false);
                                    //文件名称
                                    var fileName = "员工主数据" + ".xlsx";
                                    //二进制大数据类型
                                    var blob = result.response;
                                    if (window.navigator.msSaveOrOpenBlob) {
                                        //IE浏览器的方法
                                        window.navigator.msSaveOrOpenBlob(blob, fileName);
                                    } else {
                                        //创建下载地址
                                        var url = URL.createObjectURL(blob);
                                        if (url === undefined) {
                                            app.message("下载失败……");
                                            return;
                                        }
                                        //在UI中插入一下UI元素
                                        var link = document.createElement("a");
                                        link.id = self.modelId + "-download";
                                        link.href = url;
                                        link.download = fileName;

                                        var event = document.createEvent('MouseEvents');
                                        event.initMouseEvent("click", true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
                                        link.dispatchEvent(event);
                                        URL.revokeObjectURL(url);

                                        $("#" + self.modelId + "-download").remove("#" + self.modelId + "-download");

                                    }
                                },
                                fail: function (error) {
                                    app.loading(false);
                                    app.message(error);
                                }
                            });
                        },
                        noSelectedValueCallBack: function () {
                            //未选中
                        }
                    };
                    Common.ExportExcelForm.show(app, args);
                } catch (e) {
                    app.message(e);
                }

                /*try {
                    var data = ko.toJS(self.ExtraWorkList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }*/
            };




        }
        return EmployeeListViewModel;
    });