require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
    }
});
define(['Enumerator'],
    function (Enumerator) {
        var SalaryDatailListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryInfo";

            //模块Id
            self.modelId = options.modelId;

            ///列数组
            self.fields = ko.observableArray();

            //结果数组
            self.results = ko.observableArray();

            //表格
            self.SalaryDetailGridView = new MagicBox.GridView();

            //薪酬方案类型
            self.salaryItemType = ko.observable("S");

            self.SalarySolutionList = ko.observableArray();
            self.SalarySolutionId = ko.observable();

            self.currentYearMonth = ko.observable();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    console.log("dddddddddddddddddddddddddd");
                    //获取薪资方案
                    self.loadSalarySolution(self.salaryItemType());

                    self.fields([]);
                    self.results([]);

                    //gridView 初始化
                    self.SalaryDetailGridView.initializer({
                        objectName: "SalaryDetailGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results
                    });

                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            //查询按钮
            self.search = function () {
                try {

                    if (Common.Utilities.isEmpty(self.SalarySolutionId())) {
                        toastr.error("请选择薪资方案");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                        toastr.error("请选择薪资月份");
                        return false;
                    }

                    self.loadSalaryData(app.user.company(), self.SalarySolutionId(), self.currentYearMonth(), "");

                } catch (e) {
                    app.message(e);
                }
            }

            //加载薪资数据
            self.loadSalaryData = function (companyId, solutionId, yearMonth, keyValue) {
                app.loading(true);
                var obj = {
                    company: companyId,
                    solution: solutionId,
                    date: yearMonth,
                    keyvalue: keyValue
                };
                self.fields([]);
                self.results([]);
                //报表没有参数
                var args = {
                    url: "api/Salary/GetSalaryDetail",
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json",
                    data: JSON.stringify(obj),
                    dataLoadCompleted: {
                        state: "",
                        Callback: function (state, module) {
                            app.loading(false);
                        }
                    }
                };
                self.SalaryDetailGridView.dataLoading(args);
            }

            //日期变化时2
            self.dataChangedEvent = function (value) {
                try {

                    self.search();

                } catch (e) {
                    app.message(e);
                }
            };

            //获取薪资方案
            self.loadSalarySolution = function (value) {
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "SalaryType", Operation: "EQUAL", ConditionValue: value },
                        ],
                    },
                };
                app.loading(true);
                Common.Utilities.ajax("api/SalarySolution/GetRecords", ko.toJSON(criteria), function (response) {
                    if (response.RecordCount > 0) {
                        ko.utils.arrayForEach(response.data, function (item, index) {
                            self.SalarySolutionList.push({ Code: item["DocEntry"], Name: item["SolutionName"] });
                        });
                        console.log(self.SalarySolutionList()[0]["Code"]);
                        self.SalarySolutionId(self.SalarySolutionList()[0]["Code"]);
                        console.log(self.SalarySolutionId());
                        app.loading(false);
                    }
                }, function (e) {
                    app.message(e);
                });
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalaryDatailListClose(args);
            };

        };
        return SalaryDatailListViewModel;
    });