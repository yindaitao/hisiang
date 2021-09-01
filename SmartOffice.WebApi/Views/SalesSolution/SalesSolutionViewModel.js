require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalesSolutionModel: "Views/Models/SalesSolutionModel",
        CreatSalesSolutionViewModel: "Views/SalesSolution/CreatSalesSolutionViewModel",
        CreatSalesStageViewModel: "Views/SalesSolution/CreatSalesStageViewModel"
    },
});
define(['Enumerator', 'SalesSolutionModel', 'CreatSalesSolutionViewModel', 'CreatSalesStageViewModel'],
    function (Enumerator, SalesSolutionModel, CreatSalesSolutionViewModel, CreatSalesStageViewModel) {
        var SalesSolutionViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalesSolutionInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var mySalesSolutionModel = new SalesSolutionModel();

            //有需要保存的数据
            self.isSave = mySalesSolutionModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //销售方案
            self.SalesSolution = new mySalesSolutionModel.SalesSolution({});

            //销售方案
            self.SalesSolutionStages = ko.observableArray(); // = new mySalesSolutionModel.SalesSolution({});

            self.currentSalesStage = new mySalesSolutionModel.SalesSolutionStage({});

            self.currentSalesContents = ko.observableArray();


            //ViewModel初始化
            self.initialize = function () {
                try {
                    console.log("获取销售方案");
                    //获取销售方案
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            //Conditions: [
                            //    { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: options.baseObject.CustCode() }
                            //]
                        }
                    };
                    Common.Utilities.ajax("api/SalesSolution/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount <= 0) {
                            //新建销售方案
                            app.loading(true);
                            var args = {
                                app: app,
                                modelForm: true,
                                BusinessObjectName: "CreatSalesSolution",
                                BusinessObjectType: CreatSalesSolutionViewModel,
                                html: "Views/SalesSolution/CreatSalesSolution.html",
                                Method: "Search",
                                Models: null,
                                baseObject: {},
                                callback: self.initialize
                            };
                            Common.Utilities.show(args);

                        } else {

                            //加载销售方案
                            Common.Utilities.InitNewObject(mySalesSolutionModel.SalesSolution, response.data[0], self.SalesSolution);
                            var cri = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "Code", Operation: "EQUAL", ConditionValue: self.SalesSolution.Code() }
                                    ]
                                }
                            };
                            Common.Utilities.ajax("api/SalesSolution/GetRecords", JSON.stringify(cri), function (res) {
                                if (res.RecordCount >= 1) {
                                    //加载销售方案
                                    Common.Utilities.InitNewObject(mySalesSolutionModel.SalesSolution, res.data[0], self.SalesSolution);

                                }
                                //flagData(true);
                            }, function (error) {
                                app.message(error);
                            });

                        }
                        //flagData(true);
                    }, function (error) {
                        app.message(error);
                    });
                    /*-------------------------------------------------------------*/
                    //TODO
                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //添加销售阶段
            self.addSalesStageEvent = function () {
                try {
                    //添加销售阶段
                    app.loading(true);
                    var args = {
                        app: app,
                        modelForm: true,
                        BusinessObjectName: "CreatSalesStage",
                        BusinessObjectType: CreatSalesStageViewModel,
                        html: "Views/SalesSolution/CreatSalesStage.html",
                        Method: "Search",
                        Models: null,
                        baseObject: { Code: self.SalesSolution.Code, StageLines: self.SalesSolution.SalesSolutionStages },
                        callback: function (line) {
                            self.SalesSolution.SalesSolutionStages.push(line);
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //选择销售阶段事件
            self.selectedSalesStageEvent = function (stage, event) {
                try {
                    ko.mapping.fromJS(stage, {}, self.currentSalesStage);

                    self.currentSalesContents([]);
                    ko.mapping.fromJS(stage.SalesSolutionContents, {}, self.currentSalesContents);

                } catch (e) {
                    app.message(e);
                }
            }

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
            };


            //添加销售内容
            self.addSalesContentEvent = function (stage, e) {
                try {
                    console.log("添加销售内容");
                    var line = new mySalesSolutionModel.SalesSolutionContent({
                        Code: self.SalesSolution.Code(),
                        LineNum: self.currentSalesStage.SalesSolutionContents().length,
                        VisibleOrder: self.currentSalesStage.SalesSolutionContents().length,
                        ParentLineNum: self.currentSalesStage.LineNum(),
                        UIStatus: "New"
                    });
                    self.currentSalesContents.push(line);
                    self.currentSalesStage.SalesSolutionContents.push(line);
                    stage.SalesSolutionContents.push(line);
                    e.stopPropagation();//阻止事件冒泡
                } catch (e) {
                    app.message(e);
                }
            }

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    app.loading(true);
                    salesSolutionStageDeleteLines.forEach(function (line) {
                        self.SalesSolution.SalesSolutionStages().push(line);
                    });
                    Common.Utilities.ajax("api/SalesSolution/Save", ko.toJSON(self.SalesSolution), function (response) {
                        self.initialize();
                        toastr.success('保存成功!');
                        app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            var salesSolutionStageDeleteLines = [];
            self.deleteStageEvent = function (stage, event) {
                try {
                    app.message("确认要删除【" + stage.Stage() + "】项目", "YesNo", function (result) {
                        if (result) {
                            stage.UIStatus("Delete");
                            stage.SalesSolutionContents().forEach(function (item, index) {
                                item.UIStatus("Delete");
                            });
                            self.SalesSolution.SalesSolutionStages.remove(stage);
                            salesSolutionStageDeleteLines.push(stage);
                            self.isSave(true);
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            self.modifyStageEvent = function () {
                try {
                    //添加销售阶段
                    app.loading(true);
                    var args = {
                        app: app,
                        modelForm: true,
                        BusinessObjectName: "CreatSalesStage",
                        BusinessObjectType: CreatSalesStageViewModel,
                        html: "Views/SalesSolution/CreatSalesStage.html",
                        Method: "Search",
                        Models: null,
                        baseObject: { Code: self.SalesSolution.Code, StageLines: self.SalesSolution.SalesSolutionStages },
                        callback: function (line) {
                            self.SalesSolution.SalesSolutionStages.push(line);
                        }
                    };
                    Common.Utilities.show(args);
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

                            app.SalesSolutionClose(args);

                        }
                    });
                }
                else {
                    app.SalesSolutionClose(args);
                }
            }

        }
        return SalesSolutionViewModel;
    });