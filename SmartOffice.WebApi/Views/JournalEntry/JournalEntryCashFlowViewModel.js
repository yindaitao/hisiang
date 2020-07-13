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

            //列表
            self.JournalEntryCashFlowGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.JournalEntryCashFlow = options.Models;

            self.AcctCode = options.baseObject.AcctCode;
            self.AcctName = options.baseObject.AcctName;
            self.Amount = parseFloat(options.baseObject.Cridit) === 0.0 ? options.baseObject.Credit : options.baseObject.Debit;

            ////有需要保存的数据
            self.isSave = options.UIStatus;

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
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //gridview 添加行删除行处理
            {
                //被删除行的集合
                var DeleteDataList = [];

                //添加行
                self.newEvent = function () {
                    try {
                        if (Common.Utilities.GetNextLineNum(self.JournalEntryCashFlow().concat(DeleteDataList)) <= 1) {
                            self.JournalEntryCashFlowGridView.addRow({
                                DocEntry: options.baseObject.DocEntry(),
                                ParentLineNum: options.baseObject.LineNum(),
                                LineNum: Common.Utilities.GetNextLineNum(self.JournalEntryCashFlow().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.JournalEntryCashFlow().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } else if (Common.Utilities.GetNextLineNum(self.JournalEntryCashFlow().concat(DeleteDataList)) > 1) {
                            self.JournalEntryCashFlowGridView.addRow({
                                DocEntry: options.baseObject.DocEntry(),
                                ParentLineNum: options.baseObject.LineNum(),
                                LineNum: Common.Utilities.GetNextLineNum(self.JournalEntryCashFlow().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.JournalEntryCashFlow().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行
                self.deleteEvent = function () {
                    try {
                        var line = self.JournalEntryCashFlowGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList.push(line);
                            self.ReimbursementRequest.UIStatus("Modify");
                        }
                        self.JournalEntryCashFlowGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.JournalEntryCashFlowClose(args);
            }

        }
        return JournalEntryCashFlowViewModel;
    });