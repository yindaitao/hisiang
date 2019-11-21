require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        //AttendanceRecordModel: "Views/Models/AttendanceRecordModel"
    }
});
define(['Enumerator'/*, 'AttendanceRecordModel'*/],
    function (Enumerator/*, AttendanceRecordModel*/) {
        var AttendanceRecordViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AttendanceRecordInfo";

            //模块Id
            self.modelId = options.modelId;

            ////Model
            //var myModel = new AttendanceRecordModel();

            //列表
            self.AttendanceRecordGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AttendanceRecord = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AttendanceRecordGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.AttendanceRecordGridView.initializer({
                        objectName: "AttendanceRecordGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.AttendanceRecordGridView.dataLoading({
                        url: "api/AttendanceRecord/GetRecords",
                        model: myModel.AttendanceRecord,
                        models: self.AttendanceRecord,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.AttendanceRecordClose(args);
                        }
                    });
                }
                else {
                    app.AttendanceRecordClose(args);
                }
            };

        };
        return AttendanceRecordViewModel;
    });