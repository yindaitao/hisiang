require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AlertMessageModel: "MagicBox.System/Models/AlertMessageModel"
    }
});
define(['Enumerator', 'AlertMessageModel'],
    function (Enumerator, AlertMessageModel) {
        var AlertMessageListModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AlertMessageListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAlertMessageModel = new AlertMessageModel();

            //需要查询的字段
            self.AlertMessageLists = {
                DocEntry: ko.observable()
            };

            //通用查询条件
            self.Conditions = [
                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
            ];
            //列表
            self.AlertMessageGridView = new MagicBox.GridView();
            self.AlertMessage = new myAlertMessageModel.AlertMessage({});

            //绑定对象到UI
            self.AlertMessageList = ko.observableArray();
            self.isName = ko.observable("AlertMessage");

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*--------------------------------------*/
                    //gridview初始化
                    self.AlertMessageGridView.initializer({
                        objectName: "AlertMessageGridView",
                        tableId: self.modelId + "-gridview"
                    });
                    //gridView加载数据状态
                    ko.computed(function () {
                        var State = self.AlertMessageGridView.loading();
                        app.loading(State);
                    });

                    if (app.user.userId() !== '1') {
                        self.Conditions.push({ FieldName: "To", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" });
                    }
                    if (options.BusinessObjectName === "AlertMessageList") {
                        self.isName("AlertMessageList");
                        self.Conditions.push({ FieldName: "isRead", Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                    } else {
                        self.Conditions;
                    }

                    //GridView加载数据
                    self.AlertMessageGridView.dataLoading({
                        url: "api/AlertMessage/GetAlertMessage",
                        model: myAlertMessageModel.AlertMessage,
                        models: self.AlertMessageList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.AlertMessageListClose(args);
            };

            //查找
            self.searchnEvent = function (columnName, fieldName) {
                try {

                    var Conditions = [];
                    if (app.user.userId() !== '1') {
                        Conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "To", Operation: "EQUAL", ConditionValue: app.user.userId() }
                        ];
                    } else {
                        Conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                    }
                    var DocEntry = self.AlertMessageLists.DocEntry();
                    if (Common.Utilities.isEmpty(DocEntry) === false) {
                        var thisCond = {
                            FieldName: "DocEntry", Operation: "CONTAIN", ConditionValue: DocEntry
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisCond);
                    }

                    //gridView加载数据
                    self.AlertMessageGridView.dataLoading({
                        url: "api/AlertMessage/GetAlertMessage",
                        model: myAlertMessageModel.AlertMessage,
                        models: self.AlertMessageList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //模糊查询
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = columnName.Code;
                    var Conditions = null;

                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(self.Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.AlertMessageGridView.dataLoading({
                        url: "api/AlertMessage/GetAlertMessage",
                        model: myAlertMessageModel.AlertMessage,
                        models: self.AlertMessageList,
                        data: {
                            IsReverse: true,
                            LoadChildren: "NoLoad",
                            Conditions: Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //重置
            self.resetEvent = function (cloumnName, fieldName) {
                try {

                    var Conditions = [];
                    self.AlertMessageLists.DocEntry('');
                    if (app.user.userId() !== '1') {
                        Conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "To", Operation: "EQUAL", ConditionValue: app.user.userId() }
                        ];
                    } else {
                        Conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                    }
                    //gridView加载数据
                    self.AlertMessageGridView.dataLoading({
                        url: "api/AlertMessage/GetAlertMessage",
                        model: myAlertMessageModel.AlertMessage,
                        models: self.AlertMessageList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };


            self.showDetail = function (e, data) {
                var re = new RegExp('<[^<>]+>', 'g');
                var values = null;
                var Nohtml = /<(?:(?:\/?[A-Za-z]\w*\b(?:[=\s](['"]?)[\s\S]*?\1)*)|(?:!--[\s\S]*?--))\/?>/g;
                if (data.Content().match(Nohtml)) {
                    var text = data.Content().replace(re, "");
                    values = text.substring(14);
                } else {
                    values = data.Content();
                }
                console.log(values);

                self.saveEvent(data);
                var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ApproveMessage/AlterShow.html");
                //使用正则全部匹配
                var reg = new RegExp("HtmlStringTemplate", "g");
                var newString = self.modelId;
                htmlContent = htmlContent.replace(reg, newString);
                var args = {
                    init: {
                        title: data.Subject(),
                        htmlContent: htmlContent,
                        //传Model
                        data: {
                            AlertMessage: new myAlertMessageModel.AlertMessage({})
                        },
                        initialize: function () {
                            var sel = this;
                            //赋值
                            sel.data.AlertMessage.Content(values);
                        }
                    },
                    bindEventHandle: {
                        closingEvent: function () {
                            var thisSelf = this;
                            thisSelf.closing();
                        }
                    }

                };

                Common.message.ShowCustomer(app, args);
            };

            //保存事件
            self.saveEvent = function (line) {
                try {
                    app.loading(true);
                    var handleDataList = [];
                    if (line.UIStatus() !== "New") {
                        line.isRead("Yes");
                        line.UIStatus("Modify");
                        handleDataList.push(line);
                    }

                    Common.Utilities.ajax("api/AlertMessage/Save", ko.toJSON(handleDataList), function (response) {
                        self.AlertMessageGridView.refresh();
                        app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.ClearRead = function () {
                try {
                    var line = self.AlertMessageGridView.selectedRow;
                    if (Common.Utilities.isEmpty(line)) {
                        app.message("未选中任何行");
                        return;
                    }
                    self.saveEvent(line);
                } catch (e) {
                    app.message(e);
                }
            };

            self.ClearWholeRead = function () {
                try {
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
                    Common.Utilities.ajax("api/AlertMessage/GetAlertMessage", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            for (var i in response.data) {
                                self.SaveEvent(response.data[i]);
                            }
                        }
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            self.SaveEvent = function (line) {
                try {
                    app.loading(true);
                    var DataList = [];
                    if (line.UIStatus === "Original") {
                        line.isRead = "Yes";
                        line.UIStatus = "Modify";
                        DataList.push(line);
                    }

                    Common.Utilities.ajax("api/AlertMessage/Save", ko.toJSON(DataList), function (response) {
                        self.AlertMessageGridView.refresh();
                        app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return AlertMessageListModel;
    });