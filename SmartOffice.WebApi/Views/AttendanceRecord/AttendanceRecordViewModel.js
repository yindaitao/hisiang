require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AttendanceRecordModel: "Views/Models/AttendanceRecordModel",
        AttendanceRecordDetailLineViewModel: "Views/AttendanceRecord/AttendanceRecordDetailLineViewModel"
    }
});
define(['Enumerator', 'AttendanceRecordModel', 'AttendanceRecordDetailLineViewModel'],
    function (Enumerator, AttendanceRecordModel, AttendanceRecordDetailLineViewModel) {
        var AttendanceRecordViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AttendanceRecordInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new AttendanceRecordModel();

            //列表
            self.AttendanceRecordGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AttendanceRecord = new myModel.AttendanceRecord({});

            //绑定对象到UI
            self.AttendanceRecordList = ko.observableArray();

            //选择组织机构信息
            self.SelectOrgInfo = ko.observable({
                SelCode: ko.observable(''),
                SelName: ko.observable(''),
                SelType: ko.observable('')

            });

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
                    //self.AttendanceRecordGridView.dataLoading({
                    //    url: "api/AttendanceRecord/GetRecords",
                    //    model: myModel.AttendanceRecord,
                    //    models: self.AttendanceRecord,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: self.Conditions
                    //    }
                    //});

                } catch (e) {
                    app.message(e);
                }
            };

            //按钮事件
            {
                //明细查看按钮
                self.showDetail = function (value) {
                    try {
                        var method = value === null ? "New" : "Search";
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "AttendanceRecord",
                            BusinessObjectType: AttendanceRecordDetailLineViewModel,
                            html: "Views/AttendanceRecord/AttendanceRecordDetailLine.html",
                            Method: method,
                            Models: self.AttendanceRecordList,
                            baseObject: value,
                            callback: function () { }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };
                //生成排班按钮
                self.CreateAttendanceRecord = function () {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择需要生成考勤的月份");
                        return false;
                    }
                    if (parseInt(new Date().getMonth() + 1) < parseInt(self.AttendanceRecord.SelectDate().split('-')[1])) {
                        toastr.error("选择月份不得大于当前月份");
                        return false;
                    }

                    app.message("确认要生成【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？", "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            Common.Utilities.ajax("api/AttendanceRecord/CreateAttendanceRecord", JSON.stringify({ ARDate: self.AttendanceRecord.SelectDate() }), function (response) {
                                toastr.success("生成成功");
                                app.loading(false);
                                //加载数据
                                //gridView 加载数据
                                self.AttendanceRecord.SelectOrgCode(app.user.company());
                                self.AttendanceRecord.SelectOrgName(app.user.companyname());
                                self.AttendanceRecord.SelectOrgType("Organization");
                                self.AttendanceRecordGridView.dataLoading({
                                    url: "api/AttendanceRecord/GetRecords",
                                    model: myModel.AttendanceRecord,
                                    models: self.AttendanceRecordList,
                                    data: {
                                        LoadChildren: "Load",
                                        Conditions: [
                                            { FieldName: "SelectOrgCode", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectOrgCode(), Relationship: "AND" },
                                            { FieldName: "SelectOrgType", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectOrgType(), Relationship: "AND" },
                                            { FieldName: "SelectDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" }
                                        ]
                                    }
                                });


                            }, function (error) {
                                app.message(error);
                                app.loading(false);
                            });
                        }
                    });
                };

                //查询/刷新按钮
                self.SearchBtnClick = function () {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择查询月份");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectOrgCode())) {
                        toastr.error("请选择公司、或者部门、或者人员");
                        return false;
                    }
                    //gridView 加载数据
                    self.AttendanceRecordGridView.dataLoading({
                        url: "api/AttendanceRecord/GetRecords",
                        model: myModel.AttendanceRecord,
                        models: self.AttendanceRecordList,
                        data: {
                            LoadChildren: "Load",
                            Conditions: [
                                { FieldName: "SelectOrgCode", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectOrgCode(), Relationship: "AND" },
                                { FieldName: "SelectOrgType", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectOrgType(), Relationship: "AND" },
                                { FieldName: "SelectDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" }
                            ]
                        }
                    });
                };

                //存档按钮
                self.CloseDocStatus = function () {
                    app.message("确认要存档【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？", "YesNo", function (result) {
                        if (result) {
                            Common.Utilities.ajax("api/AttendanceRecord/CloseDocStatus", JSON.stringify({ ARDate: self.AttendanceRecord.SelectDate() }), function (response) {
                                if (response.RecordCount > 0) {
                                    toastr.error("存档成功");
                                }
                            }, function (error) {
                                app.message(error);
                                app.loading(false);
                            });
                        }
                    });
                };
            }

            //漏斗事件
            {
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                                    ]
                                }
                            };

                            var result = Common.Utilities.ajaxAsync("api/Authorization/GetOrganizations", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        console.log(line);

                                        obj.SelectOrgCode(line.code());
                                        obj.SelectOrgName(line.name());
                                        obj.SelectOrgType(line.type());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.OrganizationCode(null);
                            obj.OrganizationName(null);
                            return;
                        }
                    };
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                //if (self.isSave()) {
                //    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                //        if (result) {
                //            app.AttendanceRecordClose(args);
                //        }
                //    });
                //}
                //else {
                app.AttendanceRecordClose(args);
                //}
            };

        };
        return AttendanceRecordViewModel;
    });