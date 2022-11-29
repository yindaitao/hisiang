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
            self.AttendGridView = new MagicBox.GridView();

            //有需要保存的数据
            self.isSave = ko.observable(false);

            self.AttendanceFields = ko.observableArray();

            //绑定对象到UI
            self.AttendanceItemList = ko.observableArray();

            //excel开始行
            self.ExcelStartRow = ko.observableArray();

            var initObj = null;

            //通用查询条件
            self.Conditions = [
                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //条件
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "InitKey", Operation: "EQUAL", ConditionValue: "ExcelStartRow", Relationship: "AND" }
                            ]
                        }
                    };
                    var res = Common.Utilities.ajaxAsync("api/Initialize/GetRecords", criteria);
                    if (res.RecordCount > 0) {
                        initObj = res.data;
                        self.ExcelStartRow(res.data[0]["InitValue"]);
                    }

                    self.AttendGridView.initializer({
                        objectName: "AttendGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State1 = self.AttendGridView.loading();
                        if (State1 === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });


                    //gridView 加载数据
                    self.AttendGridView.dataLoading({
                        url: "api/AttendanceItem/GetRecords",
                        model: myAttendanceItemModel.AttendanceItem,
                        models: self.AttendanceItemList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [],//self.Conditions
                            Sorts: [
                                { FieldName: "VisOrder", type: "Ascending" }
                            ]
                        },
                    });

                    self.isSave = ko.computed(function () {
                        var result = ko.observable(false);
                        ko.utils.arrayForEach(self.AttendanceItemList(), function (line, index) {
                            if (line.Status() === true || line.UIStatus() !== "Original")
                                result(true);
                        });
                        return result();
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            var DeleteDataList3 = [];

            self.addLineEvent = function () {
                try {

                    self.AttendGridView.addRow({
                        Activated: "Yes",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        CompanyId: app.user.company(),
                        UIStatus: "New",
                    }, false);

                } catch (e) {
                    app.message(e);
                }
            }

            //删除选择的人员
            self.deleteEvent = function () {
                try {
                    if (self.AttendGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {

                                var cacheArr = [];
                                var data = self.AttendGridView.selectedRow;
                                data.UIStatus("Delete");
                                data.Activated("No");
                                cacheArr.push(data);

                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/AttendanceItem/Save", ko.toJSON(cacheArr), function (response) {
                                    self.AttendGridView.refresh();
                                    toastr.success('删除成功!');
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } else {
                        app.message("未选中行");
                    }
                } catch (e) {
                    app.message(e);
                }
            };


            //保存
            self.saveEvent = function () {
                try {
                    app.loading(true);
                    var handleDataList = [];

                    for (var i in self.AttendanceItemList()) {
                        var line = self.AttendanceItemList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            handleDataList.push(line);
                        }
                    }

                    DeleteDataList3.forEach(function (line) {
                        handleDataList.push(line);
                    });

                    Common.Utilities.ajax("api/AttendanceItem/Save", ko.toJSON(handleDataList), function (response) {
                        self.AttendGridView.refresh();
                        app.loading(false);
                        toastr.success('保存成功!');
                        DeleteDataList3 = [];
                    }, function (error) {
                        app.message(error);
                    });

                    var initList = initObj;
                    initList[0]["UIStatus"] = "Modify";
                    initList[0]["InitValue"] = self.ExcelStartRow();
                    Common.Utilities.ajax("api/Initialize/Save", ko.toJSON(initList), function (response) {
                        self.AttendGridView.refresh();
                        app.loading(false);
                        toastr.success('保存成功!');
                        DeleteDataList3 = [];
                    }, function (error) {
                        app.message(error);
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("有未保存数据，是否要关闭此窗体？", "YesNo", function (result) {
                        if (result) {
                            app.AttendanceItemClose(args);
                        }
                    });
                }
                else {
                    app.AttendanceItemClose(args);
                }
            }

        }
        return AttendanceItemViewModel;
    });