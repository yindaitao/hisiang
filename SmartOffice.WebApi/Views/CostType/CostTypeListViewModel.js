require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CostTypeModel: "Views/Models/CostTypeModel",
        CostTypeViewModel: "Views/CostType/CostTypeViewModel",
    },
});
define(['Enumerator', 'CostTypeModel', 'CostTypeViewModel'],
    function (Enumerator, CostTypeModel, CostTypeViewModel) {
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

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.CostTypeGridView.initializer({
                        objectName: "CostTypeGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.CostTypeGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    //gridView 加载数据
                    self.CostTypeGridView.dataLoading({
                        url: "api/CostType/GetRecords",
                        model: myCostTypeModel.CostType,
                        models: self.CostTypeList,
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

            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "CostType",
                        BusinessObjectType: CostTypeViewModel,
                        html: "Views/CostType/CostType.html",
                        Models: self.CostTypeList,
                        baseObject: value,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //通用查询条件
            self.Conditions = [


            ];
            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.CostTypeGridView.isSelected() == true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.CostTypeList(), function (index, data) {
                                    console.log(data.isSelected);
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.CostTypeGridView.deleteRow();
                                    } else {

                                        data.UIStatus("Delete");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/CostType/Save", ko.toJSON(cacheArr), function (response) {
                                    self.CostTypeGridView.refresh();
                                    app.message("删除成功！");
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
                    console.log(sp);
                    for (var item in sp) {
                        //debugger;

                        if (Common.Utilities.isEmpty(sp[item].CostTypeCode()) || Common.Utilities.isEmpty(sp[item].CostTypeName())) {
                            app.message("项目编号与项目名称不能为空！！");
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

                    console.log(handleDataList);
                    Common.Utilities.ajax("api/CostType/Save", ko.toJSON(handleDataList), function (response) {

                        self.CostTypeGridView.refresh();

                        app.loading(false);
                        app.message("保存成功！");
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
                        Type: "项目",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New",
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
                    var a = "p";
                    var b = "s";
                    if (fieldName == "DataType" && fieldValue.indexOf("个") >= 0) {
                        fieldValue = a;
                    } else if (fieldName == "DataType" && fieldValue.indexOf("分") >= 0) {
                        fieldValue = b;
                    }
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

            //advancedSearchEvent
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
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
                            ]
                        },
                    });
                    console.log(cons);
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
                if (BusinessOrderType === "CostType") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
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
                //app.CostTypeClose(args);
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