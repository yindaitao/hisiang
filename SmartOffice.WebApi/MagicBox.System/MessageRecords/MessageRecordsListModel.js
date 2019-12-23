require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        MessageRecordsModel: "MagicBox.System/Models/MessageRecordsModel"
    }
});
define(['Enumerator', 'MessageRecordsModel'],
    function (Enumerator, MessageRecordsModel) {
        var MessageRecordsListModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "MessageRecordsListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myMessageRecordsModel = new MessageRecordsModel();

            //条件
            self.Conditions = [];

            //列表
            self.MessageRecordsGridView = new MagicBox.GridView();

            self.MessageRecords = new myMessageRecordsModel.MessageRecords({});

            //绑定对象到UI
            self.MessageRecordsList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*--------------------------------------*/
                    //gridview初始化
                    self.MessageRecordsGridView.initializer({
                        objectName: "MessageRecordsGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    dataloading();

                    //gridView加载数据状态
                    ko.computed(function () {
                        var State = self.MessageRecordsGridView.loading();
                        app.loading(State);
                    });



                } catch (e) {
                    app.message(e);
                }
            };

            //加载数据
            var dataloading = function () {

                self.Conditions = [];
                self.Conditions.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                self.Conditions.push({ FieldName: "To", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" });
                self.Conditions.push({ FieldName: "isRead", Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                console.log(self.Conditions)
                //GridView加载数据
                self.MessageRecordsGridView.dataLoading({
                    url: "api/MessageRecords/GetMessageRecords",
                    model: myMessageRecordsModel.MessageRecords,
                    models: self.MessageRecordsList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: self.Conditions
                    }
                });

            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.MessageRecordsListClose(args);
            };

            //加载审批消息框
            self.showDetail = function (line) {
                try {

                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ApproveMessage",
                        BusinessObjectType: requirejs("ApproveMessage"),
                        html: "MagicBox.System/ApproveMessage/ApproveMessage.html",
                        content: line.Content()
                    };
                    console.log(line);
                    saveEvent(line);
                    dataloading();
                    Common.Utilities.show(args);

                } catch (e) {
                    app.message(e);
                }
            }

            //保存事件
            var saveEvent = function (line) {
                try {
                    app.loading(true);
                    var handleDataList = [];
                    line.isRead("Yes");
                    line.UIStatus("Modify");
                    handleDataList.push(line);

                    Common.Utilities.ajax("api/MessageRecords/Save", ko.toJSON(handleDataList), function (response) {
                        self.MessageRecordsGridView.refresh();
                        app.loading(false);
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //全部已读
            self.ClearUnRead = function () {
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
                    Common.Utilities.ajax("api/MessageRecords/GetMessageRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            for (var i in response.data) {
                                saveEvent(response.data[i]);
                            }
                            dataloading();
                        }
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };


            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    self.Conditions = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }

                        conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });

                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });

                    //GridView加载数据
                    self.MessageRecordsGridView.dataLoading({
                        url: "api/MessageRecords/GetMessageRecords",
                        model: myMessageRecordsModel.MessageRecords,
                        models: self.MessageRecordsList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));

                    //GridView加载数据
                    self.MessageRecordsGridView.dataLoading({
                        url: "api/MessageRecords/GetMessageRecords",
                        model: myMessageRecordsModel.MessageRecords,
                        models: self.MessageRecordsList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ReimbursementRequestList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        };
        return MessageRecordsListModel;
    });