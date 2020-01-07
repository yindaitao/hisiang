require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        VatModel: "Views/Models/VatModel",
    },
});
define(['Enumerator', 'VatModel'],
    function (Enumerator, VatModel) {
        var VatListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "VatListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myVatModel = new VatModel();

            //列表
            self.VatGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.VatList = ko.observableArray();

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.VatGridView.initializer({
                        objectName: "VatGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.VatGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    //gridView 加载数据
                    self.VatGridView.dataLoading({
                        url: "api/Vat/GetRecords",
                        model: myVatModel.Vat,
                        models: self.VatList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [],//self.Conditions
                            //Sorts: [
                            //    { FieldName: "DocEntry", type: "Descending" }
                            //]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //通用查询条件
            self.Conditions = [


            ];
            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.VatGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.VatList(), function (index, data) {
                                    console.log(data.isSelected);
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.VatGridView.deleteRow();
                                    } else {

                                        data.UIStatus("Delete");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/Vat/Save", ko.toJSON(cacheArr), function (response) {
                                    self.VatGridView.refresh();
                                    toastr.success('删除成功!');app.loading(false);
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
                return self.VatGridView.isSelected();

            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.VatList()) {
                    var line = self.VatList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.VatList();
                    console.log(sp);
                    for (var item in sp) {
                        //debugger;

                        if (Common.Utilities.isEmpty(sp[item].Rate()) || Common.Utilities.isEmpty(sp[item].Name())) {
                            app.message("名称与税率不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];


                    for (var i in self.VatList()) {
                        var line = self.VatList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    console.log(handleDataList);
                    Common.Utilities.ajax("api/Vat/Save", ko.toJSON(handleDataList), function (response) {

                        self.VatGridView.refresh();

                        app.loading(false);
                        toastr.success('保存成功!');app.loading(false);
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
                    self.VatGridView.addRow({
                        Code: null,
                        Name: null,
                        Type: "项目",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        //CompanyId: app.user.company(),
                        UIStatus: "New",
                        Activated: "Yes"
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    self.Conditions = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }

                        conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });

                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });

                    //gridView 加载数据
                    self.VatGridView.dataLoading({
                        url: "api/Vat/GetRecords",
                        model: myVatModel.Vat,
                        models: self.VatList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.VatGridView.dataLoading({
                        url: "api/Vat/GetRecords",
                        model: myVatModel.Vat,
                        models: self.VatList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
                            ]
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
                    var data = ko.toJS(self.VatList());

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
                //app.VatClose(args);
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.VatClose(args);
                        }
                    });
                }
                else {
                    app.VatClose(args);
                }
            }



        }
        return VatListViewModel;
    });