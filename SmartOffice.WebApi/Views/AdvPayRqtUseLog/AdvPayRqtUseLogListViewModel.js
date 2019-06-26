require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AdvPayRqtUseLogModel: "Views/Models/AdvPayRqtUseLogModel",
        AdvPayRqtUseLogViewModel: "Views/AdvPayRqtUseLog/AdvPayRqtUseLogViewModel"
    },
});
define(['Enumerator', 'AdvPayRqtUseLogModel', 'AdvPayRqtUseLogViewModel'],
    function (Enumerator, AdvPayRqtUseLogModel, AdvPayRqtUseLogViewModel) {
        var AdvPayRqtUseLogListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AdvPayRqtUseLogListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAdvPayRqtUseLogModel = new AdvPayRqtUseLogModel();

            //列表
            self.AdvPayRqtUseLogListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AdvPayRqtUseLogList = ko.observableArray();

            //计算审批状态-需要审批中状态
            //self.AdvPayRqtUseLog.ApproveStatus = ko.observable();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //TODO
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "Load",
                            Conditions: [],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    };

                    //$("#" + self.modelId + "-gridTable").jqGrid("clearGridData", true).trigger("reloadGrid");
                    //$("#" + self.modelId + "-gridTable").jqGrid('setGridParam', {
                    //    datatype: "jsonstring",
                    //    datastr: JSON.stringify(jqgriddata)
                    //}).trigger("reloadGrid");
                    $("#" + self.modelId + "-gridTable").jqGrid({
                        url: window.location.protocol + '//' + window.location.host + '/api/AdvancePayRequest/GetAdvancePayRequestLines',
                        postData: {
                            type: "Initialize",
                            rowsPerPage: 30,
                            pageIndex: 1,
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [],
                                Sorts: [
                                    { FieldName: "DocEntry", type: "Descending" }
                                ]
                            }
                        },
                        mtype: "POST",
                        datatype: "json",
                        height: $(window).height() - 550,
                        autowidth: true,
                        colModel: [
                            { label: "主键", name: "DocEntry", index: "DocEntry", width: 150, hidden: true },
                            { label: "行号", name: "LineNum", index: "LineNum", width: 150, hidden: true },
                            { label: "项目名称", name: "ItemName", index: "ItemName", width: 150 },
                            {
                                label: "单据状态", name: "LineStatus", index: "LineStatus", width: 80, align: "center",
                                formatter: function (cellvalue, options, rowObject) {
                                    if (cellvalue === "Close") {
                                        return "已清";
                                    }
                                    if (cellvalue === "Open") {
                                        return "未清";
                                    }
                                }
                            },
                            {
                                label: "消耗类型", name: "DetailType", index: "DetailType", width: 120, align: "center",
                                formatter: function (cellvalue, options, rowObject) {
                                    if (cellvalue === "ByCount") {
                                        return "<span style='color:blue;padding:2px;'>按数量消耗</span>";
                                    }
                                    if (cellvalue === "ByAmount") {
                                        return "<span style='color:red;padding:2px;'>按金额消耗</span>";
                                    }
                                }
                            },
                            { label: "花费金额", name: "Amount", index: "Amount", width: 120, align: "right" },
                            { label: "单价", name: "UnitPrice", index: "UnitPrice", width: 80, align: "right" },
                            { label: "数量", name: "Count", index: "Count", width: 80, align: "right" },
                            { label: "可用金额", name: "TotalAmount", index: "TotalAmount", width: 100, align: "right", hidden: false },
                            { label: "剩余可用金额", name: "OpenTotalAmount", index: "OpenTotalAmount", width: 100, align: "right", hidden: false },
                            { label: "可用数量", name: "TotalCount", index: "TotalCount", width: 100, align: "right", hidden: false },
                            { label: "剩余可用数量", name: "OpenTotalCount", index: "OpenTotalCount", width: 100, align: "right", hidden: false }
                        ],
                        loadonce: true,
                        viewrecords: true,
                        pager: "#" + self.modelId + "-gridPager",
                        rowNum: "30",
                        shrinkToFit: false,
                        subGrid: true,
                        subGridRowExpanded: function (subgrid_id, row_id) {
                            //var tableName = GetJqGridValue("#gridTable", row_id, "name");
                            var subgrid_table_id = subgrid_id + "_t";
                            //var tabhtml = '<ul id="HtmlStringTemplate-tabs" class="nav nav-tabs"><li id = "ApprovalTemplate" class="active" ><a href="#HtmlStringTemplate-ApprovalTemplate-tabinfo">费用明细</a></li ><li id="Stages"><a href="#HtmlStringTemplate-Stages-tabinfo">冲销明细</a></li><li id="Terms"><a href="#HtmlStringTemplate-Terms-tabinfo">分摊明细</a></li></ul >';
                            //tabhtml = tabhtml + '<div class="tab-content"><div id="HtmlStringTemplate-ApprovalTemplate-tabinfo" class="tab-pane fade in active"><div class="panel-tab">';
                            //_tabhtmlEnd = '</div></div></div>';
                            $("#" + subgrid_id).html("<table id='" + subgrid_table_id + "'></table>");
                            var DocEntry = Common.JqGrid.GetJqGridValue("#" + self.modelId + "-gridTable", row_id, "DocEntry");
                            var LineNum = Common.JqGrid.GetJqGridValue("#" + self.modelId + "-gridTable", row_id, "LineNum");
                            if (Common.Utilities.isEmpty(DocEntry)) {
                                toastr.warning("请选中一行重试"); return false;
                            }
                            $("#" + subgrid_table_id).jqGrid({
                                url: window.location.protocol + '//' + window.location.host + '/api/AdvPayRqtUseLog/GetAdvPayRqtUseLogList4JQGrid',
                                postData: {
                                    type: "Initialize",
                                    rowsPerPage: 30,
                                    pageIndex: 1,
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: DocEntry, Relationship: "AND" },
                                            { FieldName: "BaseLineNum", Operation: "EQUAL", ConditionValue: LineNum }
                                        ],
                                        Sorts: [
                                            { FieldName: "DocEntry", type: "Descending" }
                                        ]
                                    }
                                },
                                mtype: "POST",
                                datatype: "json",
                                colModel: [
                                    { label: "使用人公司", name: "InvCompanyName", index: "InvCompanyName", width: 150, align: "center", sortable: false },
                                    { label: "使用人部门", name: "InvOrganizationName", index: "InvOrganizationName", width: 120, align: "center", sortable: false },
                                    { label: "使用人姓名", name: "UseUserName", index: "UseUserName", width: 100, sortable: false },
                                    { label: "使用金额", name: "Amount", index: "Amount", width: 80, align: "center", sortable: false },
                                    { label: "使用数量", name: "Count", index: "Count", width: 80, align: "center", sortable: false },
                                    { label: "使用日期", name: "DocDate", index: "DocDate", width: 120, align: "center", sortable: false },
                                    { label: "费用车辆", name: "VehicleManagementName", index: "VehicleManagementName", width: 120, align: "center", sortable: false },
                                    //{ label: "收款公司", name: "PayToCompanyName", index: "PayToCompanyName", width: 120, align: "center", sortable: false },
                                    { label: "说明", name: "Remarks", index: "Remarks", width: 200, sortable: false }
                                ],
                                autowidth: true,
                                rowNum: "all"
                            });
                            //$("#" + subgrid_table_id).jqGrid("clearGridData", true).trigger("reloadGrid");
                            //$("#" + subgrid_table_id).jqGrid('setGridParam', {
                            //    datatype: "jsonstring",
                            //    datastr: JSON.stringify(subgriddata)
                            //}).trigger("reloadGrid");
                        }
                    });
                    $("#" + self.modelId + "-gridTable").jqGrid('setGridWidth', 1050, false);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.AdvPayRqtUseLogListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "AdvPayRqtUseLog",
                        BusinessObjectType: AdvPayRqtUseLogViewModel,
                        html: "Views/AdvPayRqtUseLog/AdvPayRqtUseLog.html",
                        Models: self.AdvPayRqtUseLogList,
                        baseObject: value,
                        callback: function () {
                            self.AdvPayRqtUseLogListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            self.refreshEvent = function () {
                $("#" + self.modelId + "-gridTable").jqGrid("clearGridData", true).trigger("reloadGrid");
                $("#" + self.modelId + "-gridTable").jqGrid('setGridParam', {
                    url: window.location.protocol + '//' + window.location.host + '/api/AdvancePayRequest/GetAdvancePayRequestLines',
                    postData: {
                        type: "Initialize",
                        rowsPerPage: 30,
                        pageIndex: 1,
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    },
                    mtype: "POST",
                    datatype: "json",
                }).trigger("reloadGrid");
            };

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    var sy = self.AdvPayRqtUseLogListGridView.selectedRow;
                    if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.AdvPayRqtUseLogListGridView.selectedRow.DocEntry();
                    //根据选中行的 DocEntry 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                            ],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    };

                    Common.Utilities.ajax("/api/AdvPayRqtUseLog/GetAdvPayRqtUseLogs", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var AdvPayRqtUseLog = response.data[0];

                            AdvPayRqtUseLog.Closed = "Yes";
                            AdvPayRqtUseLog.Canceled = "Yes";

                            Common.Utilities.ajax("/api/AdvPayRqtUseLog/Delete", ko.toJSON(AdvPayRqtUseLog), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.AdvPayRqtUseLogListGridView.dataLoading({
                                        url: "api/AdvPayRqtUseLog/GetAdvPayRqtUseLogs",
                                        model: myAdvPayRqtUseLogModel.AdvPayRqtUseLog,
                                        models: self.AdvPayRqtUseLogList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: self.Conditions,
                                            Sorts: [
                                                { FieldName: "DocEntry", type: "Descending" }
                                            ]
                                        },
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

                } catch (e) {
                    app.message(e);
                }
            }

            //保存事件
            self.saveEvent = function () { };

            //添加事件
            self.newEvent = function () {
                try {
                    var DocEntry = Common.JqGrid.GetJqGridRowValue("#" + self.modelId + "-gridTable", "DocEntry");
                    var LineNum = Common.JqGrid.GetJqGridRowValue("#" + self.modelId + "-gridTable", "LineNum");
                    if (Common.Utilities.isEmpty(DocEntry)) {
                        toastr.warning("请先选择一条数据"); return false;
                    }
                    var SelRowObj = Common.JqGrid.GetSingleSelectJqGridRow("#" + self.modelId + "-gridTable");
                    var args = {
                        app: app,
                        BusinessObjectName: "AdvPayRqtUseLog",
                        BusinessObjectType: AdvPayRqtUseLogViewModel,
                        html: "Views/AdvPayRqtUseLog/AdvPayRqtUseLog.html",
                        Method: "New",//New And Search
                        Models: self.AdvPayRqtUseLogList,
                        baseObject: SelRowObj,
                        callback: function () {
                            $("#" + self.modelId + "-gridTable").jqGrid("clearGridData", true).trigger("reloadGrid");
                            $("#" + self.modelId + "-gridTable").jqGrid('setGridParam', {
                                url: window.location.protocol + '//' + window.location.host + '/api/AdvancePayRequest/GetAdvancePayRequestLines',
                                postData: {
                                    type: "Initialize",
                                    rowsPerPage: 30,
                                    pageIndex: 1,
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [],
                                        Sorts: [
                                            { FieldName: "DocEntry", type: "Descending" }
                                        ]
                                    }
                                },
                                mtype: "POST",
                                datatype: "json",
                            }).trigger("reloadGrid");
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
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        if (columnName.Code === 'ApproveStatus') {
                            if (fieldValue === 'D') {
                                conds.push({ FieldName: 'Approve', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "EQUAL", ConditionValue: 'W', Relationship: "AND" });
                            }
                            else if (fieldValue === 'S') {
                                conds.push({ FieldName: 'Approve', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "EQUAL", ConditionValue: 'W', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'O', Relationship: "AND" });
                                conds.push({ FieldName: '_IsApproving', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                            else if (fieldValue === 'P') {
                                conds.push({ FieldName: 'Approve', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "EQUAL", ConditionValue: 'W', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'O', Relationship: "AND" });
                                conds.push({ FieldName: '_IsApproving', Operation: "NOT_EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                            else {
                                conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });
                            }
                        } else {
                            conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });
                        }
                        //conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.AdvPayRqtUseLogListGridView.dataLoading({
                        url: "api/AdvPayRqtUseLog/GetAdvPayRqtUseLogs",
                        model: myAdvPayRqtUseLogModel.AdvPayRqtUseLog,
                        models: self.AdvPayRqtUseLogList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.AdvPayRqtUseLogListGridView.dataLoading({
                        url: "api/AdvPayRqtUseLog/GetAdvPayRqtUseLogs",
                        model: myAdvPayRqtUseLogModel.AdvPayRqtUseLog,
                        models: self.AdvPayRqtUseLogList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //根据指定的对象类型和对象内容，打开指定的单据
            var openDocument = function (app, BusinessOrderType, baseObject) {
                var registerModelId = app.newGuid(BusinessOrderType);
                //注册业务模块
                app.register({
                    modelId: registerModelId,
                    modelType: BusinessOrderType,//name
                    htmlURL: "Views/" + BusinessOrderType + BusinessOrderType + ".html",
                    factory: require(BusinessOrderType),
                    initialize: function (mySelf) {
                        mySelf.initialize();
                    },
                });
                var args = {
                    modelId: registerModelId,
                    Method: "Search",//New And Search
                    BaseObject: baseObject,
                }
                app["navigateTo" + BusinessOrderType](args);
            }

            //双击行显示对应的来源单据
            self.sourceOrderdblClick = function (data, event) {
                self.openOrder(data);

            }

            //双击行显示对应的资金主数据
            self.statementdblClick = function (data, event) {
                self.openOrder(data)
            }

            self.openOrder = function (line) {
                var BusinessOrderType = line.BaseType();
                var args = { DocEntry: line.BaseEntry };
                if (BusinessOrderType === "AdvPayRqtUseLog") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.AdvPayRqtUseLogList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return AdvPayRqtUseLogListViewModel;
    });