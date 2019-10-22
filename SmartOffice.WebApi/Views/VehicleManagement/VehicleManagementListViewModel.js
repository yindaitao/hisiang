require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        VehicleManagementModel: "Views/Models/VehicleManagementModel",
    },
});
define(['Enumerator', 'VehicleManagementModel'],
    function (Enumerator, VehicleManagementModel) {
        var VehicleManagementListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "VehicleManagementListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myVehicleManagementModel = new VehicleManagementModel();

            //列表
            self.VehicleManagementGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.VehicleManagementList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            ////有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.VehicleManagementGridView.initializer({
                        objectName: "VehicleManagementGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.VehicleManagementGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    //gridView 加载数据
                    self.VehicleManagementGridView.dataLoading({
                        url: "api/VehicleManagement/GetRecords",
                        model: myVehicleManagementModel.VehicleManagement,
                        models: self.VehicleManagementList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
                            ]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.VehicleManagementGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                ko.utils.arrayForEach(self.VehicleManagementList(), function (item, index) {
                                    if (item.UIStatus() === "Original" || item.UIStatus() === "New") {
                                        //self.VehicleManagementGridView.deleteRow();
                                    } else {
                                        item.UIStatus("Delete");
                                        item.Activated("No");
                                        cacheArr.push(item);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/VehicleManagement/Save", ko.toJSON(cacheArr), function (response) {
                                    self.VehicleManagementGridView.refresh();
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

            }

            //选择行

            self.isSelected = ko.computed(function () {
                return self.VehicleManagementGridView.isSelected();

            });
            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.VehicleManagementList()) {
                    var line = self.VehicleManagementList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var isNull = false;
                    ko.utils.arrayForEach(self.VehicleManagementList(), function (item, index) {
                        if (item.UIStatus() === "New" || item.UIStatus() === "Modify") {
                            if (Common.Utilities.isEmpty(item.Code())) {
                                app.message("第" + (index + 1) + "行,编码不能为空");
                                isNull = true;
                                return false;
                            }
                            if (Common.Utilities.isEmpty(item.Name())) {
                                app.message("第" + (index + 1) + "行,名称不能为空");
                                isNull = true;
                                return false;
                            }
                            if (Common.Utilities.isEmpty(item.PlateNumber())) {
                                app.message("第" + (index + 1) + "行,车牌号不能为空");
                                isNull = true;
                                return false;
                            }
                            if (Common.Utilities.isEmpty(item.BelongToUserId())) {
                                app.message("第" + (index + 1) + "行,请选择所属人");
                                isNull = true;
                                return false;
                            }
                        }
                    });
                    if (isNull) {
                        return false;
                    }

                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.VehicleManagementList()) {
                        var line = self.VehicleManagementList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/VehicleManagement/Save", ko.toJSON(handleDataList), function (response) {
                        self.VehicleManagementGridView.refresh();
                        app.loading(false);
                        toastr.success('保存成功!');
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    self.VehicleManagementGridView.addRow({
                        Code: null,
                        Name: null,
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New",
                        CompanyId: app.user.company(),
                        Activated: "Yes"
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    var fieldName = columnName.Code;
                   
                    self.Conditions.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.VehicleManagementGridView.dataLoading({
                        url: "api/VehicleManagement/GetRecords",
                        model: myVehicleManagementModel.VehicleManagement,
                        models: self.VehicleManagementList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.VehicleManagementGridView.dataLoading({
                        url: "api/VehicleManagement/GetRecords",
                        model: myVehicleManagementModel.VehicleManagement,
                        models: self.VehicleManagementList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            //Sorts: [
                            //    { FieldName: "DocEntry", type: "Descending" }
                            //]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }


            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.VehicleManagementList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                //app.VehicleManagementClose(args);
                if (self.isSave()) {

                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {

                            app.VehicleManagementClose(args);
                        }
                    });
                }
                else {
                    app.VehicleManagementClose(args);
                }
            }

            /////////////选择人员/////////////////////////////////////////////////////////
            {
                //获取执行人
                self.selectUserNameEvent = function (line, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/User/GetUsers",
                            isSingle: true,
                            title: "选择人员",
                            searchField: "名称",
                            primaryKey: "BelongToUserName",
                            init: {
                                fields: [
                                    { name: "UserCode", description: "人员编码", width: 80 },
                                    { name: "UserName", description: "人员名称", width: 100 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.UserCode = ko.observable(entity.UserId);
                                myself.UserName = ko.observable(entity.UserName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                line.BelongToUserId(selectedData.UserCode);
                                line.BelongToUserName(selectedData.UserName);
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    line.BelongToUserId(null);
                                    line.BelongToUserName(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行人的值改变时触发
                self.changeUserNameEvent = function (line, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            line.BelongToUserId(null);
                            line.BelongToUserName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                line.BelongToUserId(response.data[0].UserId);
                                line.BelongToUserName(response.data[0].UserName);
                            } else {
                                self.selectUserNameEvent(line, conditions);
                            }
                        } else {
                            line.BelongToUserId(null);
                            line.BelongToUserName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                    catch (e) {
                        app.message(e);
                    } finally {
                        app.loading(false);
                    }
                }
            }

        }
        return VehicleManagementListViewModel;
    });