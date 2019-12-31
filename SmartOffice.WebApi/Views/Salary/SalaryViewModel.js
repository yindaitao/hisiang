require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryStatusModel: "Views/Models/SalaryStatusModel",
        SalaryDetailViewModel: "Views/Salary/SalaryDetailViewModel"
    }
});
define(['Enumerator', 'SalaryStatusModel', 'SalaryDetailViewModel'],
    function (Enumerator, SalaryStatusModel, SalaryDetailViewModel) {
        var SalaryViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new SalaryStatusModel();

            //列表
            self.SalaryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalaryStatus = new myModel.SalaryStatus({});

            //当前月份
            self.currentYearMonth = ko.observable();

            self.fields = ko.observableArray();

            self.results = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            self.selectedRowCount = ko.observable(-1);

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.SalaryGridView.initializer({
                        objectName: "SalaryGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results
                    });

                    flagData(true);

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalaryGridView.loading();
                        if (flagData() === true && State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });


                } catch (e) {
                    app.message(e);
                }
            };

            //按钮事件
            {
                //获取薪资状态表数据
                var getSalaryStatusData = function (value) {
                    var criteria = {
                        type: options.Method,
                        Parameter: {
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4), Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: value.substr(value.length - 2, 2), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/Salary/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.SalaryStatus, response.data[0], self.SalaryStatus);
                        } else {
                            self.SalaryStatus.Approve("No");
                            self.SalaryStatus.Canceled("No");
                        }
                        flagData(true);
                    }, function (error) {
                        flagData(false);
                        app.message(error);
                    });
                }

                //日期变化时
                self.dataChangedEvent = function (value) {
                    try {

                        //获取薪资状态表数据
                        getSalaryStatusData(value);

                        //获取薪资明细
                        self.fields([]);
                        self.results([]);
                        //报表没有参数
                        var args = {
                            url: "api/Salary/GetSalaryDetail",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: value
                        };
                        self.SalaryGridView.dataLoading(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //重新计算，刷新
                self.salaryCalculateEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                            app.message("请选择计算薪资的月份");
                            return;
                        }
                        self.fields([]);
                        self.results([]);
                        //报表没有参数
                        var args = {
                            url: "api/Salary/SalaryCalculate",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: self.currentYearMonth()
                        };
                        self.SalaryGridView.dataLoading(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //编辑某人工资数据
                self.editSomebodySalaryEvent = function myfunction() {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            modelForm: true,
                            BusinessObjectName: "SalaryDetail",
                            BusinessObjectType: SalaryDetailViewModel,
                            html: "Views/Salary/SalaryDetail.html",
                            Method: "Search",
                            Models: null,
                            baseObject: {
                                EmployeeId: function () {
                                    return self.results()[self.SalaryGridView.selectedRowIndex]["工号"];
                                },
                                Year: function () {
                                    return self.currentYearMonth().substr(0, 4);
                                },
                                Month: function () {
                                    return self.currentYearMonth().substr(self.currentYearMonth().length - 2, 2);
                                }
                            },
                            callback: function () {
                                self.SalaryGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //提交审核
                self.sbumitApproveEvent = function () {
                    try {
                        app.loading(true);

                        //获取提交内容的系统给出的提示内容
                        var result = Common.Utilities.ajaxAsync("api/Salary/GetSalaryApproveContent", self.currentYearMonth());
                        if (result.RecordCount >= 1) {
                            self.SalaryStatus.Remarks(result.data);
                        }

                        var htmlContent = Common.Utilities.getHtmlString("Views/Salary/SalaryApprove.html");
                        //使用正则全部匹配
                        var reg = new RegExp("HtmlStringTemplate", "g");
                        var newString = self.modelId;
                        htmlContent = htmlContent.replace(reg, newString);

                        var args = {
                            init: {
                                title: "工资表审批",
                                data: {
                                    SalaryStatus: self.SalaryStatus,
                                },
                                htmlContent: htmlContent
                            },
                            bindEventHandle: {
                                confirm: function () {
                                    var thisSelf = this;

                                    Common.Utilities.ajax("api/Salary/Save", ko.toJSON(self.SalaryStatus),
                                        //执行成功
                                        function (response) {
                                            if (response.RecordCount >= 1) {

                                                //获取薪资状态表数据
                                                getSalaryStatusData(self.currentYearMonth());
                                            }
                                            else {
                                                app.message(response.data);
                                            }
                                        },
                                        //执行错误
                                        function (e) {
                                            app.message(e);
                                        }
                                    );

                                    //
                                    console.log("提交审批");

                                    thisSelf.closing();
                                },
                                cancel: function () {
                                    var thisSelf = this;
                                    thisSelf.closing();
                                }
                            }
                        };
                        Common.message.ShowCustomer(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审核进度
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.SalaryStatus.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalaryClose(args);
            };

        };
        return SalaryViewModel;
    });