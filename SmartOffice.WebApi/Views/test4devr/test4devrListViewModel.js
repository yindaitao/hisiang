require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator"
    }
});
define(['Enumerator'],
    function (Enumerator) {
        var test4devrListViewModel = function (app, options) {
            var self = this;
            self.dataCollections = ko.observable({});
            //ViewModel初始化
            self.initialize = function () {
                app.loading(true);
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
                        var jqgriddata = {
                            total: response.RecordCount,
                            page: 1,
                            records: response.RecordCount,
                            costtime: 100,
                            rows: response.data
                        };
                        self.dataCollections = jqgriddata;
                        $("#gridTable").jqGrid("clearGridData", true).trigger("reloadGrid");
                        $("#gridTable").jqGrid('setGridParam', {
                            datatype: "jsonstring",
                            datastr: JSON.stringify(jqgriddata)
                        }).trigger("reloadGrid");
                        app.loading(false);
                    }
                    //flagData(true);
                }, function (error) {
                    throw error;
                });
                $("#gridTable").jqGrid({
                    //url: window.location.href + 'api/ReimbursementRequest/GetRecords?' + JSON.stringify(criteria),
                    data: {},//jqgriddata,
                    datatype: "json",
                    height: $(window).height() - 500,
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
                    pager: "#gridPager",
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
                            width: "1227",
                            rowNum: "all"
                        });
                        $("#" + subgrid_table_id).jqGrid("clearGridData", true).trigger("reloadGrid");
                        $("#" + subgrid_table_id).jqGrid('setGridParam', {
                            datatype: "jsonstring",
                            datastr: JSON.stringify(subgriddata)
                        }).trigger("reloadGrid");
                    }
                });

            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.test4devrClose(args);
            };
        };
        return test4devrListViewModel;
    });