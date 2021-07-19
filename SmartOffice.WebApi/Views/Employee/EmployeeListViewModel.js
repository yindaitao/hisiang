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

                    ////gridView 初始化
                    //self.EmployeeListGridView.initializer({
                    //    objectName: "EmployeeListGridView",
                    //    tableId: self.modelId + "-gridview",
                    //});

                    ////gridView 加载数据状态
                    //ko.computed(function () {
                    //    var State = self.EmployeeListGridView.loading();
                    //    if (State === false)
                    //        app.loading(false);
                    //    else
                    //        app.loading(true);
                    //});

                    ////gridView 加载数据
                    //self.EmployeeListGridView.dataLoading({
                    //    url: "api/Employee/GetRecords",
                    //    model: myEmployeeModel.Employee,
                    //    models: self.EmployeeList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: [
                    //            { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L" }
                    //        ]
                    //    },
                    //});

                    self.jqGridInit();

                    /*监听窗体大小变化*/
                    $("#" + self.modelId + "Form").resize(function () {
                        var h1 = $("#" + self.modelId + "-WindowContentPanelRow").height();
                        var hfooter = $("#" + self.modelId + "-ToolBarPanelRow").height();
                        $("#" + self.modelId + "-jgridTableBody").setGridHeight(h1 - hfooter - 66);
                        $("#" + self.modelId + "-jgridTableBody").setGridWidth($("#" + self.modelId + "Form").width() - 22);
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //jqGrid
            {
                self.IsSelectRow = ko.observable(false);
                self.SelectRowItem = {};
                var cols = function () {
                    var cols = [
                        {
                            label: '  ', name: 'EmployeeId', index: 'EmployeeId', width: 100, frozen: false, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (Common.Utilities.isEmpty(cellvalue)) {
                                    return "";
                                }
                                var html = "<button id='btn_row_" + rowObject.EmployeeId + "' data-data='" + cellvalue + "' class='btn btn-link btn-xs'>查看</button>";
                                if (cellvalue.length > 0) return html;
                                else return "";
                            }
                        },
                        { label: '工号', name: 'EmployeeId', index: 'EmployeeId', width: 100, frozen: false, editable: true, source: { Code: "EmployeeId", Name: "工号", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '英文名', name: 'ForeignName', index: 'ForeignName', width: 100, frozen: false, editable: true, source: { Code: "ForeignName", Name: "英文名", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '姓名', name: 'EmployeeName', index: 'EmployeeName', width: 90, frozen: false, editable: false, source: { Code: "EmployeeName", Name: "姓名", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        {
                            label: '性别', name: 'Sex', index: 'Sex', width: 66, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Male') { return "男"; }
                                if (cellvalue === 'Female') { return "女"; }
                                else { return ""; }
                            }, source: { Code: "Sex", Name: "性别", emType: "Yes", emName: "emSex", IsSEDatetime: 'No' }
                        },
                        { label: '部门', name: 'OrganizationName', index: 'OrganizationName', width: 100, frozen: false, editable: false, hidden: true },
                        {
                            label: '状态', name: 'EmployeeStatus', index: 'EmployeeStatus', width: 100, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'NewEntry') { return "新入职"; }
                                if (cellvalue === 'OnTheJobNoConfirmed') { return "未转正"; }
                                if (cellvalue === 'OnTheJobConfirmed') { return "在职"; }
                                if (cellvalue === 'LeaveJob') { return "离职"; }
                                if (cellvalue === 'LeaveJobWaitSalary') { return "离职待薪"; }
                                if (cellvalue === 'Else') { return "其他"; }
                                else { return ""; }
                            }, source: { Code: "EmployeeStatus", Name: "状态", emType: "Yes", emName: "emEmployeeStatus", IsSEDatetime: 'No' }
                        },
                        { label: '入职日期', name: 'StartDate', index: 'StartDate', width: 100, frozen: true, editable: true, source: { Code: "StartDate", Name: "入职日期", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '离职日期', name: 'TermDate', index: 'TermDate', width: 100, frozen: true, editable: true, source: { Code: "TermDate", Name: "离职日期", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '岗位', name: 'WriteJobTitle', index: 'WriteJobTitle', width: 80, frozen: false, editable: false, hidden: true },
                        { label: '移动电话', name: 'Mobile1', index: 'Mobile1', width: 180, frozen: false, editable: false, hidden: true },
                        { label: '工作地', name: 'WorkLocation', index: 'WorkLocation', width: 187, frozen: false, editable: false, source: { Code: "WorkLocation", Name: "工作地", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '邮箱', name: 'OfficeEmail', index: 'OfficeEmail', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '办公电话', name: 'Phone', index: 'Phone', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '办公地址', name: 'OfficeLocation', index: 'OfficeLocation', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '创建人', name: 'Creator', index: 'Creator', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '创建日期', name: 'CreateDate', index: 'CreateDate', width: 187, frozen: true, editable: true, source: { Code: "CreateDate", Name: "创建日期", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '更新人', name: 'OfficeLocation', index: 'OfficeLocation', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '更新日期', name: 'UpdateDate', index: 'UpdateDate', width: 187, frozen: true, editable: true, source: { Code: "UpdateDate", Name: "更新日期", emType: "No", emName: "", IsSEDatetime: 'Yes' } },

                    ];

                    return cols;
                };
                var initParams = function (val) {
                    var data = {
                        type: "Initialize",
                        //rowsPerPage: 15,
                        //pageIndex: 1,
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: val
                            //Sorts: [
                            //    { FieldName: "CheckDatetime", type: "Descending" }
                            //]
                        }
                    };
                    return data;
                };
                self.jqGridInit = function () {
                    $("#" + self.modelId + "-jgridTableBody").jqGrid({
                        url: "api/Employee/GetRecords",
                        postData: initParams([
                            /*{ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L" }*/
                        ]),
                        datatype: "json",
                        mtype: "POST",
                        height: $("#" + self.modelId + "-jqGridPanel").height() - 56,
                        //height: 'auto',
                        autowidth: true,
                        colModel: cols(),
                        viewrecords: true,
                        rowNum: 15,
                        rowList: [15, 30, 50, 100, 200],
                        pager: "#" + self.modelId + "-jgridTablePager",//"#gridTablePager",
                        sortname: 'EmployeeId',
                        sortorder: "asc",
                        rownumbers: true,
                        shrinkToFit: false,
                        gridview: true,
                        multiselect: false,
                        autoScroll: false,
                        altRows: true,//隔行换色
                        altclass: "ui-jqgrid-row-backgroundcolor",
                        loadComplete: function () {
                            self.IsSelectRow(false);
                            self.SelectRowItem = {};
                            ko.utils.arrayForEach($("#" + self.modelId + "-jgridTableBody").jqGrid('getRowData'), function (item, index) {
                                $("#btn_row_" + item.EmployeeId).on('click', function () {
                                    try {
                                        app.loading(true);
                                        var args = {
                                            app: app,
                                            Method: "Search",
                                            BusinessObjectName: "Employee",
                                            BusinessObjectType: EmployeeViewModel,
                                            html: "Views/Employee/Employee.html",
                                            Models: self.EmployeeList,
                                            baseObject: item,
                                            from: "EmployeeList",
                                            callback: self.refreshEvent1
                                        };
                                        Common.Utilities.show(args);
                                    } catch (e) {
                                        app.message(e);
                                    }
                                });
                            });
                            //myListFromToolbarViewModel({
                            //    element: self.modelId + "-listfromtoolbar"
                            //    , TableType: "jqGrid"
                            //    , searchEvent: self.searchEvent
                            //    , advancedSearchEvent: self.advancedSearchEvent
                            //    , seTimeSearchEvent: self.seTimeSearchEvent
                            //    , resetWidth: true
                            //});
                            //self.isSave(false);
                            app.loading(false);
                        },
                        onSelectRow: function (rowId, status, e) {
                            var rowData = $("#" + self.modelId + "-jgridTableBody").jqGrid("getRowData", rowId);
                            self.SelectRowItem = rowData;
                            self.IsSelectRow(true);
                            //$("#" + self.modelId + "-jgridTableBody").jqGrid('editRow', rowId, true);
                        }
                    });
                };
                self.jqGridInit();
                $("#" + self.modelId + "-jgridTableBody").setGridWidth(700);
                $("#" + self.modelId + "-jgridTableBody").jqGrid('setFrozenColumns');
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.EmployeeListClose(args);
            };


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