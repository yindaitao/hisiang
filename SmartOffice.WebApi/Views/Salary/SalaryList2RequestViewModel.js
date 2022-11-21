require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryStatusModel: "Views/Models/SalaryStatusModel",
        SalaryModel: "Views/Models/SalaryModel",
        SalaryDetailViewModel: "Views/Salary/SalaryDetailViewModel",
        EditSalaryDetailViewModel: "Views/Salary/EditSalaryDetailViewModel",
        SalarySolutionModel: "Views/Models/SalarySolutionModel",
        SalaryComputeViewModel: "Views/Models/SalaryComputeViewModel",
    }
});
define(['Enumerator', 'SalaryStatusModel', 'SalaryModel', 'SalaryDetailViewModel', 'EditSalaryDetailViewModel', 'SalarySolutionModel', 'SalaryComputeViewModel'],
    function (Enumerator, SalaryStatusModel, SalaryModel, SalaryDetailViewModel, EditSalaryDetailViewModel, SalarySolutionModel, SalaryComputeViewModel) {
        var SalaryList2RequestViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryInfo";

            //模块Id
            self.modelId = options.modelId;

            //
            self.modelKey = ko.observable(options.modelId);

            //ModelSalaryStatus
            var myModel = new SalaryStatusModel();

            //
            var mySalaryComputeViewModel = new SalaryComputeViewModel();

            //ModelEveryOne
            var myModelEveryOne = new SalaryModel();

            //列表
            self.SalaryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalaryStatus = new myModel.SalaryStatus({});
            self.Approve = ko.observable('Yes');
            self.ApproveStatus = ko.observable();
            //
            self.SalaryComputeViewModel = new mySalaryComputeViewModel.SalaryComputeView({});

            //绑定对象到UIEveryOne
            self.Salary = new myModelEveryOne.Salary({});

            //回写提交对象
            self.SaveSalaryStatusEntity = new myModel.SalaryStatus({});

            //当前月份
            self.currentYearMonth = ko.observable();

            //当前月份
            self.currentYearMonthSS = ko.observable();

            //当前月份
            self.currentYearMonth2 = ko.observable();

            //关键字
            self.KeyValue = ko.observable();

            //关键字
            self.KeyValueSS = ko.observable();

            self.fields = ko.observableArray();

            self.results = ko.observableArray();

            //Model
            var mySalarySolutionModel = new SalarySolutionModel();

            //列表
            self.SalarySolutionListGridView = new MagicBox.GridView();

            //列表
            self.SalaryStatusListGridView = new MagicBox.GridView();

            //没人薪资
            self.SalaryListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalarySolutionList = ko.observableArray();

            //绑定对象到UI
            self.SalarySolutionViewList = ko.observableArray();

            //SalaryStatusList
            self.SalaryStatusList = ko.observableArray();

            //SalaryList
            self.SalaryList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            //选择行
            self.selectedRowCount = ko.observable(-1);

            //薪酬方案列表
            self.solutionList = ko.observableArray();

            //方案类型
            self.currentSalaryType = ko.observable("Salary");

            //方案类型
            self.currentSalaryTypeSS = ko.observable("Salary");

            //选择选择的方案
            self.currentSolutionId = ko.observable("");
            self.currentSolutionName = ko.observable("");

            //选择选择的方案
            self.currentSolutionIdSS = ko.observable("");
            self.currentSolutionNameSS = ko.observable("");

            //记账公司
            self.currentInvCompanyId = ko.observable("");
            self.currentInvCompanyName = ko.observable("");

            //薪酬方案
            self.SalarySolutionName = ko.observable("");
            self.SalarySolutionId = ko.observable("");

            //记账公司
            self.currentInvCompanyIdSS = ko.observable("");
            self.currentInvCompanyNameSS = ko.observable("");

            //选择的薪酬方案的类型
            self.currentSolutionType = ko.observable();

            //选择的薪酬方案的类型
            self.currentSolutionTypeSS = ko.observable();

            var flagData = ko.observable(false);

            //TabActivited标记
            self.TabActivitedFlag = ko.observable("2");

            //薪资方案全选与否
            self.AllSelectedCheckbox = ko.observable("No");

            //薪资方案全选与否
            self.AllSelectedCheckboxSS = ko.observable("No");

            //是否选中解决方案
            self.IsSelectSalarySolutions = ko.observable(false);

            /*发送工资条使用*/
            self.SendTypeSS = ko.observable("");                    /*查看类型*/
            self.ByTimeType = ko.observable("");                    /*按时间类型*/
            self.LimtTime = ko.observable(0);                       /*时间限制*/

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(true);

                    //gridView 初始化
                    /*self.SalaryGridView.initializer({
                        objectName: "SalaryGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results,
                        issum: true,
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (state, module) {
                                app.loading(false);
                                flagData(true);
                            }
                        }
                    });*/

                    $("#" + self.modelId + "-jgridTableBody").jqGrid({
                        datatype: "local",
                        height: $("#" + self.modelId + "-jqGridPanel").height() - 56 - 21,
                        //height: 'auto',
                        autowidth: true,
                        colModel: [],
                        viewrecords: true,
                        rowNum: 20,
                        rowList: [20, 50, 100, 200, 1000, 5000],
                        pager: "#" + self.modelId + "-jgridTablePager",//"#gridTablePager",
                        rownumbers: true,
                        shrinkToFit: false,
                        gridview: true,
                        multiselect: true,
                        autoScroll: false,
                        altRows: true,//隔行换色
                        altclass: "ui-jqgrid-row-backgroundcolor"
                    });
                    $("#" + self.modelId + "-jgridTableBody").setGridWidth(1000);

                    /*监听窗体大小变化*/
                    $("#" + self.modelId + "Form").resize(function () {
                        var h1 = $("#" + self.modelId + "-WindowContentPanelRow").height();
                        var hheader = $("#" + self.modelId + "-StatusPanelRow").height();
                        var hfooter = $("#" + self.modelId + "-ToolBarPanelRow").height();
                        $("#" + self.modelId + "-jgridTableBody").setGridHeight(h1 - hheader - hfooter - 66);
                        $("#" + self.modelId + "-jgridTableBody").setGridWidth($("#" + self.modelId + "Form").width() - 25);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //jqGrid列表
            {
                self.GetRecordsList = function (obj) {
                    app.loading(true);
                    var criteria = {
                        type: "Search",
                        Parameter: obj
                    };
                    Common.Utilities.ajax("api/Salary/GetSalaryDetailByAccountingCompany", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            var colModels = [];
                            ko.utils.arrayForEach(response.fields, function (item, index) {
                                if (item.Name === '员工') {
                                    colModels.push({ name: '员工', index: '员工', width: 60, frozen: true, source: { Code: "员工", Name: "员工", emType: "No", emName: "", IsSEDatetime: 'No' } });
                                }
                                else if (item.Name === '部门名称') {
                                    colModels.push({ name: '部门名称', index: '部门名称', width: 118, frozen: true, source: { Code: "部门名称", Name: "部门名称", emType: "No", emName: "", IsSEDatetime: 'No' } });
                                }
                                //else if (item.Name === '公司') {
                                //    colModels.push({ name: '公司', index: '公司', width: 225, frozen: true });
                                //}
                                else if (item.Name === '私人记账') {
                                    colModels.push({ name: '私人记账', index: '私人记账', width: 80, align: "center", frozen: true, source: { Code: "私人记账", Name: "私人记账", emType: "No", emName: "", IsSEDatetime: 'No' } });
                                }
                                else if (item.Name === '工号' || item.Name === '部门' || item.Name === '记账公司' || item.Name === '记账人' || item.Name === '公司') {
                                    colModels.push({ name: item.Name, index: item.Name, width: 80, align: "center", frozen: true, hidden: true, source: { Code: item.Name, Name: item.Name, emType: "No", emName: "", IsSEDatetime: 'No' } });
                                }
                                else {
                                    var length = item.Name.length * 14;
                                    colModels.push({ name: item.Name, index: item.Name, width: 140, align: "right", sorttype: "float", source: { Code: item.Name, Name: item.Name, emType: "No", emName: "", IsSEDatetime: 'No' } });
                                }
                            });
                            self.fields([]);
                            ko.utils.arrayForEach(response.fields, function (item, index) {
                                self.fields().push(item);
                            });
                            self.results([]);
                            ko.utils.arrayForEach(response.data, function (item, index) {
                                self.results().push(item);
                            });
                            //self.fields = response.fields;
                            //self.results = response.data;
                            self.InitjqGrid(colModels, response.data);
                        }
                        else {
                            app.loading(false);
                        }
                    }, function (error) {
                        app.loading(false);
                        throw error;
                    });
                };
                self.SelectRowItem = {};
                self.IsSelectRow = ko.observable(false);
                self.InitjqGrid = function (cols, data) {
                    $("#" + self.modelId + "-jgridTableBody").GridUnload();
                    if (!cols) {
                        cols = [
                            { name: '员工', index: '员工', width: 60, frozen: true },
                            { name: '部门名称', index: '部门名称', width: 118, frozen: true },
                            { name: '薪酬方案', index: '薪酬方案', width: 118, frozen: true },
                            { name: '私人记账', index: '私人记账', width: 80, align: "center", frozen: true }
                        ];
                        data = [];
                    }
                    //表格初始化
                    $("#" + self.modelId + "-jgridTableBody").jqGrid({
                        datatype: "local",
                        height: $("#" + self.modelId + "-jqGridPanel").height() - 56 - 21,
                        //height: 'auto',
                        autowidth: true,
                        colModel: cols,
                        viewrecords: true,
                        rowNum: 20,
                        rowList: [20, 50, 100, 200, 1000, 5000],
                        pager: "#" + self.modelId + "-jgridTablePager",//"#gridTablePager",
                        rownumbers: true,
                        shrinkToFit: false,
                        gridview: true,
                        multiselect: true,
                        autoScroll: false,
                        altRows: true,//隔行换色
                        footerrow: true,
                        altclass: "ui-jqgrid-row-backgroundcolor",
                        loadComplete: function () {
                            self.IsSelectRow(false);
                            self.SelectRowItem = {};
                            /*汇总*/
                            var rows = $("#" + self.modelId + "-jgridTableBody").jqGrid("getRowData");
                            var _row = {};
                            for (var _Name in rows[0]) {
                                _row[_Name] = rows[0][_Name];
                            }
                            for (var i = 0, l = rows.length; i < l; i++) {
                                for (var Name in _row) {
                                    if (Name === '员工') {
                                        _row[Name] = "";
                                    }
                                    else if (Name === '部门名称') {
                                        _row[Name] = "";
                                    }
                                    else if (Name === '薪酬方案') {
                                        _row[Name] = "";
                                    }
                                    else if (Name === '私人记账') {
                                        _row[Name] = "合计:";
                                    }
                                    else if (Name === '工号' || Name === '部门' || Name === '记账公司' || Name === '记账人' || Name === '备注' || Name === '公司') {
                                        //colModels.push({ name: item.Name, index: item.Name, width: 80, align: "center", frozen: true, hidden: true });
                                    }
                                    else {
                                        _row[Name] = i === 0 ? parseFloat(rows[i][Name]) : parseFloat(_row[Name]) + parseFloat(rows[i][Name]);
                                        _row[Name] = parseFloat(_row[Name]).toString() === 'NaN' ? 0 : parseFloat(_row[Name]).toFixed(2);
                                    }
                                }
                            }
                            $("#" + self.modelId + "-jgridTableBody").jqGrid("footerData", "set", _row);
                            app.loading(false);
                        },
                        onSelectRow: function (rowId, status, e) {
                            var rowData = $("#" + self.modelId + "-jgridTableBody").jqGrid("getRowData", rowId);
                            self.SelectRowItem = rowData;
                            self.IsSelectRow(true);
                            self.SalaryStatus.ApproveStatus("Pending");
                            //var ids = $("#" + self.modelId + "-jgridTableBody").jqGrid("getGridParam", "selarrrow");
                            ////遍历访问这个集合
                            //$(ids).each(function (index, id) {
                            //    var item = $("#" + self.modelId + "-jgridTableBody").jqGrid('getRowData', id);
                            //    spliceID += "," + item["工号"];
                            //});
                        }
                    });
                    for (var i = 0; i <= data.length; i++) {
                        $("#" + self.modelId + "-jgridTableBody").jqGrid('addRowData', i + 1, data[i]);
                    }
                    //$("#" + self.modelId + "-jgridTableBody").setGridWidth(1000);
                    $("#" + self.modelId + "-jgridTableBody").jqGrid('setFrozenColumns');
                    $("#" + self.modelId + "-jgridTableBody").jqGrid('setGridParam', {
                        page: 1
                    }).trigger("reloadGrid");
                };
                self.btnRefreshEvent = function () {
                    if (Common.Utilities.isEmpty(self.currentInvCompanyName())) {
                        toastr.error("请选择记账公司");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        toastr.error("请选择月份");
                        return false;
                    }
                    self.KeyValue("");
                    var obj = {
                        InvCompanyId: self.currentInvCompanyId(),
                        date: self.currentYearMonth(),
                        SalaryType: self.currentSalaryType(),
                        SalarySolutionId: self.SalarySolutionId()

                    };
                    self.GetRecordsList(obj); //重新载入 
                };
            }

            {
                /*薪资方案列表加载*/
                self.LoadSalarySolutionList = function (value) {
                    //gridView 加载数据
                    app.loading(true);
                    self.SalarySolutionListGridView.dataLoading({
                        url: "api/SalaryComputeView/GetRecords",
                        model: mySalaryComputeViewModel.SalaryComputeView,
                        models: self.SalarySolutionViewList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4) },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: value.substr(5, 2) }
                            ],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (state, module) {
                                //self.currentSolutionId(module()[module().length - 1].DocEntry());
                                app.loading(false);
                                flagData(true);
                            }
                        }
                    });
                };
            }
            //按钮事件
            {
                //获取薪资状态表数据
                var getSalaryStatusData = function (value, str1) {

                    var cond = [
                        { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4), Relationship: "AND" },
                        { FieldName: "Month", Operation: "EQUAL", ConditionValue: value.substr(value.length - 2, 2), Relationship: "AND" }
                    ];
                    //添加记账公司的条件
                    if (self.currentInvCompanyName() !== "" || self.currentInvCompanyName() !== null) {
                        cond.push({ FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.currentInvCompanyId(), Relationship: "AND" });
                    }
                    //添加薪酬方案
                    if (str1 !== "") {
                        str1 = str1 + '';
                        var str = str1.split(',')
                        if (str.length === 1) {
                            cond.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalarySolutionId(), Relationship: "AND" });
                        } else if (str.length >= 2) {
                            for (var i = 0; i < str.length; i++) {
                                if (i === 0) {
                                    cond.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: str[i], Relationship: "OR", BracketOpenNum: 1 });
                                } else if (i === str.length - 1) {
                                    cond.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: str[i], Relationship: "AND", BracketCloseNum: 1 });
                                } else {
                                    cond.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: str[i], Relationship: "OR" });
                                }
                            }
                        }
                    }
                    var criteria = {
                        type: options.Method,
                        Parameter: {
                            LoadChild: 'Load',
                            Conditions: cond
                        }
                    };


                    Common.Utilities.ajax("api/Salary/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            var PendingFlag = false;
                            var ApprovedFlag = false;
                            var RejectedFlag = false;
                            self.Approve('Yes');
                            ko.utils.arrayForEach(response.data, function (item, index) {
                                if (self.currentInvCompanyId() === item.InvCompanyId) {
                                    Common.Utilities.InitNewObject(myModel.SalaryStatus, item, self.SalaryStatus);
                                    if (item.ApproveStatus === 'Pending') {
                                        PendingFlag = true;
                                    }
                                    if (item.ApproveStatus === 'Rejected') {
                                        RejectedFlag = true;
                                    }
                                    if (item.ApproveStatus === 'Approved') {
                                        ApprovedFlag = true;
                                    }
                                    if (item.Approve === 'No') {
                                        self.Approve('No');
                                    }
                                }
                            });
                            //#region 2021年9月29日 刘睿 暂时先这么应付着 大概率SalaryStatus表要重新搞 太麻烦了
                            if (ApprovedFlag) {
                                self.ApproveStatus('Approved');
                            }
                            if (PendingFlag) {
                                self.ApproveStatus('Pending');
                            }
                            if (RejectedFlag) {
                                self.ApproveStatus('Rejected');
                            }
                            //#endregion

                        } else {
                            self.SalaryStatus.Approve("No");
                            self.SalaryStatus.Canceled("No");
                        }
                        flagData(true);
                    }, function (error) {
                        flagData(false);
                        app.message(error);
                    });
                };

                //日期变化时
                self.dataChangedEvent = function (value) {
                    try {
                        if (Common.Utilities.isEmpty(self.currentInvCompanyId())) {
                            toastr.warning("请选择记账公司");
                            return false;
                        }

                        //获取薪资状态表数据
                        if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType()) ) {
                            getSalaryStatusData(value, self.SalarySolutionId());
                        }

                        var obj = {
                            InvCompanyId: self.currentInvCompanyId(),
                            date: value,
                            SalaryType: self.currentSalaryType(),
                            SalarySolutionId: self.SalarySolutionId()
                        };
                        app.loading(true);
                        self.GetRecordsList(obj);

                        ////获取薪资明细
                        //self.fields([]);
                        //self.results([]);
                        ////报表没有参数
                        //var args = {
                        //    url: "api/Salary/GetSalaryDetailByAccountingCompany",
                        //    type: "POST",
                        //    dataType: "json",
                        //    contentType: "application/json",
                        //    data: JSON.stringify(obj),
                        //    issum: true
                        //};
                        //self.SalaryGridView.dataLoading(args);

                    } catch (e) {
                        app.message(e);
                    }
                };

                //日期变化时
                self.dataChangedEventSS = function (value) {
                    try {
                        var obj = {
                            InvCompanyId: self.currentInvCompanyIdSS(),
                            date: value,
                            SalaryType: self.currentSalaryTypeSS()
                        };
                        app.loading(true);
                        //报表没有参数
                        var args = {
                            url: "api/Salary/GetSalaryRecords",
                            model: myModelEveryOne.Salary,
                            models: self.SalaryList,
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            //data: {
                            //    LoadChildren: "NoLoad",
                            //    Conditions: [],
                            //    Sorts: [
                            //        { FieldName: "DocEntry", type: "Descending" }
                            //    ],
                            //},
                            data: JSON.stringify(obj),
                            dataLoadCompleted: {
                                state: '',
                                Callback: function () {
                                    app.loading(false);
                                }
                            }
                        };
                        self.SalaryListGridView.dataLoading(args);

                    } catch (e) {
                        app.message(e);
                    }
                };

                //日期变化时2
                self.dataChangedEvent2 = function (value) {
                    try {

                        //获取薪资状态表数据
                        if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType())) {
                            getSalaryStatusData(value, self.SalarySolutionId());
                        }
                        //var obj = {
                        //    InvCompanyId: self.currentSolutionId(),
                        //    date: value,
                        //    SalaryType: self.currentSalaryType()
                        //};
                        self.LoadSalarySolutionList(value);
                        /*var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4) },
                                    { FieldName: "Month", Operation: "EQUAL", ConditionValue: value.substr(5, 2) }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/SalaryComputeView/GetRecords", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                console.log("返回的数据内容");
                                console.log(response);
                            }
                        }, function (error) {
                            app.message(error);
                        });*/


                        //获取薪资明细
                        //self.fields([]);
                        //self.results([]);
                        ////报表没有参数
                        //var args = {
                        //    url: "api/Salary/GetSalaryDetailByAccountingCompany",
                        //    type: "POST",
                        //    dataType: "json",
                        //    contentType: "application/json",
                        //    data: JSON.stringify(obj),
                        //    issum: true
                        //};
                        //self.SalaryGridView.dataLoading(args);

                    } catch (e) {
                        app.message(e);
                    }
                };

                //查询按钮
                self.btnSearchEvent = function (value) {
                    try {
                        if (Common.Utilities.isEmpty(self.currentInvCompanyName())) {
                            toastr.error("请选择记账公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                            toastr.error("请选择月份");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.KeyValue())) {
                            toastr.error("请输入关键字");
                            return false;
                        }
                        //获取薪资状态表数据
                        if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType())) {
                            getSalaryStatusData(self.currentYearMonth(), self.SalarySolutionId());
                        }
                        var obj = {
                            InvCompanyId: self.currentInvCompanyId(),
                            date: self.currentYearMonth(),
                            SalaryType: self.currentSalaryType(),
                            keyvalue: self.KeyValue(),
                            SalarySolutionId: self.SalarySolutionId()
                        };
                        self.GetRecordsList(obj);

                        ////获取薪资明细
                        //self.fields([]);
                        //self.results([]);
                        ////报表没有参数
                        //var args = {
                        //    url: "api/Salary/GetSalaryDetail",
                        //    type: "POST",
                        //    dataType: "json",
                        //    contentType: "application/json",
                        //    data: JSON.stringify(obj),
                        //    issum: true
                        //};
                        //self.SalaryGridView.dataLoading(args);

                    } catch (e) {
                        app.message(e);
                    }
                };

                //查询按钮SS
                self.btnSearchEventSS = function (value) {
                    try {
                        //if (Common.Utilities.isEmpty(self.currentSolutionIdSS())) {
                        //    toastr.error("请选择薪资方案");
                        //    return false;
                        //}
                        if (Common.Utilities.isEmpty(self.currentYearMonthSS())) {
                            toastr.error("请选择月份");
                            return false;
                        }
                        //获取薪资状态表数据
                        //getSalaryStatusData(self.currentYearMonthSS());

                        var obj = {
                            solution: self.currentSolutionIdSS(),
                            date: self.currentYearMonthSS(),
                            keyvalue: self.KeyValueSS(),
                            SalaryType: self.currentSalaryTypeSS()
                        };
                        app.loading(true);
                        //报表没有参数
                        var args = {
                            url: "api/Salary/GetSalaryRecords",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: JSON.stringify(obj),
                            dataLoadCompleted: {
                                state: '',
                                Callback: function () {
                                    app.loading(false);
                                }
                            }
                        };
                        self.SalaryListGridView.dataLoading(args);

                    } catch (e) {
                        app.message(e);
                    }
                };

                //选择薪酬方案
                self.selectSolutionChangedEvent = function (value) {
                    try {
                        ko.utils.arrayForEach(self.solutionList(), function (item, index) {
                            if (item.Code === self.currentSolutionId()) {
                                self.currentSolutionType(item.Type);
                            }
                        });
                        if (Common.Utilities.isEmpty(self.currentYearMonth()) === false) {
                            self.fields([]);
                            self.results([]);

                            var obj = {
                                solution: self.currentSolutionId(),
                                date: self.currentYearMonth()
                            };
                            //报表没有参数
                            var args = {
                                url: "api/Salary/GetSalaryDetail",
                                type: "POST",
                                dataType: "json",
                                contentType: "application/json",
                                data: JSON.stringify(obj),
                                issum: true
                            };
                            self.SalaryGridView.dataLoading(args);
                            //self.CalcSumNum();
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //计算，刷新
                self.salaryCalculateEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                            app.message("请选择右侧薪酬方案");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.currentYearMonth2())) {
                            app.message("请选择计算薪资的月份");
                            return;
                        }
                        self.fields([]);
                        self.results([]);

                        var obj = {
                            solution: self.currentSolutionId(),
                            date: self.currentYearMonth2()
                        };

                        //报表没有参数
                        var args = {
                            url: "api/Salary/SalaryCalculate",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: JSON.stringify(obj),
                            issum: true
                        };
                        self.SalaryGridView.dataLoading(args);
                        //self.CalcSumNum();
                    } catch (e) {
                        app.message(e);
                    }
                };
                self.salaryCalculateEventNew = function () {
                    try {
                        app.loading(true);
                        var arr = [];
                        ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                            if (item.Choosed() === 'Yes') {
                                var obj = {
                                    solution: item.DocEntry(),
                                    date: self.currentYearMonth2()
                                };
                                arr.push(obj);
                            }
                        });
                        if (arr.length <= 0) {
                            app.message("请至少选择一项薪酬方案(可多选)");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.currentYearMonth2())) {
                            app.message("请选择计算薪资的月份");
                            return;
                        }
                        Common.Utilities.ajax("api/Salary/SalaryCalculateNoShow", JSON.stringify(arr), function (ret) {
                            if (ret.RecordCount > 0) {
                                app.message(ret.data);
                            } else {
                                toastr.err("计算薪资失败");
                                app.loading(false);
                            }
                        }, function (err) {
                            app.message(err);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //重新计算，刷新
                self.salaryRecalculateEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                            app.message("请选择薪酬方案");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                            app.message("请选择计算薪资的月份");
                            return;
                        }
                        self.fields([]);
                        self.results([]);

                        var obj = {
                            solution: self.currentSolutionId(),
                            date: self.currentYearMonth()
                        };

                        //报表没有参数
                        var args = {
                            url: "api/Salary/SalaryRecalculate",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: JSON.stringify(obj),
                            issum: true
                        };
                        self.SalaryGridView.dataLoading(args);
                        //self.CalcSumNum();
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.salaryRecalculateEventNew = function () {
                    try {
                        app.loading(true);
                        var arr = [];
                        ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                            if (item.Choosed() === 'Yes') {
                                var obj = {
                                    solution: item.DocEntry(),
                                    date: self.currentYearMonth2()
                                };
                                arr.push(obj);
                            }
                        });
                        if (arr.length <= 0) {
                            app.message("请至少选择一项薪酬方案(可多选)");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.currentYearMonth2())) {
                            app.message("请选择计算薪资的月份");
                            return;
                        }
                        Common.Utilities.ajax("api/Salary/SalaryRecalculateNoShow", JSON.stringify(arr), function (ret) {
                            if (ret.RecordCount > 0) {
                                app.message(ret.data);
                            } else {
                                toastr.err("重新计算薪资失败");
                                app.loading(false);
                            }
                        }, function (err) {
                            app.message(err);
                            app.loading(false);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //编辑某人工资数据
                self.editSomebodySalaryEvent = function myfunction() {
                    try {
                        app.loading(true);


                        //var ids = $("#" + self.modelId + "-jgridTableBody").jqGrid("getGridParam", "selarrrow");

                        //if (ids.length > 1) {
                        //    toastr.warning("请按个人进行查看");
                        //    app.loading(false);
                        //    return false;
                        //}

                        var args = {
                            app: app,
                            modelForm: true,
                            BusinessObjectName: "SalaryDetail",
                            BusinessObjectType: SalaryDetailViewModel,
                            html: "Views/Salary/SalaryDetail.html",
                            Method: "Search",
                            Models: null,
                            baseObject: {
                                EmployeeId: function () {
                                    return self.SelectRowItem["工号"];
                                },
                                Year: function () {
                                    return self.currentYearMonth().substr(0, 4);
                                },
                                Month: function () {
                                    return self.currentYearMonth().substr(self.currentYearMonth().length - 2, 2);
                                },
                                IsApproved: function () {
                                    if (self.SalaryStatus.Approve() === "Yes") {
                                        return true;
                                    }
                                    return false;
                                },
                                SalaryType: function () {
                                    return self.currentSalaryType();
                                }
                            },
                            callback: function () {
                                self.SalaryGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //提交审核
                self.sbumitApproveEvent = function () {
                    try {
                        app.loading(true);

                        var obj = {
                            solution: self.currentSolutionId(),
                            date: self.currentYearMonth2()
                        };

                        //获取提交内容的系统给出的提示内容
                        var result = Common.Utilities.ajaxAsync("api/Salary/GetSalaryApproveContent", obj);
                        if (result.RecordCount >= 1) {
                            self.SalaryStatus.Remarks(result.data);
                        }
                        app.loading(false);
                        var htmlContent = Common.Utilities.getHtmlString("Views/Salary/SalaryApprove.html");
                        //使用正则全部匹配
                        var reg = new RegExp("HtmlStringTemplate", "g");
                        var newString = self.modelId;
                        htmlContent = htmlContent.replace(reg, newString);

                        var args = {
                            init: {
                                title: "工资表审批",
                                data: {
                                    SalaryStatus: self.SalaryStatus,
                                },
                                htmlContent: htmlContent
                            },
                            bindEventHandle: {
                                confirm: function () {
                                    var thisSelf = this;
                                    app.loading(true);
                                    Common.Utilities.ajax("api/Salary/Approve", ko.toJSON(self.SalaryStatus),
                                        //执行成功
                                        function (response) {
                                            if (response.RecordCount >= 1) {
                                                toastr.success("提交审批成功");
                                                //获取薪资状态表数据
                                                if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType())) {
                                                    getSalaryStatusData(self.currentYearMonth2(), self.SalarySolutionId());
                                                }
                                            }
                                            else {
                                                app.message(response.data);
                                            }
                                            app.loading(false);
                                        },
                                        //执行错误
                                        function (e) {
                                            app.message(e);
                                        }
                                    );
                                    thisSelf.closing();
                                },
                                cancel: function () {
                                    var thisSelf = this;
                                    thisSelf.closing();
                                    app.loading(false);
                                }
                            }
                        };
                        Common.message.ShowCustomer(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审核进度
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.SalaryStatus.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/Salary/GetRecords", self.SalaryStatus.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };

            }
            {
                //薪资方案列表列选中事件
                self.SalarySolutionItemClick = function (value1, value2) {
                    var item = self.SalarySolutionListGridView.selectedRow;
                    if (Common.Utilities.isEmpty(self.currentYearMonth2())) {
                        toastr.error("请选择薪酬月份");
                        return false;
                    }
                    var Conditions = [];
                    Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: value1.DocEntry(), Relationship: "AND" });
                    Conditions.push({ FieldName: "Year", Operation: "EQUAL", ConditionValue: self.currentYearMonth2().toString().split('-')[0], Relationship: "AND" });
                    Conditions.push({ FieldName: "Month", Operation: "EQUAL", ConditionValue: self.currentYearMonth2().toString().split('-')[1], Relationship: "AND" });
                    Conditions.push({ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                    self.SearchSalaryStatusList(Conditions);
                };
                //薪资生成查询按钮
                self.SearchSalaryStatusList = function (conditions) {
                    if (conditions.length <= 0) {
                        return false;
                    }
                    self.SalaryStatus.Approve("");
                    self.SalaryStatus.ApproveStatus("");
                    self.SalaryStatus.Closed("");
                    self.SalaryStatus.Canceled("");
                    self.SalaryStatus.DocStatus("");
                    self.SalaryStatus.Year("");
                    self.SalaryStatus.Month("");
                    self.SalaryStatus.SolutionId("");
                    self.currentSolutionId("");
                    self.SalaryStatusListGridView.dataLoading({
                        url: "api/Salary/GetRecords",
                        model: myModel.SalaryStatus,
                        models: self.SalaryStatusList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (param1, param2) {
                            }
                        }
                    });
                };
                //TabClick
                self.tabClickEvent = function (obj, value) {
                    self.TabActivitedFlag(obj);
                    if (obj === 3 || obj === '3') {
                        //
                    }
                };


            }
            //选择报销计数字段
            {
                self.selectFieldsEventA = function () {
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        toastr.error("请选择计薪日期");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                        toastr.error("请选择计薪方案");
                        return false;
                    }
                    /*var cri = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[0], Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[1], Relationship: "AND" },
                                { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.currentSolutionId(), Relationship: "AND" }
                            ]
                        }
                    };
                    var response = Common.Utilities.ajaxAsync("api/Salary/GetRecords", cri);
                    if (response.RecordCount > 0) {
                        if (!Common.Utilities.isEmpty(response.data[0].SalaryRequestDocEntry)) {
                            //打开、查询
                            self.OpenRequestEvent(response.data[0].SalaryRequestDocEntry);
                        } else {
                            self.selectFieldsEvent("A", null);
                        }
                    }
                    else {
                        toastr.error("数据查询失败，请联系管理员");
                        return false;
                    }*/
                    self.selectFieldsEvent("A", null);
                };
                self.selectFieldsEventP = function () {
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        toastr.error("请选择计薪日期");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                        toastr.error("请选择计薪方案");
                        return false;
                    }
                    /*var cri = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[0], Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[1], Relationship: "AND" },
                                { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.currentSolutionId(), Relationship: "AND" }
                            ]
                        }
                    };
                    var response = Common.Utilities.ajaxAsync("api/Salary/GetRecords", cri);
                    if (response.RecordCount > 0) {
                        if (!Common.Utilities.isEmpty(response.data[0].PersonalRequestDocEntry)) {
                            //打开、查询
                            self.OpenRequestEvent(response.data[0].PersonalRequestDocEntry);
                        } else {
                            self.selectFieldsEvent("P", null);
                        }
                    }
                    else {
                        toastr.error("数据查询失败，请联系管理员");
                        return false;
                    }*/
                    self.selectFieldsEvent("P", null);
                };
                self.selectFieldsEventC = function () {
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        toastr.error("请选择计薪日期");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                        toastr.error("请选择计薪方案");
                        return false;
                    }
                    /*var cri = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[0], Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[1], Relationship: "AND" },
                                { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.currentSolutionId(), Relationship: "AND" }
                            ]
                        }
                    };
                    var response = Common.Utilities.ajaxAsync("api/Salary/GetRecords", cri);
                    if (response.RecordCount > 0) {
                        if (!Common.Utilities.isEmpty(response.data[0].AccumulationRequestDocEntry)) {
                            //打开、查询
                            self.OpenRequestEvent(response.data[0].AccumulationRequestDocEntry);
                        } else {
                            self.selectFieldsEvent("C", null);
                        }
                    }
                    else {
                        toastr.error("数据查询失败，请联系管理员");
                        return false;
                    }*/
                    self.selectFieldsEvent("C", null);
                };
                self.selectFieldsEventO = function () {
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        toastr.error("请选择计薪日期");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                        toastr.error("请选择计薪方案");
                        return false;
                    }
                    /*var cri = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[0], Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: self.currentYearMonth().toString().split('-')[1], Relationship: "AND" },
                                { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.currentSolutionId(), Relationship: "AND" }
                            ]
                        }
                    };
                    var response = Common.Utilities.ajaxAsync("api/Salary/GetRecords", cri);
                    if (response.RecordCount > 0) {
                        if (!Common.Utilities.isEmpty(response.data[0].SocialRequestDocEntry)) {
                            //打开，查询
                            self.OpenRequestEvent(response.data[0].SocialRequestDocEntry);
                        } else {
                            self.selectFieldsEvent("O", null);
                        }
                    }
                    else {
                        toastr.error("数据查询失败，请联系管理员");
                        return false;
                    }*/
                    self.selectFieldsEvent("O", null);
                };

                self.OpenRequestEvent = function (_DocEntry) {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: 'ReimbursementRequest',
                        BusinessObjectType: requirejs('ReimbursementRequestViewModel'),
                        html: 'Views/ReimbursementRequest/ReimbursementRequest.html',
                        Models: ko.observableArray([]),
                        baseObject: { DocEntry: ko.observable(_DocEntry) },
                        baseFrom: "SalaryList",
                        callback: function (DocEntry) {
                            self.SaveSalaryStatusEntity.SolutionId(self.currentSolutionId());
                            self.SaveSalaryStatusEntity.Year(self.currentYearMonth().toString().split('-')[0]);
                            self.SaveSalaryStatusEntity.Month(self.currentYearMonth().toString().split('-')[1]);
                            if (obj === 'A') {
                                self.SaveSalaryStatusEntity.SalaryRequestDocEntry(DocEntry);
                            }
                            if (obj === 'P') {
                                self.SaveSalaryStatusEntity.PersonalRequestDocEntry(DocEntry);
                            }
                            if (obj === 'C') {
                                self.SaveSalaryStatusEntity.AccumulationRequestDocEntry(DocEntry);
                            }
                            if (obj === 'O') {
                                self.SaveSalaryStatusEntity.SocialRequestDocEntry(DocEntry);
                            }
                            //Common.Utilities.ajax("api/Salary/SaveRequestDocEntry", ko.toJSON(self.SaveSalaryStatusEntity),
                            //    //执行成功
                            //    function (response) {
                            //        if (response.RecordCount >= 1) {
                            //            toastr.success("回写成功");
                            //        }
                            //        else {
                            //            toastr.error(response.data);
                            //        }
                            //    },
                            //    //执行错误
                            //    function (e) {
                            //        toastr.error(e);
                            //    }
                            //);
                        }
                    };
                    Common.Utilities.show(args);
                };
                //选择记账字段
                self.selectFieldsEvent = function (obj, conditions, SolutionId) {
                    try {
                        if (Common.Utilities.isEmpty(SolutionId)) {
                            SolutionId = self.currentSolutionId();
                        }
                        var conds = [
                            { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: SolutionId, Relationship: "AND" },
                            { FieldName: "IsRequest", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                        /*获取表格表头-开始*/
                        /*var tds = $("#" + self.modelId + "Form").find(".MagicBox-GridView").find("thead > tr:first > th");
                        for (var i = 0; i < tds.length; i++) {
                            var description = $("#" + self.modelId + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ")").text().trim();
                            if (description === "#" || description === '') continue;
                            conds.push({ FieldName: description });
                        }*/
                        /*获取表格表头-结束*/
                        var args = {
                            url: "api/SalaryItem/GetRecords",//"api/Salary/GetTablesFields",
                            isSingle: true,
                            title: "请选择报销计数字段",
                            searchField: "FieldName",
                            primaryKey: "FieldName",
                            init: {
                                fields: [
                                    { name: "FieldCode", description: "项目代码", width: 120 },
                                    { name: "FieldName", description: "项目名称", width: 120 },
                                    /*{ name: "CostTypeCode", description: "费用类型编码", width: 120 },
                                    { name: "CostTypeName", description: "费用类型名称", width: 120 },
                                    { name: "ReimbursementTypeCode", description: "费用名称编码", width: 120 },
                                    { name: "ReimbursementTypeName", description: "费用名称", width: 120 }*/
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.FieldName = ko.observable(entity.FieldName);
                                myself.FieldCode = ko.observable(entity.FieldCode);
                                myself.CostTypeCode = ko.observable(entity.CostTypeCode);
                                myself.CostTypeName = ko.observable(entity.CostTypeName);
                                myself.IsRemarkDetail = ko.observable(entity.IsRemarkDetail);
                                myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                /*打开普通报销-开始*/
                                //打开原始单据
                                var AimArrData = []; var AimArrData1 = []; var RemarksText = ""; var RemarksText1 = "";
                                self.results().forEach(function (item, index) {
                                    //if (index < self.results().length && !item["IsSumLine"]) {
                                    if (item["私人记账"] === "否") {
                                        var newItem = {};
                                        ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                            newItem[_item.FieldName] = item[_item.FieldName];
                                        });
                                        var AimTotal = 0;
                                        RemarksText = "";
                                        for (var _item in newItem) {
                                            AimTotal += parseFloat(newItem[_item]);
                                            RemarksText += _item + ',';
                                        }
                                        if (AimTotal > 0) {
                                            var _newItem = {};
                                            _newItem["工号"] = item["工号"];
                                            _newItem["员工"] = item["员工"];
                                            _newItem["部门"] = item["部门"];
                                            _newItem["部门名称"] = item["部门名称"];
                                            _newItem["记账公司"] = item["记账公司"];
                                            _newItem["公司"] = item["公司"];
                                            _newItem["记账人"] = item["记账人"];
                                            _newItem["CostTypeCode"] = Common.Utilities.isEmpty(selectedData.CostTypeCode) ? "" : selectedData.CostTypeCode;
                                            _newItem["CostTypeName"] = Common.Utilities.isEmpty(selectedData.CostTypeName) ? "" : selectedData.CostTypeName;
                                            _newItem["ReimbursementTypeCode"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeCode) ? "" : selectedData.ReimbursementTypeCode;
                                            _newItem["ReimbursementTypeName"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeName) ? "" : selectedData.ReimbursementTypeName;
                                            _newItem["Data"] = newItem;
                                            AimArrData.push(_newItem);
                                        }
                                    }
                                    if (item["私人记账"] === "是") {
                                        newItem = {};
                                        ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                            newItem[_item.FieldName] = item[_item.FieldName];
                                        });
                                        var AimTotal1 = 0;
                                        RemarksText1 = "";
                                        for (var _item1 in newItem) {
                                            AimTotal1 += parseFloat(newItem[_item1]);
                                            RemarksText1 += _item1 + ',';
                                        }
                                        if (AimTotal1 > 0) {
                                            _newItem = {};
                                            _newItem["工号"] = item["工号"];
                                            _newItem["员工"] = item["员工"];
                                            _newItem["部门"] = item["部门"];
                                            _newItem["部门名称"] = item["部门名称"];
                                            _newItem["记账公司"] = item["记账公司"];
                                            _newItem["公司"] = item["公司"];
                                            _newItem["记账人"] = item["记账人"];
                                            _newItem["CostTypeCode"] = Common.Utilities.isEmpty(selectedData.CostTypeCode) ? "" : selectedData.CostTypeCode;
                                            _newItem["CostTypeName"] = Common.Utilities.isEmpty(selectedData.CostTypeName) ? "" : selectedData.CostTypeName;
                                            _newItem["ReimbursementTypeCode"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeCode) ? "" : selectedData.ReimbursementTypeCode;
                                            _newItem["ReimbursementTypeName"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeName) ? "" : selectedData.ReimbursementTypeName;
                                            _newItem["Data"] = newItem;
                                            AimArrData1.push(_newItem);
                                        }
                                    }
                                    //}
                                });
                                if (AimArrData.length <= 0 && AimArrData1.length <= 0) {
                                    toastr.error("没有可分摊数据");
                                    return false;
                                }

                                //加载报销类型数据
                                var criCT = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                            //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" }
                                        ]
                                    }
                                };
                                /*if (obj === 'A') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" });
                                }
                                if (obj === 'P') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "P", Relationship: "AND" });
                                }
                                if (obj === 'C') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" });
                                }
                                if (obj === 'O') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" });
                                }
                                var responseCostType = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criCT);
                                if (responseCostType.RecordCount <= 0) {
                                    toastr.error("无可用报销类型");
                                    return false;
                                }*/
                                var CTCode = "";//responseCostType.data[0].Code;
                                var CTName = "";//responseCostType.data[0].Name;
                                //加载报销明细-费用类型
                                var criRT = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                            //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" }
                                        ]
                                    }
                                };
                                var Type = "";//区分是【薪资】还是【社保或公积金】
                                if (obj === 'A') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" });
                                    Type = "Salary";
                                }
                                if (obj === 'P') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "P", Relationship: "AND" });
                                    Type = "Salary";
                                }
                                if (obj === 'C') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" });
                                    Type = "Insure";
                                }
                                if (obj === 'O') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" });
                                    Type = "Insure";
                                }
                                /*var responseReimbursementType = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criRT);
                                if (responseReimbursementType.RecordCount <= 0) {
                                    toastr.error("无可用费用类型");
                                    return false;
                                }*/
                                var RTCode = "";//responseReimbursementType.data[0].ReimbursementTypeCode;
                                var RTName = "";//responseReimbursementType.data[0].ReimbursementTypeName;

                                RemarksText = "【" + self.currentYearMonth() + "】" + RemarksText.toString().substr(0, RemarksText.length - 1) + "分摊报销";
                                RemarksText1 = "【" + self.currentYearMonth() + "】" + RemarksText.toString().substr(0, RemarksText.length - 1) + "分摊报销";
                                try {
                                    app.loading(true);
                                    self.selectInvCompany(obj, AimArrData, AimArrData1, RemarksText, RemarksText1, CTCode, CTName, RTCode, RTName, Type, selectedData.IsRemarkDetail, selectedData.FieldCode);
                                    return false;

                                } catch (e) {
                                    app.message(e);
                                }
                                /*打开普通报销-结束*/
                            },
                            noSelectedValueCallBack: function () {

                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };
                //选择记账字段（新2.0）
                self.selectFieldsEventNew = function (obj, conditions, SolutionId) {
                    try {
                        if (Common.Utilities.isEmpty(SolutionId)) {
                            SolutionId = self.currentSolutionId();
                        }
                        var conds = [
                            { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: SolutionId, Relationship: "AND" },
                            { FieldName: "IsRequest", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                        /*获取表格表头-结束*/
                        var args = {
                            url: "api/SalaryItem/GetRecords",
                            isSingle: true,
                            title: "请选择报销计数字段",
                            searchField: "FieldName",
                            primaryKey: "FieldName",
                            init: {
                                fields: [
                                    { name: "FieldCode", description: "项目代码", width: 120 },
                                    { name: "FieldName", description: "项目名称", width: 120 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.FieldName = ko.observable(entity.FieldName);
                                myself.FieldCode = ko.observable(entity.FieldCode);
                                myself.CostTypeCode = ko.observable(entity.CostTypeCode);
                                myself.CostTypeName = ko.observable(entity.CostTypeName);
                                myself.IsRemarkDetail = ko.observable(entity.IsRemarkDetail);
                                myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                /*打开普通报销-开始*/
                                //打开原始单据
                                var AimArrData = []; var AimArrData1 = []; var RemarksText = ""; var RemarksText1 = ""; var spliceID = "";

                                //self.results().forEach(function (item, index) {
                                var ids = $("#" + self.modelId + "-jgridTableBody").jqGrid("getGridParam", "selarrrow");
                                //遍历访问这个集合
                                //没有选择全部人员
                                if (ids.length === 0) {
                                    self.results().forEach(function (item, index) {
                                        spliceID += "," + item["工号"];

                                        if (item["私人记账"] === "否") {
                                            var newItem = {};
                                            ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                                newItem[_item.FieldName] = item[_item.FieldName];
                                            });
                                            var AimTotal = 0;
                                            RemarksText = "";
                                            for (var _item in newItem) {
                                                AimTotal += parseFloat(newItem[_item]);
                                                //RemarksText += _item + ',';
                                            }
                                            if (AimTotal > 0) {
                                                var _newItem = {};
                                                _newItem["工号"] = item["工号"];
                                                _newItem["员工"] = item["员工"];
                                                _newItem["部门"] = item["部门"];
                                                _newItem["部门名称"] = item["部门名称"];
                                                _newItem["记账公司"] = item["记账公司"];
                                                _newItem["公司"] = item["公司"];
                                                _newItem["记账人"] = item["记账人"];
                                                _newItem["CostTypeCode"] = Common.Utilities.isEmpty(selectedData.CostTypeCode) ? "" : selectedData.CostTypeCode;
                                                _newItem["CostTypeName"] = Common.Utilities.isEmpty(selectedData.CostTypeName) ? "" : selectedData.CostTypeName;
                                                _newItem["ReimbursementTypeCode"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeCode) ? "" : selectedData.ReimbursementTypeCode;
                                                _newItem["ReimbursementTypeName"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeName) ? "" : selectedData.ReimbursementTypeName;
                                                _newItem["Data"] = newItem;
                                                AimArrData.push(_newItem);
                                            }
                                        }
                                        if (item["私人记账"] === "是") {
                                            newItem = {};
                                            ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                                newItem[_item.FieldName] = item[_item.FieldName];
                                            });
                                            var AimTotal1 = 0;
                                            RemarksText1 = "";
                                            for (var _item1 in newItem) {
                                                AimTotal1 += parseFloat(newItem[_item1]);
                                                //RemarksText1 += _item1 + ',';
                                            }
                                            if (AimTotal1 > 0) {
                                                _newItem = {};
                                                _newItem["工号"] = item["工号"];
                                                _newItem["员工"] = item["员工"];
                                                _newItem["部门"] = item["部门"];
                                                _newItem["部门名称"] = item["部门名称"];
                                                _newItem["记账公司"] = item["记账公司"];
                                                _newItem["公司"] = item["公司"];
                                                _newItem["记账人"] = item["记账人"];
                                                _newItem["CostTypeCode"] = Common.Utilities.isEmpty(selectedData.CostTypeCode) ? "" : selectedData.CostTypeCode;
                                                _newItem["CostTypeName"] = Common.Utilities.isEmpty(selectedData.CostTypeName) ? "" : selectedData.CostTypeName;
                                                _newItem["ReimbursementTypeCode"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeCode) ? "" : selectedData.ReimbursementTypeCode;
                                                _newItem["ReimbursementTypeName"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeName) ? "" : selectedData.ReimbursementTypeName;
                                                _newItem["Data"] = newItem;
                                                AimArrData1.push(_newItem);
                                            }
                                        }
                                    });
                                } else {
                                    $(ids).each(function (index, id) {
                                        var item = $("#" + self.modelId + "-jgridTableBody").jqGrid('getRowData', id);
                                        spliceID += "," + item["工号"];

                                        if (item["私人记账"] === "否") {
                                            var newItem = {};
                                            ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                                newItem[_item.FieldName] = item[_item.FieldName];
                                            });
                                            var AimTotal = 0;
                                            RemarksText = "";
                                            for (var _item in newItem) {
                                                AimTotal += parseFloat(newItem[_item]);
                                                //RemarksText += _item + ',';
                                            }
                                            if (AimTotal > 0) {
                                                var _newItem = {};
                                                _newItem["工号"] = item["工号"];
                                                _newItem["员工"] = item["员工"];
                                                _newItem["部门"] = item["部门"];
                                                _newItem["部门名称"] = item["部门名称"];
                                                _newItem["记账公司"] = item["记账公司"];
                                                _newItem["公司"] = item["公司"];
                                                _newItem["记账人"] = item["记账人"];
                                                _newItem["CostTypeCode"] = Common.Utilities.isEmpty(selectedData.CostTypeCode) ? "" : selectedData.CostTypeCode;
                                                _newItem["CostTypeName"] = Common.Utilities.isEmpty(selectedData.CostTypeName) ? "" : selectedData.CostTypeName;
                                                _newItem["ReimbursementTypeCode"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeCode) ? "" : selectedData.ReimbursementTypeCode;
                                                _newItem["ReimbursementTypeName"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeName) ? "" : selectedData.ReimbursementTypeName;
                                                _newItem["Data"] = newItem;
                                                AimArrData.push(_newItem);
                                            }
                                        }
                                        if (item["私人记账"] === "是") {
                                            newItem = {};
                                            ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                                newItem[_item.FieldName] = item[_item.FieldName];
                                            });
                                            var AimTotal1 = 0;
                                            RemarksText1 = "";
                                            for (var _item1 in newItem) {
                                                AimTotal1 += parseFloat(newItem[_item1]);
                                                //RemarksText1 += _item1 + ',';
                                            }
                                            if (AimTotal1 > 0) {
                                                _newItem = {};
                                                _newItem["工号"] = item["工号"];
                                                _newItem["员工"] = item["员工"];
                                                _newItem["部门"] = item["部门"];
                                                _newItem["部门名称"] = item["部门名称"];
                                                _newItem["记账公司"] = item["记账公司"];
                                                _newItem["公司"] = item["公司"];
                                                _newItem["记账人"] = item["记账人"];
                                                _newItem["CostTypeCode"] = Common.Utilities.isEmpty(selectedData.CostTypeCode) ? "" : selectedData.CostTypeCode;
                                                _newItem["CostTypeName"] = Common.Utilities.isEmpty(selectedData.CostTypeName) ? "" : selectedData.CostTypeName;
                                                _newItem["ReimbursementTypeCode"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeCode) ? "" : selectedData.ReimbursementTypeCode;
                                                _newItem["ReimbursementTypeName"] = Common.Utilities.isEmpty(selectedData.ReimbursementTypeName) ? "" : selectedData.ReimbursementTypeName;
                                                _newItem["Data"] = newItem;
                                                AimArrData1.push(_newItem);
                                            }
                                        }
                                        //}

                                    });
                                }
                                if (AimArrData.length <= 0 && AimArrData1.length <= 0) {
                                    self.results().forEach(function (item, index) {
                                        toastr.error("没有可分摊数据");
                                        return false;
                                    });
                                }

                                //加载报销类型数据
                                var criCT = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                        ]
                                    }
                                };
                                var CTCode = "";
                                var CTName = "";
                                //加载报销明细-费用类型
                                var criRT = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                        ]
                                    }
                                };
                                var Type = "";//区分是【薪资】还是【社保或公积金】
                                var FYType = "";
                                if (obj === 'A' || obj === 'P') {
                                    Type = "Salary";
                                }
                                if (obj === 'C' || obj === 'O') {
                                    Type = "Insure";
                                }
                                var RTCode = "";
                                var RTName = "";
                                if (selectedData.FieldCode === 'BI') {
                                    FYType = "个税费用";
                                } else if (selectedData.FieldCode === 'BL') {
                                    FYType = "薪资费用";
                                } else if (selectedData.FieldCode === 'Q') {
                                    FYType = "企业社保费用";
                                } else if (selectedData.FieldCode === 'R') {
                                    FYType = "个人社保费用";
                                } else if (selectedData.FieldCode === 'O') {
                                    FYType = "企业公积金";
                                } else if (selectedData.FieldCode === 'P') {
                                    FYType = "个人公积金";
                                } else if (selectedData.FieldCode === 'D') {
                                    FYType = "企业养老保险";
                                } else if (selectedData.FieldCode === 'E') {
                                    FYType = "个人养老保险";
                                } else if (selectedData.FieldCode === 'F') {
                                    FYType = "企业失业保险";
                                } else if (selectedData.FieldCode === 'G') {
                                    FYType = "个人失业保险";
                                } else if (selectedData.FieldCode === 'I') {
                                    FYType = "企业工伤保险";
                                } else if (selectedData.FieldCode === 'L') {
                                    FYType = "企业医疗保险";
                                } else if (selectedData.FieldCode === 'M') {
                                    FYType = "个人医疗保险";
                                }

                                RemarksText = "【" + self.currentYearMonth() + FYType + "】";//+ RemarksText.toString().substr(0, RemarksText.length - 1) + "分摊报销";
                                RemarksText1 = "【" + self.currentYearMonth() + FYType + "】";// + RemarksText.toString().substr(0, RemarksText.length - 1) + "分摊报销";
                                try {
                                    app.loading(true);
                                    self.selectInvCompanyNew(obj, AimArrData, AimArrData1, RemarksText, RemarksText1, CTCode, CTName, RTCode, RTName, Type, selectedData.IsRemarkDetail, selectedData.FieldCode, spliceID);
                                    return false;

                                } catch (e) {
                                    app.message(e);
                                }
                                /*打开普通报销-结束*/
                            },
                            noSelectedValueCallBack: function () {

                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };
                //选择记账公司
                self.selectInvCompany = function (obj, AimArrData, AimArrData1, RemarksText, RemarksText1, CTCode, CTName, RTCode, RTName, Type, IsRemarkDetail, FieldCode) {
                    try {
                        /*筛选记账公司*/
                        var arrInvCompanys = Common.Utilities.GroupArr(self.results(), "记账公司");
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                        ];
                        ko.utils.arrayForEach(arrInvCompanys, function (item, index) {
                            if (arrInvCompanys.length === 1) {
                                conds.push({ FieldName: "ACCode", Operation: "EQUAL", ConditionValue: item, Relationship: "AND" });
                            }
                            if (arrInvCompanys.length === 2) {
                                if (index === 0) {
                                    conds.push({ FieldName: "ACCode", Operation: "EQUAL", ConditionValue: item, Relationship: "OR", BracketOpenNum: 1 });
                                }
                                if (index === 1) {
                                    conds.push({ FieldName: "ACCode", Operation: "EQUAL", ConditionValue: item, Relationship: "OR", BracketCloseNum: 1 });
                                }
                            }
                            if (arrInvCompanys.length > 2) {
                                if (index === 0) {
                                    conds.push({ FieldName: "ACCode", Operation: "EQUAL", ConditionValue: item, Relationship: "OR", BracketOpenNum: 1 });
                                }
                                if (index === arrInvCompanys.length - 1) {
                                    conds.push({ FieldName: "ACCode", Operation: "EQUAL", ConditionValue: item, Relationship: "OR", BracketCloseNum: 1 });
                                }
                                else {
                                    conds.push({ FieldName: "ACCode", Operation: "EQUAL", ConditionValue: item, Relationship: "OR" });
                                }
                            }

                        });
                        var args = {
                            url: "api/AccountingCompany/GetRecords",
                            isSingle: false,
                            title: "请选择记账公司",
                            searchField: "记账公司名称",
                            primaryKey: "ACName",
                            init: {
                                fields: [
                                    { name: "ShortName", description: "简称", width: 100 },
                                    { name: "ACName", description: "记账公司名称", width: 250 },
                                    { name: "FSType", description: "财务系统", width: 100 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.ACCode = ko.observable(entity.ACCode);
                                myself.ACName = ko.observable(entity.ACName);
                                myself.ShortName = ko.observable(entity.ShortName);
                                myself.FSType = ko.observable(entity.FSType);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                if (selectedData.length > 0) {
                                    var RequestRemark = ""; var Arr = [];
                                    ko.utils.arrayForEach(selectedData, function (item, index) {
                                        RequestRemark = "";
                                        RequestRemark = '【' + item.ACName + '】,' + RemarksText;
                                        Arr = [];
                                        if (AimArrData.length >= 1) {
                                            ko.utils.arrayForEach(AimArrData, function (_item, _index) {
                                                if (item.ACCode === _item["记账公司"]) {
                                                    Arr.push(_item);
                                                }
                                            });
                                            /*有数据才报销*/
                                            if (Arr.length >= 1) {
                                                /*拆分备注明细*/
                                                var detailRemark = "";
                                                if (IsRemarkDetail === "Yes") {
                                                    var retRD = Common.Utilities.ajaxAsync("api/Salary/GetRemarkDetail", { SolutionId: self.currentSolutionId(), Year: self.currentYearMonth().toString().split('-')[0], Month: self.currentYearMonth().toString().split('-')[1], CompanyId: app.user.company(), InvCompanyId: Arr[0]["记账公司"], FieldCode: FieldCode, spliceID: spliceID });
                                                    if (retRD.RecordCount > 0) {
                                                        detailRemark = retRD.data.NormalRemark;
                                                    }
                                                }

                                                /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-开始*/
                                                var criteria = {
                                                    type: "Search",
                                                    Parameter: {
                                                        Conditions: [
                                                            { FieldName: "InvDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth(), Relationship: "AND" },
                                                            { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: Arr[0]["CostTypeCode"], Relationship: "AND" },
                                                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: Arr[0]["记账公司"], Relationship: "AND" },
                                                            { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                            { FieldName: "ReimbursementType", Operation: "EQUAL", ConditionValue: "Share", Relationship: "AND" }
                                                        ]
                                                    }
                                                };
                                                var searchRequest = Common.Utilities.ajaxAsync("api/ReimbursementRequest/GetRecords", criteria);
                                                if (searchRequest.RecordCount <= 0) {
                                                    self.OpenRequestForm(obj, Arr, RequestRemark, detailRemark, CTCode, CTName, RTCode, RTName, Type, item.ACCode, item.ACName, IsRemarkDetail, "Common", null);
                                                } else {
                                                    toastr.error(self.currentYearMonth() + "," + Arr[0]["公司"] + "," + Arr[0]["CostTypeName"] + "已添加报销单");
                                                }
                                                /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-结束*/

                                            }
                                        }
                                        Arr = [];
                                        if (AimArrData1.length >= 1) {
                                            ko.utils.arrayForEach(AimArrData1, function (_item, _index) {
                                                if (item.ACCode === _item["记账公司"]) {
                                                    Arr.push(_item);
                                                }
                                            });
                                            /*有数据才报销*/
                                            if (Arr.length >= 1) {
                                                /*拆分备注明细*/
                                                detailRemark = "";
                                                if (IsRemarkDetail === "Yes") {
                                                    var retRD1 = Common.Utilities.ajaxAsync("api/Salary/GetRemarkDetail", { SolutionId: self.currentSolutionId(), Year: self.currentYearMonth().toString().split('-')[0], Month: self.currentYearMonth().toString().split('-')[1], CompanyId: app.user.company(), InvCompanyId: Arr[0]["记账公司"], FieldCode: FieldCode, spliceID: spliceID });
                                                    if (retRD1.RecordCount > 0) {
                                                        detailRemark = retRD1.data.PrivateRemark;
                                                    }
                                                }
                                                /*区分不同挂账人*/
                                                var EmployeeId = "";
                                                ko.utils.arrayForEach(Arr, function (item, index) {
                                                    EmployeeId += item["工号"] + ",";
                                                });
                                                EmployeeId = EmployeeId.substr(0, EmployeeId.length - 1);
                                                var BelongToUsers = Common.Utilities.ajaxAsync("api/Salary/GetBelongToUserGroupArr", { Userids: EmployeeId });
                                                if (BelongToUsers.RecordCount > 0) {
                                                    if (BelongToUsers.data.length === 1) {
                                                        //有挂账人采取报销

                                                        /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-开始*/
                                                        var criteria1 = {
                                                            type: "Search",
                                                            Parameter: {
                                                                Conditions: [
                                                                    { FieldName: "InvDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth(), Relationship: "AND" },
                                                                    { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: Arr[0]["CostTypeCode"], Relationship: "AND" },
                                                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: Arr[0]["记账公司"], Relationship: "AND" },
                                                                    { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                                    { FieldName: "EmployeePersonId", Operation: "EQUAL", ConditionValue: BelongToUsers.data[0].EmployeeId, Relationship: "AND" },
                                                                    { FieldName: "ReimbursementType", Operation: "EQUAL", ConditionValue: "Person", Relationship: "AND" }
                                                                ]
                                                            }
                                                        };
                                                        var searchRequest1 = Common.Utilities.ajaxAsync("api/ReimbursementRequest/GetRecords", criteria1);
                                                        if (searchRequest1.RecordCount <= 0) {
                                                            self.OpenRequestForm(obj, Arr, RequestRemark + "【私人记账】", detailRemark, CTCode, CTName, RTCode, RTName, Type, item.ACCode, item.ACName, IsRemarkDetail, "Private", BelongToUsers.data[0]);
                                                        } else {
                                                            toastr.error("【私人记账】" + self.currentYearMonth() + "," + Arr[0]["公司"] + "," + Arr[0]["CostTypeName"] + ",挂账人【" + BelongToUsers.data[0].EmployeeName + "】已添加报销单");
                                                        }
                                                        /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-结束*/
                                                    }
                                                    //不同挂账人分开报销
                                                    if (BelongToUsers.data.length > 1) {
                                                        ko.utils.arrayForEach(BelongToUsers.data, function (itm, idx) {
                                                            var SameBelongUser = [];
                                                            ko.utils.arrayForEach(Arr, function (_itm, _idx) {
                                                                if (itm.EmployeeId === _itm["记账人"]) {
                                                                    SameBelongUser.push(_itm);
                                                                }
                                                            });

                                                            /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-开始*/
                                                            var criteria1 = {
                                                                type: "Search",
                                                                Parameter: {
                                                                    Conditions: [
                                                                        { FieldName: "InvDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth(), Relationship: "AND" },
                                                                        { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: Arr[0]["CostTypeCode"], Relationship: "AND" },
                                                                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: Arr[0]["记账公司"], Relationship: "AND" },
                                                                        { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                                        { FieldName: "EmployeePersonId", Operation: "EQUAL", ConditionValue: itm.EmployeeId, Relationship: "AND" },
                                                                        { FieldName: "ReimbursementType", Operation: "EQUAL", ConditionValue: "Person", Relationship: "AND" }
                                                                    ]
                                                                }
                                                            };
                                                            var searchRequest1 = Common.Utilities.ajaxAsync("api/ReimbursementRequest/GetRecords", criteria1);
                                                            if (searchRequest1.RecordCount <= 0) {
                                                                self.OpenRequestForm(obj, SameBelongUser, RequestRemark + "【私人记账】", detailRemark, CTCode, CTName, RTCode, RTName, Type, item.ACCode, item.ACName, IsRemarkDetail, "Private", itm);
                                                            } else {
                                                                toastr.error("【私人记账】" + self.currentYearMonth() + "," + Arr[0]["公司"] + "," + Arr[0]["CostTypeName"] + ",挂账人【" + itm.EmployeeName + "】已添加报销单");
                                                            }
                                                            /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-结束*/
                                                        });
                                                    }
                                                }
                                            }
                                        }
                                    });
                                }
                            },
                            noSelectedValueCallBack: function () {
                                //obj.InvCompanyId(null);
                                //obj.InvCompanyName(null);
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //跳过选择记账公司(2.0)
                self.selectInvCompanyNew = function (obj, AimArrData, AimArrData1, RemarksText, RemarksText1, CTCode, CTName, RTCode, RTName, Type, IsRemarkDetail, FieldCode, spliceID) {
                    try {
                        var RequestRemark = ""; var Arr = [];
                        RequestRemark = "";
                        RequestRemark = RemarksText;
                        Arr = [];
                        if (AimArrData.length >= 1) {
                            ko.utils.arrayForEach(AimArrData, function (_item, _index) {
                                if (self.currentInvCompanyId() === _item["记账公司"]) {
                                    Arr.push(_item);
                                }
                            });
                            /*有数据才报销*/
                            if (Arr.length >= 1) {
                                /*拆分备注明细*/
                                var detailRemark = "";
                                if (IsRemarkDetail === "Yes") {
                                    var retRD = Common.Utilities.ajaxAsync("api/Salary/GetRemarkDetail", { SolutionId: "", Year: self.currentYearMonth().toString().split('-')[0], Month: self.currentYearMonth().toString().split('-')[1], CompanyId: app.user.company(), InvCompanyId: self.currentInvCompanyId(), FieldCode: FieldCode, SalaryType: self.currentSalaryType(), spliceID: spliceID });
                                    if (retRD.RecordCount > 0) {
                                        detailRemark = retRD.data.NormalRemark;
                                    }
                                }

                                /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-开始*/
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "InvDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth(), Relationship: "AND" },
                                            { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: Arr[0]["CostTypeCode"], Relationship: "AND" },
                                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: Arr[0]["记账公司"], Relationship: "AND" },
                                            { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "ReimbursementType", Operation: "EQUAL", ConditionValue: "Share", Relationship: "AND" }
                                        ]
                                    }
                                };
                                var searchRequest = Common.Utilities.ajaxAsync("api/ReimbursementRequest/GetRecords", criteria);
                                if (searchRequest.RecordCount <= 0) {
                                    self.OpenRequestForm(obj, Arr, RequestRemark, detailRemark, CTCode, CTName, RTCode, RTName, Type, self.currentInvCompanyId(), self.currentInvCompanyName(), IsRemarkDetail, "Common", null);
                                } else {
                                    toastr.error(self.currentYearMonth() + "," + Arr[0]["公司"] + "," + Arr[0]["CostTypeName"] + "已添加报销单");
                                }
                                /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-结束*/

                            }
                        }
                        Arr = [];
                        if (AimArrData1.length >= 1) {
                            ko.utils.arrayForEach(AimArrData1, function (_item, _index) {
                                if (self.currentInvCompanyId() === _item["记账公司"]) {
                                    Arr.push(_item);
                                }
                            });
                            /*有数据才报销*/
                            if (Arr.length >= 1) {
                                /*拆分备注明细*/
                                detailRemark = "";
                                if (IsRemarkDetail === "Yes") {
                                    var retRD1 = Common.Utilities.ajaxAsync("api/Salary/GetRemarkDetail", { SolutionId: "", Year: self.currentYearMonth().toString().split('-')[0], Month: self.currentYearMonth().toString().split('-')[1], CompanyId: app.user.company(), InvCompanyId: self.currentInvCompanyId(), FieldCode: FieldCode, SalaryType: self.currentSalaryType(), spliceID: spliceID });
                                    if (retRD1.RecordCount > 0) {
                                        detailRemark = retRD1.data.PrivateRemark;
                                    }
                                }
                                /*区分不同挂账人*/
                                var EmployeeId = "";
                                ko.utils.arrayForEach(Arr, function (item, index) {
                                    EmployeeId += item["工号"] + ",";
                                });
                                EmployeeId = EmployeeId.substr(0, EmployeeId.length - 1);
                                var BelongToUsers = Common.Utilities.ajaxAsync("api/Salary/GetBelongToUserGroupArr", { Userids: EmployeeId });
                                if (BelongToUsers.RecordCount > 0) {
                                    if (BelongToUsers.data.length === 1) {
                                        //有挂账人采取报销

                                        /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-开始*/
                                        var criteria1 = {
                                            type: "Search",
                                            Parameter: {
                                                Conditions: [
                                                    { FieldName: "InvDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth(), Relationship: "AND" },
                                                    { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: Arr[0]["CostTypeCode"], Relationship: "AND" },
                                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: Arr[0]["记账公司"], Relationship: "AND" },
                                                    { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                    { FieldName: "EmployeePersonId", Operation: "EQUAL", ConditionValue: BelongToUsers.data[0].EmployeeId, Relationship: "AND" },
                                                    { FieldName: "ReimbursementType", Operation: "EQUAL", ConditionValue: "Person", Relationship: "AND" }
                                                ]
                                            }
                                        };
                                        var searchRequest1 = Common.Utilities.ajaxAsync("api/ReimbursementRequest/GetRecords", criteria1);
                                        if (searchRequest1.RecordCount <= 0) {
                                            self.OpenRequestForm(obj, Arr, RequestRemark, detailRemark, CTCode, CTName, RTCode, RTName, Type, self.currentInvCompanyId(), self.currentInvCompanyName(), IsRemarkDetail, "Private", BelongToUsers.data[0]);
                                        } else {
                                            toastr.error("【私人记账】" + self.currentYearMonth() + "," + Arr[0]["公司"] + "," + Arr[0]["CostTypeName"] + ",挂账人【" + BelongToUsers.data[0].EmployeeName + "】已添加报销单");
                                        }
                                        /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-结束*/
                                    }
                                    //不同挂账人分开报销
                                    if (BelongToUsers.data.length > 1) {
                                        ko.utils.arrayForEach(BelongToUsers.data, function (itm, idx) {
                                            var SameBelongUser = [];
                                            ko.utils.arrayForEach(Arr, function (_itm, _idx) {
                                                if (itm.EmployeeId === _itm["记账人"]) {
                                                    SameBelongUser.push(_itm);
                                                }
                                            });

                                            /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-开始*/
                                            var criteria1 = {
                                                type: "Search",
                                                Parameter: {
                                                    Conditions: [
                                                        { FieldName: "InvDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth(), Relationship: "AND" },
                                                        { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: Arr[0]["CostTypeCode"], Relationship: "AND" },
                                                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: Arr[0]["记账公司"], Relationship: "AND" },
                                                        { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                        { FieldName: "EmployeePersonId", Operation: "EQUAL", ConditionValue: itm.EmployeeId, Relationship: "AND" },
                                                        { FieldName: "ReimbursementType", Operation: "EQUAL", ConditionValue: "Person", Relationship: "AND" }
                                                    ]
                                                }
                                            };
                                            var searchRequest1 = Common.Utilities.ajaxAsync("api/ReimbursementRequest/GetRecords", criteria1);
                                            if (searchRequest1.RecordCount <= 0) {
                                                self.OpenRequestForm(obj, SameBelongUser, RequestRemark, detailRemark, CTCode, CTName, RTCode, RTName, Type, self.currentInvCompanyId(), self.currentInvCompanyName(), IsRemarkDetail, "Private", itm);
                                            } else {
                                                toastr.error("【私人记账】" + self.currentYearMonth() + "," + Arr[0]["公司"] + "," + Arr[0]["CostTypeName"] + ",挂账人【" + itm.EmployeeName + "】已添加报销单");
                                            }
                                            /*查询有没有生成-【有：提示已经生成报销单，无：打开报销单界面】-结束*/
                                        });
                                    }
                                }
                            }
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开报销单、填写内容
                self.OpenRequestForm = function (obj, AimArrData, RemarksText, detailRemark, CTCode, CTName, RTCode, RTName, Type, InvComCode, InvComName, IsRemarkDetail, FromType, BelongUsers) {
                    try {
                        var args = {
                            app: app,
                            Method: "CreateNewRequest",
                            BusinessObjectName: 'ReimbursementRequest',
                            BusinessObjectType: requirejs('ReimbursementRequestViewModel'),
                            html: 'Views/ReimbursementRequest/ReimbursementRequest.html',
                            Models: ko.observableArray([]),
                            baseObject: { Data: AimArrData, RemarksText: RemarksText, detailRemark: detailRemark, RqDate: self.currentYearMonth(), CTCode: CTCode, CTName: CTName, RTCode: RTCode, RTName: RTName, Type: Type, InvComCode: InvComCode, InvComName: InvComName, IsRemarkDetail: IsRemarkDetail, FromType: FromType, BelongUsers: BelongUsers },
                            baseFrom: "SalaryList",
                            callback: function (DocEntry) {
                                self.SaveSalaryStatusEntity.SolutionId(self.currentSolutionId());
                                self.SaveSalaryStatusEntity.Year(self.currentYearMonth().toString().split('-')[0]);
                                self.SaveSalaryStatusEntity.Month(self.currentYearMonth().toString().split('-')[1]);

                                if (obj === 'A') {
                                    self.SaveSalaryStatusEntity.SalaryRequestDocEntry(DocEntry);
                                    self.SaveSalaryStatusEntity.Remarks("A");
                                }
                                if (obj === 'P') {
                                    self.SaveSalaryStatusEntity.PersonalRequestDocEntry(DocEntry);
                                    self.SaveSalaryStatusEntity.Remarks("P");
                                }
                                if (obj === 'C') {
                                    self.SaveSalaryStatusEntity.AccumulationRequestDocEntry(DocEntry);
                                    self.SaveSalaryStatusEntity.Remarks("C");
                                }
                                if (obj === 'O') {
                                    self.SaveSalaryStatusEntity.SocialRequestDocEntry(DocEntry);
                                    self.SaveSalaryStatusEntity.Remarks("O");
                                }
                                Common.Utilities.ajax("api/Salary/SaveRequestDocEntry", ko.toJSON(self.SaveSalaryStatusEntity),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            toastr.success("回写成功");
                                        }
                                        else {
                                            toastr.error(response.data);
                                        }
                                    },
                                    //执行错误
                                    function (e) {
                                        toastr.error(e);
                                    }
                                );
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
            /*第二版薪资生成报销单*/
            {
                //薪资或个税报销
                self.SalaryMakeRequest = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "SalaryType", Operation: "EQUAL", ConditionValue: "S", Relationship: "AND" }
                            ]
                        }
                    };
                    var response = Common.Utilities.ajaxAsync("api/SalarySolution/GetRecordsByAuthor", criteria);
                    if (response.RecordCount > 0) {
                        //
                        self.selectFieldsEventNew("A", "", response.data[0].DocEntry);
                    } else {
                        toastr.error("查无解决方案");
                    }
                };
                //社保或者公积金报销
                self.InsureMakeRequest = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "SalaryType", Operation: "EQUAL", ConditionValue: "I", Relationship: "AND" }
                            ]
                        }
                    };
                    var response = Common.Utilities.ajaxAsync("api/SalarySolution/GetRecordsByAuthor", criteria);
                    if (response.RecordCount > 0) {
                        //
                        self.selectFieldsEventNew("C", "", response.data[0].DocEntry);
                    } else {
                        toastr.error("查无解决方案");
                    }
                };

                //薪资类型选项改变
                self.selectSalaryTypeChangedEvent = function () {
                    if (Common.Utilities.isEmpty(self.currentInvCompanyId())) {
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        return false;
                    }
                    //获取薪资状态表数据
                    if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType())) {
                        getSalaryStatusData(self.currentYearMonth(), self.SalarySolutionId());
                    }

                    var obj = {
                        InvCompanyId: self.currentInvCompanyId(),
                        date: self.currentYearMonth(),
                        SalaryType: self.currentSalaryType(),
                        SalarySolutionId: self.SalarySolutionId()
                    };
                    app.loading(true);
                    self.GetRecordsList(obj);
                    //获取薪资明细
                    /*self.fields([]);
                    self.results([]);
                    //报表没有参数
                    var args = {
                        url: "api/Salary/GetSalaryDetailByAccountingCompany",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: JSON.stringify(obj),
                        issum: true,
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (state, module) {
                                app.loading(false);
                            }
                        }
                    };
                    self.SalaryGridView.dataLoading(args);*/
                };
            }
            /*第二版更改使用*/
            /////////////选择所属记账公司/////////////////////////////////////////////////////////
            {
                //记账公司
                self.selectCompanyEvent = function (obj, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/AccountingCompany/GetRecords",
                            isSingle: true,
                            title: "所属公司",
                            searchField: "所属公司名称",
                            primaryKey: "ACName",
                            init: {
                                fields: [
                                    { name: "ShortName", description: "简称", width: 100 },
                                    { name: "ACName", description: "所属公司名称", width: 300 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.ACCode = ko.observable(entity.ACCode);
                                myself.ACName = ko.observable(entity.ACName);
                                myself.ShortName = ko.observable(entity.ShortName);
                                myself.FSType = ko.observable(entity.FSType);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                self.currentInvCompanyId(selectedData.ACCode);
                                self.currentInvCompanyName(selectedData.ShortName);
                                if (Common.Utilities.isEmpty(self.currentYearMonth()) === false) {
                                    self.fields([]);
                                    self.results([]);

                                    //获取薪资状态表数据
                                    if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType())) {
                                        getSalaryStatusData(self.currentYearMonth(), self.SalarySolutionId());
                                    }

                                    var obj = {
                                        InvCompanyId: self.currentInvCompanyId(),
                                        date: self.currentYearMonth(),
                                        SalaryType: self.currentSalaryType(),
                                        SalarySolutionId: self.SalarySolutionId()
                                    };
                                    self.GetRecordsList(obj);
                                    //报表没有参数
                                    /*var args = {
                                        url: "api/Salary/GetSalaryDetailByAccountingCompany",
                                        type: "POST",
                                        dataType: "json",
                                        contentType: "application/json",
                                        data: JSON.stringify(obj),
                                        issum: true
                                    };
                                    self.SalaryGridView.dataLoading(args);*/
                                    //self.CalcSumNum();
                                }
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    self.currentInvCompanyId(null);
                                    self.currentInvCompanyName(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //值改变时触发
                self.changeCompanyEvent = function (obj, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            self.currentInvCompanyId(null);
                            self.currentInvCompanyName(null);
                            return;
                        }
                        //获取薪资状态表数据
                        if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType())) {
                            getSalaryStatusData(self.currentYearMonth(), self.SalarySolutionId());
                        }

                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                self.currentInvCompanyId(response.data[0].ACCode);
                                self.currentInvCompanyName(response.data[0].ACName);
                            } else {
                                self.selectCompanyEvent(null, conditions);
                            }
                        } else {
                            self.currentInvCompanyId(null);
                            self.currentInvCompanyName(null);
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
            /////////////选择薪酬方案/////////////////////////////////////////////////////////
            {
                //薪酬方案
                self.selectSalarySolutionEvent = function (obj, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/SalarySolution/GetRecordsByAuthor",
                            isSingle: false,
                            title: "薪酬方案",
                            searchField: "薪酬方案名称",
                            primaryKey: "ACName",
                            init: {
                                fields: [
                                    { name: "Code", description: "序号", width: 100 },
                                    { name: "Name", description: "薪酬方案名称", width: 300 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.Code = ko.observable(entity.DocEntry);
                                myself.Name = ko.observable(entity.SolutionName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {

                                var SalarySolutionNames = "";
                                var SalarySolutionIds = "";
                                if (selectedData.length > 1) {
                                    selectedData.forEach(function (selectedDatas) {
                                        SalarySolutionNames += "," + selectedDatas.Name;
                                        SalarySolutionIds += "," + selectedDatas.Code;
                                    });
                                    self.SalarySolutionName(SalarySolutionNames.substring(1, SalarySolutionNames.length));
                                    self.SalarySolutionId(SalarySolutionIds.substring(1, SalarySolutionIds.length));
                                } else {
                                    //SalarySolutionNames += "," + selectedData[0].Name;
                                    //SalarySolutionIds += "," + selectedData[0].Code;
                                    self.SalarySolutionName(selectedData[0].Name);
                                    self.SalarySolutionId(selectedData[0].Code);
                                }
                                if (Common.Utilities.isEmpty(self.currentYearMonth()) === false) {
                                    self.fields([]);
                                    self.results([]);

                                    //获取薪资状态表数据
                                    if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType()) && !Common.Utilities.isEmpty(self.SalarySolutionId())) {
                                        getSalaryStatusData(self.currentYearMonth(), self.SalarySolutionId());
                                    }

                                    var obj = {
                                        InvCompanyId: self.currentInvCompanyId(),
                                        date: self.currentYearMonth(),
                                        SalaryType: self.currentSalaryType(),
                                        SalarySolutionId: self.SalarySolutionId()
                                    };
                                    self.GetRecordsList(obj);
                                    //报表没有参数
                                    /*var args = {
                                        url: "api/Salary/GetSalaryDetailByAccountingCompany",
                                        type: "POST",
                                        dataType: "json",
                                        contentType: "application/json",
                                        data: JSON.stringify(obj),
                                        issum: true
                                    };
                                    self.SalaryGridView.dataLoading(args);*/
                                    //self.CalcSumNum();
                                }

                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    self.SalarySolutionId(null);
                                    self.SalarySolutionName(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //值改变时触发
                self.changeSalarySolutionEvent = function (obj, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            self.SalarySolutionId(null);
                            self.SalarySolutionName(null);
                            return;
                        }
                        //获取薪资状态表数据
                        if (!Common.Utilities.isEmpty(self.currentInvCompanyId()) && !Common.Utilities.isEmpty(self.currentSalaryType()) && !Common.Utilities.isEmpty(self.SalarySolutionId())) {
                            getSalaryStatusData(self.currentYearMonth(), self.SalarySolutionId());
                        }

                        app.loading(true);
                        var conditions = [
                            { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                            { FieldName: "SolutionName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/SalarySolution/GetRecordsByAuthor", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                self.SalarySolutionId(response.data[0].DocEntry);
                                self.SalarySolutionName(response.data[0].SolutionName);
                            } else {
                                self.selectSalarySolutionEvent(null, conditions);
                            }
                        } else {
                            self.SalarySolutionId(null);
                            self.SalarySolutionName(null);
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
            /////////////选择所属记账公司-发送工资条用/////////////////////////////////////////////////////////
            {
                //记账公司
                self.selectCompanyEventSS = function (obj, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/AccountingCompany/GetRecords",
                            isSingle: true,
                            title: "所属公司",
                            searchField: "所属公司名称",
                            primaryKey: "ACName",
                            init: {
                                fields: [
                                    { name: "ShortName", description: "简称", width: 100 },
                                    { name: "ACName", description: "所属公司名称", width: 300 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.ACCode = ko.observable(entity.ACCode);
                                myself.ACName = ko.observable(entity.ACName);
                                myself.ShortName = ko.observable(entity.ShortName);
                                myself.FSType = ko.observable(entity.FSType);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                self.currentInvCompanyIdSS(selectedData.ACCode);
                                self.currentInvCompanyNameSS(selectedData.ACName);
                                if (Common.Utilities.isEmpty(self.currentYearMonthSS()) === false) {
                                    var obj = {
                                        InvCompanyId: self.currentInvCompanyIdSS(),
                                        date: self.currentYearMonthSS(),
                                        SalaryType: self.currentSalaryTypeSS()
                                    };
                                    app.loading(true);
                                    //报表没有参数
                                    var args = {
                                        url: "api/Salary/GetSalaryRecords",
                                        type: "POST",
                                        dataType: "json",
                                        contentType: "application/json",
                                        data: JSON.stringify(obj),
                                        dataLoadCompleted: {
                                            state: '',
                                            Callback: function () {
                                                app.loading(false);
                                            }
                                        }
                                    };
                                    self.SalaryListGridView.dataLoading(args);
                                    //self.CalcSumNum();
                                }
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    self.currentInvCompanyIdSS(null);
                                    self.currentInvCompanyNameSS(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //值改变时触发
                self.changeCompanyEventSS = function (obj, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            self.currentInvCompanyIdSS(null);
                            self.currentInvCompanyNameSS(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions
                            }
                        };
                        var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                self.currentInvCompanyIdSS(response.data[0].ACCode);
                                self.currentInvCompanyNameSS(response.data[0].ACName);
                            } else {
                                self.selectCompanyEventSS(null, conditions);
                            }
                        } else {
                            self.currentInvCompanyIdSS(null);
                            self.currentInvCompanyNameSS(null);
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

            //发送工资条
            {
                self.allSelectedEventSS = function (obj, element, context) {
                    if (self.AllSelectedCheckboxSS() === "Yes") {
                        ko.utils.arrayForEach(self.SalaryList(), function (item, index) {
                            item.Choosed("Yes");
                        });
                    } else {
                        ko.utils.arrayForEach(self.SalaryList(), function (item, index) {
                            item.Choosed("No");
                        });
                    }
                    //var isHaveSelected = false;
                    //ko.utils.arrayForEach(self.SalaryList(), function (item, index) {
                    //    if (item.Choosed === 'Yes') {
                    //        self.IsSelectSalarySolutions(true);
                    //        isHaveSelected = true;
                    //    }
                    //});
                    //if (!isHaveSelected) {
                    //    self.IsSelectSalarySolutions(false);
                    //}
                };
                self.selectedEventSS = function (line, element, context) {
                    //    var isHaveSelected = false;
                    //    ko.utils.arrayForEach(self.SalaryList(), function (item, index) {
                    //        if (item.Choosed === 'Yes') {
                    //            self.IsSelectSalarySolutions(true);
                    //            isHaveSelected = true;
                    //        }
                    //    });
                    //    if (!isHaveSelected) {
                    //        self.IsSelectSalarySolutions(false);
                    //    }
                };

                self.btnSendSSEvent = function () {
                    if (Common.Utilities.isEmpty(self.SendTypeSS())) {
                        toastr.warning("请选择发送类型");
                        return false;
                    }
                    if (self.SendTypeSS() === 'ReadedLimitTimeClose' || self.SendTypeSS() === 'LimitTimeAvailable') {
                        if (Common.Utilities.isEmpty(self.ByTimeType())) {
                            toastr.warning("请选择时间限制所按单位");
                            return false;
                        }
                    }
                    var isHave = false;
                    ko.utils.arrayForEach(self.SalaryList(), function (item, index) {
                        if (item.Choosed() === 'Yes') {
                            isHave = true;
                        }
                    });

                    if (!isHave) {
                        toastr.warning("请先选中需要发送的人员");
                        return false;
                    }

                    app.message("确定发送【" + (self.currentSalaryTypeSS() === 'Salary' ? '工资条目' : '社保或公积金条目') + "】给选中员工？", "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            var arr = [];
                            ko.utils.arrayForEach(self.SalaryList(), function (item, index) {
                                if (item.Choosed() === 'Yes') {
                                    item.SendType(self.SendTypeSS());
                                    item.LimitTimeType(self.ByTimeType());
                                    item.LimitTime(self.LimtTime());
                                    arr.push(item);
                                }
                            });
                            //执行发送
                            Common.Utilities.ajax("api/Salary/SendSalarySlipToUser", ko.toJSON(arr),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        app.loading(false);
                                        toastr.success('发送成功!');
                                        app.loading(true);
                                        var obj = {
                                            InvCompanyId: self.currentInvCompanyIdSS(),
                                            date: self.currentYearMonthSS(),
                                            SalaryType: self.currentSalaryTypeSS()
                                        };
                                        var args = {
                                            url: "api/Salary/GetSalaryRecords",
                                            type: "POST",
                                            dataType: "json",
                                            contentType: "application/json",
                                            data: JSON.stringify(obj),
                                            dataLoadCompleted: {
                                                state: '',
                                                Callback: function () {
                                                    app.loading(false);
                                                }
                                            }
                                        };
                                        self.SalaryListGridView.dataLoading(args);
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
                        }
                    });
                };

                //修改终端显示项目
                self.EditFieldCodeClientShow = function () {
                    try {
                        var line = self.SalaryListGridView.selectedRow;
                        if (!line || Common.Utilities.isEmpty(line.DocEntry())) {
                            toastr.error("请先选中一行进行更改");
                            return false;
                        }
                        app.loading(true);
                        var args = {
                            app: app,
                            modelForm: true,
                            BusinessObjectName: "EditSalaryDetail",
                            BusinessObjectType: EditSalaryDetailViewModel,
                            html: "Views/Salary/EditSalaryDetail.html",
                            Method: "Search",
                            Models: null,
                            baseObject: { DocEntry: line.DocEntry() },
                            callback: function () {
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }

                };
            }

            //计算薪资
            {
                self.allSelectedEvent = function (obj, element, context) {
                    if (self.AllSelectedCheckbox() === "Yes") {
                        ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                            item.Choosed("Yes");
                        });
                    } else {
                        ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                            item.Choosed("No");
                        });
                    }
                    var isHaveSelected = false;
                    ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                        if (item.Choosed === 'Yes') {
                            self.IsSelectSalarySolutions(true);
                            isHaveSelected = true;
                        }
                    });
                    if (!isHaveSelected) {
                        self.IsSelectSalarySolutions(false);
                    }
                };
                self.selectedEvent = function (line, element, context) {
                    var isHaveSelected = false;
                    ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                        if (item.Choosed === 'Yes') {
                            self.IsSelectSalarySolutions(true);
                            isHaveSelected = true;
                        }
                    });
                    if (!isHaveSelected) {
                        self.IsSelectSalarySolutions(false);
                    }
                };

                self.SearchSalaStatusEvent = function () {
                    if (Common.Utilities.isEmpty(self.currentYearMonth2())) {
                        toastr.warning("请选择计薪月份");
                        return false;
                    }
                    var isSelected = false;
                    var selectList = [];
                    ko.utils.arrayForEach(self.SalarySolutionList(), function (item, index) {
                        if (item.Choosed() === 'Yes') {
                            isSelected = true;
                            selectList.push(item);
                        }
                    });
                    if (!isSelected) {
                        toastr.warning("至少选择一项薪资方案");
                        return false;
                    }
                    var Conditions = [];
                    Conditions.push({ FieldName: "Year", Operation: "EQUAL", ConditionValue: self.currentYearMonth2().toString().split('-')[0], Relationship: "AND" });
                    Conditions.push({ FieldName: "Month", Operation: "EQUAL", ConditionValue: self.currentYearMonth2().toString().split('-')[1], Relationship: "AND" });
                    Conditions.push({ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                    ko.utils.arrayForEach(selectList, function (item, index) {
                        if (selectList.length === 1) {
                            Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: item.DocEntry(), Relationship: "AND" });
                        }
                        if (selectList.length === 2) {
                            if (index === 0) {
                                Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: item.DocEntry(), Relationship: "OR", BracketOpenNum: 1 });
                            }
                            if (index === 1) {
                                Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: item.DocEntry(), Relationship: "AND", BracketCloseNum: 1 });
                            }
                        }
                        if (selectList.length >= 3) {
                            if (index === 0) {
                                Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: item.DocEntry(), Relationship: "OR", BracketOpenNum: 1 });
                            }
                            if (index === selectList.length - 1) {
                                Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: item.DocEntry(), Relationship: "OR", BracketCloseNum: 1 });
                            }
                            else {
                                Conditions.push({ FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: item.DocEntry(), Relationship: "OR" });
                            }
                        }
                    });

                    self.SearchSalaryStatusList(Conditions);
                };
                //
                self.SalaryStatusItemClick = function (value1, value2) {
                    self.SalaryStatus.Approve(value1.Approve());
                    self.SalaryStatus.Canceled(value1.Canceled());
                    self.SalaryStatus.Closed(value1.Closed());
                    self.SalaryStatus.DocStatus(value1.DocStatus());
                    self.SalaryStatus.ApproveStatus(value1.ApproveStatus());
                    self.SalaryStatus.SolutionId(value1.SolutionId());
                    self.SalaryStatus.Year(value1.Year());
                    self.SalaryStatus.Month(value1.Month());
                    self.currentSolutionId(value1.SolutionId());
                };
            }

            //导出功能
            {
                var ajax = function (options) {
                    if (options === undefined) {
                        throw ("AJAX请求，请指定请求参数！");
                        return false;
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
                        var conds = [];
                        var args = {
                            isSingle: false,
                            title: "请选择导出列",
                            GridViewType: "jqGrid",
                            parentModelId: self.modelId,
                            primaryKey: "DocEntry",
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
                                var obj = {
                                    InvCompanyId: self.currentInvCompanyId(),
                                    date: self.currentYearMonth(),
                                    SalaryType: self.currentSalaryType()
                                };
                                var criteria = {
                                    type: "Download",
                                    Parameter: {
                                        InvCompanyId: self.currentInvCompanyId(),
                                        date: self.currentYearMonth(),
                                        SalaryType: self.currentSalaryType(),
                                        ExtraParamter: selectedDatas
                                    }
                                };
                                //向服务器提交请求
                                ajax({
                                    url: "api/Salary/DownLoad",
                                    type: "POST",
                                    data: JSON.stringify(criteria),
                                    dataType: "json",
                                    contentType: "application/json",
                                    async: true,
                                    done: function (result) {
                                        app.loading(false);
                                        //文件名称
                                        var fileName = self.currentYearMonth() + "" + "薪资数据" + ".xlsx";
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalaryList2RequestClose(args);
            };

        };
        return SalaryList2RequestViewModel;
    });