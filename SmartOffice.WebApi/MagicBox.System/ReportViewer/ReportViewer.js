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

            self.test = ko.observable('[{ Code: "支付宝还款", Name: "支付宝还款", },{ Code: "微信还款", Name: "微信还款", },{ Code: "银行转账", Name: "银行转账", },{ Code: "现金还款", Name: "现金还款", },{ Code: "薪资抵扣", Name: "薪资抵扣", },{ Code: "奖金抵扣", Name: "奖金抵扣", }]');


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

                            //序列参数字符串转集合
                            console.log("11111111111111");
                            ko.utils.arrayForEach(reportParameters(), function (item, index) {
                                console.log(222);
                                if (item.ParameterType() === "Sequence" && item.SelectValueType() === "Sequence") {
                                    let _SelectValue = item.SelectValue();
                                    console.log("看下+++++++++++++++++++++++++++");
                                    //console.log();
                                    //item.SelectValue = ko.observableArray(JSON.parse(JSON.stringify(item.SelectValue())));
                                    //item.SelectValue = JSON.parse(_SelectValue);
                                    var _cache = [];
                                    console.log(JSON.parse("'" + item.SelectValue() + "'"));
                                    ko.utils.arrayForEach(JSON.parse(JSON.stringify(item.SelectValue())), function (_item, _index) {
                                        _cache.push(_item);
                                    })
                                    item.SelectValue = ko.observableArray([]);

                                    ko.utils.arrayForEach(_cache, function (_item, _index) {
                                        item.SelectValue.push(_item);
                                    })
                                    console.log("看下---------------------------");
                                    console.log(item.SelectValue());
                                }
                            });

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
                                    getDropDownOptions: function (params) {
                                        console.log(params);
                                    },
                                    ReportRunning: function () {
                                        var thisSelf = this;
                                        self.Parameters(thisSelf.reportParameters());
                                        //执行报表
                                        reportRunning(thisSelf.reportParameters);

                                        thisSelf.closing();
                                    },
                                    Download: function () {
                                        var thisSelf = this;
                                        self.Parameters(thisSelf.reportParameters());
                                        reportDownload(thisSelf.reportParameters);
                                    },
                                    Resetting: function () {
                                        var thisSelf = this;
                                        for (var item in thisSelf.reportParameters()) {
                                            (thisSelf.reportParameters()[item]).ParameterValue(null);
                                        }
                                    },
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
                                                    title: "选择参数 ~ " + conditions.PlainData().substr(1, conditions.PlainData().length - 2),
                                                    data: {
                                                        results: ko.observableArray(),
                                                        fields: ko.observableArray(),

                                                        searchFields: ko.observableArray(),
                                                        currentSearchFieldName: ko.observable(),
                                                        currentFieldValue: ko.observable(),

                                                        selectedAll: ko.observable(false),
                                                        selectedCounter: ko.observable(0),
                                                        dataList: ko.observableArray(),
                                                        selectedList: ko.observableArray(),

                                                        isSingle: conditions.ChooseType() === "Multiple" ? false : true,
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
                                                                isSingle: sss.data.isSingle,
                                                                ParameterRequest: {
                                                                    Conditions: [
                                                                        {
                                                                            FieldName: "DocEntry"
                                                                            , Operation: "EQUAL"
                                                                            , ConditionValue: self.ReportId()
                                                                        }
                                                                    ],
                                                                    ChildCriterias: [{
                                                                        BusinessObjectSearchType: "Filter"
                                                                        , BusinessObjectTypeName: "ReportParameter"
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
                                                                                //, Relationship: "AND"
                                                                            },
                                                                            "《" + sss.data.sqlPara + "》"
                                                                        ],
                                                                    }]
                                                                }
                                                            },
                                                        };
                                                        sss.data.messagegridview.dataLoading(args);

                                                        ko.computed(function () {
                                                            var State = sss.data.messagegridview.loading();

                                                            if (State === false && sss.data.searchFields().length <= 0) {
                                                                sss.data.searchFields([]);
                                                                for (var i in sss.data.fields()) {
                                                                    var line = sss.data.fields()[i];
                                                                    if (sss.data.isSingle === false) {
                                                                        if (line.Name !== "Choosed") {
                                                                            sss.data.searchFields.push({ Code: line.Name, Name: line.Name });
                                                                        }
                                                                    } else {
                                                                        sss.data.searchFields.push({ Code: line.Name, Name: line.Name });
                                                                    }
                                                                    if (line.Name === sss.data.searchFields() || line.description === sss.data.searchFields()) {
                                                                        sss.data.currentSearchFieldName(line.Name);
                                                                    }
                                                                }
                                                                app.loading(State);
                                                            }

                                                        });


                                                        //已择选的记录数
                                                        ko.computed(function () {
                                                            var counter = sss.data.selectedList().length;
                                                            if (counter <= 0) {
                                                                sss.data.selectedAll(false);
                                                            }
                                                            sss.data.selectedCounter(counter);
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
                                                            //报表查询参数对象
                                                            var reportParameterSalectObject = this;
                                                            //查询条件
                                                            reportParameterSalectObject.sqlPara = reportParameterSalectObject.currentSearchFieldName() + "|" + reportParameterSalectObject.currentFieldValue();

                                                            var args = {
                                                                url: "api/ReportViewer/GetReportParameterSelectTable",
                                                                type: "POST",
                                                                dataType: "json",
                                                                contentType: "application/json",
                                                                data: {
                                                                    isSingle: reportParameterSalectObject.isSingle(),
                                                                    ParameterRequest: {
                                                                        Conditions: [
                                                                            {
                                                                                FieldName: "DocEntry"
                                                                                , Operation: "EQUAL"
                                                                                , ConditionValue: self.ReportId()
                                                                            }
                                                                        ],
                                                                        ChildCriterias: [{
                                                                            BusinessObjectSearchType: "Filter"
                                                                            , BusinessObjectTypeName: "ReportParameter"
                                                                            ,
                                                                            Conditions: [

                                                                                {
                                                                                    FieldName: "DocEntry"
                                                                                    , Operation: "EQUAL"
                                                                                    , ConditionValue: reportParameterSalectObject.Dialog.DocEntry()
                                                                                    , Relationship: "AND"
                                                                                },
                                                                                {
                                                                                    FieldName: "LineNum"
                                                                                    , Operation: "EQUAL"
                                                                                    , ConditionValue: reportParameterSalectObject.Dialog.LineNum()
                                                                                    , Relationship: "AND"
                                                                                },
                                                                                "《" + reportParameterSalectObject.sqlPara + "》"
                                                                            ],
                                                                        }]
                                                                    }
                                                                },
                                                            };
                                                            //加载数据
                                                            reportParameterSalectObject.messagegridview.dataLoading(args);

                                                        } catch (e) {
                                                            app.message(e);
                                                        }
                                                    },
                                                    enterKey: function () {

                                                    },
                                                    selectedAllEvent: function (item, parent, element) {
                                                        try {
                                                            var value = $(element).prop("checked");
                                                            if (value) {
                                                                var i = 0;
                                                                for (var i1 in parent.results()) {
                                                                    var line1 = parent.results()[i1];
                                                                    if (line1.Choosed === "N") {
                                                                        $($(element).parent().parent().parent().parent().parent().parent().next().find("input[type='checkbox']")[i]).prop("checked", true);
                                                                        line1.Choosed = "Y";
                                                                        parent.selectedList.push(line1);
                                                                    }
                                                                    i++;
                                                                }
                                                            }
                                                            else {
                                                                var i = 0;
                                                                for (var i2 in parent.results()) {
                                                                    var line2 = parent.results()[i2];
                                                                    if (line2.Choosed === "Y") {
                                                                        $($(element).parent().parent().parent().parent().parent().parent().next().find("input[type='checkbox']")[i]).prop("checked", false);
                                                                        line2.Choosed = "N";
                                                                        parent.eventHandle.removeSelectedLine(line2, parent);
                                                                    }
                                                                    i++;
                                                                }
                                                            }
                                                            return true;
                                                        } catch (e) {
                                                            app.message(e);
                                                        }
                                                    },
                                                    Selected: function (parent, event) {
                                                        try {
                                                            var Dialog = parent.Dialog;
                                                            //根据para表里的参数名称赋值
                                                            var paraValue = "";
                                                            for (var i in parent.selectedList()) {
                                                                paraValue += parent.selectedList()[i][Dialog.SelectFieldName()] + ",";
                                                            }
                                                            Dialog.ParameterValue(paraValue);
                                                            parent.eventHandle.cancel(parent);
                                                        } catch (e) {
                                                            app.message(e);
                                                        }
                                                    },
                                                    //移除已选择的行
                                                    removeSelectedLine: function (line, parent) {
                                                        for (var i = 0 in parent.selectedList()) {
                                                            var deleteline = parent.selectedList()[i];
                                                            if (deleteline === line) {
                                                                parent.selectedList.remove(deleteline);
                                                                break;
                                                            }
                                                        }
                                                    },
                                                    //选择行事件
                                                    selectedLineCheckboxChangedEvent: function (line, parent, element) {
                                                        try {
                                                            var value = $(element).prop("checked");
                                                            if (value) {
                                                                var flag = false;
                                                                for (var i in parent.dataList()) {
                                                                    var myline = parent.dataList()[i];
                                                                    if (myline === line) {
                                                                        flag = true;
                                                                    }
                                                                }
                                                                if (flag === false) {
                                                                    line.Choosed = "Y";
                                                                    parent.selectedList.push(line);
                                                                }
                                                            }
                                                            else {
                                                                line.Choosed = "N";
                                                                parent.eventHandle.removeSelectedLine(line, parent);
                                                            }
                                                            return true;
                                                        } catch (e) {
                                                            app.message(e);
                                                        }
                                                    },
                                                    selectedLineEvent: function (parent, line) {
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
                if (options.async === undefined) {
                    options.async = true;
                }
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
            var reportDownload = function (parameters) {
                try {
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
                            ReportParameters: ko.toJS(parameters),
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
            }

            //报表下载
            self.ReportDownload = function () {
                reportDownload(self.Parameters);
            }
            /*=================================================================================================*/
        }
    });