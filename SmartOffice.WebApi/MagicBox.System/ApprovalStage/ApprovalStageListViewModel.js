require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ApprovalStageModel: "MagicBox.System/Models/ApprovalStageModel",
        ApprovalStageViewModel: "MagicBox.System/ApprovalStage/ApprovalStageViewModel",
    },
});
define(['Enumerator', 'ApprovalStageModel', 'ApprovalStageViewModel'],
    function (Enumerator, ApprovalStageModel, ApprovalStageViewModel) {
        var ApprovalStageListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ApprovalStageListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myApprovalStageModel = new ApprovalStageModel();

            //列表
            self.ApprovalStageListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ApprovalStageList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.ApprovalStageListGridView.initializer({
                        objectName: "ApprovalStageListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ApprovalStageListGridView.loading();
                        app.loading(State);
                    });

                    //gridView 加载数据
                    self.ApprovalStageListGridView.dataLoading({
                        url: "api/ApprovalStage/GetApprovalStages",
                        model: myApprovalStageModel.ApprovalStage,
                        models: self.ApprovalStageList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
                            ]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.ApprovalStageListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ApprovalStage",
                        BusinessObjectType: ApprovalStageViewModel,
                        html: "MagicBox.System/ApprovalStage/ApprovalStage.html",
                        Models: self.ApprovalStageList,
                        baseObject: value,
                    };

                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 Code
                    var code = self.ApprovalStageListGridView.selectedRow.Code();
                    //根据选中行的 Code 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "Code", Operation: "EQUAL", ConditionValue: code },
                            ],
                        },
                    };

                    Common.Utilities.ajax("/api/ApprovalStage/GetApprovalStages", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var ApprovalStage = response.data[0];

                            ApprovalStage.Activated = "No";

                            Common.Utilities.ajax("/api/ApprovalStage/Save", ko.toJSON(ApprovalStage), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.ApprovalStageListGridView.dataLoading({
                                        url: "api/ApprovalStage/GetApprovalStages",
                                        model: myApprovalStageModel.ApprovalStage,
                                        models: self.ApprovalStageList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [
                                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                            ]
                                        },
                                    });
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                app.message(e);
                            });
                        }
                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "ApprovalStage",
                        BusinessObjectType: ApprovalStageViewModel,
                        html: "MagicBox.System/ApprovalStage/ApprovalStage.html",
                        Method: "New",//New And Search
                        Models: self.ApprovalStageList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }
             //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        return;
                    }
                    var fieldName = columnName.Code;
                    //var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    //for (var i = 0; i < ths.length; i++) {
                    //    var th = ths[i];
                    //    var name = $(th).select(".cell-nowrap").text()
                    //    if (name === columnName) {
                    //        var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                    //        fieldName = bindvalue.split(',')[0].split(':')[1];
                    //        break;
                    //    }
                    //}     

                    //gridView 加载数据
                    self.ApprovalStageListGridView.dataLoading({
                        url: "api/ApprovalStage/GetApprovalStages",
                        model: myApprovalStageModel.ApprovalStage,
                        models: self.ApprovalStageList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue }
                            ]
                        },
                    });

                } catch (e) {
                    app.message(e);
                }
            }
        }
        return ApprovalStageListViewModel;
    });