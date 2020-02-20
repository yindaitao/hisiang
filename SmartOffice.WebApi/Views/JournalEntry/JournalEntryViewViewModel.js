require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        JournalEntryViewModel: "Views/Models/JournalEntryViewModel",
    },
});
define(['Enumerator', 'JournalEntryViewModel'],
    function (Enumerator, JournalEntryViewModel) {
        var JournalEntryViewViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "JournalEntryViewInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myJournalEntryViewModel = new JournalEntryViewModel();

            //列表
            self.JournalEntryViewGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.JournalEntryViewList = ko.observableArray();
            
            self.sum = {
                //余额额
                amount: ko.observable(0)
            };

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.JournalEntryViewGridView.initializer({
                        objectName: "JournalEntryViewGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                    });

                    //gridView 加载数据
                    self.JournalEntryViewGridView.dataLoading({
                        url: "api/JournalEntry/GetRecords",
                        model: myJournalEntryViewModel.JournalEntryView,
                        models: self.JournalEntryViewList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "ObjType", Operation: "EQUAL", ConditionValue: options.baseObject.ObjectType(), Relationship: "AND" },
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                            ]
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.JournalEntryViewGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                    //金额合计
                    {
                        //还款金额
                        ko.computed(function () {
                            self.sum.amount(0);
                            //总冲销金额
                            ko.utils.arrayForEach(self.JournalEntryViewList(), function (item, index) {                               
                                    self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).Digits2());
                            });
                        });
                    }

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                    app.JournalEntryViewClose(args);
            }

        }
        return JournalEntryViewViewModel;
    });