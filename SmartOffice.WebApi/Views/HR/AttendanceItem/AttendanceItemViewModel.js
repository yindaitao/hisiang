require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AttendanceItemModel: "Views/Models/AttendanceItemModel",
    },
});
define(['Enumerator', 'AttendanceItemModel'],
    function (Enumerator, AttendanceItemModel) {
        var AttendanceItemViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AttendanceItemInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAttendanceItemModel = new AttendanceItemModel();

            //列表
            self.AttendLeftGridView = new MagicBox.GridView();
            self.AttendRightGridView = new MagicBox.GridView();

            self.AttendanceFields = ko.observableArray();
            //绑定对象到UI
            self.AttendanceItem = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.AttendLeftGridView.initializer({
                        objectName: "AttendLeftGridView",
                        tableId: self.modelId + "-left-gridview",
                    });
                    self.AttendRightGridView.initializer({
                        objectName: "AttendLeftGridView",
                        tableId: self.modelId + "-right-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State1 = self.AttendLeftGridView.loading();
                        var State2 = self.AttendLeftGridView.loading();
                        if (State1 === false || State2 === false)
                            app.loading(false);
                        else
                            app.loading(true); s
                    });

                    ////gridView 加载数据
                    //self.AttendanceItemGridView.dataLoading({
                    //    url: "api/AttendanceItem/GetRecords",
                    //    model: myAttendanceItemModel.AttendanceItem,
                    //    models: self.AttendanceItem,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: [],//self.Conditions
                    //        //Sorts: [
                    //        //    { FieldName: "CreateDate", type: "Descending" }
                    //        //]
                    //    },
                    //});

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };


            /*=========================================================*/

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };

                app.AttendanceItemClose(args);
            }

        }
        return AttendanceItemViewModel;
    });