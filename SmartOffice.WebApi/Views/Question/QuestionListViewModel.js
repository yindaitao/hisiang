require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        QuestionModel: "Views/Models/QuestionModel",
        QuestionViewModel: "Views/Question/QuestionViewModel",
    },
});
define(['Enumerator', 'QuestionModel', 'QuestionViewModel'],
    function (Enumerator, QuestionModel, QuestionViewModel) {
        var QuestionListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "QuestionListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myQuestionModel = new QuestionModel();

            //列表
            self.QuestionListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.QuestionList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.QuestionListGridView.initializer({
                        objectName: "QuestionListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 15,
                    });

                    //gridView 加载数据
                    self.QuestionListGridView.dataLoading({
                        url: "api/Question/GetRecords",
                        model: myQuestionModel.Question,
                        models: self.QuestionList,
                        data: {
                            LoadChildren: "NoLoad",
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.QuestionListGridView.loading();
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.QuestionListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Question",
                        BusinessObjectType: QuestionViewModel,
                        html: "Views/Question/Question.html",
                        baseObject: value,
                        callback: function () {
                            self.QuestionListGridView.refresh();
                        }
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
                    
                    //获取选中行的 DocEntry
                    var Question = self.QuestionListGridView.selectedRow;
                    
                    if (Question.Closed()==='Yes') {
                        app.message("已关闭问题不能刪除");
                        return false;
                    }
                    Question.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Question/Save", ko.toJSON(Question), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.QuestionListGridView.dataLoading({
                                url: "api/Question/GetRecords",
                                model: myQuestionModel.Question,
                                models: self.QuestionList,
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

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Question",
                        BusinessObjectType: QuestionViewModel,
                        html: "Views/Question/Question.html",
                        Method: "New",//New And Search
                        Models: self.QuestionList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                } finally {
                    app.loading(false);
                }
            }

            //搜索
            //self.searchEvent = function (columnName, fieldValue) {
            //    try {
            //        var conds = [];
            //        if (!Common.Utilities.isEmpty(fieldValue)) {
            //            if (Common.Utilities.isEmpty(columnName.Code)) {
            //                app.message("请选择查询依据的字段名称");
            //                return;
            //            }
            //            conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
            //        }
            //        self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
            //        //gridView 加载数据
            //        self.QuestionListGridView.dataLoading({
            //            url: "api/Question/GetRecords",
            //            model: myQuestionModel.Question,
            //            models: self.QuestionList,
            //            data: {
            //                LoadChildren: "NoLoad",
            //                Conditions: conds,
            //            }
            //        });
            //    } catch (e) {
            //        app.message(e);
            //    }
            //}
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
                    self.QuestionListGridView.dataLoading({
                        url: "api/Question/GetRecords",
                        model: myQuestionModel.Question,
                        models: self.QuestionList,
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
                    self.QuestionListGridView.dataLoading({
                        url: "api/Question/GetRecords",
                        model: myQuestionModel.Question,
                        models: self.QuestionList,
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

            //advancedSearchEvent
            //self.advancedSearchEvent = function (cons) {
            //    try {
            //        cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
            //        //gridView 加载数据
            //        self.BorrowRequestListGridView.dataLoading({
            //            url: "api/BorrowRequest/GetRecords",
            //            model: myBorrowRequestModel.BorrowRequest,
            //            models: self.BorrowRequestList,
            //            data: {

            //                LoadChildren: "NoLoad",
            //                Conditions: cons,
            //                Sorts: [
            //                    { FieldName: "DocEntry", type: "Descending" }
            //                ]
            //            },
            //        });
            //    } catch (e) {
            //        app.message(e);
            //    }
            //}

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.QuestionList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return QuestionListViewModel;
    });