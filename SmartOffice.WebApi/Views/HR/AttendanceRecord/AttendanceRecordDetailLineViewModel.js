require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AttendanceRecordModel: "Views/Models/AttendanceRecordModel"
    }
});
define(['Enumerator', 'AttendanceRecordModel'],
    function (Enumerator, AttendanceRecordModel) {
        var AttendanceRecordDetailLineViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AttendanceRecordInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new AttendanceRecordModel();

            //列表
            self.AttendanceRecordTotalLineGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AttendanceRecord = new myModel.AttendanceRecord({});

            //绑定对象到UI
            self.AttendanceRecordList = ko.observableArray();



            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function (obj) {
                try {
                    //gridView 初始化
                    self.AttendanceRecordTotalLineGridView.initializer({
                        objectName: "AttendanceRecordTotalLineGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myModel.AttendanceRecordTotalLine,
                        models: self.AttendanceRecord.AttendanceRecordTotalLines
                    });

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "Search"://创建新订单
                                {
                                    dataloading();
                                    app.loading(false);
                                }
                                break;
                            default:
                                {
                                    //
                                }
                                break;
                        }
                    }

                } catch (e) {
                    app.message(e);
                }
            };

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: options.Method,
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ],
                        Sorts: [
                            { FieldName: "ARDate", type: "Descending" }
                        ],
                        ChildCriterias: [{
                            BusinessObjectSearchType: 'Filter',
                            BusinessObjectTypeName: 'AttendanceRecordTotalLine',
                            Conditions: [],
                            Sorts: [{ FieldName: "ARDate", type: "Descending" }]
                        }]
                    }
                };
                Common.Utilities.ajax("api/AttendanceRecord/GetRecordsArr", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.AttendanceRecord, response.data[0], self.AttendanceRecord);
                    }
                }, function (error) {
                    app.message(error);
                });
            };

            //按钮事件
            {
                //明细查看按钮
                self.showDetail = function (value) { };

                //查询按钮
                self.SearchBtnClick = function () {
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
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.InvOrganizationCode(response.data[0].Code);
                                obj.InvOrganizationName(response.data[0].Name);
                                app.loading(false);
                            } else {
                                self.selectDepartmentEvent(obj, conditions);
                            }
                        } else {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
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
        return AttendanceRecordDetailLineViewModel;
    });