require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CostTypeModel: "Views/Models/CostTypeModel",
    },
});
define(['Enumerator', 'CostTypeModel'],
    function (Enumerator, CostTypeModel) {
        var CostTypeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "CostTypeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myCostTypeModel = new CostTypeModel();

            //列表
            self.CostTypeGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.CostTypeList = ko.observableArray();

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.CostTypeGridView.initializer({
                        objectName: "CostTypeGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据
                    self.CostTypeGridView.dataLoading({
                        url: "api/CostType/GetRecords",
                        model: myCostTypeModel.CostType,
                        models: self.CostTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.CostTypeGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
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
                    if (self.CostTypeGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.CostTypeList(), function (index, data) {
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.ExpendTypeGridView.deleteRow();
                                    } else {
                                        data.UIStatus("Delete");
                                        data.Activated = "No";
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/CostType/Save", ko.toJSON(cacheArr), function (response) {
                                    self.CostTypeGridView.refresh();
                                    toastr.success('删除成功!'); app.loading(false);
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

            //下拉款值改变时
            self.selectChange = function (value) {
                try {
                    if (value.Type() !== "Share") {
                        value.ShareType("");
                    } else {
                        console.log("不需要清空分摊类型");
                    }
                } catch (e) {
                    app.message(e);
                }
            }

            //选择行
            self.isSelected = ko.computed(function () {
                return self.CostTypeGridView.isSelected();
            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.CostTypeList()) {
                    var line = self.CostTypeList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.CostTypeList();
                    for (var item in sp) {

                        if (Common.Utilities.isEmpty(sp[item].Code()) || Common.Utilities.isEmpty(sp[item].Name())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];

                    for (var i in self.CostTypeList()) {
                        var line = self.CostTypeList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/CostType/Save", ko.toJSON(handleDataList), function (response) {

                        self.CostTypeGridView.refresh();

                        app.loading(false);
                        toastr.success('保存成功!'); app.loading(false);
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
                    self.CostTypeGridView.addRow({
                        Code: null,
                        Name: null,
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New",
                        CompanyId: app.user.company(),
                    });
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
                    self.CostTypeGridView.dataLoading({
                        url: "api/CostType/GetRecords",
                        model: myCostTypeModel.CostType,
                        models: self.CostTypeList,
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
                    self.CostTypeGridView.dataLoading({
                        url: "api/CostType/GetRecords",
                        model: myCostTypeModel.CostType,
                        models: self.CostTypeList,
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
                    var data = ko.toJS(self.CostTypeList());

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

                            app.CostTypeClose(args);
                        }
                    });
                }
                else {
                    app.CostTypeClose(args);
                }
            }

        }
        return CostTypeListViewModel;
    });