require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        StaffContractModel: "Views/Models/StaffContractModel",
        StaffContractViewModel: "Views/StaffContract/StaffContractViewModel"
    }
});
define(['Enumerator', 'StaffContractModel', 'StaffContractViewModel'],
    function (Enumerator, StaffContractModel, StaffContractViewModel) {
        var StaffContractListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "StaffContractListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myStaffContractModel = new StaffContractModel();

            //列表
            self.StaffContractListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.StaffContractList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    ////gridView 初始化
                    //self.StaffContractListGridView.initializer({
                    //    objectName: "StaffContractListGridView",
                    //    tableId: self.modelId + "-gridview"
                    //});

                    ////gridView 加载数据状态
                    //ko.computed(function () {
                    //    var State = self.StaffContractListGridView.loading();
                    //    if (State === false)
                    //        app.loading(false);
                    //    else
                    //        app.loading(true);
                    //});

                    ////gridView 加载数据
                    //self.StaffContractListGridView.dataLoading({
                    //    url: "api/StaffContract/GetRecords",
                    //    model: myStaffContractModel.StaffContract,
                    //    models: self.StaffContractList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: self.Conditions,
                    //        Sorts: [
                    //            { FieldName: "DocEntry", type: "Descending" }
                    //        ]
                    //    }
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
                            label: '  ', name: 'EmployeeName', index: 'EmployeeName', width: 100, frozen: false, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (Common.Utilities.isEmpty(cellvalue)) {
                                    return "";
                                }
                                var html = "<button id='btn_row_" + rowObject.DocEntry + "' data-data='" + rowObject.DocEntry + "' class='btn btn-link btn-xs'>查看</button>";
                                if (cellvalue.length > 0) return html;
                                else return "";
                            }
                        },
                        { label: '流水号', name: 'DocEntry', index: 'DocEntry', width: 80, frozen: false, editable: true, source: { Code: "DocEntry", Name: "流水号", emType: "No", emName: "", IsSEDatetime: 'No' } },

                        { label: '姓名', name: 'EmployeeName', index: 'EmployeeName', width: 90, frozen: false, editable: true, source: { Code: "EmployeeName", Name: "姓名", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '合同编号', name: 'ContractCode', index: 'ContractCode', width: 140, frozen: false, editable: true, source: { Code: "ContractCode", Name: "合同编号", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '合同名称', name: 'ContractName', index: 'ContractName', width: 90, frozen: false, editable: true, source: { Code: "ContractName", Name: "合同名称", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '签订时间', name: 'RegDate', index: 'RegDate', width: 100, frozen: true, editable: true, source: { Code: "RegDate", Name: "签订时间", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        {
                            label: '合同类型', name: 'ContractType', index: 'ContractType', width: 120, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'LD') { return "劳动合同"; }
                                if (cellvalue === 'LWJZ') { return "劳务合同"; }
                                if (cellvalue === 'LWTX') { return "项目合同"; }
                                if (cellvalue === 'SXXY') { return "实习协议"; }
                                if (cellvalue === 'JZXY') { return "兼职协议"; }
                                if (cellvalue === 'PXXY') { return "培训协议"; }
                                if (cellvalue === 'QTXS') { return "其他形式"; }
                            }, source: { Code: "ContractType", Name: "合同类型", emType: "Yes", emName: "emContractType", IsSEDatetime: 'No' }
                        },
                        {
                            label: '合同状态', name: 'ContractStatus', index: 'ContractStatus', width: 66, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Draft') { return "草稿"; }
                                if (cellvalue === 'Run') { return "履约中"; }
                                if (cellvalue === 'Stop') { return "已到期"; }
                                if (cellvalue === 'CancelContract') { return "已解除"; }
                                if (cellvalue === 'TerminationOfcontract') { return "已终止"; }
                                if (cellvalue === 'VoluntaryResignation') { return "已辞职"; }
                                if (cellvalue === 'Invaild') { return "作废"; }
                                else { return ""; }
                            }, source: { Code: "ContractStatus", Name: "合同状态", emType: "Yes", emName: "emContractStatus", IsSEDatetime: 'No' }
                        },
                        { label: '开始时间', name: 'StartDate', index: 'StartDate', width: 100, frozen: true, editable: true, source: { Code: "StartDate", Name: "开始时间", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '结束时间', name: 'EndDate', index: 'EndDate', width: 100, frozen: true, editable: true, source: { Code: "EndDate", Name: "结束时间", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '合同期限', name: 'ContractLenght', index: 'ContractLenght', width: 80, frozen: false, editable: false, hidden: true },
                        { label: '签订次数', name: 'Qty', index: 'Qty', width: 180, frozen: false, editable: false, hidden: true },
                        { label: '甲方名称', name: 'First', index: 'First', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '工作地', name: 'WorkingArea', index: 'WorkingArea', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '合同文件', name: 'FilePath', index: 'FilePath', width: 187, frozen: false, editable: false, hidden: true },
                        {
                            label: '审批状态', name: 'ApproveStatus', index: 'ApproveStatus', width: 100, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Pending') { return "待审核"; }
                                if (cellvalue === 'Approved') { return "已批准"; }
                                if (cellvalue === 'Rejected') { return "已拒绝"; }
                                else { return ""; }
                            }, source: { Code: "ApproveStatus", Name: "审批状态", emType: "Yes", emName: "emApproveStatus", IsSEDatetime: 'No' }
                        },
                        {
                            label: '作废', name: 'Canceled', index: 'Canceled', width: 100, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Yes') { return "是"; }
                                if (cellvalue === 'No') { return "否"; }
                                else { return ""; }
                            }, source: { Code: "Canceled", Name: "作废", emType: "Yes", emName: "emYesOrNo", IsSEDatetime: 'No' }
                        },
                        {
                            label: '单据状态', name: 'DocStatus', index: 'DocStatus', width: 100, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Open') { return "未清"; }
                                if (cellvalue === 'Close') { return "已清"; }
                                else { return ""; }
                            }, source: { Code: "DocStatus", Name: "单据状态", emType: "Yes", emName: "emDocStatus", IsSEDatetime: 'No' }
                        },
                        { label: '创建人', name: 'Creator', index: 'Creator', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '创建日期', name: 'CreateDate', index: 'CreateDate', width: 187, frozen: true, editable: true, source: { Code: "CreateDate", Name: "创建日期", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '更新日期', name: 'UpdateDate', index: 'UpdateDate', width: 187, frozen: true, editable: true, source: { Code: "UpdateDate", Name: "更新日期", emType: "No", emName: "", IsSEDatetime: 'Yes' } },
                        { label: '备注', name: 'Remarks', index: 'Remarks', width: 187, frozen: false, editable: false, hidden: true },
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
                        url: "api/StaffContract/GetRecords",
                        postData: initParams([]),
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
                        sortname: 'DocEntry',
                        sortorder: "Desc",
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
                                $("#btn_row_" + item.DocEntry).on('click', function () {
                                    try {
                                        app.loading(true);
                                        var args = {
                                            app: app,
                                            Method: "Search",
                                            BusinessObjectName: "StaffContract",
                                            BusinessObjectType: StaffContractViewModel,
                                            html: "Views/StaffContract/StaffContract.html",
                                            Models: self.StaffContractList,
                                            baseObject: item,
                                            from: "StaffContractList"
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
                        BusinessObjectName: "StaffContract",
                        BusinessObjectType: StaffContractViewModel,
                        html: "Views/StaffContract/StaffContract.html",
                        Method: "New",//New And Search
                        Models: self.StaffContractList,
                        baseObject: null,
                        callback: function () {
                            self.StaffContractListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.StaffContractListClose(args);
            };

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
                    //var fieldName = columnName.Code;
                    //var Conditions = self.Conditions;
                    //if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                    //    Conditions;
                    //} else {
                    //    var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                    //    Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                    //}

                    ////gridView 加载数据
                    //self.StaffContractListGridView.dataLoading({
                    //    url: "api/StaffContract/GetRecords",
                    //    model: myStaffContractModel.StaffContract,
                    //    models: self.StaffContractList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: Conditions,
                    //        Sorts: [
                    //            { FieldName: "DocEntry", type: "Descending" }
                    //        ]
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

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));

                    $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                        postData: initParams(cons)
                    }).trigger("reloadGrid");
                    ////gridView 加载数据
                    //self.StaffContractListGridView.dataLoading({
                    //    url: "api/StaffContract/GetRecords",
                    //    model: myStaffContractModel.StaffContract,
                    //    models: self.StaffContractList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: cons,
                    //        Sorts: [
                    //            { FieldName: "DocEntry", type: "Descending" }
                    //        ]
                    //    }
                    //});
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.StaffContractList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };
            
            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "StaffContract",
                        BusinessObjectType: StaffContractViewModel,
                        html: "Views/StaffContract/StaffContract.html",
                        Models: self.StaffContractList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return StaffContractListViewModel;
    });