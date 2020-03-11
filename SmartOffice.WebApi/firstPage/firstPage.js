require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        UserModel: "MagicBox.System/Models/UserModel",
        MessageRecordsModel: "MagicBox.System/Models/MessageRecordsModel",
        NoticeViewModel: "Views/Notice/NoticeViewModel"
    }
});
define(['Enumerator', 'UserModel', 'MessageRecordsModel', 'NoticeViewModel'], function (Enumerator, UserModel, MessageRecordsModel, NoticeViewModel) {
    var selfPageViewModel = function (app, parentPlatform) {

        var self = this;


        //定时器轮播文字




        //var i = 1200;
        //var timer = null;
        
        //timer = setInterval(function () {

        //    $("#bbb").css({ left: parseInt(i - 10) + 'px' });
        //    if (i < -parseInt($("#bbb").width()) - 500) {
        //        i = parseInt($("#bbb").width()) + 500;
        //    }
        //    i = i - 1;


        //    //
        //    $(".abcdefg").hover(
        //        function () {
        //            console.log("2222222222222222222222222222222222");
        //            clearInterval(timer);
        //        }, function () {
        //            console.log("3333333333333333333333");
        //            console.log(i);
        //        }
        //    );
        //}, 10);
        
        //function myfunction() {
        //$("#bbb").hover(
        //    function () {
        //        clearInterval(timer);
        //    }, function () {
        //        setInterval(function () {

        //            $("#bbb").css({ left: parseInt(i - 10) + 'px' });
        //            if (i < -parseInt($("#bbb").width()) - 500) {
        //                i = parseInt($("#bbb").width()) + 500;
        //            }
        //            i = i - 1;


        //        }, 10);
        //    }
        //); 
        //}




        var i = 1200;
        setInterval(function () {
            $("#bbb").css({ left: parseInt(i - 10) + 'px' });

            if (i < -parseInt($("#bbb").width()) - 500) {
                i = parseInt($("#bbb").width()) + 500;
            }
            i = i - 1;
        }, 10);





        self.myName = "PlatformInfo";

        //Model
        var myUserModel = new UserModel();
        self.messageRecord = ko.observable("");
        self.MsgContent = ko.observableArray([]);

        //当前用户的待为事项、审批、未读消息
        {
            {
                //未读的警报记录
                self.unreadRecordAlertCounter = ko.observable(0);

                var conditions = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    { FieldName: "To", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                    { FieldName: "isRead", Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" }
                ];
                var criteria = {
                    type: "Search",
                    Parameter: {
                        LoadChildren: "NoLoad",
                        Conditions: conditions
                    }
                };

                Common.Utilities.ajax("api/MessageRecords/GetMessageRecords", JSON.stringify(criteria), function (data) {
                    if (data.RecordCount >= 1) {
                        self.unreadRecordAlertCounter(data.RecordCount);
                        {
                            var args = {
                                app: app,
                                BusinessObjectName: "MessageRecordsList",
                                BusinessObjectType: require('MessageRecordsListModel'),
                                html: "MagicBox.System/MessageRecords/MessageRecordsList.html",
                                Method: "New",
                                Models: null,
                                baseObject: { ContractType: function () { return ContractType; } }
                            };
                            Common.Utilities.show(args);
                        }
                    }
                }, function (error) {
                    app.message(error);
                });

                self.AlertCounter = function (ContractType) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "MessageRecordsList",
                            BusinessObjectType: require('MessageRecordsListModel'),
                            html: "MagicBox.System/MessageRecords/MessageRecordsList.html",
                            Method: "New",
                            Models: null,
                            baseObject: { ContractType: function () { return ContractType; } }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };

            }
            //未读的审批记录
            self.unreadApproveListCounter = ko.observable(0);

            //加载警报消息
            self.showMessageRecordsEvent = function () { };

            //未读的限时通讯消息数
            self.unreadRecordChatCounter = ko.observable(0);

        }

        //首页提醒处理
        {
            //消息提示
            {
                //消息提示
                //文本框绑定ko

                //$("#aaaa")

                var cons = [
                    { FieldName: "Subject", Operation: "EQUAL", ConditionValue: "公告", Relationship: "AND" },
                    { FieldName: "isRead", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                    { FieldName: "To", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },

                ];
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: cons,
                    },
                };

                Common.Utilities.ajax("api/MessageRecords/GetMessageRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount > 0) {
                        let strContent = "";
                        ko.utils.arrayForEach(response.data, function (item, index) {
                            self.MsgContent.push({ MesDocEntry: "[" + item.DocEntry + "]", MessageDate: "[" + item.MessageDate + "]", DocEntry: item.TargetEntry, Content: item.Content });

                        });
                        self.messageRecord(strContent);

                    }

                    //self.tasklistCount(response.RecordCount);
                }, function (error) {
                    app.message(error);
                });

                //消息提示
                //self.openTasklistEvent = function () {
                //    if (self.tasklistCount() <= 0) return;
                //    parentPlatform.menuClick({
                //        Code: "5",
                //        MenuDataCode: "BacklogList",
                //        MenuDataType: "Object",
                //        MenuType: "System",
                //    });
                //};
                self.openMesEvent = function (line) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "MesSearch",
                            BusinessObjectName: "Notice",
                            BusinessObjectType: NoticeViewModel,
                            html: "Views/Notice/mesNotice.html",
                            Models: self.NoticeList,
                            baseObject: line
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }

                }
            }


            ////取消消失

            //$(".aaad").click(function () {
            //    stop = clearInterval(stop);
            //});












            //待办事项
            {
                //待办事项
                self.tasklistCount = ko.observable(0);
                var cons = [];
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
                    self.approveCount(response.data);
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
                Common.Utilities.ajax("api/BusinessTravel/GetBuainessTravelBalance", JSON.stringify(""), function (response) {
                    self.requestBalance(self.requestBalance() + response.data);
                }, function (error) {
                    app.message(error);
                });

                //报销
                self.openReimbesmentEvent = function () {
                    if (self.requestBalance <= 0) return;
                    parentPlatform.menuClick({
                        Code: "303",
                        MenuDataCode: "BusinessTravelRequestList",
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