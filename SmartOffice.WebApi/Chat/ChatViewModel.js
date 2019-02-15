require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
    },
});
define(['Enumerator'],
    function (Enumerator) {
        var ChatViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ChatInfo";

            //模块Id
            self.modelId = options.modelId;

            self.OnlineUserList = ko.observableArray();

            var intvalue = -1;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    $.ajax("api/WebSocket/GetOnlineUser", {
                        type: "GET"
                    }).done(function (onlineUserList) {
                        ko.mapping.fromJS(onlineUserList, {}, self.OnlineUserList);
                    }).fail(function (error) {
                        app.message(error);
                    });
                    intvalue = setInterval(function () {
                        if (app.socketStatus()) {
                            $.ajax("api/WebSocket/GetOnlineUser", {
                                type: "GET"
                            }).done(function (onlineUserList) {
                                ko.mapping.fromJS(onlineUserList, {}, self.OnlineUserList);
                            }).fail(function (error) {
                                app.message(error);
                            });
                        }
                        else {
                            clearInterval(intvalue);
                        }
                    }, 1000);
                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                if (intvalue !== -1) clearInterval(intvalue);
                var args = {
                    modelId: options.modelId,
                };
                app.ChatClose(args);
            }

            /*=========================================================*/

            self.message = ko.observable();
            self.messageShowPlatform = ko.observable();

            self.sendToUser = ko.observable();
            self.sendToUserName = ko.observable();

            self.selectedUserEvent = function (user) {
                self.sendToUser = user;
                self.sendToUserName(user.UserName());
            }

            self.resetEvent = function () { }

            //发送消息
            self.sendMessageEvent = function () {
                //给在线
                var message = "UserId:" + self.sendToUser.UserId() + ";IM:" + self.sendToUserName()+":" + self.message();
                app.sendMessage(message);
                var content = "";
                if (Common.Utilities.isEmpty(self.messageShowPlatform()) === false) {
                    content = self.messageShowPlatform();
                }
                content = content + "<div class='row'><div class='col-sm-8 chat-session'>   " + self.sendToUserName() + "</div><div class='col-sm-4 text-right'>" + (new Date()).format("yyyy-MM-dd HH:mm:ss.fff") + "</div></div>"
                    + "<div class='row'><div class='col-sm-12'>" + self.message() + "</div></div>"
                self.messageShowPlatform(content);
                self.message(null);
            }

        }
        return ChatViewModel;
    });