require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Layout: "/Platform/Layout",
        MagicBoxGridview: "/components/MagicBox/gridView/js/MagicBox.GridView",
        zTreeSelect: "/components/zTreeSelect/zTreeSelect",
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
        PersonalProfile: "/PersonalProfile/PersonalProfile",
        ApprovalStageListViewModel: "/MagicBox.System/ApprovalStage/ApprovalStageListViewModel",
        ApprovalTemplateListViewModel: "/MagicBox.System/ApprovalTemplate/ApprovalTemplateListViewModel",
        DepBaseAuthorizationViewModel: "/MagicBox.System/DepBaseAuthorization/DepBaseAuthorizationViewModel",
        ApprovalNoteListViewModel: "/MagicBox.System/ApprovalNote/ApprovalNoteListViewModel",
        ChatViewModel: "/Chat/chatViewModel",
        firstPageViewModel: "/firstPage/firstPage",
        CompanyListViewModel: "/MagicBox.System/Company/CompanyListViewModel",
        MessageRecordsListModel: "/MagicBox.System/MessageRecords/MessageRecordsListModel",
        RoleListViewModel: "/MagicBox.System/Role/RoleListViewModel",
        BusinessObjectListViewModel: "/MagicBox.System/BusinessObject/BusinessObjectListViewModel",
        AlertListViewModel: "/MagicBox.System/Alert/AlertListViewModel",
        PrintReportListViewModel: "MagicBox.System/PrintReport/PrintReportListViewModel",
        WMTemplateListViewModel: "MagicBox.System/WMTemplate/WMTemplateListViewModel",
        WeChatMenuViewModel: "MagicBox.System/WeChat/WeChatMenuViewModel",
        /*=====================================================================================*/
        router: "router"
    }
});
define(['Layout', 'MagicBoxGridview', 'zTreeSelect', 'Menu', 'UserListViewModel', 'ChangedPassword', 'OrganizationListViewModel', 'Authorization'
    , 'ReportManager', 'ReportEditor', 'ReportViewer', 'InitializeViewModel', 'Debug', 'PersonalProfile',
    /*=====================================================================================*/
    "router", 'ApprovalStageListViewModel', 'ApprovalTemplateListViewModel', 'DepBaseAuthorizationViewModel', 'ApprovalNoteListViewModel',
    "ChatViewModel", "firstPageViewModel", "CompanyListViewModel", "MessageRecordsListModel", "RoleListViewModel", "BusinessObjectListViewModel",
    'AlertListViewModel', 'PrintReportListViewModel', 'WMTemplateListViewModel', 'WeChatMenuViewModel'
],
    function (Layout, MagicBoxGridview, zTreeSelect, Menu, UserListViewModel, ChangedPassword, OrganizationListViewModel, Authorization
        , ReportManager, ReportEditor, ReportViewer, InitializeViewModel, Debug, PersonalProfile
        /*=====================================================================================*/
        , router, ApprovalStageListViewModel, ApprovalTemplateListViewModel, DepBaseAuthorizationViewModel, ApprovalNoteListViewModel,
        ChatViewModel, firstPageViewModel, CompanyListViewModel, MessageRecordsListModel, RoleListViewModel, BusinessObjectListViewModel,
        AlertListViewModel, PrintReportListViewModel, WMTemplateListViewModel, WeChatMenuViewModel
    ) {
        return function Platform(app) {
            var self = this;

            self.myName = "PlatformInfo";

            self.CompanyName = ko.observable("麦哲克");

            //用户名
            self.userName = app.user.userName;
            self.avatar = app.user.avatar;

            //当前打开的窗体
            self.openWindows = ko.computed(function () {
                return app.OpenWindows();
            });

            //事件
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

                //个人概述
                self.PersonalProfileEvent = function () {
                    var modelId = app.newGuid("PersonalProfile");
                    app.register({
                        modelId: modelId,
                        modelType: "PersonalProfile",
                        htmlURL: "PersonalProfile/PersonalProfile.html",
                        factory: PersonalProfile,
                        initialize: function (mySelf) {
                            mySelf.initialize();
                        }
                    });
                    var options = {
                        modelId: modelId,
                    };
                    app["navigateToPersonalProfile"](options);
                };

            }


            //菜单处理
            {
                //菜单
                self.menus = ko.observableArray([]);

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
                        case "DepBaseAuthorization":
                            //部门基本权限
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/DepBaseAuthorization/DepBaseAuthorization.html",
                                factory: DepBaseAuthorizationViewModel,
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
                        case "CompanyList":
                            //公司
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/Company/CompanyList.html",
                                factory: CompanyListViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "MessageRecordsList":
                            //消息记录
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/MessageRecords/MessageRecordsList.html",
                                factory: MessageRecordsListModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "RoleList":
                            //角色
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/Role/RoleList.html",
                                factory: RoleListViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "ExternalList":
                            //外部流程管理列表
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/BusinessObject/BusinessObjectList.html",
                                factory: BusinessObjectListViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "AlertList":
                            //消息记录
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/Alert/AlertList.html",
                                factory: AlertListViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "PrintTemplateList":
                            //打印
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/PrintReport/PrintReportList.html",
                                factory: PrintReportListViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "WMTemplateList":
                            //微信消息模板
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/WMTemplate/WMTemplateList.html",
                                factory: WMTemplateListViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
                            });
                            break;
                        case "WeChatMenu":
                            //微信菜单管理
                            app.register({
                                modelId: modelId,
                                modelType: ModelCode,
                                htmlURL: "MagicBox.System/WeChat/WeChatMenu.html",
                                factory: WeChatMenuViewModel,
                                initialize: function (mySelf) {
                                    mySelf.initialize();
                                }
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

                //菜单点击事件
                self.menuClickEvent = function (currentMenu) {

                    if (currentMenu.hasOwnProperty("ChildItems") && currentMenu.ChildItems().length <= 0) {
                        app.loading(true);
                        Common.Utilities.ajax("api/Menu/Get", JSON.stringify(currentMenu.Code), function (response) {
                            var menuList = response.data;
                            menuList.forEach(function (menu) {
                                if (menu.MenuDataType === "Collection") {
                                    menu.ChildItems = ko.observableArray([]);
                                }
                                menu.menuClickEvent = self.menuClickEvent;
                                currentMenu.ChildItems.push(menu);
                            });
                            app.loading(false);
                        }, function (error) {
                            app.message(error);
                        });
                    } else {
                        if (currentMenu.hasOwnProperty("ChildItems") === false) {
                            self.menuClick(currentMenu);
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
                self.menuClick = function (menu) {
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
                                case "Menu"://功能菜单
                                    window.open(menu.MenuDataCode);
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


            var intvalue = -1;

            //初始化
            self.initialize = function () {
                try {
                    clearInterval(intvalue);
                    MenuDataLoading("-1");//初始化菜单                    
                    Layout();//home页的布局   

                    //加载首页内容
                    var htmlContent = Common.Utilities.getHtmlString("firstPage/first.html");
                    $(htmlContent).appendTo("#platform-content");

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

            self.firstPage = new firstPageViewModel(app, self);

            //加载小程序的二维码
            var fallowMPQRCode = function () {
                try {
                    setTimeout(function () {
                        var htmlContent = Common.Utilities.getHtmlString("Platform/MPQRCode.html");
                        //使用正则全部匹配
                        var reg = new RegExp("HtmlStringTemplate", "g");
                        var newString = self.modelId;
                        htmlContent = htmlContent.replace(reg, newString);

                        var args = {
                            init: {
                                htmlContent: htmlContent,
                                initialize: function (msgSelf) {
                                    var _self = msgSelf;
                                }
                            },
                            bindEventHandle: {

                                cancel: function () {
                                    var thisSelf = this;
                                    // 执行一些动作...

                                    thisSelf.closing();
                                }
                            }
                        };
                        Common.message.ShowNoTitle(app, args);
                    }, 2000);
                } catch (e) {
                    app.message(e);
                }
            }

            //加载关注公众号二维码
            self.fallowQRCode = function () {
                try {
                    $.ajax("api/WeChat/followQRCode", {
                        async: false,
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
                                        QRCodeURL: ko.observable(result.data),
                                        IsShowPswd: ko.observable(false),
                                        Content: ko.observable({
                                            Account: ko.observable(""),
                                            DefaultPassword: ko.observable("")
                                        })
                                    },
                                    initialize: function (msgSelf) {
                                        var _self = msgSelf;
                                        intvalue = setInterval(function () {
                                            try {
                                                Common.Utilities.ajax("api/User/GetOpenId", app.user.userId(), function (result) {
                                                    if (Common.Utilities.isEmpty(result) === false) {
                                                        clearInterval(intvalue);
                                                        _self.closing();
                                                        fallowMPQRCode();
                                                    }
                                                });
                                            }
                                            catch (e) {
                                                clearInterval(intvalue);
                                                _self.closing();
                                            }
                                        }, 1000);
                                    },
                                    bindEventHandle: {

                                        cancel: function () {
                                            var thisSelf = this;
                                            // 执行一些动作...
                                            clearInterval(intvalue);
                                            thisSelf.closing();
                                        }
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

            //加载视频会议页面
            self.loadVideoMeettingEvent = function () {
                try {

                    var htmlContent = Common.Utilities.getHtmlString("Platform/VideoMeetting.html");
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");
                    var newString = self.modelId;
                    htmlContent = htmlContent.replace(reg, newString);

                    var args = {
                        init: {
                            title: "视频会议",
                            htmlContent: htmlContent,
                            data: {
                                MeetingId: ko.observable(Common.Utilities.newGuid()),
                                MeetingUrl: ko.observable(location.origin + "/Platform/meetingroom.html?meetingId=")
                            },
                            initialize: function (msgSelf) {
                                var _self = msgSelf;

                            }
                        },
                        bindEventHandle: {

                            cancel: function () {
                                var thisSelf = this;

                                thisSelf.closing();
                            },
                            start: function () {
                                var thisSelf = this;
                                var url = location.origin + "/Platform/meetingroom.html?meetingId=" + thisSelf.MeetingId();
                                console.log(url);
                                window.open(url);
                            },
                            copy: function () {
                                var thisSelf = this;
                                var val = thisSelf.MeetingUrl() + thisSelf.MeetingId();
                                var input = document.createElement('input');
                                input.setAttribute('readonly', 'readonly'); // 防止手机上弹出软键盘
                                input.setAttribute('value', val);
                                document.body.appendChild(input);
                                input.select();
                                var res = document.execCommand('copy');
                                document.body.removeChild(input);
                                toastr.success('复制成功!');
                            }

                        },
                    };
                    Common.message.ShowCustomer(app, args);
                } catch (e) {
                    app.message(e);
                }
            }


            //获取zindex最大的元素
            function findHighestZIndex(elem) {
                var highest = 0;
                var highestElement = null;
                var elems = document.getElementsByClassName(elem);

                for (var i = 0; i < elems.length; i++) {
                    var style = document.defaultView.getComputedStyle(elems[i], null);
                    var zindex = style.getPropertyValue("z-index");
                    var ElementDisplay = style.getPropertyValue("display");

                    if ((zindex !== 'auto') && (+zindex > highest) && (ElementDisplay === 'block')) {
                        highest = zindex;
                        highestElement = elems[i];
                    }
                }

                return highestElement;
            }
            //移除已经注册的监听。因为用户可能是注销登出，重新登录就注册了两遍
            window.onkeydown = function (event) {
                if (event.keyCode === 27) { // Esc
                    let ele = $("input:focus,textarea:focus");//光标所在元素的位置不在文本框内
                    if (ele.length < 1) {//不是在文本框内按得esc
                        var elem = findHighestZIndex("datetimepicker");
                        if (!Common.Utilities.isEmpty(elem)) {//存在日期控件
                            //DatePicker_demo_.Close();
                            return;
                        }
                        elem = findHighestZIndex("viewform fade in");//存在单据窗体
                        if (!Common.Utilities.isEmpty(elem)) {
                            //console.log(elem.id);
                            //console.log(elem.parentNode.id)
                            var parentId = elem.parentNode.id;
                            if (Common.Utilities.isEmpty(parentId)) {//报表窗体
                                parentId = elem.parentNode.parentNode.id;
                            }
                            app[parentId]().closing();//执行窗体中的关闭事件

                            elem = findHighestZIndex("viewform fade in");//重新获取 设置活动窗体
                            if (!Common.Utilities.isEmpty(elem)) {
                                app.currentView(elem.parentNode.id);
                            }

                        }

                    }
                }
            }
            //window.addEventListener('keydown', function escClose (event) {

            //    if (event.keyCode === 27) { // Esc
            //        let ele = $("input:focus,textarea:focus");//光标所在元素的位置不在文本框内
            //        if (ele.length < 1) {//不是在文本框内按得esc
            //            var elem = findHighestZIndex("datetimepicker");
            //            if (!Common.Utilities.isEmpty(elem)) {//存在日期控件
            //                //DatePicker_demo_.Close();
            //                return;
            //            }
            //            elem = findHighestZIndex("viewform fade in");//存在单据窗体
            //            if (!Common.Utilities.isEmpty(elem)) {
            //                //console.log(elem.id);
            //                //console.log(elem.parentNode.id)
            //                var parentId = elem.parentNode.id;
            //                if (Common.Utilities.isEmpty(parentId)) {//报表窗体
            //                    parentId = elem.parentNode.parentNode.id;
            //                }
            //                app[parentId]().closing();//执行窗体中的关闭事件

            //                elem = findHighestZIndex("viewform fade in");//重新获取 设置活动窗体
            //                if (!Common.Utilities.isEmpty(elem)) {
            //                    app.currentView(elem.parentNode.id);
            //                }
                            
            //            }

            //        }
            //    }
            //}, true);
        }
    });