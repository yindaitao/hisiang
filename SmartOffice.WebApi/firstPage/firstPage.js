require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        UserModel: "MagicBox.System/Models/UserModel",
    }
});
define(['Enumerator', 'UserModel'], function (Enumerator, UserModel) {
    var selfPageViewModel = function (app, parentPlatform) {
        var self = this;

        self.myName = "PlatformInfo";

        //Model
        var myUserModel = new UserModel();

        //当前用户的待为事项、审批、未读消息
        {
            //未读的警报记录
            self.unreadRecordAlertCounter = ko.observable(0);

            //未读的审批记录
            self.unreadApproveListCounter = ko.observable(0);

            //加载警报消息
            self.showAlertMessageEvent = function () { }

            //未读的限时通讯消息数
            self.unreadRecordChatCounter = ko.observable(0);

        }

        //首页提醒处理
        {
            //待办事项
            {
                //待办事项
                self.tasklistCount = ko.observable(0);
                var cons = [];
                //if (app.user.isCFO() === "Yes") {
                //    cons.push({ FieldName: "IsInspectAgain", Operation: "EQUAL", ConditionValue: "Y" });
                //}
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: cons,
                    },
                };
                Common.Utilities.ajax("api/Backlog/GetRecords", JSON.stringify(criteria), function (response) {
                    self.tasklistCount(response.RecordCount);
                }, function (error) {
                    app.message(error);
                });

                //待办事项
                self.openTasklistEvent = function () {
                    if (self.tasklistCount() <= 0) return;
                    parentPlatform.menuClick({
                        Code: "5",
                        MenuDataCode: "BacklogList",
                        MenuDataType: "Object",
                        MenuType: "System",
                    });
                };
            }

            //我的审批
            {
                self.approveCount = ko.observable(0);

                criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                            { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                            { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" },
                            { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "P" }
                        ],
                    },
                };
                Common.Utilities.ajax("api/ApprovalNote/GetRecordCounter", JSON.stringify(criteria), function (response) {
                    self.approveCount(response.RecordCount);
                }, function (error) {
                    app.message(error);
                });

                //我的审批
                self.openApproveListEvent = function () {
                    if (self.approveCount() <= 0) return;
                    parentPlatform.menuClick({
                        Code: "4",
                        MenuDataCode: "ApprovalNoteList",
                        MenuDataType: "Object",
                        MenuType: "System",
                    });
                };

            }

            //报销金额
            {
                //报销金额
                self.requestBalance = ko.observable(0);

                //其他报销
                Common.Utilities.ajax("api/Reimbursement/GetReimbursementBalance", JSON.stringify(""), function (response) {
                    self.requestBalance(self.requestBalance() + response.data);
                }, function (error) {
                    app.message(error);
                });

                //差旅报销
                Common.Utilities.ajax("api/Businesstravel/GetBuainessTravelBalance", JSON.stringify(""), function (response) {
                    self.requestBalance(self.requestBalance() + response.data);
                }, function (error) {
                    app.message(error);
                });

                //报销
                self.openReimbesmentEvent = function () {
                    if (self.requestBalance <= 0) return;
                    parentPlatform.menuClick({
                        Code: "303",
                        MenuDataCode: "BusinesstravelRequestList",
                        MenuDataType: "Object",
                        MenuType: "System",
                    });

                    parentPlatform.menuClick({
                        Code: "32",
                        MenuDataCode: "ReimbursementRequestList",
                        MenuDataType: "Object",
                        MenuType: "System",
                    });
                };
            }

            //借款
            {
                //借款余额
                self.borrowBalance = ko.observable();

                Common.Utilities.ajax("api/Borrow/GetBorrowBalance", JSON.stringify(""), function (response) {
                    self.borrowBalance(response.data);
                }, function (error) {
                    app.message(error);
                });

                //借款
                self.openBorrowEvent = function () {
                    if (self.borrowBalance <= 0) return;
                    parentPlatform.menuClick({
                        Code: "35",
                        MenuDataCode: "BorrowRequestList",
                        MenuDataType: "Object",
                        MenuType: "System",
                    });
                };
            }

        }

    }
    return selfPageViewModel;
});