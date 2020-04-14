require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RewardModel: "Views/Models/RewardModel",
        RewardViewModel: "Views/Reward/RewardViewModel"
    }
});
define(['Enumerator', 'RewardModel', 'RewardViewModel'],
    function (Enumerator, RewardModel, RewardViewModel) {
        var RewardListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "RewardListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myRewardModel = new RewardModel();

            //列表
            self.RewardListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.RewardList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.RewardListGridView.initializer({
                        objectName: "RewardListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.RewardListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.RewardListGridView.dataLoading({
                        url: "api/Reward/GetRecords",
                        model: myRewardModel.Reward,
                        models: self.RewardList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Reward",
                        BusinessObjectType: RewardViewModel,
                        html: "Views/Reward/Reward.html",
                        Method: "New",//New And Search
                        Models: self.RewardList,
                        baseObject: null,
                        callback: function () {
                            self.RewardListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var Reward = self.RewardListGridView.selectedRow;
                    Reward.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Reward/Save", ko.toJSON(Reward), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.RewardListGridView.dataLoading({
                                url: "api/Reward/GetRecords",
                                model: myRewardModel.Reward,
                                models: self.RewardList,
                                data: {
                                    LoadChildren: "NoLoad",
                                    Conditions: self.Conditions,
                                },
                            });
                        }
                        else {
                            throw response.data;
                        }
                    }, function (e) {
                        app.message(e);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.RewardListClose(args);
            };

            

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.RewardListGridView.dataLoading({
                        url: "api/Reward/GetRecords",
                        model: myRewardModel.Reward,
                        models: self.RewardList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.RewardListGridView.dataLoading({
                        url: "api/Reward/GetRecords",
                        model: myRewardModel.Reward,
                        models: self.RewardList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.RewardList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };
            
            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Reward",
                        BusinessObjectType: RewardViewModel,
                        html: "Views/Reward/Reward.html",
                        Models: self.RewardList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return RewardListViewModel;
    });