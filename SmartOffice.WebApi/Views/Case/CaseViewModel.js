require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CaseModel: "Views/Models/CaseModel",
    },
});
define(['Enumerator', 'CaseModel'],
    function (Enumerator, CaseModel) {
        var CaseViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "CaseInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new CaseModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            var flagData = ko.observable(false);

            //销售方案
            self.Case = new myModel.Case({});

            //销售方案
            self.CaseStages = ko.observableArray(); // = new myModel.Case({});

            self.currentSalesStage = new myModel.CaseStage({});

            self.currentSalesContents = ko.observableArray();

            self.isLoading = ko.observable(true);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    switch (options.Method) {
                        case "Chance":
                            {
                                //从线索转为商机
                                Common.Utilities.ajax("api/Case/ChanceToCase", JSON.stringify(options.baseObject.docentry), function (res) {
                                    if (res.RecordCount >= 1) {
                                        //加载销售方案
                                        dataloading(res.data);
                                    }
                                    //flagData(true);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                            break;
                        case "CustomerSeach":
                            {
                                dataloading();
                            }
                            break;
                    }


                    //gridView 加载数据状态
                    ko.computed(function () {
                        //var State = self.ChanceLineGridView.loading();
                        if (flagData() === true) {// && State === false) {

                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });


                    /*-------------------------------------------------------------*/
                    //TODO
                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };


            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry
                var cri = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ]
                    }
                };
                Common.Utilities.ajax("api/Case/GetRecords", JSON.stringify(cri), function (res) {
                    if (res.RecordCount >= 1) {
                        //加载销售方案
                        Common.Utilities.InitNewObject(myModel.Case, res.data[0], self.Case);

                    }
                    //flagData(true);
                }, function (error) {
                    app.message(error);
                });

            }

            /*=========================================================*/

            //选择销售阶段事件
            self.selectedSalesStageEvent = function (stage, event) {
                try {
                    ko.mapping.fromJS(stage, {}, self.currentSalesStage);

                    self.currentSalesContents([]);
                    ko.mapping.fromJS(stage.CaseContents, {}, self.currentSalesContents);

                } catch (e) {
                    app.message(e);
                }
            }


            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    app.loading(true);
                    CaseStageDeleteLines.forEach(function (line) {
                        self.Case.CaseStages().push(line);
                    });
                    Common.Utilities.ajax("api/Case/Save", ko.toJSON(self.Case), function (response) {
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

            var CaseStageDeleteLines = [];
            self.deleteStageEvent = function (stage, event) {
                try {
                    app.message("确认要删除【" + stage.Stage() + "】项目", "YesNo", function (result) {
                        if (result) {
                            stage.UIStatus("Delete");
                            stage.CaseContents().forEach(function (item, index) {
                                item.UIStatus("Delete");
                            });
                            self.Case.CaseStages.remove(stage);
                            CaseStageDeleteLines.push(stage);
                            self.isSave(true);
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //上传文件
            self.uploadComplatedEvent = function (obj, files) {
                try {
                    console.log(files);
                    obj.FilePath(files[0].filePath);
                    obj.Attachment(files[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                if (self.isSave()) {

                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {

                            app.CaseClose(args);

                        }
                    });
                }
                else {
                    app.CaseClose(args);
                }
            }

        }
        return CaseViewModel;
    });