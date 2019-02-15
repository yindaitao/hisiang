require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        userModel: "MagicBox.System/Models/UserModel",
    },
});
define(['userModel', "/Common/md5encrypt.js"],
    function (userModel) {
        return function ChangedPasswordViewModel(app, options) {
            var self = this;

            self.modelId = options.modelId;

            self.myName = "UserSimple";

            //业务 Model
            var myModel = new userModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            var oldPassword = null;

            //用户数据的加载
            var userloading = function () {
                $.ajax({
                    url: "/api/User/GetUsers",
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json",
                    data: JSON.stringify({
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), }
                            ],
                        },
                    }),
                }).done(function (response) {
                    if (response.RecordCount > 0) {
                        Common.Utilities.InitNewObject(myModel.User, response.data[0], self.User);
                        oldPassword = self.User.Password();
                    }
                    app.loading(false);
                }).fail(function (error) {
                    app.message(error);
                });
            };

            //初始化
            self.initialize = function () {
                try {
                    userloading();
                } catch (e) {
                    app.message(e);
                }
            };


            //用户model
            self.User = new myModel.User({});
            self.User.oldPassword = ko.observable();
            self.User.oldPassword.subscribe(function (newValue) {
                if (self.User.UIStatus() !== undefined) {
                    if (self.User.UIStatus() === "Original") {
                        self.User.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.User.oldPassword);

            self.User.PasswordMask = ko.observable();
            self.User.PasswordMask.subscribe(function (newValue) {
                if (self.User.UIStatus() !== undefined) {
                    if (self.User.UIStatus() === "Original") {
                        self.User.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.User.PasswordMask);

            self.User.ConfirmPwd = ko.observable();
            self.User.ConfirmPwd.subscribe(function (newValue) {
                if (self.User.UIStatus() !== undefined) {
                    if (self.User.UIStatus() === "Original") {
                        self.User.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.User.ConfirmPwd);

            self.Save = function () {
                try {
                    if (Common.Utilities.isEmpty(self.User.oldPassword())) {
                        app.message("原密码不能为空");
                        return;
                    }
                    if (Common.Utilities.isEmpty(self.User.PasswordMask())) {
                        app.message("密码不允许为空.");
                        return;
                    }
                    if (self.User.PasswordMask() !== self.User.ConfirmPwd()) {
                        app.message("密码与确认密码不匹配，请仔细检查。");
                        return;
                    }
                    if (oldPassword !== hex_md5(self.User.oldPassword())) {
                        app.message("原密码不对请检查");
                        return;
                    }
                    app.loading(true);
                    self.User.Password(hex_md5(self.User.ConfirmPwd()));
                    $.ajax({
                        url: "api/User/Save",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: ko.toJSON(self.User),
                    }).done(function (response) {
                        app.loading(false);
                        if (response.RecordCount >= 1) {
                            app.message("密码重置成功，是否需要重新登陆系统！", "YesNo", function (result) {
                                if (result) {
                                    $.ajax("api/Account/Logout", {
                                        type: "POST",
                                    }).fail(function () {
                                        app.navigateToLoggedOff();//注销系统
                                    });
                                }
                            });
                        }
                        else {
                            app.message(response.data);
                        }
                    }).fail(function (error) {
                        throw error;
                    });
                }
                catch (e) {
                    app.message(e);
                }
            }

            //对象关闭
            self.closing = function () {
                try {
                    var args = {
                        modelId: self.modelId,
                    };
                    if (self.isSave()) {
                        var handlingMothed = function (result) {
                            if (result) {
                                app.ChangedPasswordClose(args);
                            }
                        };
                        app.message("单据未保存，是否要关闭此单据？", "YesNo", handlingMothed)
                    }
                    else {
                        app.ChangedPasswordClose(args);
                    }
                } catch (e) {
                    app.message(e);
                }
            };
        }
    });