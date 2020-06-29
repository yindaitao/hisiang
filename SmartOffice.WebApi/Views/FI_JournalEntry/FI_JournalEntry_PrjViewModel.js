require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_JournalEntryModel: "Views/Models/FI_JournalEntryModel",
    },
});
define(['Enumerator', 'FI_JournalEntryModel'],
    function (Enumerator, FI_JournalEntryModel) {
        var FI_JournalEntry_PrjViewModel = function (app, options) {
            var self = this;
            console.log("FI_JournalEntry_PrjInfo");
            //模块信息
            self.myName = "FI_JournalEntry_PrjInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myFI_JournalEntryModel = new FI_JournalEntryModel();

            //列表
            self.FI_JournalEntry_PrjGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.FI_JournalEntry_Prj = options.Models;

            //self.AcctCode = options.baseObject.AcctCode;
            //self.AcctName = options.baseObject.AcctName;
            //self.Amount = parseFloat(options.baseObject.Cridit) === 0.0 ? options.baseObject.Credit : options.baseObject.Debit;

            ////有需要保存的数据
            self.isSave = options.baseObject.UIStatus;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    console.log(1)
                    //gridView 初始化
                    self.FI_JournalEntry_PrjGridView.initializer({
                        isNavigator: false,
                        objectName: "FI_JournalEntry_PrjGridView",
                        tableId: self.modelId + "-gridview",
                        model: myFI_JournalEntryModel.FI_JournalEntry_Prj,
                        models: self.FI_JournalEntry_Prj,
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.FI_JournalEntry_PrjGridView.loading();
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
                        if (Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)) <= 1) {
                            self.FI_JournalEntry_PrjGridView.addRow({
                                DocEntry: options.baseObject.DocEntry(),
                                ParentLineNum: options.baseObject.LineNum(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } else if (Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)) > 1) {
                            self.FI_JournalEntry_PrjGridView.addRow({
                                DocEntry: options.baseObject.DocEntry(),
                                ParentLineNum: options.baseObject.LineNum(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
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
                        var line = self.FI_JournalEntry_PrjGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList.push(line);
                            options.baseObject.UIStatus("Modify");
                        }
                        self.FI_JournalEntry_PrjGridView.deleteRow();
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
                app.FI_JournalEntry_PrjClose(args);
            }

        }
        return FI_JournalEntry_PrjViewModel;
    });