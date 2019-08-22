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
            self.unreadRecordAlertCounter = ko.observable(0)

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
            self.openTaskEvent = function () {
                parentPlatform.menuClick({
                    Code: "5",
                    MenuDataCode: "BacklogList",
                    MenuDataType: "Object",
                    MenuType: "System",
                });
            };

            //我的审批
            {
                self.approveCount = ko.observable();

                var criteria = {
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
                    self.approveCount(response.data);
                }, function (error) {
                    app.message(error);
                });

                //我的审批
                self.openApproveListEvent = function () {
                    parentPlatform.menuClick({
                        Code: "4",
                        MenuDataCode: "ApprovalNoteList",
                        MenuDataType: "Object",
                        MenuType: "System",
                    });
                }

            }


            //报销金额
            self.requestBalance = ko.observable();

            //借款余额
            self.borrowBalance = ko.observable();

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
            criteria = {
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

    }
    return selfPageViewModel;
});