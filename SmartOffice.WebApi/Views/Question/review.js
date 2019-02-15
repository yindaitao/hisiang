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

            //项目
            self.Question = new myModel.Question({});

            //紧急等级
            self.EngineerList = ko.observableArray([{ Code: "", Name: "" }]);

            //指派的开发人员
            self.Engineer = ko.observable();

            //是否是用户
            self.isUser = ko.observable(false);

            //初始化
            self.initialize = function () {
                try {

                    var flagData = ko.observable(false);

                    Common.Utilities.ajax(options.domain + "/api/Question/GetQuestion", JSON.stringify(options.pramaryKey), function (response) {
                        if (response.RecordCount >= 1) {
                            ko.mapping.fromJS(response.data, {}, self.Question);

                            //赋值
                            self.isUser(self.Question.DiscovererId().toString() === options.userId ? true : false);

                            //获取此项目的开发人员
                            var result = Common.Utilities.ajaxAsync(options.domain + "/api/Project/GetEngineers", self.Question.ProjectId());
                            if (result.RecordCount >= 0) {
                                for (var i = 0; i < result.data.length; i++) {
                                    var engineer = result.data[i];
                                    self.EngineerList.push({ Code: engineer.UserId, Name: engineer.UserName });
                                }
                            }
                        }
                        flagData(true);
                    }, function (error) {
                        WeChatSDK.messageDialog(error);
                    });



                    //gridView 加载数据状态
                    ko.computed(function () {

                        if (flagData() === true) {
                            WeChatSDK.loading(false);
                        }
                        else {
                            WeChatSDK.loading(true);
                        }
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    WeChatSDK.messageDialog(e);
                }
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

            //用户确认此问题已解决
            self.ConfirmEvent = function () {
                try {
                    WeChatSDK.confirmDialog("是否确认此问题已解决？", function () {
                        
                        WeChatSDK.loading(true);
                        self.Question.DocStatus("Close");
                        Common.Utilities.ajax(options.domain + "/api/Question/Confrim", ko.toJSON(self.Question), function (response) {
                            if (response.RecordCount >= 1) {
                                self.initialize();
                            }
                            WeChatSDK.loading(false);
                        }, function (error) {
                            WeChatSDK.messageDialog(error);
                        });
                    }, function () {
                        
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

            var docEntryObj = query.split('&')[0];
            var docEntry = docEntryObj.split("=")[1];
            var userIdObj = query.split('&')[1];
            if (Common.Utilities.isEmpty(userIdObj) === false ) {
                var userId = userIdObj.split("=")[1];
            }

            //View Model
            var vm = new ViewModel({
                domain: domain,
                pramaryKey: docEntry,
                userId: userId
            });

            //绑定
            ko.applyBindings(vm);

            //初始化
            vm.initialize();

        } catch (e) {
            WeChatSDK.messageDialog(e);
        }
    });