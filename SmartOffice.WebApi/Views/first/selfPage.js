require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        UserModel: "MagicBox.System/Models/UserModel",
    }
});
define(['Enumerator', 'UserModel'], function (Enumerator, UserModel) {
    var selfPageViewModel = function (app, options) {
        var self = this;

        self.myName = "PlatformInfo";

        //Model
        var myUserModel = new UserModel();

        //未读的警报记录
        self.unreadRecordAlertCounter = ko.observable(0)

        //用户
        self.currentUser = new myUserModel.User({});

        //获取当前用户
        //{
        //    var criteria = {
        //        type: "Search",
        //        Parameter: {
        //            Conditions: [
        //                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), },
        //            ],
        //        },
        //    };
        //    Common.Utilities.ajax("api/User/GetUsers", JSON.stringify(criteria), function (response) {

        //        ko.mapping.fromJS(response.data[0], {}, self.currentUser);

        //        if (Common.Utilities.isEmpty(self.currentUser.WechatOpenID())) {
        //            $.ajax("api/WeChat/followQRCode", {
        //                type: "GET"
        //            }).done(function (qrcodeurl) {

        //                var htmlContent = Common.Utilities.getHtmlString("Views/first/QRCode.html");
        //                //使用正则全部匹配
        //                var reg = new RegExp("HtmlStringTemplate", "g");
        //                var newString = self.modelId;
        //                htmlContent = htmlContent.replace(reg, newString);

        //                var args = {
        //                    init: {
        //                        title: "请关注公众号",
        //                        data: {
        //                            qrcodeurl: qrcodeurl,
        //                        },
        //                        htmlContent: htmlContent,
        //                        initialize: function (messageSelf) {
        //                            var intvalue = -1
        //                            intvalue = setInterval(function () {

        //                                Common.Utilities.ajax("api/User/GetOpenId", app.user.userId(), function (result) {
        //                                    if (Common.Utilities.isEmpty(result) === false) {
        //                                        clearInterval(intvalue);
        //                                        messageSelf.closing();
        //                                    }
        //                                });

        //                            }, 1000);
        //                        }
        //                    }
        //                };
        //                Common.message.ShowNoTitle(app, args);
        //            }).fail(function (error) {
        //                self.message(error);
        //            });


        //        }

        //    }, function (error) {
        //        app.message(error);
        //    });
        //}

    }
    return selfPageViewModel;
});