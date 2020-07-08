require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BD_AcctPeriodModel: "Views/Models/BD_AcctPeriodModel",
    },
});
define(['Enumerator', 'BD_AcctPeriodModel'],
    function (Enumerator, BD_AcctPeriodModel) {
        var BD_AcctPeriodListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BD_AcctPeriodListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBD_AcctPeriodModel = new BD_AcctPeriodModel();

            //列表
            self.BD_AcctPeriodGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BD_AcctPeriodList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
            ];

            ////有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.BD_AcctPeriodGridView.initializer({
                        objectName: "BD_AcctPeriodGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BD_AcctPeriodGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.BD_AcctPeriodGridView.dataLoading({
                        url: "api/BD_AcctPeriod/GetRecords",
                        model: myBD_AcctPeriodModel.BD_AcctPeriod,
                        models: self.BD_AcctPeriodList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [],
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.BD_AcctPeriodGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.BD_AcctPeriodList(), function (index, data) {
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.ExpendTypeGridView.deleteRow();
                                    } else {
                                        data.UIStatus("Delete");
                                        data.Activated("No");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/BD_AcctPeriod/Save", ko.toJSON(cacheArr), function (response) {
                                    self.BD_AcctPeriodGridView.refresh();
                                    toastr.success('删除成功!');
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } else {
                        app.message("未选中行");
                    }
                } catch (e) {
                    app.message(e);
                }

            }

            //选择行
            self.isSelected = ko.computed(function () {
                return self.BD_AcctPeriodGridView.isSelected();
            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.BD_AcctPeriodList()) {
                    var line = self.BD_AcctPeriodList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var list = self.BD_AcctPeriodList();
                    for (var item in list) {
                        if (Common.Utilities.isEmpty(list[item].AcctYear()) || Common.Utilities.isEmpty(list[item].AcctPeriod())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.BD_AcctPeriodList()) {
                        var line = self.BD_AcctPeriodList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/BD_AcctPeriod/Save", ko.toJSON(handleDataList), function (response) {

                        self.BD_AcctPeriodGridView.refresh();

                        app.loading(false);
                        toastr.success('保存成功!');
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var criteria = {
                        type: "Initialize",
                        pageIndex: 1,
                        rowsPerPage: "1",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [],
                            Sorts: [
                                { FieldName: "AcctYear", type: "Descending" },
                                { FieldName: "AcctPeriod", type: "Descending" }
                            ]
                        }
                    };
                    var model = {
                        AcctYear: new Date().getFullYear(),
                        AcctPeriod: 1,
                        IsPettyCash: "No",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New",
                        CompanyId: app.user.company(),
                        Activated: "Yes"
                    }
                    Common.Utilities.ajax("api/BD_AcctPeriod/GetRecords", JSON.stringify(criteria),
                        function (res) {
                            if (res.RecordCount > 0) {
                                var AcctPeriodData = res.data[0];
                                if (AcctPeriodData.AcctPeriod >= 14) {//最多14个会计期间
                                    model.AcctYear = AcctPeriodData.AcctYear + 1;
                                    model.AcctPeriod = 1;
                                }
                                model.AcctPeriod = AcctPeriodData.AcctPeriod + 1;
                                model.BeginDateF = Common.Utilities.AddDays(AcctPeriodData.EndDateF, 1)
                                model.BeginDateB = Common.Utilities.AddDays(AcctPeriodData.EndDateB, 1)
                            }
                            else {
                            }
                            self.BD_AcctPeriodGridView.addRow(model);
                            app.loading(false);
                        },
                        function (err) {
                            app.message(err);
                        }
                    );

                    
                } catch (e) {
                    app.message(e);
                }
            }
            //按公历生成
            self.Calendar = function () {
                try {
                    app.loading(true);
                    self.BD_AcctPeriodList([]);
                    var criteria = {
                        type: "Initialize",
                        pageIndex: 1,
                        rowsPerPage: "1",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [],
                            Sorts: [
                                { FieldName: "AcctYear", type: "Descending" },
                                { FieldName: "AcctPeriod", type: "Descending" }
                            ]
                        }
                    };
                    //无数据时 初始model
                    var model = {
                        AcctYear: new Date().getFullYear(),
                        AcctPeriod: 1,
                        IsPettyCash: "No",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New",
                        CompanyId: app.user.company(),
                        Activated: "Yes"
                    }
                    Common.Utilities.ajax("api/BD_AcctPeriod/GetRecords", JSON.stringify(criteria),
                        function (res) {
                            var lastModel = {};
                            if (res.RecordCount > 0) {
                                lastModel = res.data[0];                       
                            }
                            else {
                                lastModel = model;
                            }
                            //最多14个
                            for (var i = lastModel.AcctPeriod - 1; i < 14; i++) {
                                self.BD_AcctPeriodGridView.addRow(model);
                            }
                            self.BD_AcctPeriodGridView.addRow(model);
                            app.loading(false);
                        },
                        function (err) {
                            app.message(err);
                        }
                    );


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
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }

                    var fieldName = columnName.Code;

                    self.Conditions.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.BD_AcctPeriodGridView.dataLoading({
                        url: "api/BD_AcctPeriod/GetRecords",
                        model: myBD_AcctPeriodModel.BD_AcctPeriod,
                        models: self.BD_AcctPeriodList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.BD_AcctPeriodGridView.dataLoading({
                        url: "api/BD_AcctPeriod/GetRecords",
                        model: myBD_AcctPeriodModel.BD_AcctPeriod,
                        models: self.BD_AcctPeriodList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            //Sorts: [
                            //    { FieldName: "DocEntry", type: "Descending" }
                            //]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }


            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.BD_AcctPeriodList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                if (self.isSave()) {

                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {

                            app.BD_AcctPeriodListClose(args);
                        }
                    });
                }
                else {
                    app.BD_AcctPeriodListClose(args);
                }
            }



        }
        return BD_AcctPeriodListViewModel;
    });