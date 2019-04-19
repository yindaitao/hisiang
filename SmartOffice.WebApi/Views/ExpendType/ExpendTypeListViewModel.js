require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExpendTypeModel: "Views/Models/ExpendTypeModel",
        ExpendTypeViewModel: "Views/ExpendType/ExpendTypeViewModel",
    },
});
define(['Enumerator', 'ExpendTypeModel', 'ExpendTypeViewModel'],
    function (Enumerator, ExpendTypeModel, ExpendTypeViewModel) {
        var ExpendTypeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ExpendTypeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myExpendTypeModel = new ExpendTypeModel();

            //列表
            self.ExpendTypeGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ExpendTypeList = ko.observableArray();

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ExpendTypeGridView.initializer({
                        objectName: "ExpendTypeGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ExpendTypeGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    console.log(app.user.userId());
                    //gridView 加载数据
                    self.ExpendTypeGridView.dataLoading({
                        url: "api/ExpendType/GetRecords",
                        model: myExpendTypeModel.ExpendType,
                        models: self.ExpendTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [{
                                FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId()
                            }]//self.Conditions
                            //    Sorts: [
                            //        { FieldName: "DocEntry", type: "Descending" }
                            //    ]
                            //},
                        }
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
                        BusinessObjectName: "ExpendType",
                        BusinessObjectType: ExpendTypeViewModel,
                        html: "Views/ExpendType/ExpendType.html",
                        Models: self.ExpendTypeList,
                        baseObject: value,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //通用查询条件
            self.Conditions = [
                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                
            ];
            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.ExpendTypeGridView.isSelected() == true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.ExpendTypeList(), function (index, data) {
                                    console.log(data.isSelected);
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.ExpendTypeGridView.deleteRow();
                                    } else {

                                        data.UIStatus("Delete");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/ExpendType/Save", ko.toJSON(cacheArr), function (response) {
                                    self.ExpendTypeGridView.refresh();
                                    app.message("操作功能！");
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
                return self.ExpendTypeGridView.isSelected();

            });
            
            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.ExpendTypeList()) {
                    var line = self.ExpendTypeList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.ExpendTypeList();
                    console.log(sp);
                    for (var item in sp) {
                        //debugger;

                        if (Common.Utilities.isEmpty(sp[item].ExpendTypeCode()) || Common.Utilities.isEmpty(sp[item].ExpendTypeName())) {
                            app.message("项目编号与项目名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];


                    for (var i in self.ExpendTypeList()) {
                        var line = self.ExpendTypeList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    console.log(handleDataList);
                    Common.Utilities.ajax("api/ExpendType/Save", ko.toJSON(handleDataList), function (response) {

                        self.ExpendTypeGridView.refresh();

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
                    self.ExpendTypeGridView.addRow({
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
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        app.message("请选择查询依据的字段名称");
                        return;
                    } else {
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }

                    var fieldName = columnName.Code;
                    var a = "p";
                    var b = "s";
                    if (fieldName == "DataType" && fieldValue.indexOf("个")>=0) {
                        fieldValue = a;
                    } else if (fieldName == "DataType" && fieldValue.indexOf("分") >= 0) {
                        fieldValue = b;
                    }
                    self.Conditions.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.ExpendTypeGridView.dataLoading({
                        url: "api/ExpendType/GetRecords",
                        model: myExpendTypeModel.ExpendType,
                        models: self.ExpendTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
 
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
                    console.log(cons);
                    //gridView 加载数据
                    self.ExpendTypeGridView.dataLoading({
                        url: "api/ExpendType/GetRecords",
                        model: myExpendTypeModel.ExpendType,
                        models: self.ExpendTypeList,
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
                if (BusinessOrderType === "ExpendType") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ExpendTypeList());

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
                //app.ExpendTypeClose(args);
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ExpendTypeClose(args);
                        }
                    });
                }
                else {
                    app.ExpendTypeClose(args);
                }
            }



        }
        return ExpendTypeListViewModel;
    });