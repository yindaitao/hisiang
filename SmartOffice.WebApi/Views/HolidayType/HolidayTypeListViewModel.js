require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        HolidayTypeModel: "Views/Models/HolidayTypeModel"
    }
});
define(['Enumerator', 'HolidayTypeModel'],
    function (Enumerator, HolidayTypeModel) {
        var HolidayTypeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "HolidayTypeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myHolidayTypeModel = new HolidayTypeModel();

            //列表
            self.HolidayTypeGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.HolidayTypeList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.HolidayTypeGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.HolidayTypeGridView.initializer({
                        objectName: "HolidayTypeGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.HolidayTypeGridView.dataLoading({
                        url: "api/HolidayType/GetRecords",
                        model: myHolidayTypeModel.HolidayType,
                        models: self.HolidayTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                
            };
            
            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.HolidayTypeGridView.dataLoading({
                        url: "api/HolidayType/GetRecords",
                        model: myHolidayTypeModel.HolidayType,
                        models: self.HolidayTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };
            
            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.HolidayTypeGridView.dataLoading({
                        url: "api/HolidayType/GetRecords",
                        model: myHolidayTypeModel.HolidayType,
                        models: self.HolidayTypeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.HolidayTypeList());
                    Common.Utilities.downloadForJS(data);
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
                            app.HolidayTypeListClose(args);
                        }
                    });
                }
                else {
                    app.HolidayTypeListClose(args);
                }
            };

            

        };
        return HolidayTypeListViewModel;
    });