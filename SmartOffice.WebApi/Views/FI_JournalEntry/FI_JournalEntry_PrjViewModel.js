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
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "PrjClass", Operation: "EQUAL", ConditionValue: "CashFlow", Relationship: "AND" },
                        ];
                        var args = {
                            url: "api/FI_PrjItem/GetRecords",
                            title: "现金流",
                            searchField: "名称",
                            primaryKey: "Name",
                            init: {
                                fields: [
                                    { name: "Code", description: "代码", width: 80 },
                                    { name: "Name", description: "名称", width: 250 },
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.Code = ko.observable(entity.Code);
                                myself.Name = ko.observable(entity.Name);
                                myself.PrjClass = ko.observable(entity.PrjClass);
                                myself.PrjClassName = ko.observable(entity.PrjClassName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedDatas) {
                                selectedDatas.forEach(function (selectedData) {
                                    if (Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)) <= 1) {
                                        self.FI_JournalEntry_PrjGridView.addRow({
                                            DocEntry: options.baseObject.DocEntry(),
                                            JeLineId: options.baseObject.LineNum(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                            UIStatus: "New",
                                            JeType: options.baseOrder.JeType(),
                                            JeNo: options.baseOrder.JeNo(),
                                            JeDate: options.baseOrder.JeDate(),
                                            AcctYear: options.baseOrder.AcctYear(),
                                            AcctPeriod: options.baseOrder.AcctPeriod(),
                                            Debit: 0,
                                            Credit: 0,
                                            Currency: 'RMB',
                                            FcMoney: 0,
                                            ExchRate: 0,
                                            Quantity: 0,
                                            UnitPrice: 0,
                                            PrjCode: selectedData.Code,
                                            PrjName: selectedData.Name,
                                            PrjClass: selectedData.PrjClass,
                                            PrjClassName: selectedData.PrjClassName,
                                            BillDate: options.baseOrder.JeDate(),
                                        });
                                    } else if (Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)) > 1) {
                                        self.FI_JournalEntry_PrjGridView.addRow({
                                            DocEntry: options.baseObject.DocEntry(),
                                            JeLineId: options.baseObject.LineNum(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.FI_JournalEntry_Prj().concat(DeleteDataList)),
                                            UIStatus: "New",
                                            JeType: options.baseOrder.JeType(),
                                            JeNo: options.baseOrder.JeNo(),
                                            JeDate: options.baseOrder.JeDate(),
                                            AcctYear: options.baseOrder.AcctYear(),
                                            AcctPeriod: options.baseOrder.AcctPeriod(),
                                            Debit: 0,
                                            Credit: 0,
                                            Currency: 'RMB',
                                            FcMoney: 0,
                                            ExchRate: 0,
                                            Quantity: 0,
                                            UnitPrice: 0,
                                            PrjCode: selectedData.Code,
                                            PrjName: selectedData.Name,
                                            PrjClass: selectedData.PrjClass,
                                            PrjClassName:selectedData.PrjClassName,
                                            BillDate: options.baseOrder.JeDate(),
                                        });
                                    }
                                });

                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    line.PrjCode(null);
                                    line.PrjName(null);
                                    line.PrjClass(null);
                                    line.PrjClassName(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                        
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


            //小漏斗
            {
                /////////////现金流////////////////////////////////////////////
                {
                    //现金流
                    self.selectCashItemEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "PrjClass", Operation: "EQUAL", ConditionValue: "CashFlow", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/FI_PrjItem/GetRecords",
                                isSingle: true,
                                title: "现金流",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "代码", width: 80 },
                                        { name: "Name", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.PrjClass = ko.observable(entity.PrjClass);
                                    myself.PrjClassName = ko.observable(entity.PrjClassName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.PrjCode(selectedData.Code);
                                    line.PrjName(selectedData.Name);
                                    line.PrjClass(selectedData.PrjClass);
                                    line.PrjClassName(selectedData.PrjClassName);
                                    //if (line.isCashFlow() === 'Yes') {
                                    //    self.showCashFlowEvent(line);
                                    //}

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.PrjCode(null);
                                        line.PrjName(null);
                                        line.PrjClass(null);
                                        line.PrjClassName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCashItemEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.PrjCode(null);
                                line.PrjName(null);
                                line.PrjClass(null);
                                line.PrjClassName(null)
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/FI_PrjItem/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.PrjCode(response.data[0].Code);
                                    line.PrjName(response.data[0].Name);
                                    line.PrjClass(selectedData.PrjClass);
                                    line.PrjClassName(selectedData.PrjClassName);
                                } else {
                                    self.selectActCodeEvent(obj, conditions);
                                }
                            } else {
                                line.PrjCode(null);
                                line.PrjName(null);
                                line.PrjClass(null);
                                line.PrjClassName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
            }
        }
        return FI_JournalEntry_PrjViewModel;
    });