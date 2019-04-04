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

        //用户
        self.currentUser = new myUserModel.User({});

        //获取当前用户
        {
            var criteria = {
                type: "Search",
                Parameter: {
                    Conditions: [
                        { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), },
                    ],
                },
            };
            Common.Utilities.ajax("api/User/GetUsers", JSON.stringify(criteria), function (response) {

                ko.mapping.fromJS(response.data[0], {}, self.currentUser);

            }, function (error) {
                app.message(error);
            });
        }

        //当前用户的待为事项、审批、未读消息
        {
            //未读的警报记录
            self.unreadRecordAlertCounter = ko.observable(0)

            //未读的审批记录
            self.unreadApproveListCounter = ko.observable(0);

            //未读的审批记录
            $.ajax("api/WebSocket/GetUnreadMessageCounter", {
                type: "GET"
            }).done(function (recordCounter) {
                self.unreadApproveListCounter(recordCounter);
            }).fail(function (error) {
                app.message(error);
            });


        }

    }
    return selfPageViewModel;
});