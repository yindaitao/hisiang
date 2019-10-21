require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        LeaveViewModel:"Views/Models/LeaveViewModel"
    }
});
define(['Enumerator','LeaveViewModel'],
    function (Enumerator, LeaveViewModel) {
        var LeaveListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "LeaveListInfo";
            
            //模块Id
            self.modelId = options.modelId;

            //Model
            var myLeaveViewModel = new LeaveViewModel();

            //列表
            self.LeaveListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.LeaveList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.LeaveListGridView.initializer({
                        objectName: "LeaveListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.LeaveListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.LeaveListGridView.dataLoading({
                        url: "api/Leave/GetRecords",
                        model: myLeaveViewModel.Leave,
                        models: self.LeaveList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

        };
        return LeaveListViewModel;
    });