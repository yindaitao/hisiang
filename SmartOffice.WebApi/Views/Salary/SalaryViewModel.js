require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryModel: "Views/Models/SalaryModel",
        SalaryDetailViewModel: "Views/Salary/SalaryDetailViewModel"
    }
});
define(['Enumerator', 'SalaryModel', 'SalaryDetailViewModel'],
    function (Enumerator, SalaryModel, SalaryDetailViewModel) {
        var SalaryViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new SalaryModel();

            //列表
            self.SalaryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.Salary = new myModel.Salary({});

            //绑定对象到UI
            self.SalaryList = ko.observableArray();

            //当前月份
            self.currentYearMonth = ko.observable();

            self.fields = ko.observableArray();

            self.results = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            self.selectedRowCount = ko.observable(-1);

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


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalaryGridView.loading();
                        if (State === false)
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
                //日期变化时
                self.dataChangedEvent = function (value) {
                    try {
                        self.fields([]);
                        self.results([]);
                        //报表没有参数
                        var args = {
                            url: "api/Salary/GetRecords",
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