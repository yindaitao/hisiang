require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WorkRecordModel: "Views/Models/WorkRecordModel",
        WorkRecordViewModel: "Views/WorkRecord/WorkRecordViewModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel",
    }
});
define(['Enumerator', 'WorkRecordModel', 'WorkRecordViewModel', 'DataAuthorizationModel'],
    function (Enumerator, WorkRecordModel, WorkRecordViewModel, DataAuthorizationModel) {
        var WorkRecordListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "WorkRecordListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new WorkRecordModel();

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

            //列表
            self.WorkRecordGridView = new MagicBox.GridView();

            //对象实体
            self.WorkRecord = new myModel.WorkRecord({});

            //绑定对象到UI
            self.WorkRecordList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = ko.observable(true);//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    //ko.computed(function () {
                    //    //var State = self.WorkRecordGridView.loading();
                    //    if (State === false)
                    //        app.loading(false);
                    //    else
                    //        app.loading(true);
                    //});

                    ////gridView 初始化
                    //self.WorkRecordGridView.initializer({
                    //    objectName: "WorkRecordGridView",
                    //    tableId: self.modelId + "-gridview"
                    //});

                    ////gridView 加载数据
                    //self.WorkRecordGridView.dataLoading({
                    //    url: "api/WorkRecord/GetRecords",
                    //    model: myModel.WorkRecord,
                    //    models: self.WorkRecordList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: self.Conditions,
                    //        Sorts: [
                    //            { FieldName: "CheckDatetime", type: "Descending" }
                    //        ]
                    //    }
                    //});
                    self.jqGridInit();
                    self.ValidateDataAuthorization();

                    /*监听窗体大小变化*/
                    $("#" + self.modelId + "Form").resize(function () {
                        var h1 = $("#" + self.modelId + "-WindowContentPanelRow").height();
                        //var hheader = $("#" + self.modelId + "-StatusPanelRow").height();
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
                        { label: '打卡用户', name: 'UserName', index: 'UserName', width: 70, frozen: true, source: { Code: "UserName", Name: "打卡用户", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '记账公司', name: 'InvCompanyShortName', index: 'InvCompanyShortName', width: 80, frozen: true, editable: true, source: { Code: "InvCompanyShortName", Name: "记账公司", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '打卡时间', name: 'CheckDatetime', index: 'CheckDatetime', width: 187, frozen: true, editable: true, source: { Code: "CheckDatetime", Name: "打卡时间", emType: "No", emName: "", IsSEDatetime: 'Yes' } },                        
                        { label: '用户主键', name: 'UserId', index: 'UserId', width: 187, frozen: false, editable: false, hidden: true },
                        { label: 'UI状态', name: 'UIStatus', index: 'UIStatus', width: 187, frozen: false, editable: false, hidden: true },
                        { label: '', name: 'DocEntry', index: 'DocEntry', width: 60, hidden: true },
                        { label: '距离', name: 'DistanceToAim', index: 'DistanceToAim', align: 'right', width: 60, editable: true, frozen: false, source: { Code: "DistanceToAim", Name: "距离", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        {
                            label: '是否有效', name: 'RecordIsEffective', index: 'RecordIsEffective', width: 110, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Yes') { return "是"; }
                                if (cellvalue === 'No') { return "否"; }
                                else { return ""; }
                            }, source: { Code: "RecordIsEffective", Name: "是否有效", emType: "Yes", emName: "emYesOrNo", IsSEDatetime: 'No' }
                        },
                        {
                            label: '正常/补打', name: 'CheckType', index: 'CheckType', width: 120, align: 'center',
                            editable: false, edittype: "select", editoptions: { value: "General:正常打卡;Repair:补打" },
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'General') return "正常打卡";
                                if (cellvalue === 'Repair') return "补打卡";
                                //    return "<div data-bind='component: \"message-editor\"'></div>";//'<select class="form-control input-xs" placeholder=\'正常/补打\' data-bind="options:Enumerator.emCheckType,optionsText:\'Name\',optionsValue:\'Code\', value:\'' + cellvalue + '\',optionsCaption:\'请选择\'"></select>';
                            }, source: { Code: "CheckType", Name: "正常/补打", emType: "Yes", emName: "emCheckType", IsSEDatetime: 'No' }
                        },
                        { label: '打卡经度', name: 'CurentLng', index: 'CurentLng', width: 100, frozen: false, source: { Code: "CurentLng", Name: "打卡经度", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '打卡纬度', name: 'CurentLat', index: 'CurentLat', width: 100, frozen: false, source: { Code: "CurentLat", Name: "打卡纬度", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        { label: '打卡地址', name: 'RecordAddress', index: 'RecordAddress', width: 220, frozen: false, source: { Code: "RecordAddress", Name: "打卡地址", emType: "No", emName: "", IsSEDatetime: 'No' } },
                        {
                            label: '是否外勤', name: 'IsGooutWRecord', index: 'IsGooutWRecord', width: 110, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Yes') return "是";
                                if (cellvalue === 'No') return "否";
                            }, source: { Code: "IsGooutWRecord", Name: "是否外勤", emType: "Yes", emName: "emYesOrNo", IsSEDatetime: 'No' }
                        },
                        {
                            label: '审批状态', name: 'ApproveStatus', index: 'ApproveStatus', width: 110, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (cellvalue === 'Pending') { return "待审核"; }
                                else if (cellvalue === 'Approved') { return "已批准"; }
                                else if (cellvalue === 'Rejected') { return "已拒绝"; }
                                else { return ""; }
                            }, source: { Code: "ApproveStatus", Name: "审批状态", emType: "Yes", emName: "emApproveStatus", IsSEDatetime: 'No' }
                        },
                        {
                            label: '图片', name: 'RecordPicPath', index: 'RecordPicPath', width: 100, frozen: false, align: 'center',
                            formatter: function (cellvalue, options, rowObject) {
                                if (Common.Utilities.isEmpty(cellvalue)) {
                                    return "";
                                }
                                var html = "<button id='btn_row_" + rowObject.DocEntry + "' data-data='" + cellvalue + "' class='btn btn-link btn-xs'>查看图片</button>";
                                if (cellvalue.length > 0) return html;
                                else return "";
                            }
                        },
                        { label: '备注', name: 'RecordRemarks', index: 'RecordRemarks', width: 200, frozen: false, editable: true, source: { Code: "RecordRemarks", Name: "备注", emType: "No", emName: "", IsSEDatetime: 'No' } }
                    ];

                    return cols;
                };
                var initParams = function (val) {
                    var data = {
                        type: "Initialize",
                        //rowsPerPage: 20,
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
                        url: "api/WorkRecord/GetRecords",
                        postData: initParams([]),
                        datatype: "json",
                        mtype: "POST",
                        height: $("#" + self.modelId + "-jqGridPanel").height() - 56,
                        //height: 'auto',
                        autowidth: true,
                        colModel: cols(),
                        viewrecords: true,
                        rowNum: 20,
                        rowList: [20, 50, 100, 200, 1000, 5000],
                        pager: "#" + self.modelId + "-jgridTablePager",//"#gridTablePager",
                        sortname: 'CheckDatetime',
                        sortorder: "desc",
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
                                    self.showImgList({
                                        RecordPicPath: ko.observable($("#btn_row_" + item.DocEntry).attr('data-data'))
                                    }, null);
                                });
                            });
                            myListFromToolbarViewModel({
                                element: self.modelId + "-listfromtoolbar"
                                , TableType: "jqGrid"
                                , searchEvent: self.searchEvent
                                , advancedSearchEvent: self.advancedSearchEvent
                                , seTimeSearchEvent: self.seTimeSearchEvent
                                , resetWidth: true
                            });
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
                $("#" + self.modelId + "-jgridTableBody").setGridWidth(850);
                $("#" + self.modelId + "-jgridTableBody").jqGrid('setFrozenColumns');
            }


            /*HR补打卡*/
            {
                self.ValidateDataAuthorization = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "WorkRecordList", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/DataAuthorization/GetDataAuthorizationList", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myDataAuthor.DataAuthorization, response.data[0], self.DataAuthorization);
                        }
                    }, function (error) {
                        throw error;
                    });
                };
                self.APIController = function (obj) {
                    self[obj()]();
                };
                self.HRCancel = function () {
                    self.copyEvent1();
                };
            }

            //添加事件
            self.newEvent = function () {
                try {
                    self.WorkRecordGridView.addRow({
                        Year: null,
                        Name: null,
                        Date: null,
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New"
                    });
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

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.WorkRecordGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.WorkRecordGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.WorkRecordGridView.deleteRow();
                            } else {
                                app.loading(true);
                                line.UIStatus("Delete");
                                Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON([line]), function (response) {
                                    self.WorkRecordGridView.refresh();
                                    app.message("操作成功！");
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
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
                    //gridView 加载数据
                    //self.WorkRecordGridView.dataLoading({
                    //    url: "api/WorkRecord/GetRecords",
                    //    model: myModel.WorkRecord,
                    //    models: self.WorkRecordList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: Conditions,
                    //        Sorts: [
                    //            { FieldName: "CheckDatetime", type: "Descending" }
                    //        ]
                    //    },
                    //    //dataLoadCompleted: {
                    //    //    state: "",
                    //    //    Callback: function (state, module) {
                    //    //        self.isSave(false);
                    //    //    }
                    //    //}
                    //});
                } catch (e) {
                    app.message(e);
                }
            };

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.WorkRecordList()) {
                    var line = self.WorkRecordList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    ko.utils.arrayForEach(self.jqGridRowId, function (item, index) {
                        $("#" + self.modelId + "-jgridTableBody").jqGrid('saveRow', item);
                        var rowData = $("#" + self.modelId + "-jgridTableBody").jqGrid('getRowData', item);
                        self.WorkRecord = new myModel.WorkRecord({});
                        CreateNewObject(myModel.WorkRecord, rowData, self.WorkRecord);
                        self.WorkRecordList().push(self.WorkRecord);
                    });
                    //ko.utils.arrayForEach($("#" + self.modelId + "-jgridTableBody").jqGrid('getRowData'), function (item, index) {
                    //    if (item.UIStatus === 'New') {
                    //        console.log(item);
                    //        self.WorkRecord = new myModel.WorkRecord({});
                    //        CreateNewObject(myModel.WorkRecord, item, self.WorkRecord);
                    //        self.WorkRecordList().push(self.WorkRecord);
                    //    }
                    //});
                    var sp = self.WorkRecordList();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].UserName()) || Common.Utilities.isEmpty(sp[item].CheckDatetime()) || Common.Utilities.isEmpty(sp[item].CheckType())) {
                            app.message("打卡用户名称、打卡时间、打卡类型不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var WorkRecordList = [];
                    for (var i in self.WorkRecordList()) {
                        var line = self.WorkRecordList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            WorkRecordList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON(WorkRecordList), function (response) {
                        self.WorkRecordGridView.refresh();
                        app.loading(false);
                        toastr.success('保存成功!'); app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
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
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.WorkRecordList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.WorkRecordListClose(args);
                        }
                    });
                }
                else {
                    app.WorkRecordListClose(args);
                }
            };

            var line = null;
            //更正打卡
            self.UpdateEvent = function () {
                if (!self.IsSelectRow()) {
                    toastr.warning("请选择一条数据进行复制操作");
                    return false;
                }
                try {
                    var newData = self.SelectRowItem;
                    var method = "Modify";
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "WorkRecord",
                        BusinessObjectType: WorkRecordViewModel,
                        html: "Views/WorkRecord/WorkRecord.html",
                        Method: method,//New And Search
                        Models: self.WorkRecordList,
                        baseObject: newData,
                        callback: function () {
                            $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {}).trigger("reloadGrid");
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
            //复制
            self.jqGridRowId = [];
            self.copyEvent1 = function () {
                var i = 0;
                //ko.utils.arrayForEach(self.WorkRecordList(), function (item, index) {
                //    console.log(item.Choosed());
                //    if (item.Choosed()) { i++; line = item; line = item; }
                //});
                if (!self.IsSelectRow()) {
                    toastr.warning("请选择一条数据进行复制操作");
                    return false;
                }


                try {
                    var newData = self.SelectRowItem;
                    var method = "Search";
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "WorkRecord",
                        BusinessObjectType: WorkRecordViewModel,
                        html: "Views/WorkRecord/WorkRecord.html",
                        Method: method,//New And Search
                        Models: self.WorkRecordList,
                        baseObject: newData,
                        callback: function () {
                            $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {}).trigger("reloadGrid");
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }


                //toastr.success("复制成功");
                //var newData = self.SelectRowItem;
                //console.log(newData);
                //newData.CheckType = "Repair";
                //newData.RecordPicPath = "";
                //newData.IsGooutWRecord = "No";
                //newData.UIStatus = "New";
                //var rowid = $("#" + self.modelId + "-jgridTableBody").getGridParam("records") + 1;
                //self.jqGridRowId.push(rowid);
                //$("#" + self.modelId + "-jgridTableBody").jqGrid('addRowData', rowid, newData, 'first');
                //$("#" + self.modelId + "-jgridTableBody").jqGrid("editRow", rowid, { keys: true });//开启可编辑模式
                //self.WorkRecordGridView.addRow({
                //    UserName: line.UserName(),
                //    CheckDatetime: line.CheckDatetime(),
                //    DistanceToAim: line.DistanceToAim(),
                //    RecordIsEffective: line.RecordIsEffective(),
                //    CheckType: "Repair",
                //    RecordAddress: line.RecordAddress(),
                //    RecordRemarks: line.RecordRemarks(),
                //    Year: null,
                //    Name: null,
                //    Date: null,
                //    CreatorId: line.CreatorId(),
                //    Creator: app.user.userName(),
                //    CompanyId: app.user.company(),
                //    Canceled: line.Canceled(),
                //    Closed: line.Closed(),
                //    DocStatus: line.DocStatus(),
                //    DataFrom: line.DataFrom(),
                //    RecordPicPath: line.RecordPicPath(),
                //    AttendanceAccording: line.AttendanceAccording(),
                //    ScheduleLat: line.ScheduleLat(),
                //    ScheduleLng: line.ScheduleLng(),
                //    ScheduleLmt: line.ScheduleLmt(),
                //    CurentLat: line.CurentLat(),
                //    CurentLng: line.CurentLng(),
                //    UserId: line.UserId(),
                //    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                //    Remarks: null,
                //    UIStatus: "New"
                //}, true);

            };
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("WorkRecord"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                //bindUIModel.UserName((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                //bindUIModel.InvDate((new Date()).format("yyyy-MM"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());

                //bindUIModel.InvOrganizationCode(app.user.organization());
                //bindUIModel.InvOrganizationName(app.user.organizationname());
            };
            //刷新
            self.refreshEvent1 = function () {
                $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                    postData: initParams([])
                }).trigger("reloadGrid");
            };

            //黏贴
            self.pasteEvent2 = function () {
                self.WorkRecordGridView.addRow({
                    UserName: line.UserName(),
                    CheckDatetime: line.CheckDatetime(),
                    DistanceToAim: line.DistanceToAim(),
                    RecordIsEffective: line.RecordIsEffective(),
                    CheckType: line.CheckType(),
                    RecordAddress: line.RecordAddress(),
                    RecordRemarks: line.RecordRemarks(),
                    Year: null,
                    Name: null,
                    Date: null,
                    CreatorId: line.CreatorId(),
                    Creator: app.user.userName(),
                    CompanyId: app.user.company(),
                    Canceled: line.Canceled(),
                    Closed: line.Closed(),
                    DocStatus: line.DocStatus(),
                    DataFrom: line.DataFrom(),
                    RecordPicPath: line.RecordPicPath(),
                    AttendanceAccording: line.AttendanceAccording(),
                    ScheduleLat: line.ScheduleLat(),
                    ScheduleLng: line.ScheduleLng(),
                    ScheduleLmt: line.ScheduleLmt(),
                    CurentLat: line.CurentLat(),
                    CurentLng: line.CurentLng(),
                    UserId: line.UserId(),
                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                    Remarks: null,
                    UIStatus: "New"
                });
            };

            //漏斗
            {
                ///////////////////////////////获取职工名称（Role）///////////////////////////////////////
                {
                    //获取请假类型
                    self.selectRole = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 80 },
                                        { name: "UserName", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(branch.UserId);
                                    myself.UserName = ko.observable(branch.UserName);
                                    myself.Type = ko.observable(branch.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        line.UserId(null);
                                        line.UserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeRole = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserId", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                line.UserId(null);
                                line.UserName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

            }

            /*查看图片*/
            self.showImgList = function (data, data2) {
                if (!Common.Utilities.isEmpty(data.RecordPicPath())) {
                    var reg = new RegExp(",", "g");
                    var newString = "|";
                    var _RecordPicPath = data.RecordPicPath().replace(reg, newString);
                    var param = { url: _RecordPicPath };
                    Common.ImageListShow.show(app, param);
                }
            };
        };
        return WorkRecordListViewModel;
    });