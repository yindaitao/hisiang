
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        QuestionModel: "Views/Models/QuestionModel",
    },
});
define(['Enumerator', 'QuestionModel'],
    function (Enumerator, QuestionModel) {
        return function QuestionViewModel(app, options) {
            var self = this;

            //模块信息
            self.myName = "Questioninfo";

            //模块Id
            self.modelId = options.modelId;

            //业务 Model
            var myModel = new QuestionModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //项目
            self.Question = new myModel.Question({});

            ////紧急等级
            //self.EmergencyRatingList = ko.observableArray([
            //    { Code: 1, Name: 1 },
            //    { Code: 2, Name: 2 },
            //    { Code: 3, Name: 3 },
            //    { Code: 4, Name: 4 },
            //    { Code: 5, Name: 5 },
            //    { Code: 6, Name: 6 },
            //    { Code: 7, Name: 7 },
            //    { Code: 8, Name: 8 },
            //    { Code: 9, Name: 9 },
            //    { Code: 10, Name: 10 },
            //]);

            //初始化
            self.initialize = function () {
                try {
                    var flagData = ko.observable(false);

                    /*-------------------------------------------------------------*/
                    if (options.Method !== "New") {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/Question/GetQuestions", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Question, response.data[0], self.Question);
                            }
                            flagData(true);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.Question, "", self.Question);
                        flagData(true);
                    }



                    //gridView 加载数据状态
                    ko.computed(function () {

                        if (flagData() === true) {
                            //if ((self.Question.Activated() === "No")
                            //) {
                            //    self.OrderEdit(true);
                            //} else {
                            //    self.OrderEdit(false);
                            //}
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            }
           

            /*=====================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DiscovererId(app.user.userId());
                bindUIModel.DiscovererName(app.user.userName());
                bindUIModel.DiscoverDatetime((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

            }

            //事件
            {
                
                //保存
                self.saveEvent = function () {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Question.ProjectId())) {
                            app.message("项目不能为空");
                            return;
                        }

                        Common.Utilities.ajax("/api/Question/Save", ko.toJSON(self.Question), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Question, response.data, self.Question);
                                if (options.Method === "Search") {
                                    Common.Utilities.InitNewObject(myModel.Question, response.data, options.baseObject);
                                }
                                else {
                                    //保存数据为列表列第一条
                                    options.Models.splice(0,0 ,new myModel.Question(response.data));
                                    self.newEvent();
                                }
                                app.message("保存成功！");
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
                };                                           
            }                                               
        }
    });