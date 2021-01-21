require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AttendanceRecordModel: "Views/Models/AttendanceRecordModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel",
        AttendanceRecordDetailLineViewModel: "Views/AttendanceRecord/AttendanceRecordDetailLineViewModel"
    }
});
define(['Enumerator', 'AttendanceRecordModel','DataAuthorizationModel', 'AttendanceRecordDetailLineViewModel'],
    function (Enumerator, AttendanceRecordModel, DataAuthorizationModel, AttendanceRecordDetailLineViewModel) {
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

            //批量导入模板路径
            self.ImportTemplatePath = ko.observable('');

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.AttendanceRecordList()) {
                    var line = self.AttendanceRecordList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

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

                    self.AttendanceRecord.SelectOrgName(app.user.companyname());
                    self.AttendanceRecord.SelectOrgCode(app.user.company());
                    self.AttendanceRecord.SelectOrgType('Branch');

                    $($('#' + self.modelId + '-upload2').children().get(0)).removeClass('btn-xs').addClass('btn-sm');

                    //获取模板下载路径
                    Common.Utilities.ajax("api/AttendanceRecord/GetImportTemplatePath", {}, function (response) {
                        self.ImportTemplatePath(response);
                    }, function (error) {

                    });

                    self.ValidateDataAuthorization();
                } catch (e) {
                    app.message(e);
                }
            };

            //按钮事件
            {
                /*HR作废*/
                {
                    self.ValidateDataAuthorization = function () {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                    { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "AttendanceRecord", Relationship: "AND" },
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
                        //self.Leave.ISHRCancel("Yes");
                        //self.cancelEvent();
                    };
                }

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
                    if (new Date().valueOf() < new Date(self.AttendanceRecord.SelectDate() + '-01')) {
                        toastr.error("选择月份不得大于当前月份");
                        return false;
                    }

                    app.loading(true);
                    var criteria = {
                        type: options.Method,
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "ARDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/AttendanceRecord/GetRecordsArr", JSON.stringify(criteria), function (response) {
                        let isHas = false;
                        app.loading(false);
                        if (response.RecordCount >= 1) {
                            ko.utils.arrayForEach(response.data, function (item, index) {
                                if (item.Closed === 'Yes' && item.DocStatus === 'Close') {
                                    isHas = true;
                                }
                            });
                            self.doCreate(isHas);
                        } else {
                            self.doCreate(isHas);
                        }
                    }, function (error) {
                        app.message(error);
                    });
                };

                //创建每人空排版记录
                self.CreateNullAttendanceRecord = function () {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择需要生成考勤的月份");
                        return false;
                    }
                    if (new Date().valueOf() < new Date(self.AttendanceRecord.SelectDate() + '-01')) {
                        toastr.error("选择月份不得大于当前月份");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectOrgCode())) {
                        toastr.error("请选择分公司或者部门、或者个人");
                        return false;
                    }
                    self.doCreateNull();
                };

                self.doCreate = function (isHas) {
                    let MsgContent = "确认要生成【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？";
                    if (isHas) {
                        MsgContent = "本月已有存档数据,确认要重新生成【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？";
                    }

                    app.message(MsgContent, "YesNo", function (result) {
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
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "ARDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" }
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

                self.doCreateNull = function () {
                    let MsgContent = "确认要生成【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？";
                    app.message(MsgContent, "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            Common.Utilities.ajax("api/AttendanceRecord/CreateNullAttendanceRecord", JSON.stringify({ ARDate: self.AttendanceRecord.SelectDate(), Remarks: self.AttendanceRecord.SelectOrgCode() + '#' + self.AttendanceRecord.SelectOrgType() }), function (response) {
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
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "ARDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" }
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
                self.SearchBtnClick = function (columnName, fieldValue) {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择查询月份");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectOrgCode())) {
                        toastr.error("请选择公司、或者部门、或者人员");
                        return false;
                    }
                    var conds = [];
                    self.Conditions = [
                        { FieldName: "ARDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" }
                    ];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        if (columnName.Code === 'DocStatusClosed') {
                            if (fieldValue === '未归档') {
                                conds.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'O', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                            }
                            if (fieldValue === '已归档') {
                                conds.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'C', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                        }
                        else {
                            conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });
                        }
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });

                    //gridView 加载数据
                    self.AttendanceRecordGridView.dataLoading({
                        url: "api/AttendanceRecord/GetRecords",
                        model: myModel.AttendanceRecord,
                        models: self.AttendanceRecordList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });
                };

                //保存按钮事件
                self.SaveBtnClickNew = function () {
                    try {
                        app.loading(true);
                        var handleDataList = [];
                        for (var i in self.AttendanceRecordList()) {
                            var line = self.AttendanceRecordList()[i];
                            if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                                handleDataList.push(line);
                            }
                        }

                        let con = [];


                        Common.Utilities.ajax("api/AttendanceRecord/SaveList", ko.toJSON(handleDataList), function (response) {
                            self.AttendanceRecordGridView.refresh();
                            app.loading(false);
                            toastr.success('保存成功!');
                        }, function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //存档按钮
                self.CloseDocStatus = function () {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择查询月份");
                        return false;
                    }
                    app.message("确认要存档【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？", "YesNo", function (result) {
                        if (result) {
                            Common.Utilities.ajax("api/AttendanceRecord/CloseDocStatus", JSON.stringify({ ARDate: self.AttendanceRecord.SelectDate() }), function (response) {
                                if (response.RecordCount > 0) {
                                    toastr.success("存档成功");
                                    self.AttendanceRecordGridView.refresh();
                                }
                            }, function (error) {
                                app.message(error);
                                app.loading(false);
                            });
                        }
                    });
                };

                //查询按钮事件
                self.searchEvent = function () { };

                //高级查询按钮事件
                self.advancedSearchEvent = function (cons) {
                    try {
                        console.log(cons);
                        var arr = [];
                        ko.utils.arrayForEach(cons, function (item, index) {
                            if (item.FieldName === 'DocStatusClosed') {
                                if (item.ConditionValue === '未归档') {
                                    arr.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'O', Relationship: "AND" });
                                    arr.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                }
                                if (item.ConditionValue === '已归档') {
                                    arr.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'C', Relationship: "AND" });
                                    arr.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                                }
                            }
                            else {
                                arr.push({ FieldName: item.FieldName, Operation: item.Operation, ConditionValue: item.ConditionValue, Relationship: item.Relationship });
                            }
                        });

                        cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(arr));
                        //gridView 加载数据
                        self.AttendanceRecordGridView.dataLoading({
                            url: "api/AttendanceRecord/GetRecords",
                            model: myModel.AttendanceRecord,
                            models: self.AttendanceRecordList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: cons
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //发送用户确认
                self.SendToUserConfirm = function () {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择查询月份");
                        return false;
                    }
                    let cons = [
                        { FieldName: "ARDate", Operation: "EQUAL", ConditionValue: self.AttendanceRecord.SelectDate(), Relationship: "AND" },
                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                    ];
                    var criteria = {
                        type: 'Search',
                        Parameter: {
                            Conditions: cons
                        }
                    };
                    app.loading(true);
                    Common.Utilities.ajax("api/AttendanceRecord/SendToUserConfirm", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            toastr.error(response.data);
                        }
                        app.loading(false);
                    }, function (error) {
                        app.message(error);
                        app.loading(false);
                    });
                };

                //,enable:(Closed()==='No'&&DocStatus()==='Open')||IsConfirm()==='Yes'【标记是否可以编辑】

                //单项发送确认
                self.SendOneOption = function (item) {
                    app.message("确认第" + parseInt(item.SendCount() + 1) + "次发送" + item.UserName() + "【" + item.ARDate() + "月份】的考勤数据?", "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            let optionItem = {};
                            for (var i in self.AttendanceRecordList()) {
                                var line = self.AttendanceRecordList()[i];
                                if (line.DocEntry() === item.DocEntry()) {
                                    optionItem = line;
                                }
                            }

                            optionItem.UIStatus('Modify');
                            optionItem.ApproveStatus('Pending');
                            optionItem.IsConfirm('No');
                            optionItem.IsSendToUser('Yes');
                            optionItem.SendCount(optionItem.SendCount() + 1);
                            Common.Utilities.ajax("api/AttendanceRecord/SaveEntity", ko.toJSON(optionItem), function (response) {
                                toastr.success("重新发送成功");
                                app.loading(false);
                                //加载数据
                                self.AttendanceRecordGridView.refresh();
                            }, function (error) {
                                app.message(error);
                                app.loading(false);
                            });
                        }
                    });
                };

                //单项归档
                self.CloseOneDocStatus = function (item) {
                    app.message("确认存档" + item.UserName() + "【" + item.ARDate() + "月份】的考勤数据?", "YesNo", function (result) {
                        if (result) {
                            item.UIStatus('Modify');
                            item.Closed('Yes');
                            item.DocStatus('Close');
                            Common.Utilities.ajax("api/AttendanceRecord/Save", ko.toJSON(item), function (response) {
                                toastr.success("存档成功");
                                app.loading(false);
                                //加载数据
                                self.AttendanceRecordGridView.refresh();
                            }, function (error) {
                                app.message(error);
                                app.loading(false);
                            });
                        }
                    });
                };

                //按月批量删除
                self.DelateByMonth = function () {
                    if (Common.Utilities.isEmpty(self.AttendanceRecord.SelectDate())) {
                        toastr.error("请选择月份");
                        return false;
                    }
                    app.message("确认要批量删除【" + self.AttendanceRecord.SelectDate() + "月份】的考勤数据？", "YesNo", function (result) {
                        if (result) {
                            Common.Utilities.ajax("api/AttendanceRecord/DelateByMonth", JSON.stringify({ ARDate: self.AttendanceRecord.SelectDate() }), function (response) {
                                if (response.RecordCount > 0) {
                                    toastr.success("批量删除成功");
                                    self.AttendanceRecordGridView.refresh();
                                }
                            }, function (error) {
                                app.message(error);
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
                        app.loading(true);
                        try {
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
                            //api/Organization/GetOrganizationTreeList
                            //api/Authorization/GetOrganizations
                            //var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTreeList", { ParentId: "-1", IsWithUser: "Y" });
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

            //时间选择改变事件
            {
                self.DateInputChange = function (value) {
                    self.SearchBtnClick();
                };
            }

            //导入成功事件
            {
                self.ImportSuccessEvent = function (file, value) {
                    if (file.RecordCount > 0) {
                        toastr.success("导入成功");
                        self.AttendanceRecordGridView.refresh();
                    } else {
                        toastr.error(file.data);
                    }
                };
            }


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("有未保存数据，是否要关闭此窗体？", "YesNo", function (result) {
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