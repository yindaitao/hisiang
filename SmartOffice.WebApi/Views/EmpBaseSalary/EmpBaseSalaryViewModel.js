require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator"
    }
});
define(['Enumerator'],
    function (Enumerator) {
        var EmpBaseSalaryViewModel = function (app, options) {
            var self = this;
            //模块Id
            self.modelId = options.modelId;

            self.fields = ko.observableArray();

            self.results = ko.observableArray();

            //列表
            self.EmpBaseSalaryGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.EmpBaseSalaryGridView.initializer({
                        objectName: "EmpBaseSalaryGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results
                    });

                    var obj = {
                        UserName: "",
                        Organization: ""
                    };

                    self.fields([]);
                    self.results([]);
                    //报表没有参数
                    var args = {
                        url: "api/Salary/GetEmpBaseSalaryRecords",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: JSON.stringify(obj)
                    };
                    self.EmpBaseSalaryGridView.dataLoading(args);
                } catch (e) {
                    app.message(e);
                }
                app.loading(false);
            };
            //事件处理
            {
                self.InputChangeEvent = function(pIndex, cIndex) {
                    console.log("父索引;" + pIndex);console.log("子索引;" + cIndex);
                };
            }
            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.EmpBaseSalaryClose(args);
            };

        };
        return EmpBaseSalaryViewModel;
    });