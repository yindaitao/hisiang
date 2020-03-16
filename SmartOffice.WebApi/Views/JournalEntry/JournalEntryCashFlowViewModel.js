require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        JournalEntryModel: "Views/Models/JournalEntryModel",
    },
});
define(['Enumerator', 'JournalEntryModel'],
    function (Enumerator, JournalEntryModel) {
        var JournalEntryCashFlowViewModel = function (app, options) {
            var self = this;
            console.log("JournalEntryCashFlowInfo");
            //模块信息
            self.myName = "JournalEntryCashFlowInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myJournalEntryModel = new JournalEntryModel();

            var myJournalEntryLineCashFlowModel = new myJournalEntryModel.JournalEntryLineCashFlow({});

            //列表
            self.JournalEntryCashFlowGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.JournalEntryCashFlow = options.Models;

            self.AcctCode = options.baseObject.AcctCode;
            self.AcctName = options.baseObject.AcctName;

            ////有需要保存的数据
            self.isSave = true;

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.JournalEntryCashFlowGridView.initializer({
                        isNavigator: false,
                        objectName: "JournalEntryCashFlowGridView",
                        tableId: self.modelId + "-gridview",
                        model: myJournalEntryModel.JournalEntryLineCashFlow,
                        models: self.JournalEntryCashFlow,
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.JournalEntryCashFlowGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    if (options.baseObject.UIStatus() === "New") {
                        flagData(false);
                        //加载测算数据
                        var cri = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: options.baseBO.CompanyId(), Relationship: "AND" },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseBO.InvCompanyId(), Relationship: "AND" },
                                    { FieldName: "ObjType", Operation: "EQUAL", ConditionValue: options.baseBO.ObjectType(), Relationship: "AND" },
                                    { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseBO.DocEntry(), Relationship: "AND" }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/JournalEntry/GetSimulationDataCashFlow", JSON.stringify(cri), function (res) {
                            if (res.RecordCount >= 1) {
                                //测算数据
                                for (var i = 0; i < res.data.length; i++) {
                                    var line = res.data[i];
                                    var newLine = new myJournalEntryModel.JournalEntryLineCashFlow({
                                        DocEntry: options.baseObject.DocEntry(),
                                        ParentLineNum: options.baseObject.LineNum(),
                                        LineNum: i + 1,
                                        CashItem: line.CashItem,
                                        CashConten: line.CashConten,
                                        UIStatus: 'New'
                                    });
                                    self.JournalEntryCashFlow.push(newLine);
                                }
                            }
                            flagData(true);
                        }, function (err) {
                            app.message(err);
                        });
                    } else { }

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.JournalEntryCashFlowGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.JournalEntryCashFlow(), function (index, data) {
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.ExpendTypeGridView.deleteRow();
                                    } else {
                                        data.UIStatus("Delete");
                                        data.Activated("No");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/JournalEntryCashFlow/Save", ko.toJSON(cacheArr), function (response) {
                                    self.JournalEntryCashFlowGridView.refresh();
                                    toastr.success('删除成功!');
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } else {
                        app.message("未选中行");
                    }
                } catch (e) {
                    app.message(e);
                }

            }

            //选择行
            self.isSelected = ko.computed(function () {
                return self.JournalEntryCashFlowGridView.isSelected();
            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.JournalEntryCashFlow()) {
                    var line = self.JournalEntryCashFlow()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var list = self.JournalEntryCashFlow();
                    for (var item in list) {
                        if (Common.Utilities.isEmpty(list[item].Code()) || Common.Utilities.isEmpty(list[item].Name())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.JournalEntryCashFlow()) {
                        var line = self.JournalEntryCashFlow()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/JournalEntryCashFlow/Save", ko.toJSON(handleDataList), function (response) {

                        self.JournalEntryCashFlowGridView.refresh();

                        app.loading(false);
                        toastr.success('保存成功!');
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    self.JournalEntryCashFlowGridView.addRow({
                        Activated: "Yes",
                        BaseType: options.baseObject.ObjectType(),
                        BaseJECode: options.baseObject.JECode(),
                        BaseLineNum: options.baseObject.LineNum(),
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        CompanyId: app.user.company(),
                        UIStatus: "New",
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                if (self.isSave()) {

                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {

                            app.JournalEntryCashFlowClose(args);
                        }
                    });
                }
                else {
                    app.JournalEntryCashFlowClose(args);
                }
            }

        }
        return JournalEntryCashFlowViewModel;
    });