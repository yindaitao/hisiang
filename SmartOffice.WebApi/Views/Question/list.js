require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "../../Common/Enumerator",
        WeChatSDK: "../../Common/WeChatSDK",
        QuestionModel: "../../Views/Models/QuestionModel",
    },
});
define(['Enumerator', 'WeChatSDK', 'QuestionModel', '../../Common/common.js',],
    function (Enumerator, WeChatSDK, QuestionModel) {
        var ViewModel = function (options) {
            var self = this;

            //模块信息
            self.myName = "QuestionReviewinfo";

            //模块Id
            self.modelId = options.modelId;

            //业务 Model
            var myModel = new QuestionModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //问题
            self.Question = new myModel.Question({});

            //问题列表
            self.QuestionList = ko.observableArray();

            //项目
            self.ProjectList = ko.observableArray();
            self.selectedProjectList = ko.observable([""]);
            self.selectedProjectNameList = ko.observable([""]);

            //初始化
            self.initialize = function () {
                try {
                    var flagData = ko.observable(false);
                    //获取当前用户所拥有的项目
                    Common.Utilities.ajax(options.domain + "/api/Project/GetOnwerProjects", options.userId, function (response) {
                        if (response.RecordCount >= 1) {
                            for (var i = 0; i < response.data.length; i++) {
                                var project = response.data[i];
                                self.ProjectList.push({ Code: project.ProjectId, Name: project.ProjectName });
                            }
                            self.selectedProjectList([self.ProjectList()[0].Code]);
                            self.selectedProjectNameList([self.ProjectList()[0].Name]);
                            getQuestionList(self.selectedProjectList());
                        }
                        flagData(true);
                    }, function (error) {
                        WeChatSDK.messageDialog(error);
                    });

                    /*-------------------------------------------------------------*/
                    //TODO
                    WeChatSDK.loading(false);
                } catch (e) {
                    WeChatSDK.messageDialog(e);
                }
            }

            var getQuestionList = function (selectedProjectList) {
                var cons = [];
                for (var i in selectedProjectList) {
                    var projectId = selectedProjectList[i];
                    cons.push({ FieldName: "ProjectId", Operation: "EQUAL", ConditionValue: projectId, Relationship: "OR" });
                }
                if (cons.length > 0) {
                    delete cons[cons.length - 1]["Relationship"];
                }
                var criteria = {
                    type: "Search",
                    Parameter: {
                        rowsPerPage: 15,
                        pageIndex: 1,
                        Conditions: cons,
                        Sorts: [
                            { FieldName: "DocEntry", type: "Descending" }
                        ]
                    },
                };
                //获取项目未指派的数据
                Common.Utilities.ajax(options.domain + "/api/Question/GetQuestions", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 0) {
                        ko.mapping.fromJS(response.data, {}, self.QuestionList);
                    }
                });
            }

            //提交
            self.summitEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.Engineer())) {
                        WeChatSDK.messageDialog("请指派处理人员");
                        return;
                    }
                    WeChatSDK.loading(true);
                    self.Question.SolverId(self.Engineer());
                    self.Question.ConfirmorId(self.Question.ProjectManagerId());
                    self.Question.ConfirmDatetime((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                    Common.Utilities.ajax(options.domain + "/api/Question/Assign", ko.toJSON(self.Question), function (response) {
                        if (response.RecordCount >= 1) {
                            self.initialize();
                        }
                        WeChatSDK.loading(false);
                    }, function (error) {
                        WeChatSDK.messageDialog(error);
                    });
                } catch (e) {
                    WeChatSDK.messageDialog(e);
                }
            }

        }

        try {
            //加载中提示
            WeChatSDK.loading(true);
            var domain = location.origin;
            var query = location.search.split('?')[1];
            var userId = query.split('=')[1];

            //View Model
            var vm = new ViewModel({
                domain: domain,
                userId: userId
            });

            //绑定
            ko.applyBindings(vm);

            //初始化
            vm.initialize();

            this["app"] = vm;

        } catch (e) {
            WeChatSDK.messageDialog(e);
        }
    });