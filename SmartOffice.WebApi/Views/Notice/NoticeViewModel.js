require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        NoticeModel: "Views/Models/NoticeModel",
        NoticeListViewModel: "Views/Notice/NoticeListViewModel"
    }
});
define(['Enumerator', 'NoticeModel', 'NoticeListViewModel'],
    function (Enumerator, NoticeModel, NoticeListViewModel) {
        var NoticeViewModel = function (app, options) {
            var self = this;




            //对象名称
            self.myName = "NoticeInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new NoticeModel();

            //收款核销
            self.Notice = new myModel.Notice({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //列表
            self.NoticeLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    console.log(1);
                    //初始化数据
                    {

                        var flagData = ko.observable(false);
                        console.log(options.Method);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Notice, "", self.Notice);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Notice/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Notice, response.data[0], self.Notice);
                                            //debugger
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            case "MesSearch"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.TargetEntry, Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Notice/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Notice, response.data[0], self.Notice);
                                            //debugger
                                            self.OrderDisable(true);
                                        }
                                        //控制回复控件是否显示
                                        setInterval(function () {
                                            var lines = self.Notice.NoticeLines();
                                            if (self.Notice.Limit() === 'Part') {
                                                for (var i = 0; i < lines.length; i++) {
                                                    if (app.user.userId() !== lines[i].UserId() && lines[i].Feedback() === 'No') {
                                                        $("#nonediv").css({ display: "none" });
                                                    }
                                                }
                                            }
                                            if (self.Notice.Limit() === 'All' && self.Notice.AllisFeedback() === 'No') {
                                                $("#nonediv").css({ display: "none" });
                                            }

                                        });
                                        self.OrderDisable(true);
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            default://创建新订单
                                {
                                    CreateNewObject(myModel.Notice, "", self.Notice);
                                    flagData(true);
                                }
                                break;

                        }
                    }
                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.NoticeLineGridView.initializer({
                            objectName: "NoticeLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.NoticeLine,
                            models: self.Notice.NoticeLines,
                        });
                        //gridView 加载数据状态
                        ko.computed(function () {

                            if (flagData() === true) {
                                if (self.Notice.Canceled() === "No" && self.Notice.Closed() === "No"
                                    && ((self.Notice.Approve() === "Yes"
                                        && self.Notice.ApproveStatus() === "Rejected")
                                        || self.Notice.Approve() === "No"
                                        || self.Notice.UIStatus() === "New")//进入审核并且示被拒绝
                                ) {
                                    self.OrderDisable(false);
                                } else {
                                    self.OrderDisable(true);

                                }
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }


                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                //if (options.Method === 'MesSearch') {
                //    self.saveEvent();
                //    app.NoticeClose(args);} 

                if (options.Method === 'MesSearch') {
                    if (self.isSave()) {
                        app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                            if (result) {
                                app.NoticeClose(args);
                            }
                        });
                    }
                    else {
                        app.NoticeClose(args);
                    }
                } else { 
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.NoticeListClose(args);
                        }
                    });
                }
                else {
                    app.NoticeListClose(args);
                    }
                }
            };

            //打开历史发送列表
            self.openListEvent = function () {
                console.log("!!!!!!!!!!!!!!");
                var modelId1 = app.newGuid("NoticeList");
                app.register({
                    modelId: modelId1,
                    modelType: "NoticeList",
                    htmlURL: "Views/Notice/NoticeList.html",
                    factory: NoticeListViewModel,
                    initialize: function (mySelf) {
                        mySelf.initialize();
                    }
                });
                var options = {
                    modelId: modelId1,
                    modelName: "公告",
                };
                //app.navigateToNoticeListViewModel(options);
                app["navigateToNoticeList"](options);
            };

            //上传文件
            self.uploadComplatedEvent = function (line, fileObject) {
                try {
                    var files = "";
                    line.Imgs(files + fileObject[0].filePath);
                    line.ImgName(files + fileObject[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Notice"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                //bindUIModel.OrganizationCode(app.user.organization());
                //bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Notice.Canceled("Yes");
                                self.Notice.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //if (self.Notice.Days()<=0) {
                        //    app.message("天数不能小于0");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Notice.BeginDate())) {
                        //    app.message("请选择开始日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Notice.EndDate())) {
                        //    app.message("请输选择结束日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Notice.Cause())) {
                        //    app.message("请输入请假事由");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Notice.CompanyName())) {
                        //    app.message("请输选择所属公司");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Notice.OrganizationName())) {
                        //    app.message("请输选择所属部门");
                        //    return false;
                        //}
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.Notice.NoticeLines().push(line);
                        });

                        //保存反馈
                        var lines = self.Notice.NoticeLines();
                        for (var i = 0; i < lines.length; i++) {
                            if (app.user.userId() == lines[i].UserId()) {
                                lines[i].Feedback(self.Notice.Remarks());
                                lines[i].isFeedback("Y");
                                self.Notice.Remarks(null);
                            }
                        }
                        Common.Utilities.ajax("api/Notice/Save", ko.toJSON(self.Notice),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Notice, response.data, self.Notice);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    if (options.Method === "MesSearch") {
                                        app.loading(false);
                                        self.isSave(false);
                                        self.closing();
                                    }
                                    else {
                                        //options.Models.splice(0, 0, new myModel.Notice(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');

                                    app.loading(false);
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Notice.Approve("Yes");
                        self.Notice.ApproveStatus("Pending");
                        self.Notice.ApproveComments(parseInt(self.Notice.ApproveComments()) + 1);
                        self.Notice.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Notice, "", self.Notice);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.NoticeLineGridView.addRow({
                                DocEntry: self.Notice.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Notice.NoticeLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Notice.NoticeLines().concat(DeleteDataList)),
                                isRead: 'N',
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.NoticeLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Notice.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.NoticeLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                    //上传文件
                    self.uploadComplatedEvent = function (line, fileObject) {
                        try {
                            var files = "";
                            line.Imgs(files + fileObject[0].filePath);
                            line.ImgName(files + fileObject[0].rawFileName);
                        } catch (e) {
                            app.message(e);
                        }
                    };
                }


                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Notice.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Notice.DocEntry()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //发送事件
                self.sendMessageEvent = function () {
                    try {
                        app.loading(true);
                        self.Notice.SendDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.saveEvent();
                        if (self.Notice.Limit() === 'All') {


                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                    ]
                                }
                            };
                            Common.Utilities.ajax("api/User/GetUsers", JSON.stringify(criteria), function (response) {
                                if (response.RecordCount >= 1) {

                                    var allLines = response;
                                    for (var i = 0; i < response.RecordCount; i++) {
                                        var obje = { toUser: allLines.data[i].UserId, toMailAddress: '', subject: "公告", content: self.Notice.Subject(), WechatCurrentDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"), dtForEmail: '', targetentry: self.Notice.DocEntry() };

                                        Common.Utilities.ajax("api/MessageRecords/SendAlertMessage", ko.toJSON(obje),
                                            function (response) {
                                                if (response.RecordCount >= 1) {
                                                    toastr.success('发送成功!');
                                                }
                                            }, function (error) {
                                                throw error;
                                            });

                                    }

                                    app.loading(false);
                                }

                            }, function (error) {
                                throw error;
                            });



                        } else {

                            var lines = self.Notice.NoticeLines()

                            var get = [];

                            for (var i = 0; i < lines.length; i++) {
                                var obje = { toUser: lines[i].UserId(), toMailAddress: '', subject: "公告", content: self.Notice.Subject(), WechatCurrentDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"), dtForEmail: '', targetentry: self.Notice.DocEntry() };
                                Common.Utilities.ajax("api/MessageRecords/SendAlertMessage", ko.toJSON(obje),
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            toastr.success('发送成功!');
                                        }
                                    }, function (error) {
                                        throw error;
                                    });

                            }


                            app.loading(false);

                        }




                    } catch (e) {
                        app.message(e);
                    }
                };
                //范围选择
                self.LimitChange = function () {
                    try {

                        if (self.Notice.Limit === 'Part') {
                            var a = '';
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };
                var eachOrganization = function (obj, array) {
                    if (array === undefined) {
                        array = [];
                        //除了离职员工外
                        array.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                        array.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(obj, function (item, index) {

                        array.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: item.code, Relationship: "OR" });

                        if (item.children.length > 0) {
                            eachOrganization(item.children, array);
                        }

                    });
                    return array;
                }
                //选择组织机构
                self.selectOrganizationEvent = function () {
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
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                ],
                            },
                        };

                        Common.Utilities.ajax("api/Organization/GetOrganizationTree", JSON.stringify(criteria), function (result) {
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);

                                        app.loading(true);

                                        //获取当前部门下的部门
                                        {
                                            Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(line.code()),
                                                function (res) {
                                                    if (res.length > 0) {
                                                        var conds = eachOrganization(res);
                                                        if (conds.length > 0) {
                                                            conds[2]["BracketOpenNum"] = 1;
                                                            conds[conds.length - 1]["BracketCloseNum"] = 1;
                                                        }

                                                        //获取组织下的人员
                                                        {
                                                            var criteria = {
                                                                type: "Search",
                                                                Parameter: {
                                                                    LoadChildren: "NoLoad",
                                                                    Conditions: conds
                                                                }
                                                            };

                                                            Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria),
                                                                function (res) {
                                                                    if (res.RecordCount > 0) {
                                                                        //自动添加行
                                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                                            self.NoticeLineGridView.addRow({
                                                                                DocEntry: self.Notice.DocEntry(),
                                                                                LineNum: Common.Utilities.GetNextLineNum(self.Notice.NoticeLines().concat(DeleteDataList)),
                                                                                VisOrder: Common.Utilities.GetNextLineNum(self.Notice.NoticeLines().concat(DeleteDataList)),
                                                                                UIStatus: "New",
                                                                                InvCompanyId: item.InvCompanyId,
                                                                                InvCompanyName: item.InvCompanyName,
                                                                                InvOrganizationCode: item.OrganizationCode,
                                                                                InvOrganizationName: item.OrganizationName,
                                                                                UserId: item.UserId,
                                                                                isRead: 'N',
                                                                                UserName: item.EmployeeName,
                                                                                isFeedback: 'N'
                                                                            });
                                                                        });

                                                                        app.loading(false);
                                                                    }

                                                                },
                                                                function (err) {
                                                                    app.message(err);
                                                                });
                                                        }


                                                    }
                                                },
                                                function (err) {
                                                    app.message(err);
                                                });
                                        }

                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);

                        }, function (error) {
                            app.message(error);
                        });

                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //列表漏斗
            {

                {
                    //选择部门
                    self.selectLineCompanyEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var cons = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" }
                            ];

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: cons,
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "所属公司",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        obj.InvCompanyId(line.code());
                                        obj.InvCompanyName(line.name());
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
                    }

                    //清理选择部门
                    self.changeLineCompanyEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvCompanyId(null);
                            obj.InvCompanyName(null);
                            return;
                        }
                    }
                }

                /////////////分摊明细选择所属部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectLineDepartmentEvent = function (obj) {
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
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        obj.InvOrganizationCode(line.code());
                                        obj.InvOrganizationName(line.name());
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
                    }

                    //清理选择部门
                    self.changeLineDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                    }
                }

                /////////////分摊选择人员/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectUserEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                //{ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: line.InvOrganizationCode() },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "选择人员",
                                searchField: "名称",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserName", description: "人员名称", width: 100 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                        { name: "OrganizationCode", description: "部门编码", width: 100 },
                                        { name: "UserId", description: "人员编码", width: 80 },
                                        //{ name: "CompanyId", description: "公司编码", width: 100 },
                                        //{ name: "CompanyName", description: "公司名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserName = ko.observable(entity.UserName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                    //myself.CompanyId = ko.observable(entity.CompanyId);
                                    //myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                    line.InvOrganizationCode(selectedData.OrganizationCode);
                                    line.InvOrganizationName(selectedData.OrganizationName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.UserId(null);
                                        line.UserName(null);
                                        line.InvOrganizationCode(null);
                                        line.InvOrganizationName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.UserId(null);
                                line.UserName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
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
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                    line.InvOrganizationCode(response.data[0].OrganizationCode);
                                    line.InvOrganizationName(response.data[0].OrganizationName);
                                } else {
                                    self.selectUserEvent(line, conditions);
                                }
                            } else {
                                line.UserId(null);
                                line.UserName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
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





            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.Notice.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    var criteria = {
                        DocEntry: self.Notice.DocEntry()
                    };
                    Common.BusinessLogic.ApproveComments("api/Notice/GetRecords", criteria);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return NoticeViewModel;
    });