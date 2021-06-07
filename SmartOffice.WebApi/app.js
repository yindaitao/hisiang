require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Login: "/Login/Login",
        MessageBox: "/components/messageBox/messageBox",
        ApproveMessage: "MagicBox.System/ApproveMessage/ApproveMessage",
        Platform: "/Platform/PlatformManager"
    }
})
define(['Login', "MessageBox", "ApproveMessage", "Platform",
    "/components/messageBox/messageBoxManager.js",
    "/components/SelfBindingHandlers.js",
    '/Common/common.js',
    '/Common/handleTools.js'],
    function (Login, MessageBox, ApproveMessage, Platform) {
        return function appViewModel() {
            var self = this;
            self.ModelName = "App-ViewModel";

            //正在加载
            self.loading = ko.observable(true).extend({ notify: 'always' });

            //当前用户
            self.user = {
                userId: ko.observable(),
                userCode: ko.observable(),
                userName: ko.observable(),
                company: ko.observable(),//存储用户分支信息
                companyname: ko.observable(),//存储用户分支信息(名称)
                organization: ko.observable(),//存储用户部门
                organizationname: ko.observable(),//存储用户部门(名称)
                userType: ko.observable(),//用户类型
                avatar: ko.observable(),//用户头像
                isCFO: ko.observable(),//是否首席财务官
            };

            //当前显示的窗体的List
            self.OpenWindows = ko.observableArray();

            //当前活动的窗体
            self.currentView = ko.observable();

            /*******************************************************************
            *   注册模块
            *******************************************************************/

            //获取服务器端的HTML模板
            var loadHtmlTemplate = function (modelId, modelType, htmlURL, data) {
                //获取HTML模板字符串
                var htmlstring = Common.Utilities.getHtmlString(htmlURL);
                //把HTML模板中的模块名称替换成具体的模块
                if (modelId !== modelType) {
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");
                    var newString = modelId;
                    htmlstring = htmlstring.replace(reg, newString);
                }
                /*----------------------------------------*/
                //获取业务对象的数据验证字段
                //todo
                /*----------------------------------------*/
                //数据验证字段插入到HTML中
                //todo
                /*----------------------------------------*/
                //把html字符串转化为对象
                var htmlObject = $(htmlstring);
                //处理HTML
                //选择对话框处理
                if (modelType === "ChooseFormList") {
                    ChooseFormListFormHandling(htmlObject, data.init);
                }
                //messageBox
                if (modelType === "MessageBox") {
                    MessageBoxFormHandling(htmlObject, data.init);
                }
                /*----------------------------------------*/
                //把html插入到Home platform下
                if (modelType === "MessageBox"
                    || modelType === "Login"
                    || modelType === "Platform"
                    || modelType === "ChooseFormList"
                ) {
                    htmlObject.appendTo("body");
                }
                else {
                    htmlObject.appendTo("#platform-content");
                }
            };

            //选择对话框处理
            var ChooseFormListFormHandling = function (htmlObject, initObject) {
                for (var i in initObject.fields) {
                    var field = initObject.fields[i];
                    //添加表头
                    var rowHeadString = "<th width='" + field.width + "'>" + field.description + "</th>";
                    var rowHead = htmlObject.find(".ChooseFormList-gridview thead>tr");
                    rowHead.append(rowHeadString);
                    //添加表体
                    var rowBodyString = "<td width='" + field.width + "' data-bind='text:" + field.name + "'></td>";
                    switch (field.inputType) {
                        case "text":
                            rowBodyString = "<td width='" + field.width + "'><input type=\"text\" data-bind=\"value:" + field.name + ",valueUpdate:'afterkeydown'\"></td>";
                            break;
                        //case "dateTime":
                        //    rowBodyString = "<div class=\"input-group date form_date\" data-date=\"\" data-date-format=\"yyyy-mm-dd\"> \
                        //                        <input class=\"form-control input-xs\" size=\"16\" type=\"text\" data-bind=\"value:" + field.name + "\" placeholder=\"选择日期\"> \
                        //                            <span class=\"input-group-addon\" style=\"padding: 0px 0px;background-color: #FFFFFF\"> \
                        //                                <i class=\"glyphicon glyphicon-calendar\" style=\"color: #555\"></i> \
                        //                            </span> \
                        //                    </div>";
                        //    break;
                        default:
                            rowBodyString = "<td width='" + field.width + "' data-bind='text:" + field.name + "'></td>";
                            break;
                    }
                    var rowBody = htmlObject.find(".ChooseFormList-gridview tbody>tr");
                    rowBody.append(rowBodyString.toString());
                }
            };

            //消息框处理
            var MessageBoxFormHandling = function (htmlObject, initObject) {
                var htmlString = initObject.content;
                htmlObject.find(".MessageFrame").append(htmlString);
            };

            /*注册
             * options:
             *      modelId     //模块名称
             *      modelType   //模块类型
             *      isSingle    //模块是否是唯一的
             *      htmlURL     //模块对应的HTML模板
             *      factory     //模块实例、初始化
             *      initizlize  //模块首次执行
            */
            self.register = function (options) {
                try {
                    /*********************************************/
                    //绑定模块对象
                    /*********************************************/
                    self[options.modelId] = ko.observable(null);
                    //记录模块对象的参数
                    self[options.modelId].args = options;

                    //*********************************************************模块打开 data modelId 模块Id *********************************************************/
                    self["navigateTo" + options.modelType] = function (data) {
                        try {
                            self.loading(true);
                            /*************************************
                              *   检查参数是否有modelId,如果没有则不允许执行任何操作
                            *************************************/
                            var args = null;
                            if (options.isSingle !== true) {
                                if (data === undefined || data.modelId === undefined) {
                                    alert(options.modelType + " 模块没有添加参数，系统不允许，执行任何操作，请检查sorce code……");
                                    return;
                                }
                                //获取模块中的注册参数
                                var argstemp = self[data.modelId].args;
                                //合并两个对象
                                args = Object.assign(argstemp, data);
                            }
                            else {
                                args = options;
                            }

                            /*************************************
                              *   获取html
                            *************************************/
                            loadHtmlTemplate(args.modelId, args.modelType, args.htmlURL, data);

                            /**************************************/
                            //创建对象
                            /**************************************/
                            var obj = new args.factory(self, args);

                            /**************************************/
                            //控制knockout with bind
                            /**************************************/
                            self[args.modelId](obj);

                            /*************************************
                              *   判断模块参数中是否存在，对象初始化函数
                             *************************************/
                            if (typeof (args.initialize) !== "undefined") {
                                /*************************************
                                  *   模块初始化
                                 *************************************/
                                args.initialize(obj);
                            }

                            /*************************************
                              *   模块绑定
                             *************************************/
                            if (self[args.modelId].isBind !== true) {
                                self[args.modelId].isBind = true;
                                var element = document.getElementById(args.modelId);
                                ko.applyBindings(self, element);
                            }
                            /**************************************/


                            /*************************************
                              *   打开窗体
                             *************************************/
                            if (data !== undefined && data.modelForm !== undefined && data.modelForm === true) {
                                $("#" + args.modelId + "Form").viewform({
                                    backdrop: "static",//有背景
                                    keyboard: false//单击空白位置不关闭窗体
                                });
                            }
                            else {
                                //模态窗体
                                $("#" + args.modelId + "Form").viewform({
                                    backdrop: false,//无背景
                                    keyboard: false,//单击空白位置不关闭窗体
                                    position: args.position
                                });
                            }
                            /**************************************/

                            self.currentView(args.modelId);//当前窗体
                            if (options.isSingle !== true) {
                                //加载到打开窗体列表
                                self.OpenWindows.push({
                                    Code: args.modelId,
                                    Name: args.modelName,
                                    Title: args.modelName + " - " + args.modelId
                                });
                            }
                        }
                        catch (e) {
                            self.message(e);
                        }
                    };

                    //*********************************************************
                    //*    模块关闭
                    //*        data
                    //*            modelId     模块Id
                    //*            isOutright  完全的，彻底地把窗体关闭
                    //*********************************************************/
                    self[options.modelType + "Close"] = function (data) {
                        try {
                            /*************************************
                              *   检查参数是否有modelId,如果没有则不允许执行任何操作
                            *************************************/
                            var args = null;
                            if (options.isSingle !== true) {
                                if (data === undefined || data.modelId === undefined) {
                                    alert(options.modelType + " 模块没有添加参数，系统不允许，执行任何操作，请检查sorce code……");
                                    return;
                                }
                                //获取模块中的注册参数
                                args = self[data.modelId].args;
                                args.modelId = data.modelId;
                                args.modelName = data.modelName;
                            }
                            else {
                                args = options;
                            }

                            //完全的，彻底地把窗体关闭
                            if (args.isOutright !== true) {
                                self[args.modelId].isBind = false;
                                $("#" + args.modelId).remove("#" + args.modelId);
                            }
                            self.currentView(null);
                            self[args.modelId](null);
                            self[args.modelId] = undefined;
                            delete self[args.modelId];//删除属性
                            if (self.hasOwnProperty(options.modelType + "Count")) {
                                self[options.modelType + "Count"]--;
                                if (self[options.modelType + "Count"] <= 0) {
                                    delete self[options.modelType + "Count"];
                                    delete self[options.modelType + "Close"];
                                }
                            } else {
                                delete self[options.modelType + "Close"];
                            }
                        } catch (e) {
                            self.message(e);
                        }
                    };
                } catch (e) {
                    self.message(e);
                }
            };

            /*******************************************************************
             *  设置错误信息
             ******************************************************************/
            //获取对象的最大Id
            self.newGuid = function (modelType) {
                var guid = null;
                if (self[modelType + "Count"] === undefined)
                    self[modelType + "Count"] = 1;
                else
                    self[modelType + "Count"]++;
                guid = modelType + self[modelType + "Count"].toString();
                return guid;
            };

            //接受错误信息
            self.message = function (message, messageType, handlingMethod) {
                self.loading(false);
                if (messageType === undefined || messageType === "TIP") {
                    var errorMessage = null;
                    if (message === undefined) {
                        errorMessage = "message信息为空，未知错误……";
                    }
                    else {
                        if (typeof message.responseText === "unknown") {
                            errorMessage = message.status.toString() + " -- " + message.statusText;
                        }
                        else {
                            if (message.responseText !== undefined) {
                                errorMessage = message.responseText;
                            }
                            else {
                                if (message.responseJSON !== undefined) {
                                    if (typeof (message.responseJSON.error_description) !== "undefined") {
                                        errorMessage = message.responseJSON.error_description;
                                    }
                                    else {
                                        errorMessage = message.responseText;
                                    }
                                }
                                else {
                                    errorMessage = message;
                                }
                            }
                        }
                    }
                    if (typeof errorMessage === "string") {
                        errorMessage = errorMessage.replace(/\r\n/g, "<br/>");
                    }
                    Common.message.ShowSimple(self, errorMessage);
                }
                else {
                    Common.message.ShowPowerful(self, message, handlingMethod);
                }
            };

            /*******************************************************************
             *  初始化
             ******************************************************************/

            self.initialize = function () {
                try {
                    var domain = location.origin;
                    var query = location.search.split('?')[1];

                    if (Common.Utilities.isEmpty(query) === false) {
                        var docEntryObj = query.split('&')[0];
                        var userId = docEntryObj.split("=")[1];
                        var timestamp = query.split('&')[1];
                        var access_token = query.split('&')[1].split(';')[1];

                        //访问
                        $.ajax("/Token", {
                            type: "POST",
                            data: {
                                grant_type: "password",
                                username: userId,
                                password: timestamp
                            },
                            headers: {
                                "Authorization": "Basic " + access_token
                            }
                        }).done(function (data) {
                            try {
                                self.loading(false);
                                if (data !== undefined) {
                                    self.user.userId(data.UserId);
                                    self.user.userCode(data.UserCode);
                                    self.user.userName(data.UserName);
                                    self.user.company(data.CompanyId);
                                    self.user.companyname(data.CompanyName);
                                    self.user.organization(data.OrganizationCode);
                                    self.user.organization(data.OrganizationName);
                                    self.user.userType(data.UserType);
                                    app.user.isCFO(data.IsCFO);

                                    //注册Platform
                                    self.register({
                                        modelId: "Platform",
                                        modelType: "Platform",
                                        isSingle: true,
                                        htmlURL: "Platform/Platform.html",
                                        factory: Platform,
                                        initialize: function (mySelf) {
                                            mySelf.initialize();
                                        }
                                    });
                                    //导航
                                    self.navigateToPlatform();
                                } else {
                                    app.message("出现未知错误。");
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        }).fail(function (error) {
                            self.loggingIn(false);
                            app.message(error);
                        });

                    } else {

                        //注册
                        LoginRegister();
                        self.navigateToLogin();
                    }

                    self.loading(false);
                }
                catch (e) {
                    self.message(e);
                }
            };

            //注册登陆窗体
            var LoginRegister = function () {
                self.register({
                    modelId: "Login",
                    modelType: "Login",
                    isSingle: true,
                    htmlURL: "Login/Login.html",
                    factory: Login
                });
            };

            //签出
            self.navigateToLoggedOff = function () {
                try {
                    self.loading(true);
                    clearInterval(self.Platform().firstPage.intvalueNotice);

                    //关闭Platform
                    self.PlatformClose();
                    //
                    self.socket.close();
                    //注册
                    LoginRegister();
                    //加载登陆页面
                    self.navigateToLogin();
                    //删除MessageBox窗体
                    $("[id^='MessageBox']").remove("[id^='MessageBox']");

                    self.loading(false);
                } catch (e) {
                    self.message(e);
                }
            };

            /*===============================================================================================*/
            {
                //WebSocket对象
                self.socket = null;

                //用于生成uuid
                var S4 = function () {
                    return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
                };

                var guid = function () {
                    return (S4() + S4() + S4() + S4() + S4() + S4() + S4() + S4());
                };
                self.socketStatus = ko.observable(false);
                //连接服务器
                self.ConnectWebSocketServer = function (userId, userName) {
                    if (window.location.hostname === 'localhost') {//本机调试 不走websocket 如有需要去掉这行
                        console.log('本机调试 不走websocket 如有需要去掉这行');
                        return;
                    }
                    var query = userId + guid() + "-" + userId + "-" + encodeURI(userName);
                    try {
                        var protocal = "ws://";
                        if (location.protocol === "https:") {
                            protocal = "wss://";
                        }
                        var port = window.location.port === "" ? "" : ':' + window.location.port;
                        self.socket = new WebSocket(protocal + window.location.hostname + port + "/Handler.ashx?query=" + query);
                    }
                    catch (e) {
                        alert("浏览器不支持，请使用【Chrome - 谷歌浏览器】！");
                    }
                    self.socket.onopen = function () {
                        self.socketStatus(true);
                    };
                    self.socket.onmessage = function (evt) {
                        try {
                            var message = evt.data;
                            if (Common.Utilities.isEmpty(message)) return;

                            if (message.split(':')[0] === "IM") {
                                var chatCount = app["ChatCount"];
                                for (var i = 1; i <= chatCount; i++) {
                                    var chatMessage = app["Chat" + i]().messageShowPlatform();
                                    var content = "";
                                    if (Common.Utilities.isEmpty(chatMessage) === false) {
                                        content = chatMessage;
                                    }
                                    content = content + "<div class='row'><div class='col-sm-8 chat-session'>   " + message.split(':')[1] + "</div><div class='col-sm-4 text-right'>" + (new Date()).format("yyyy-MM-dd HH:mm:ss.fff") + "</div></div>"
                                        + "<div class='row'><div class='col-sm-12'>" + message.split(':')[2] + "</div></div>";
                                    app["Chat" + i]().messageShowPlatform(content);

                                }
                            } else {
                                var modelId = self.newGuid("ApproveMessage");
                                self.register({
                                    modelId: modelId,
                                    modelType: "ApproveMessage",
                                    htmlURL: "MagicBox.System/ApproveMessage/ApproveMessage.html",
                                    factory: ApproveMessage,
                                    initialize: function (mySelf) {
                                        position = mySelf.initialize();
                                    }
                                });

                                var options = {
                                    modelId: modelId,
                                    content: message,
                                    position: { top: window.innerHeight - 300, left: window.innerWidth - 400 }
                                };
                                self.navigateToApproveMessage(options);

                                self.Platform().firstPage.dataloading();
                            }

                        }
                        catch (e) {
                            self.message(e);
                        }
                    };
                    self.socket.onerror = function (e) {
                        //console.log("socket--onerror");
                        //console.log(new Date());
                        //console.log(e);
                        //console.log(JSON.stringify(e));
                        self.socketStatus(false);
                    };
                    self.socket.onclose = function (e) {
                        self.socketStatus(false);
                        if (self.hasOwnProperty("Login") === false) {
                            self.ConnectWebSocketServer(self.user.userId(), self.user.userName());
                        }
                    };
                };

                //发送信息
                self.sendMessage = function (toUser, message) {
                    if (self.socket.readyState === self.socket.OPEN) {
                        message = toUser + "|" + message;
                        self.socket.send(message);
                    }

                };

            }
            /*===============================================================================================*/
        };
    });