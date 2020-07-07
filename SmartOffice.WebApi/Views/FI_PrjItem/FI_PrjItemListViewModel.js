require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_PrjItemModel: "Views/Models/FI_PrjItemModel",
    },
});
define(['Enumerator', 'FI_PrjItemModel'],
    function (Enumerator, FI_PrjItemModel) {
        var FI_PrjItemListViewModel = function (app, options) {
            var self = this;
            console.log(1)
            //模块信息
            self.myName = "FI_PrjItemListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myFI_PrjItemModel = new FI_PrjItemModel();

            //列表
            self.FI_PrjItemGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.FI_PrjItemList = ko.observableArray();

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
                    self.FI_PrjItemGridView.initializer({
                        objectName: "FI_PrjItemGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.FI_PrjItemGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.FI_PrjItemGridView.dataLoading({
                        url: "api/FI_PrjItem/GetRecords",
                        model: myFI_PrjItemModel.FI_PrjItem,
                        models: self.FI_PrjItemList,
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
                    if (self.FI_PrjItemGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.FI_PrjItemList(), function (index, data) {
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
                                Common.Utilities.ajax("api/FI_PrjItem/Save", ko.toJSON(cacheArr), function (response) {
                                    self.FI_PrjItemGridView.refresh();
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
                return self.FI_PrjItemGridView.isSelected();
            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.FI_PrjItemList()) {
                    var line = self.FI_PrjItemList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var list = self.FI_PrjItemList();
                    for (var item in list) {
                        if (Common.Utilities.isEmpty(list[item].Code()) || Common.Utilities.isEmpty(list[item].Name())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.FI_PrjItemList()) {
                        var line = self.FI_PrjItemList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/FI_PrjItem/Save", ko.toJSON(handleDataList), function (response) {

                        self.FI_PrjItemGridView.refresh();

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
                        
                        Remarks: null,
                        UIStatus: "New",
                        CompanyId: app.user.company(),
                        Activated: "Yes"
                    }                    
                    self.FI_PrjItemGridView.addRow(model);
                    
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
                    self.FI_PrjItemGridView.dataLoading({
                        url: "api/FI_PrjItem/GetRecords",
                        model: myFI_PrjItemModel.FI_PrjItem,
                        models: self.FI_PrjItemList,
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
                    self.FI_PrjItemGridView.dataLoading({
                        url: "api/FI_PrjItem/GetRecords",
                        model: myFI_PrjItemModel.FI_PrjItem,
                        models: self.FI_PrjItemList,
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
                    var data = ko.toJS(self.FI_PrjItemList());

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

                            app.FI_PrjItemListClose(args);
                        }
                    });
                }
                else {
                    app.FI_PrjItemListClose(args);
                }
            }



        }
        return FI_PrjItemListViewModel;
    });