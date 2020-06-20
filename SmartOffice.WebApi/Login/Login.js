require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Platform: "/Platform/PlatformManager",
        ChooseFormList: "/components/ChooseFormList/ChooseFormList",
        ExportExcelForm: "/components/ExportExcelForm/ExportExcelForm",
        ImageListShow: '/components/ImageListShow/ImageListShow'
    }
});
define(["Platform", "ChooseFormList","ExportExcelForm", "/components/ChooseFormList/ChooseFormListManager.js", "/components/ExportExcelForm/ExportExcelFormManager.js", "ImageListShow", "/components/ImageListShow/ImageListShowManager.js", "/Common/md5encrypt.js"],
    function (Platform, ChooseFormList, ExportExcelForm, ImageListShow) {
        return function Login(app) {
            var self = this;
            self.UserName = ko.observable().extend({ required: true });
            self.Password = ko.observable().extend({ required: true });
            self.Password_currentProfit = ko.observable(1);
            self.UserName_currentProfit = ko.observable(1);

            //登陆状态
            self.loggingIn = ko.observable(false);

            //登陆
            self.login = function () {
                if (self.UserName().length !== 0 && self.Password().length !== 0) {
                    self.loggingIn(true);
                    app.loading(true);
                    //访问
                    $.ajax("/Token", {
                        type: "POST",
                        data: {
                            grant_type: "password",
                            username: self.UserName(),
                            password: hex_md5(self.Password())
                        },
                        headers: {
                            "Authorization": "Basic bWFnaWM6MTIzNA=="
                        },
                    }).done(function (data) {
                        try {
                            self.loggingIn(false);
                            app.loading(false);
                            if (data !== undefined) {
                                navigateToLoggedIn(data);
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
                } else if (self.UserName().length === 0) {
                    app.message("请检查用户名是否输入");
                    self.UserName_currentProfit(-1);
                } else if (self.Password().length === 0) {
                    app.message("请检查密码是否输入");
                    self.Password_currentProfit(-1);
                }
            }

            self.isSelected = ko.observable(false);

            //用户名文本框回车
            self.userNameEnterKey = function (data, e) {
                if (e.keyCode === 13) {
                    self.isSelected(true);
                }
                return true;
            }

            //密码文本框回车
            self.passwordEnterKey = function (data, e) {
                if (e.keyCode === 13) {
                    self.login();
                }
                return true;
            }

            //将currentProfit改回!<0的状态 达到删除CSS(.User_password)效果
            self.Password_current = function () {
                self.Password_currentProfit(1);
            }

            self.Name_current = function () {
                self.UserName_currentProfit(1);
            }



            //已登陆，导航到已Platform
            var navigateToLoggedIn = function (persistentData) {
                try {

                    window.onbeforeunload = function onbeforeunload_handler() {
                        var warning = "确认退出?";
                        return warning;
                    }

                    app.loading(true);
                    app.user.userId(persistentData.UserId);
                    app.user.userCode(persistentData.UserCode);
                    app.user.userName(persistentData.UserName);
                    app.user.company(persistentData.CompanyId);
                    app.user.companyname(persistentData.CompanyName);
                    app.user.organization(persistentData.OrganizationCode);
                    app.user.organizationname(persistentData.OrganizationName);
                    app.user.userType(persistentData.UserType);
                    app.user.isCFO(persistentData.IsCFO);
                    app.user.avatar(persistentData.Avatar);
                    app.LoginClose();
                    //加载显示平台
                    loadShowPlatform();

                } catch (e) {
                    app.message(e);
                }
            }

            //加载显示平台
            var loadShowPlatform = function () {

                //注册Platform
                app.register({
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
                app.navigateToPlatform();

            }


            //自动登陆
            //return self.login();
        }
    });

