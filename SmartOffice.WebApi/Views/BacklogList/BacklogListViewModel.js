require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BacklogModel: "Views/Models/BacklogModel",
        ExpendRequestViewModel: "Views/ExpendRequest/ExpendRequestViewModel",
        ReimbursementRequestViewModel: "Views/ReimbursementRequest/ReimbursementRequestViewModel",
        ReimbursementViewModel: "Views/Reimbursement/ReimbursementViewModel",

        AdvancePayRequestViewModel: "Views/AdvancePayRequest/AdvancePayRequestViewModel",
        AdvancePayViewModel: "Views/AdvancePay/AdvancePayViewModel",

        BusinesstravelRequestViewModel: "Views/BusinesstravelRequest/BusinesstravelRequestViewModel",
        BusinesstravelViewModel: "Views/Businesstravel/BusinesstravelViewModel",
        BorrowRequestViewModel: "Views/BorrowRequest/BorrowRequestViewModel",
        BorrowViewModel: "Views/Borrow/BorrowViewModel",
        RepaymentRequestViewModel: "Views/RepaymentRequest/RepaymentRequestViewModel",
        RepaymentViewModel: "Views/Repayment/RepaymentViewModel",
        ApprovalNoteViewModel: "MagicBox.System/ApprovalNote/ApprovalNoteViewModel",

        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel",
        ReimbursementModel: "Views/Models/ReimbursementModel",
        BusinesstravelRequest: "Views/Models/BusinesstravelRequestModel",
        Businesstravel: "Views/Models/BusinesstravelModel",
        BorrowRequest: "Views/Models/BorrowRequestModel",
        Borrow: "Views/Models/BorrowModel",
        RepaymentRequestModel: "Views/Models/RepaymentRequestModel",
        RepaymentModel: "Views/Models/RepaymentModel",
        ExpendRequestModel: "Views/Models/ExpendRequestModel",
        BorrowRequestModel: "Views/Models/BorrowRequestModel",



    }
});
define(['Enumerator', 'BacklogModel', 'ExpendRequestViewModel', 'ReimbursementRequestViewModel', 'BorrowRequestViewModel', 'ReimbursementRequestModel', 'ExpendRequestModel', 'BorrowRequestModel', 'ReimbursementViewModel', 'BusinesstravelRequestViewModel', 'BorrowViewModel', 'RepaymentRequestViewModel', 'RepaymentViewModel', 'ApprovalNoteViewModel', 'BusinesstravelViewModel', 'AdvancePayRequestViewModel','AdvancePayViewModel'],
    function (Enumerator, BacklogModel, ExpendRequestViewModel, ReimbursementRequestViewModel, BorrowRequestViewModel, ReimbursementRequestModel, ExpendRequestModel, BorrowRequestModel, ReimbursementViewModel, BusinesstravelRequestViewModel, BorrowViewModel, RepaymentRequestViewModel, RepaymentViewModel, ApprovalNoteViewModel, BusinesstravelViewModel, AdvancePayRequestViewModel, AdvancePayViewModel) {
        var BacklogListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BacklogListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBlacklogModel = new BacklogModel();

            //列表
            self.BacklogListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BacklogList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.BacklogListGridView.initializer({
                        objectName: "BacklogListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 100
                    });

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

                    //gridView 加载数据
                    self.BacklogListGridView.dataLoading({
                        url: "api/Backlog/GetRecordsAll",
                        model: myBlacklogModel.Backlog,
                        models: self.BacklogList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.searchTaskCondition
                        }
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BacklogListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    //TODO
                    //app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.BacklogListClose(args);
            };
            //搜索
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    //ToDo
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        return;
                    }
                    var fieldName = columnName.Code;

                    self.searchTaskCondition = [];
                    self.searchTaskCondition.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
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



                    //gridView 加载数据
                    self.BacklogListGridView.dataLoading({
                        url: "api/Backlog/GetRecordsAll",
                        model: myBlacklogModel.Blacklog,
                        models: self.BacklogList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.searchTaskCondition
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };
            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    switch (value.BaseType()) {
                        //case "LeaveRequest":
                        //    break;
                        case "ReimbursementRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ReimbursementRequest",
                                BusinessObjectType: ReimbursementRequestViewModel,
                                html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Reimbursement":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Reimbursement",
                                BusinessObjectType: ReimbursementViewModel,
                                html: "Views/Reimbursement/Reimbursement.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "BorrowRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BorrowRequest",
                                BusinessObjectType: BorrowRequestViewModel,
                                html: "Views/BorrowRequest/BorrowRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Borrow":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Borrow",
                                BusinessObjectType: BorrowViewModel,
                                html: "Views/Borrow/Borrow.html",
                                Models: self.BacklogList,
                                baseObject: value,
                                BaseForm:"Backlog"
                            };
                            break;
                        case "BusinesstravelRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BusinesstravelRequest",
                                BusinessObjectType: BusinesstravelRequestViewModel,
                                html: "Views/BusinesstravelRequest/BusinesstravelRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Businesstravel":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Businesstravel",
                                BusinessObjectType: BusinesstravelViewModel,
                                html: "Views/Businesstravel/Businesstravel.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "RepaymentRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "RepaymentRequest",
                                BusinessObjectType: RepaymentRequestViewModel,
                                html: "Views/RepaymentRequest/RepaymentRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "Repayment":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Repayment",
                                BusinessObjectType: RepaymentViewModel,
                                html: "Views/Repayment/Repayment.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "ApprovalNote":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ApprovalNote",
                                BusinessObjectType: ApprovalNoteViewModel,
                                html: "MagicBox.System/ApprovalNote/ApprovalNote.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "AdvancePayRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "AdvancePayRequest",
                                BusinessObjectType: AdvancePayRequestViewModel,
                                html: "Views/AdvancePayRequest/AdvancePayRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "AdvancePay":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "AdvancePay",
                                BusinessObjectType: AdvancePayViewModel,
                                html: "Views/AdvancePay/AdvancePay.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        //case "ExpendRequest":
                        //    args = {
                        //        app: app,
                        //        Method: "Search",
                        //        BusinessObjectName: "ExpendRequest",
                        //        BusinessObjectType: ExpendRequestViewModel,
                        //        html: "Views/ExpendRequest/ExpendRequest.html",
                        //        Models: self.BacklogList,
                        //        baseObject: value
                        //    };
                        //    break;
                        default:
                    }
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return BacklogListViewModel;
    });