require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        JournalEntryModel: "Views/Models/JournalEntryViewModel",
    },
});
define(['Enumerator', 'JournalEntryModel'],
    function (Enumerator, JournalEntryModel) {
        var JournalEntryViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "JournalEntryInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myJournalEntryModel = new JournalEntryModel();

            //列表
            self.JournalEntryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.JournalEntryList = ko.observableArray();
            
            self.sum = {
                //余额额
                amount: ko.observable(0)
            };

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.JournalEntryGridView.initializer({
                        objectName: "JournalEntryGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                    });

                    //gridView 加载数据
                    self.JournalEntryGridView.dataLoading({
                        url: "api/JournalEntry/GetRecords",
                        model: myJournalEntryModel.JournalEntryView,
                        models: self.JournalEntryList,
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
                        var State = self.JournalEntryGridView.loading();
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
                            ko.utils.arrayForEach(self.JournalEntryList(), function (item, index) {                               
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
        return JournalEntryViewModel;
    });