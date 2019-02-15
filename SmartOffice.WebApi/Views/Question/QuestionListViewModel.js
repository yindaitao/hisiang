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



            //勾选框状态变量
            self.checkState = ko.observable("No");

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



            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.QuestionListGridView.initializer({
                        objectName: "QuestionListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 20,
                    });

                    //gridView 加载数据
                    self.QuestionListGridView.dataLoading({
                        url: "api/Question/GetQuestions",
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

            //已解决
            self.resolved = ko.observable();

            //未解决
            self.unsolved = ko.observable();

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
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/



            //勾选事件
            self.checkEvent = function () {
                for (var i = 0; i < self.QuestionList().length; i++) {
                    var Question = self.QuestionList()[i];
                    if (Common.Utilities.isEmpty(Question.ConfirmorName()) === false) {
                        Question.Choosed(false);
                    }
                    else {
                        if (self.checkState() === "Yes") {
                            Question.Choosed(true);
                        }
                        else {
                            Question.Choosed(false);
                        }
                    }
                }
            }





            //筛选事件
            self.screenEvent = function () {
                console.log(1)
                var cons = [];
                if (self.resolved() === "Yes") {
                    if (cons.length > 0) {
                        cons[cons.length - 1]["Relationship"] = "OR";
                    }
                    cons.push({ FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O" });
                }
                if (self.unsolved() === "Yes") {
                    if (cons.length > 0) {
                        cons[cons.length - 1]["Relationship"] = "OR";
                    }
                    cons.push({ FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C" });
                }
            }
            //删除按钮的提示事件
            self.tipsEvent = function () {
                try {
                    //获取选中行的 QuestionId
                    //var Question = self.QuestionListGridView.selectedRow;//.QuestionId();
                    app.message("确认人未确认，是否要删除此问题？", "YesNo", function (result) {
                        if (result) {
                            for (var i = 0; i < self.QuestionList().length; i++) {
                                var Question = self.QuestionList()[i];

                                if (Question.Choosed() === true) {
                                    if (Common.Utilities.isEmpty(Question.ConfirmorName()) === false) {
                                        app.message("确认人已确认，不可删除！可以点关单按钮");
                                        return;
                                    }
                                    else {
                                        self.deleteEvent(Question);     //删除   
                                    }
                                }
                            }
                            app.message("删除成功！");
                        }
                        else {
                            return;
                        }
                    });


                } catch (e) {
                    app.message(e);
                } finally {
                }
            }
            //删除事件
            self.deleteEvent = function (Question) {
                try {
                    app.loading(true);

                    ////获取选中行的 QuestionId
                    //var Question = self.QuestionListGridView.selectedRow;//.QuestionId();

                    Question.UIStatus("Delete");

                    Common.Utilities.ajax("/api/Question/Save", ko.toJSON(Question), function (response) {
                        if (response.RecordCount >= 1) {

                            self.searchEvent();

                        }
                        else {
                            app.message(response.data);
                        }
                    }, function (e) {
                        app.message(e);
                    });


                } catch (e) {
                    app.message(e);
                }
                finally {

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
            self.searchEvent = function (columnName, fieldValue, conditions) {
                try {
                    var fieldName = null;
                    var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    for (var i = 0; i < ths.length; i++) {
                        var th = ths[i];
                        var name = $(th).select(".cell-nowrap").text()
                        if (name === columnName) {
                            var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                            if (Common.Utilities.isEmpty(bindvalue)) break;
                            fieldName = bindvalue.split(',')[0].split(':')[1];
                            break;
                        }
                    }
                    var cons = [{ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue }];
                    if (Common.Utilities.isEmpty(fieldValue)) { cons = []; }
                    //if (!!!fieldValue) { cons = null; }


                    if (self.resolved() === "Yes" && self.unsolved() === "Yes") {
                        if (cons.length > 0) {
                            cons[cons.length - 1]["Relationship"] = "And";
                        }
                        cons.push({ BracketOpenNum: 1, FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", Relationship: "Or" });
                        cons.push({ FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", BracketCloseNum: 1 });
                    }

                    else {
                        if (self.resolved() === "Yes") {
                            if (cons.length > 0) {
                                cons[cons.length - 1]["Relationship"] = "And";
                            }
                            cons.push({ BracketOpenNum: 1, FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", BracketCloseNum: 1 });
                        }
                        if (self.unsolved() === "Yes") {
                            if (cons.length > 0) {
                                cons[cons.length - 1]["Relationship"] = "And";
                            }
                            cons.push({ BracketOpenNum: 1, FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", BracketCloseNum: 1 });
                        }
                    }

                    //gridView 加载数据
                    self.QuestionListGridView.dataLoading({
                        url: "/api/Question/GetQuestions",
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

            //导出事件
            self.exportEvent = function () { }

            //高级查询功能
            self.advancedSearchEvent = function (conditions) {
                try {
                    //gridView 加载数据
                    self.QuestionListGridView.dataLoading({
                        url: "/api/Question/GetQuestions",
                        model: myQuestionModel.Question,
                        models: self.QuestionList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            }
        }
        return QuestionListViewModel;

    });


