require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReportModel: "MagicBox.System/Models/ReportModel",
    },
});
define(['Enumerator', 'ReportModel'],
    function (Enumerator, ReportModel) {
        return function ReportViewerViewModel(app, options) {
            var self = this;

            self.myName = "ReportViewerInfo";

            self.modelId = options.modelId;

            self.ReportId = ko.observable(options.reportId);

            self.ReportName = ko.observable(options.reportName);

            //报表参数
            self.Parameters = ko.observable();

            //控制报表浏览器是否显示
            self.showViewer = ko.observable(false);

            //业务Model
            var myModel = new ReportModel();

            //JS Model
            self.Report = new myModel.Report({});

            //reportResult
            self.GridView = new MagicBox.GridView();

            self.fields = ko.observableArray();

            self.results = ko.observableArray();

            //获取
            var getReport = function () {

                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: self.ReportId() },
                        ],
                    },
                };
                Common.Utilities.ajax("api/ReportViewer/GetReports", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        //self.Report = ko.mapping.toJS(self.Report, {}, response.data[0]);
                        Common.Utilities.InitNewObject(myModel.Report, response.data[0], self.Report);
                        let reportParameters = self.Report.ReportParameters;                        
                        if (typeof reportParameters() === "string") {
                            app.message("报表无法执行，请联系管理员【" + reportParameters() + "】");
                            return;
                        }
                        if (typeof reportParameters() !== "string" && reportParameters().length > 0) {
                            //有参数，弹出参数选择列表

                            //隐藏报表窗体，显示查询参数窗体
                            self.showViewer(false);

                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ReportViewer/ReportParameterDialog.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            //ReportParameterDialog
                            var args = {
                                init: {
                                    title: self.ReportName() + " - 参数",
                                    data: {
                                        reportParameters: reportParameters,
                                    },
                                    htmlContent: htmlContent,
                                },
                                bindEventHandle: {
                                    ReportRunning: function () {
                                        var thisSelf = this;
                                        //debugger
                                        self.Parameters(thisSelf.reportParameters());
                                        //执行报表
                                        reportRunning(thisSelf.reportParameters);

                                        thisSelf.closing();
                                    },
                                    Resetting: function () { },
                                    cancel: function () {
                                        var thisSelf = this;
                                        self.closing();
                                        thisSelf.closing();
                                    },
                                    //获取报表参数需要的值
                                    selectedParaValueEvent: function (conditions) {                                        
                                        try {
                                            app.loading(true);
                                            //conditions  当前对象
                                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ReportViewer/ReportParaSelectValue.html");
                                            //使用正则全部匹配
                                            var reg = new RegExp("HtmlStringTemplate", "g");
                                            var newString = self.modelId + "ddddddddddddddddd";
                                            htmlContent = htmlContent.replace(reg, newString);
                                            
                                            var args_SelectValue = {
                                                init: {
                                                    title: "选择参数",
                                                    data: {
                                                        results: ko.observableArray(),
                                                        fields: ko.observableArray(),

                                                        searchFields: ko.observableArray(),
                                                        currentSearchFieldName: ko.observable(),
                                                        currentFieldValue: ko.observable(),

                                                        selectedAll: ko.observable(false),
                                                        selectedCounter: ko.observable(0),
                                                        isSingle: ko.observable(false),
                                                        modelid: newString,
                                                        messagegridview: new MagicBox.GridView(),
                                                        sqlPara: '',
                                                        Dialog: conditions,
                                                    },
                                                    htmlContent: htmlContent,
                                                    initialize: function () {
                                                        app.loading(true);
                                                        var sss = this;

                                                        //GridView初始化
                                                        sss.data.messagegridview.initializer({
                                                            objectName: "messagegridview",
                                                            tableId: sss.data.modelid + "-message-gridview",
                                                            isAuto: true,
                                                            displayCount: 50,
                                                            fields: sss.data.fields,
                                                            models: sss.data.results,
                                                        });
                                                        var args = {
                                                            url: "api/ReportViewer/GetReportParameterSelectTable",
                                                            type: "POST",
                                                            dataType: "json",
                                                            contentType: "application/json",
                                                            data: {
                                                                Conditions: [
                                                                    {
                                                                        FieldName: "DocEntry"
                                                                        , Operation: "EQUAL"
                                                                        , ConditionValue: self.ReportId()
                                                                    }
                                                                ],
                                                                ChildCriterias: [{
                                                                    BusinessObjectSearchType: "Filter"
                                                                    , BusinessObjectTypeName: "IReportParameter"
                                                                    ,
                                                                    Conditions: [

                                                                        {
                                                                            FieldName: "DocEntry"
                                                                            , Operation: "EQUAL"
                                                                            , ConditionValue: conditions.DocEntry()
                                                                            , Relationship: "AND"
                                                                        },
                                                                        {
                                                                            FieldName: "LineNum"
                                                                            , Operation: "EQUAL"
                                                                            , ConditionValue: conditions.LineNum()
                                                                            , Relationship: "AND"
                                                                        },
                                                                        "《"+sss.data.sqlPara+"》"
                                                                    ],
                                                                }]
                                                            },
                                                        };
                                                        sss.data.messagegridview.dataLoading(args);
                                                        
                                                        ko.computed(function () {
                                                            var State = sss.data.messagegridview.loading();
                                                            
                                                            if (State === false && sss.data.searchFields().length <= 0) {
                                                                sss.data.searchFields([]);
                                                                for (var i in sss.data.fields()) {
                                                                    var line = sss.data.fields()[i];
                                                                    sss.data.searchFields.push({ Code: line.Name, Name: line.Name });
                                                                    if (line.Name === sss.data.searchFields() || line.description === sss.data.searchFields()) {
                                                                        sss.data.currentSearchFieldName(line.Name);
                                                                    }
                                                                }
                                                                app.loading(State);
                                                            }
                                                            
                                                        });
                                                    }
                                                },
                                                bindEventHandle: {
                                                    cancel: function (parent) {                                                        
                                                        if (parent != undefined) {
                                                            parent.closing();
                                                        }
                                                        else {
                                                            var thisSelf = this;
                                                            //self.closing();
                                                            thisSelf.closing();
                                                        }
                                                        
                                                    },
                                                    searchEvent: function () {
                                                        try {
                                                            //debugger
                                                            //var childObject = options.loadChildObject;
                                                            //var chooseListCriteria = {
                                                            //    noChlidLoad: options.noChlidLoad,
                                                            //    Conditions: options.searchCriteria.Conditions || options.searchCriteria.conditions || [],
                                                            //    ChildCriterias: [{ BusinessObjectTypeName: options.loadChildName, Conditions: [] }]
                                                            //};
                                                            //var baseConditions = InitConditions(chooseListCriteria.Conditions);
                                                            //var filterConditions = [];
                                                            //var fieldName = "";
                                                            //if (Common.Utilities.isEmpty(childObject) === false) {
                                                            //    baseConditions = InitConditions(chooseListCriteria.ChildCriterias[0].Conditions);
                                                            //    if (!Common.Utilities.isEmpty(self.currentFieldValue()) === false) {
                                                            //        var ChildCondition = { FieldName: self.currentSearchFieldName(), Operation: "CONTAIN", ConditionValue: self.currentFieldValue() };
                                                            //        filterConditions.push(ChildCondition);
                                                            //    }
                                                            //    chooseListCriteria.ChildCriterias[0].Conditions = ConcatConditions(baseConditions, filterConditions);
                                                            //}
                                                            //else {
                                                            //    if (Common.Utilities.isEmpty(self.currentFieldValue()) === false) {
                                                            //        var searchCondition = { FieldName: self.currentSearchFieldName(), Operation: "CONTAIN", ConditionValue: self.currentFieldValue() }
                                                            //        filterConditions.push(searchCondition);
                                                            //    }
                                                            //    chooseListCriteria.Conditions = ConcatConditions(baseConditions, filterConditions);
                                                            //}
                                                            var ddd = this;                                                            
                                                            //查询条件
                                                            ddd.sqlPara = ddd.currentSearchFieldName() + "|" + ddd.currentFieldValue();

                                                            var args = {
                                                                url: "api/ReportViewer/GetReportParameterSelectTable",
                                                                type: "POST",
                                                                dataType: "json",
                                                                contentType: "application/json",
                                                                data: {
                                                                    Conditions: [
                                                                        {
                                                                            FieldName: "DocEntry"
                                                                            , Operation: "EQUAL"
                                                                            , ConditionValue: self.ReportId()
                                                                        }
                                                                    ],
                                                                    ChildCriterias: [{
                                                                        BusinessObjectSearchType: "Filter"
                                                                        , BusinessObjectTypeName: "IReportParameter"
                                                                        ,
                                                                        Conditions: [

                                                                            {
                                                                                FieldName: "DocEntry"
                                                                                , Operation: "EQUAL"
                                                                                , ConditionValue: ddd.Dialog.DocEntry()
                                                                                , Relationship: "AND"
                                                                            },
                                                                            {
                                                                                FieldName: "LineNum"
                                                                                , Operation: "EQUAL"
                                                                                , ConditionValue: ddd.Dialog.LineNum()
                                                                                , Relationship: "AND"
                                                                            },
                                                                            "《" + ddd.sqlPara + "》"
                                                                        ],
                                                                    }]
                                                                },
                                                            };
                                                            //加载数据
                                                            ddd.messagegridview.dataLoading(args);

                                                        } catch (e) {
                                                            app.message(e);
                                                        }
                                                    },
                                                    enterKey: function () {

                                                    },
                                                    selectedAllEvent: function () {

                                                    },
                                                    Selected: function () {

                                                    },
                                                    selectedLineEvent: function (parent,line) {                                                            
                                                        var Dialog = parent.Dialog;
                                                        //根据para表里的参数名称赋值
                                                        Dialog.ParameterValue(line[Dialog.SelectFieldName()]);
                                                        parent.eventHandle.cancel(parent);
                                                    },
                                                    //获取报表参数需要的值
                                                    selectedParaValueEvent: function (conditions) {

                                                        app.message(e);
                                                    }
                                                }
                                            }
                                            Common.message.ShowCustomer(app, args_SelectValue);

                                            app.loading(false);
                                            //var args = {
                                            //    url: "api/ReportViewer/GetReportParameterSelectTable",
                                            //    isSingle: true,
                                            //    title: "请选择业务伙伴联系人",
                                            //    searchField: "联系人",
                                            //    primaryKey: "BPCode",
                                            //    init: {
                                            //        //fields: [
                                            //        //    { name: "Name", description: "联系人", width: 250 },
                                            //        //    { name: "Phone1", description: "电话", width: 250 },
                                            //        //]
                                            //    },
                                            //    model: function (branch) {
                                            //        var myself = this;
                                            //        myself.Choosed = ko.observable(false);
                                            //        myself.BPCode = ko.observable(branch.BPCode);
                                            //        myself.LineNum = ko.observable(branch.LineNum);
                                            //        myself.Name = ko.observable(branch.Name);
                                            //        myself.Phone1 = ko.observable(branch.Phone1);
                                            //    },
                                            //    searchCriteria: conds,
                                            //    selectedCallBack: function (selectedData) {
                                            //        self.ReceiveRequest.CntctName(selectedData.Name);
                                            //        self.ReceiveRequest.CntctPhone(selectedData.Phone1);
                                            //    },
                                            //    noSelectedValueCallBack: function () {
                                            //        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            //            self.ReceiveRequest.CntctName(null);
                                            //            self.ReceiveRequest.CntctPhone(null);
                                            //        }
                                            //    }
                                            //}
                                            //Common.ChooseFormList.show(app, args);
                                        } catch (e) {
                                            app.message(e);
                                        }
                                    }
                                }
                            };

                            Common.message.ShowCustomer(app, args);


                        } else {
                            //执行报表
                            reportRunning(null);
                        }
                    }
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
                {
                    ////获取报表的参数
                    //Common.Utilities.ajax("api/ReportViewer/GetReportParameters", JSON.stringify(self.ReportId()), function (reportParameters) {

                    //    if (typeof reportParameters === "string") {
                    //        app.message("报表无法执行，请联系管理员【" + reportParameters + "】");
                    //        return;
                    //    }
                    //    if (typeof reportParameters !== "string" && reportParameters.length > 0) {
                    //        //有参数，弹出参数选择列表

                    //        //隐藏报表窗体，显示查询参数窗体
                    //        self.showViewer(false);

                    //        var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ReportViewer/ReportParameterDialog.html");
                    //        //使用正则全部匹配
                    //        var reg = new RegExp("HtmlStringTemplate", "g");
                    //        var newString = self.modelId;
                    //        htmlContent = htmlContent.replace(reg, newString);

                    //        var args = {
                    //            init: {
                    //                title: self.ReportName() + " - 参数",
                    //                data: {
                    //                    reportParameters: reportParameters,
                    //                },
                    //                htmlContent: htmlContent,
                    //            },
                    //            bindEventHandle: {
                    //                ReportRunning: function () {
                    //                    var thisSelf = this;
                    //                    self.Parameters(thisSelf.reportParameters);
                    //                    //执行报表
                    //                    reportRunning(thisSelf.reportParameters);

                    //                    thisSelf.closing();
                    //                },
                    //                Resetting: function () { },
                    //                cancel: function () {
                    //                    var thisSelf = this;
                    //                    self.closing();
                    //                    thisSelf.closing();
                    //                }
                    //            }
                    //        };

                    //        Common.message.ShowCustomer(app, args);


                    //    } else {
                    //        //执行报表
                    //        reportRunning(null);
                    //    }
                    //}, function (error) {
                    //    app.message(error);
                    //});
                }
            }


            //ViewModel初始化
            self.initialize = function () {
                try {

                    //GridView初始化
                    self.GridView.initializer({
                        objectName: "GridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        displayCount: 50,
                        fields: self.fields,
                        models: self.results,
                    });

                    //GridView加载数据状态
                    ko.computed(function () {
                        var State = self.GridView.loading()
                        app.loading(State);
                    });

                    getReport();

                } catch (e) {
                    app.message(e);
                }
            }

            //报表执行
            var reportRunning = function (reportParameters) {
                //显示查询窗体
                self.showViewer(true);

                //报表没有参数
                var args = {
                    url: "api/ReportViewer/ReportRunning",
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json",
                    data: {
                        ReportId: self.ReportId(),
                        ReportParameters: ko.toJS(reportParameters)
                    },
                };
                self.GridView.dataLoading(args);
            }

            //关闭
            self.closing = function () {
                var args = {
                    modelId: self.modelId,
                };
                app.ReportViewerClose(args);
            }

            /*=================================================================================================*/

            /*=================================================================================================*/
            //报表执行
            self.ReportRunning = function () {
                try {
                    //debugger
                    getReport();
                }
                catch (e) {
                    app.message(e);
                }
            };

            //下载的AJAX方法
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

            //报表下载
            self.ReportDownload = function () {
                try {
                    //debugger
                    app.loading(true);


                    //下载参数
                    var options = {
                        //初始化
                        type: "Download",
                        //每页显示多少行
                        rowsPerPage: null,
                        //显示第几页
                        pageIndex: null,
                        //报表参数
                        Parameter: {
                            ReportId: self.ReportId(),
                            ReportName: self.ReportName(),
                            ReportParameters: ko.toJS(self.Parameters),
                        },
                    };


                    //向服务器提交请求
                    ajax({
                        url: "api/ReportViewer/DownLoad",
                        type: "POST",
                        data: JSON.stringify(options),
                        dataType: "json",
                        contentType: "application/json",
                        async: true,
                        done: function (result) {
                            app.loading(false);
                            //文件名称
                            var fileName = self.ReportName() + ".xlsx";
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
                        },
                    });
                } catch (e) {
                    app.loading(false);
                    app.message(e);
                }
            };
            /*=================================================================================================*/
        }
    });