require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WorkRecordModel: "Views/Models/WorkRecordModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel",
    }
});
define(['Enumerator', 'WorkRecordModel', 'DataAuthorizationModel'],
    function (Enumerator, WorkRecordModel, DataAuthorizationModel) {
        var WorkRecordListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "WorkRecordListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new WorkRecordModel();

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

            //列表
            self.WorkRecordGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.WorkRecordList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;//myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.WorkRecordGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.WorkRecordGridView.initializer({
                        objectName: "WorkRecordGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.WorkRecordGridView.dataLoading({
                        url: "api/WorkRecord/GetRecords",
                        model: myModel.WorkRecord,
                        models: self.WorkRecordList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "CheckDatetime", type: "Descending" }
                            ]
                        },
                        //dataLoadCompleted: {
                        //    state: "",
                        //    Callback: function (state, module) {
                        //        self.isSave(false);
                        //    }
                        //}
                    });
                    self.ValidateDataAuthorization();
                } catch (e) {
                    app.message(e);
                }
            };

            /*HR补打卡*/
            {
                self.ValidateDataAuthorization = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "WorkRecordList", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/DataAuthorization/GetDataAuthorizationList", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myDataAuthor.DataAuthorization, response.data[0], self.DataAuthorization);
                        }
                    }, function (error) {
                        throw error;
                    });
                };
                self.APIController = function (obj) {
                    self[obj()]();
                };
                self.HRCancel = function () {
                    self.copyEvent1();
                };
            }

            //添加事件
            self.newEvent = function () {
                try {
                    self.WorkRecordGridView.addRow({
                        Year: null,
                        Name: null,
                        Date: null,
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New"
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.WorkRecordGridView.selectedRow)) {
                        app.message("未选中行");
                        return;
                    }
                    app.message("是否删除选中的行？", "YesNo", function (result) {
                        if (result) {
                            var line = self.WorkRecordGridView.selectedRow;
                            if (line.UIStatus() === "New") {
                                self.WorkRecordGridView.deleteRow();
                            } else {
                                app.loading(true);
                                line.UIStatus("Delete");
                                Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON([line]), function (response) {
                                    self.WorkRecordGridView.refresh();
                                    app.message("操作成功！");
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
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
                    self.WorkRecordGridView.dataLoading({
                        url: "api/WorkRecord/GetRecords",
                        model: myModel.WorkRecord,
                        models: self.WorkRecordList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "CheckDatetime", type: "Descending" }
                            ]
                        },
                        //dataLoadCompleted: {
                        //    state: "",
                        //    Callback: function (state, module) {
                        //        self.isSave(false);
                        //    }
                        //}
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.WorkRecordList()) {
                    var line = self.WorkRecordList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var sp = self.WorkRecordList();
                    for (var item in sp) {
                        if (Common.Utilities.isEmpty(sp[item].UserName()) || Common.Utilities.isEmpty(sp[item].CheckDatetime()) || Common.Utilities.isEmpty(sp[item].CheckType())) {
                            app.message("打卡用户名称、打卡时间、打卡类型不能为空！！");
                            return;
                        }
                    }
                    app.loading(true);
                    var WorkRecordList = [];
                    for (var i in self.WorkRecordList()) {
                        var line = self.WorkRecordList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                            WorkRecordList.push(line);
                        }
                    }
                    Common.Utilities.ajax("api/WorkRecord/Save", ko.toJSON(WorkRecordList), function (response) {
                        self.WorkRecordGridView.refresh();
                        app.loading(false);
                        toastr.success('保存成功!'); app.loading(false);
                    }, function (error) {
                        app.message(error);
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
                    self.WorkRecordGridView.dataLoading({
                        url: "api/WorkRecord/GetRecords",
                        model: myModel.WorkRecord,
                        models: self.WorkRecordList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "CheckDatetime", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.WorkRecordList());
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
                            app.WorkRecordListClose(args);
                        }
                    });
                }
                else {
                    app.WorkRecordListClose(args);
                }
            };

            var line = null;
            //复制
            self.copyEvent1 = function () {
                var i = 0;
                ko.utils.arrayForEach(self.WorkRecordList(), function (item, index) {
                    console.log(item.Choosed());
                    if (item.Choosed()) { i++; line = item; line = item; }
                });
                if (i !== 1) {
                    toastr.warning("请选择一条数据进行复制操作");
                    return false;
                }
                toastr.success("复制成功");
                self.WorkRecordGridView.addRow({
                    UserName: line.UserName(),
                    CheckDatetime: line.CheckDatetime(),
                    DistanceToAim: line.DistanceToAim(),
                    RecordIsEffective: line.RecordIsEffective(),
                    CheckType: "Repair",
                    RecordAddress: line.RecordAddress(),
                    RecordRemarks: line.RecordRemarks(),
                    Year: null,
                    Name: null,
                    Date: null,
                    CreatorId: line.CreatorId(),
                    Creator: app.user.userName(),
                    CompanyId: app.user.company(),
                    Canceled: line.Canceled(),
                    Closed: line.Closed(),
                    DocStatus: line.DocStatus(),
                    DataFrom: line.DataFrom(),
                    RecordPicPath: line.RecordPicPath(),
                    AttendanceAccording: line.AttendanceAccording(),
                    ScheduleLat: line.ScheduleLat(),
                    ScheduleLng: line.ScheduleLng(),
                    ScheduleLmt: line.ScheduleLmt(),
                    CurentLat: line.CurentLat(),
                    CurentLng: line.CurentLng(),
                    UserId: line.UserId(),
                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                    Remarks: null,
                    UIStatus: "New"
                }, true);
            };

            //黏贴
            self.pasteEvent2 = function () {
                self.WorkRecordGridView.addRow({
                    UserName: line.UserName(),
                    CheckDatetime: line.CheckDatetime(),
                    DistanceToAim: line.DistanceToAim(),
                    RecordIsEffective: line.RecordIsEffective(),
                    CheckType: line.CheckType(),
                    RecordAddress: line.RecordAddress(),
                    RecordRemarks: line.RecordRemarks(),
                    Year: null,
                    Name: null,
                    Date: null,
                    CreatorId: line.CreatorId(),
                    Creator: app.user.userName(),
                    CompanyId: app.user.company(),
                    Canceled: line.Canceled(),
                    Closed: line.Closed(),
                    DocStatus: line.DocStatus(),
                    DataFrom: line.DataFrom(),
                    RecordPicPath: line.RecordPicPath(),
                    AttendanceAccording: line.AttendanceAccording(),
                    ScheduleLat: line.ScheduleLat(),
                    ScheduleLng: line.ScheduleLng(),
                    ScheduleLmt: line.ScheduleLmt(),
                    CurentLat: line.CurentLat(),
                    CurentLng: line.CurentLng(),
                    UserId: line.UserId(),
                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                    Remarks: null,
                    UIStatus: "New"
                });
            };

            //漏斗
            {
                ///////////////////////////////获取职工名称（Role）///////////////////////////////////////
                {
                    //获取请假类型
                    self.selectRole = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 80 },
                                        { name: "UserName", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(branch.UserId);
                                    myself.UserName = ko.observable(branch.UserName);
                                    myself.Type = ko.observable(branch.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        line.UserId(null);
                                        line.UserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeRole = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserId", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                line.UserId(null);
                                line.UserName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

            }

            /*查看图片*/
            self.showImgList = function (data, data2) {
                if (!Common.Utilities.isEmpty(data.RecordPicPath())) {
                    var reg = new RegExp(",", "g");
                    var newString = "|";
                    var _RecordPicPath = data.RecordPicPath().replace(reg, newString);
                    var param = { url: _RecordPicPath };
                    Common.ImageListShow.show(app, param);
                }
            };
        };
        return WorkRecordListViewModel;
    });