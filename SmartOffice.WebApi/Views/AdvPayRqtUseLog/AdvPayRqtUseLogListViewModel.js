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
                    Common.Utilities.ajax("api/ReimbursementRequest/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            console.log(response.data);
                            var jqgriddata = {
                                total: response.RecordCount,
                                page: 1,
                                records: response.RecordCount,
                                costtime: 100,
                                rows: response.data
                            };
                            self.dataCollections = jqgriddata;
                            $("#" + self.modelId + "-gridTable").jqGrid("clearGridData", true).trigger("reloadGrid");
                            $("#" + self.modelId + "-gridTable").jqGrid('setGridParam', {
                                datatype: "jsonstring",
                                datastr: JSON.stringify(jqgriddata)
                            }).trigger("reloadGrid");
                            $("#" + self.modelId + "-gridTable").jqGrid('setGridWidth', 850, false);
                            app.loading(false);
                        }
                        //flagData(true);
                    }, function (error) {
                        throw error;
                    });
                    $("#" + self.modelId + "-gridTable").jqGrid({
                        //url: window.location.href + 'api/ReimbursementRequest/GetRecords?' + JSON.stringify(criteria),
                        data: {},//jqgriddata,
                        datatype: "json",
                        height: $(window).height() - 550,
                        autowidth: true,
                        colModel: [
                            { label: "数据库表名", name: "AcceptingUnit", index: "AcceptingUnit", width: 300 },
                            {
                                label: "记录数", name: "Amount", index: "Amount", width: 120, align: "center",
                                formatter: function (cellvalue, options, rowObject) {
                                    return cellvalue + "条";
                                }
                            },
                            { label: "使用大小", name: "CompanyName", index: "CompanyName", width: 120, align: "center" },
                            { label: "索引所使使用大小", name: "CostTypeName", index: "CostTypeName", width: 120, align: "center" },
                            { label: "未用的空间量", name: "InvOrganizationName", index: "InvOrganizationName", width: 120, align: "center" },
                            { label: "说明", name: "PayToCompanyName", index: "PayToCompanyName", width: 500 }
                        ],
                        loadonce: true,
                        viewrecords: true,
                        pager: "#" + self.modelId + "-gridPager",
                        rowNum: "1000",
                        shrinkToFit: false,
                        subGrid: true,
                        subGridRowExpanded: function (subgrid_id, row_id) {
                            //var tableName = GetJqGridValue("#gridTable", row_id, "name");
                            var subgrid_table_id = subgrid_id + "_t";
                            var tabhtml = '<ul id="HtmlStringTemplate-tabs" class="nav nav-tabs"><li id = "ApprovalTemplate" class="active" ><a href="#HtmlStringTemplate-ApprovalTemplate-tabinfo">费用明细</a></li ><li id="Stages"><a href="#HtmlStringTemplate-Stages-tabinfo">冲销明细</a></li><li id="Terms"><a href="#HtmlStringTemplate-Terms-tabinfo">分摊明细</a></li></ul >';
                            tabhtml = tabhtml + '<div class="tab-content"><div id="HtmlStringTemplate-ApprovalTemplate-tabinfo" class="tab-pane fade in active"><div class="panel-tab">';
                            _tabhtmlEnd = '</div></div></div>';
                            $("#" + subgrid_id).html(tabhtml + "<table id='" + subgrid_table_id + "'></table>" + _tabhtmlEnd);
                            var rowsdata = self.dataCollections.rows[parseInt(row_id - 1)].ReimbursementRequestLines;
                            var subgriddata = {
                                total: 5,
                                page: 1,
                                records: 5,
                                costtime: 100,
                                rows: self.dataCollections.rows[parseInt(row_id - 1)].ReimbursementRequestLines
                            };
                            var rows_data = { "rows": [{ "number": 1, "column": "ProvinceCityId", "datatype": "varchar", "length": 50, "identity": "", "key": "√", "isnullable": "", "default": "", "remark": "省市区主键" }, { "number": 2, "column": "ParentId", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "父级主键" }, { "number": 3, "column": "Category", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "公司" }, { "number": 4, "column": "Code", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "编码" }, { "number": 5, "column": "FullName", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "名称" }, { "number": 6, "column": "Enabled", "datatype": "int", "length": 10, "identity": "", "key": "", "isnullable": "√", "default": "((1))", "remark": "有效" }, { "number": 7, "column": "SortCode", "datatype": "int", "length": 10, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "排序码" }, { "number": 8, "column": "DeleteMark", "datatype": "int", "length": 10, "identity": "", "key": "", "isnullable": "√", "default": "((0))", "remark": "删除标记" }, { "number": 9, "column": "CreateDate", "datatype": "datetime", "length": 23, "identity": "", "key": "", "isnullable": "√", "default": "(getdate())", "remark": "创建时间" }, { "number": 10, "column": "CreateUserId", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "创建用户主键" }, { "number": 11, "column": "CreateUserName", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "创建用户" }, { "number": 12, "column": "ModifyDate", "datatype": "datetime", "length": 23, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "修改时间" }, { "number": 13, "column": "ModifyUserId", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "修改用户主键" }, { "number": 14, "column": "ModifyUserName", "datatype": "varchar", "length": 50, "identity": "", "key": "", "isnullable": "√", "default": "", "remark": "修改用户" }] };
                            $("#" + subgrid_table_id).jqGrid({
                                //url: "",
                                data: rows_data,
                                datatype: "jsonstring",
                                colModel: [
                                    { label: "列名", name: "VatName", index: "VatName", width: 300, sortable: false },
                                    { label: "数据类型", name: "ReimbursementTypeName", index: "ReimbursementTypeName", width: 120, align: "center", sortable: false },
                                    { label: "长度", name: "DocDate", index: "DocDate", width: 57, align: "center", sortable: false },
                                    { label: "允许空", name: "Currency", index: "Currency", width: 58, align: "center", sortable: false },
                                    { label: "标识", name: "VatRate", index: "VatRate", width: 58, align: "center", sortable: false },
                                    { label: "主键", name: "ObjectType", index: "ObjectType", width: 57, align: "center", sortable: false },
                                    { label: "默认值", name: "Amount", index: "Amount", width: 120, align: "center", sortable: false },
                                    { label: "说明", name: "Remarks", index: "Remarks", width: 400, sortable: false }
                                ],
                                autowidth: true,
                                rowNum: "all"
                            });
                            $("#" + subgrid_table_id).jqGrid("clearGridData", true).trigger("reloadGrid");
                            $("#" + subgrid_table_id).jqGrid('setGridParam', {
                                datatype: "jsonstring",
                                datastr: JSON.stringify(subgriddata)
                            }).trigger("reloadGrid");
                        }
                    });
                    $("#" + self.modelId + "-gridTable").jqGrid('setGridWidth', 850, false);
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
            }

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
            self.saveEvent = function () { }

            //添加事件
            self.newEvent = function () {
                try {
                    var args = {
                        app: app,
                        BusinessObjectName: "AdvPayRqtUseLog",
                        BusinessObjectType: AdvPayRqtUseLogViewModel,
                        html: "Views/AdvPayRqtUseLog/AdvPayRqtUseLog.html",
                        Method: "New",//New And Search
                        Models: self.AdvPayRqtUseLogList,
                        baseObject: null,
                        callback: function () {
                            self.AdvPayRqtUseLogListGridView.refresh();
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