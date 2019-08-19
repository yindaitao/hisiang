require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Layout: "/Platform/Layout",
        MagicBoxGridview: "/components/MagicBox/gridView/js/MagicBox.GridView",
        Menu: "/MagicBox.System/Menu/js/MenuViewModel",
        UserListViewModel: "/MagicBox.System/User/UserListViewModel",
        ChangedPassword: "/MagicBox.System/User/ChangedPassword",
        OrganizationListViewModel: "/MagicBox.System/Organization/OrganizationListViewModel",
        Authorization: "/MagicBox.System/Authorization/AuthorizationViewModel",
        ReportManager: "/MagicBox.System/ReportManager/ReportManager",
        ReportEditor: "/MagicBox.System/ReportManager/ReportEditor",
        ReportViewer: "/MagicBox.System/ReportViewer/ReportViewer",
        InitializeViewModel: "/MagicBox.System/Initialize/InitializeViewModel",
        Debug: "/debug/Debug",
        ApprovalStageListViewModel: "/MagicBox.System/ApprovalStage/ApprovalStageListViewModel",
        ApprovalTemplateListViewModel: "/MagicBox.System/ApprovalTemplate/ApprovalTemplateListViewModel",
        ApprovalNoteListViewModel: "/MagicBox.System/ApprovalNote/ApprovalNoteListViewModel",
        ChatViewModel: "/Chat/chatViewModel",
        selfPageViewModel: "/Platform/selfPage",
        /*=====================================================================================*/
        router: "router"
    }
});
define(['Layout', 'MagicBoxGridview', 'Menu', 'UserListViewModel', 'ChangedPassword', 'OrganizationListViewModel', 'Authorization'
    , 'ReportManager', 'ReportEditor', 'ReportViewer', 'InitializeViewModel', 'Debug',
    /*=====================================================================================*/
    "router", 'ApprovalStageListViewModel', 'ApprovalTemplateListViewModel', 'ApprovalNoteListViewModel',
    "ChatViewModel", "selfPageViewModel"
],
    function (Layout, MagicBoxGridview, Menu, UserListViewModel, ChangedPassword, OrganizationListViewModel, Authorization
        , ReportManager, ReportEditor, ReportViewer, InitializeViewModel, Debug
        /*=====================================================================================*/
        , router, ApprovalStageListViewModel, ApprovalTemplateListViewModel, ApprovalNoteListViewModel,
        ChatViewModel, selfPageViewModel
    ) {
        return function Platform(app) {
            var self = this;

            self.myName = "PlatformInfo";

            self.CompanyName = ko.observable("麦哲克");

            //待办事项提醒
            self.MsgMenu = ko.observable({
                Activated: "Yes",
                Code: "5",
                CreateDate: "2018-10-06T16:12:54.137",
                Creator: null,
                CreatorId: -1,
                Icon: "eye",
                MenuDataCode: "BacklogList",
                MenuDataType: "Object",
                MenuType: "System",
                Name: "待办事项",
                ObjectType: "MENU",
                Parent: "-1",
                Remarks: null,
                UpdateDate: null,
                Updator: null,
                UpdatorId: null,
                Version: 1,
                VisOrder: 3
            });

            //存储当前窗体
            var CurrentFormId = undefined;

            //用户名
            self.userName = ko.computed(function () {
                var userNameHtml = app.user.userName();
                if (app.OpenHandlingTasks() > 0)
                    userNameHtml = userNameHtml + " " + "<span class='badge'>" + app.OpenHandlingTasks() + "</span>";
                return userNameHtml;
            });

            //当前打开的窗体
            self.openWindows = ko.computed(function () {
                return app.OpenWindows();
            });

            {
                //注消
                self.logOff = function () {
                    clearInterval(self.interval);
                    $.ajax("api/Account/Logout", {
                        type: "POST",
                    }).fail(function (error) {
                        app.navigateToLoggedOff();//注销系统
                    });
                };

                //更改密码事件
                self.changePasswordEvent = function () {
                    var modelId = app.newGuid("ChangedPassword");
                    app.register({
                        modelId: modelId,
                        modelType: "ChangedPassword",
                        htmlURL: "MagicBox.System/User/ChangedPassword.html",
                        factory: ChangedPassword,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    var options = {
                        modelId: modelId,
                    };
                    app["navigateToChangedPassword"](options);
                }
            }




            //菜单处理
            {
                //菜单
                self.menus = ko.observableArray([]);

                //加载采购数据
                var getMenuList = function (parentMenuId) {
                    var menuList = null;
                    $.ajax("/api/Menu/Get", {
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        async: false,//同步加载html
                        data: parentMenuId
                    }).done(function (response) {
                        menuList = response.data;
                    }).fail(function (error) {
                        app.message(error);
                    });
                    return menuList;
                };

                //菜单点击事件
                self.menuClickEvent = function (currentMenu) {

                    if (currentMenu.hasOwnProperty("ChildItems") && currentMenu.ChildItems().length <= 0) {
                        app.loading(true);
                        Common.Utilities.ajax("api/Menu/Get", currentMenu.Code, function (response) {
                            var menuList = response.data;
                            menuList.forEach(function (menu) {
                                if (menu.MenuDataType === "Collection") {
                                    menu.ChildItems = ko.observableArray([]);
                                }
                                menu.menuClickEvent = self.menuClickEvent;
                                currentMenu.ChildItems.push(menu);
                            });
                            //窗口最大化
                            //var maxWidth = $("#page-container").width();
                            //var maxHeight = $("#page-container").height();
                            //var windowBody = $("#" + currentMenu.Code + " .viewform-body").children().first();
                            ////修改窗体位置及大小
                            //$("#" + currentMenu.Code + " .viewform").css("top", 60);
                            //$("#" + currentMenu.Code + " .viewform").css("left", 240);
                            //windowBody.css("width", maxWidth - 280);
                            //windowBody.css("height", maxHeight - 120);

                            app.loading(false);
                        }, function (error) {
                            app.message(error);
                        });
                    } else {
                        if (currentMenu.hasOwnProperty("ChildItems") === false) {
                            menuClick(currentMenu);
                        }
                    }
                }

                //初始化菜单
                var MenuDataLoading = function (parentMenuId) {
                    app.loading(true);
                    Common.Utilities.ajax("api/Menu/Get", parentMenuId, function (response) {
                        var menuList = response.data;
                        menuList.forEach(function (menu) {
                            if (menu.MenuDataType === "Collection") {
                                menu.ChildItems = ko.observableArray([]);
                            }
                            menu.menuClickEvent = self.menuClickEvent;
                        });
                        self.menus(menuList)
                        app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
                };

                //注册报表
                var ReportsViewerRegister = function (reportId, reportName) {
                    //获取报表浏览器最大ID
                    var ReportsViewerId = app.newGuid("ReportViewer");
                    //报表浏览器
                    app.register({
                        modelId: ReportsViewerId,
                        modelType: "ReportViewer",
                        htmlURL: "MagicBox.System/ReportViewer/ReportViewer.html",
                        factory: ReportViewer,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    var options = {
                        modelId: ReportsViewerId,
                        reportId: reportId,
                        reportName: reportName,
                    };
                    app["navigateToReportViewer"](options);
                }

                //菜单单击
                var menuClick = function (menu) {
                    try {
                        if (menu.MenuType === "System") {
                            //系统菜单
                            switch (menu.MenuDataType) {
                                case "Object"://对象
                                    if (menu.MenuDataCode === "" || menu.MenuDataCode === null) {
                                        app.message("正在建设中……");
                                    }
                                    else {
                                        //注册模块
                                        BusinessModelRegister(menu.MenuDataCode, menu.Name);
                                    }
                                    break;
                                case "Report"://报表
                                    ReportsViewerRegister(menu.MenuDataCode, menu.Name);
                                    break;
                            }
                        }
                        else {
                            //自定义菜单
                            switch (menu.MenuDataType) {
                                case "Report":
                                    ReportsViewerRegister(menu.MenuDataCode, menu.Name);
                                    break;
                                default:
                                    app.message("正在建设中……");
                                    break;
                            }
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //注册
            var BusinessModelRegister = function (ModelCode, ModelName) {
                var modelId = app.newGuid(ModelCode);
                switch (ModelCode) {
                    case "Menu":
                        //菜单信息
                        app.register({
                            modelId: modelId,
                            modelType: "Menu",
                            htmlURL: "MagicBox.System/Menu/html/Menu.html",
                            factory: Menu,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "UserList":
                        //用户信息
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "MagicBox.System/User/UserList.html",
                            factory: UserListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "OrganizationList":
                        //组织架构信息
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "MagicBox.System/Organization/OrganizationList.html",
                            factory: OrganizationListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            }
                        });
                        break;
                    case "Authorization":
                        //权限
                        app.register({
                            modelId: modelId,
                            modelType: "Authorization",
                            htmlURL: "MagicBox.System/Authorization/Authorization.html",
                            factory: Authorization,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "ReportManager":
                        //报表管理器
                        app.register({
                            modelId: modelId,
                            modelType: "ReportManager",
                            htmlURL: "MagicBox.System/ReportManager/ReportManager.html",
                            factory: ReportManager,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "ReportEditor":
                        //报表编译器
                        app.register({
                            modelId: modelId,
                            modelType: "ReportEditor",
                            htmlURL: "MagicBox.System/ReportManager/ReportEditor.html",
                            factory: ReportEditor,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "Initialize":
                        //系统初始化
                        app.register({
                            modelId: modelId,
                            modelType: "Initialize",
                            htmlURL: "MagicBox.System/Initialize/Initialize.html",
                            factory: InitializeViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "Debug":
                        app.register({
                            modelId: modelId,
                            modelType: "Debug",
                            htmlURL: "debug/Debug.html",
                            factory: Debug,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "ApprovalStageList":
                        //审批阶段 
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "MagicBox.System/ApprovalStage/ApprovalStageList.html",
                            factory: ApprovalStageListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "ApprovalTemplateList":
                        //审批模板
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "MagicBox.System/ApprovalTemplate/ApprovalTemplateList.html",
                            factory: ApprovalTemplateListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    case "ApprovalNoteList":
                        //审批记录
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "MagicBox.System/ApprovalNote/ApprovalNoteList.html",
                            factory: ApprovalNoteListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;
                    default:
                        router.register(app, modelId, ModelCode);
                        break;
                }
                var options = {
                    modelId: modelId,
                    modelName: ModelName,
                };
                app["navigateTo" + ModelCode](options);
            }

            //初始化
            self.initialize = function () {
                try {
                    MenuDataLoading("-1");//初始化菜单                    
                    Layout();//home页的布局   

                    /*================================================================================*/
                    /*
                        WebSocket配置信息
                    */
                    app.ConnectWebSocketServer(app.user.userId(), app.user.userName());
                    /*================================================================================*/

                    /*================================================================================*/
                    /*
                        加载微信二维码扫描
                    */
                    self.fallowQRCode();
                    /*================================================================================*/


                } catch (e) {
                    app.message(e);
                }

            }

            //首页提醒处理
            {
                //单机事件
                self.openTaskEvent = function () {
                    self.menuClickEvent(self.MsgMenu());
                };
                self.taskCount = {
                    //待办事项1
                    _task: ko.observable(0)
                };
                self.searchTaskCondition = [];
                if (app.user.userType() === "MA") {//是否是超级管理员
                    self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "OR" });
                } else {
                    if (app.user.isCFO() === "Y" || app.user.isCFO() === "Yes") {//是否是财务总监（复核的动作）
                        self.searchTaskCondition = [
                            { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR", BracketOpenNum: "1" },
                            { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketOpenNum: "1" },
                            { FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "N", BracketCloseNum: "2" }
                        ];
                    }
                    else {
                        var _criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                    { FieldName: "AuthCode", Operation: "EQUAL", ConditionValue: '304', Relationship: "OR", BracketOpenNum: "1" },
                                    { FieldName: "AuthCode", Operation: "EQUAL", ConditionValue: '31', Relationship: "OR" },
                                    { FieldName: "AuthCode", Operation: "EQUAL", ConditionValue: '36', Relationship: "OR" },
                                    { FieldName: "AuthCode", Operation: "EQUAL", ConditionValue: '38', BracketCloseNum: "1" }
                                ]
                            }
                        };
                        var _response = Common.Utilities.ajaxAsync("api/Authorization/GetRecords", _criteria);
                        if (_response.RecordCount > 0) {
                            //有财务权限
                            self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR" });
                            ko.utils.arrayForEach(_response.data, function (item, index) {
                                if (item.AuthorizationCode === "304") {

                                    self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                    self.searchTaskCondition.push({ FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Businesstravel", Relationship: "OR", BracketCloseNum: "1" });
                                }
                                if (item.AuthorizationCode === "31") {
                                    //self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                    self.searchTaskCondition.push({ FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Reimbursement", Relationship: "OR", BracketCloseNum: "1" });
                                }
                                if (item.AuthorizationCode === "36") {
                                    //self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                    self.searchTaskCondition.push({ FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Borrow", Relationship: "OR", BracketCloseNum: "1" });
                                }
                                if (item.AuthorizationCode === "38") {
                                    //self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketOpenNum: "1" });
                                    self.searchTaskCondition.push({ FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                    self.searchTaskCondition.push({ FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Repayment", Relationship: "OR", BracketCloseNum: "1" });
                                }
                            });
                            //self.searchTaskCondition.push({ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND" });
                            //self.searchTaskCondition.push({ FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                        } else {
                            self.searchTaskCondition = [{ FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" }];
                        }
                    }
                }
                if (Common.Utilities.isEmpty(app.user.userId())) {
                    return false;
                }
                //获取待办事项1数量
                var criteria = {
                    type: "Search",
                    Parameter: {
                        LoadChildren: "NoLoad",
                        Conditions: self.searchTaskCondition
                    }
                };
                var response = Common.Utilities.ajaxAsync("api/Backlog/GetRecordsAll", criteria);
                if (response.RecordCount >= 1) {
                    self.taskCount._task(response.RecordCount);
                } else {
                    self.taskCount._task(0);
                }
                //定时刷新
                self.interval = setInterval(function () {
                    response = Common.Utilities.ajaxAsync("api/Backlog/GetRecordsAll", criteria);
                    if (response.RecordCount >= 1) {
                        self.taskCount._task(response.RecordCount);
                    } else {
                        self.taskCount._task(0);
                    }
                }, 120000);
            }

            //加载Chat模块
            self.showChatEvent = function () {
                try {
                    var modelId = app.newGuid("Chat");
                    app.register({
                        modelId: modelId,
                        modelType: "Chat",
                        htmlURL: "Chat/Chat.html",
                        factory: ChatViewModel,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    var options = {
                        modelId: modelId,
                    };
                    app["navigateToChat"](options);
                } catch (e) {
                    app.message(e);
                }
            }

            //加载警报消息
            self.showAlertMessageEvent = function () { }

            //未读的限时通讯消息数
            self.unreadRecordChatCounter = ko.observable(0);

            self.selfPage = new selfPageViewModel(app);

            //加载二维码
            self.fallowQRCode = function () {
                try {
                    $.ajax("api/WeChat/followQRCode", {
                        type: "GET"
                    }).done(function (result) {
                        if (result.RecordCount === 1) {

                            var htmlContent = Common.Utilities.getHtmlString("Platform/QRCode.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var args = {
                                init: {
                                    htmlContent: htmlContent,
                                    data: {
                                        QRCodeURL: ko.observable(result.data)
                                    },
                                    bindEventHandle: {

                                        cancel: function () {
                                            var thisSelf = this;
                                            // 执行一些动作...
                                            clearInterval(intvalue);
                                            thisSelf.closing();
                                        }
                                    },
                                    initialize: function (msgSelf) {
                                        var _self = msgSelf;
                                        var intvalue = -1;
                                        intvalue = setInterval(function () {
                                            try {
                                                Common.Utilities.ajax("api/User/GetOpenId", app.user.userId(), function (result) {
                                                    if (Common.Utilities.isEmpty(result) === false) {
                                                        clearInterval(intvalue);
                                                        _self.closing();
                                                    }
                                                });
                                            }
                                            catch (e) {
                                                clearInterval(intvalue);
                                                _self.closing();
                                            }
                                        }, 1000);
                                    }
                                }
                            };
                            Common.message.ShowNoTitle(app, args);

                        }
                    }).fail(function (error) {
                        app.message(error);
                    });

                } catch (e) {
                    app.message(e);
                }
            }
        }
    });