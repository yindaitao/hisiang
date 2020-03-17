require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        JournalEntryModel: "Views/Models/JournalEntryModel",
        JournalEntryCashFlowViewModel: "Views/JournalEntry/JournalEntryCashFlowViewModel"
    },
});
define(['Enumerator', 'JournalEntryModel', 'JournalEntryCashFlowViewModel'],
    function (Enumerator, JournalEntryModel, JournalEntryCashFlowViewModel) {
        var JournalEntryViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "JournalEntryInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new JournalEntryModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.JournalEntry = new myModel.JournalEntry({});

            //列表
            self.JournalEntryLineGridView = new MagicBox.GridView();

            self.sum = {
                Debit: ko.observable(),
                Credit: ko.observable()
            }

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        dataloading('initializer');
                    }

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.JournalEntryLineGridView.initializer({
                            objectName: "JournalEntryLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.JournalEntryLine,
                            models: self.JournalEntry.JournalEntryLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.JournalEntryLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.JournalEntry.Canceled() === "Yes"//单据已取消
                                    || self.JournalEntry.DocStatus() === "Close"//单据已关闭
                                    || (self.JournalEntry.DocStatus() === "Open")
                                    || (self.JournalEntry.UIStatus() !== "New"
                                        && self.JournalEntry.UIStatus() === "Orignal")
                                ) {
                                    self.OrderDisable(true);
                                } else {
                                    self.OrderDisable(false);
                                }

                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO

                    //金额合计
                    {
                        //还款金额
                        ko.computed(function () {
                            self.sum.Debit(0);
                            self.sum.Credit(0);
                            //总金额
                            ko.utils.arrayForEach(self.JournalEntry.JournalEntryLines(), function (item, index) {
                                self.sum.Debit((Common.Convert.ToDouble(self.sum.Debit()) + Common.Convert.ToDouble(item.Debit())).Digits2());
                                self.sum.Credit((Common.Convert.ToDouble(self.sum.Credit()) + Common.Convert.ToDouble(item.Credit())).Digits2());
                            });
                        });
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            var dataloading = function (type, value) {
                console.log("dddd");
                flagData(false);
                var criteria = null;
                if (type === 'initializer') {
                    criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.CompanyId(), Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.InvCompanyId(), Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: options.baseObject.ObjectType(), Relationship: "AND" },
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                            ]
                        }
                    };
                } else {
                    criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: value, Relationship: "AND" },
                            ]
                        }
                    };
                }
                Common.Utilities.ajax("api/JournalEntry/GetEntity", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        //加载数据
                        Common.Utilities.InitNewObject(myModel.JournalEntry, response.data[0], self.JournalEntry);
                    } else {
                        //创建新订单
                        CreateNewObject(myModel.JournalEntry, "", self.JournalEntry);

                        self.JournalEntry.BaseType(options.baseObject.ObjectType());
                        self.JournalEntry.BaseEntry(options.baseObject.DocEntry());
                        self.JournalEntry.InvCompanyId(options.baseObject.InvCompanyId());
                        self.JournalEntry.InvCompanyName(options.baseObject.InvCompanyName());
                        self.JournalEntry.Year((new Date()).format("yyyy"));
                        self.JournalEntry.Period((new Date()).format("M"));
                        self.JournalEntry.DocDate((new Date()).format("yyyy-MM-dd"));
                        self.JournalEntry.Enter(app.user.userName());

                        //加载测算数据
                        var cri = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.CompanyId(), Relationship: "AND" },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.InvCompanyId(), Relationship: "AND" },
                                    { FieldName: "ObjType", Operation: "EQUAL", ConditionValue: options.baseObject.ObjectType(), Relationship: "AND" },
                                    { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                ],
                                Sorts: [
                                    { FieldName: "Debit", type: "Descending" }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/JournalEntry/GetSimulationData", JSON.stringify(cri), function (res) {
                            if (res.RecordCount >= 1) {
                                //测算数据
                                for (var i = 0; i < res.data.length; i++) {
                                    var line = res.data[i];
                                    var newLine = new myModel.JournalEntryLine({
                                        DocEntry: self.JournalEntry.DocEntry(),
                                        LineNum: i + 1,
                                        AbstractContent: "【" + options.baseObject.VoucherNo() + "】" + options.baseObject.CostTypeName(),
                                        AcctCode: line.AcctCode,
                                        AcctName: line.AcctName,
                                        Debit: line.Debit,
                                        Credit: line.Credit,
                                        CashFlow: line.CashFlow,
                                        UIStatus: 'New'
                                    });

                                    //加载现金流数据
                                    cri.Parameter.Conditions.push({ FieldName: "AcctCode", Operation: "EQUAL", ConditionValue: line.AcctCode, Relationship: "AND" });
                                    var resCF = Common.Utilities.ajaxAsync("api/JournalEntry/GetSimulationDataCashFlow", cri);
                                    if (resCF.RecordCount >= 1) {
                                        //测算数据
                                        for (var j = 0; j < resCF.data.length; j++) {
                                            var lineCF = resCF.data[j];
                                            var newLineCF = new myModel.JournalEntryLineCashFlow({
                                                DocEntry: newLine.DocEntry(),
                                                ParentLineNum: newLine.LineNum(),
                                                LineNum: j + 1,
                                                CashItem: lineCF.CashItem,
                                                CashConten: lineCF.CashConten,
                                                UIStatus: 'New'
                                            });
                                            newLine.JournalEntryLineCashFlows.push(newLineCF);
                                        }
                                    }

                                    self.JournalEntry.JournalEntryLines.push(newLine);
                                }
                                flagData(true);
                            }
                        }, function (e) {
                            flagData(false);
                            app.message(e);
                        });
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.JournalEntryClose(args);
                        }
                    });
                }
                else {
                    app.JournalEntryClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);

                        if (Common.Utilities.isEmpty(self.JournalEntry.Year())
                            || Common.Utilities.isEmpty(self.JournalEntry.Period())
                            || Common.Utilities.isEmpty(self.JournalEntry.DocDate())
                            || Common.Utilities.isEmpty(self.JournalEntry.Enter())
                        ) {
                            app.message("会计年度、期间、制单日期、制单人不能为空，请检查");
                            return false;
                        }
                        if (self.sum.Debit() !== self.sum.Credit()) {
                            app.message("借货不平，请检查");
                            return false;
                        }
                        for (var i = 0; i < self.JournalEntry.JournalEntryLines().length; i++) {
                            var line = self.JournalEntry.JournalEntryLines()[i];
                            if (Common.Utilities.isEmpty(line.AcctCode())) {
                                app.message("科目不能为空，请检查");
                                return false;
                            }
                        }
                        Common.Utilities.ajax("api/JournalEntry/Save", ko.toJSON(self.JournalEntry),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    toastr.success('保存成功!');
                                    self.isSave(false);
                                    dataloading('agent', response.data.DocEntry);

                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    }
                    catch (e) {
                        app.message(e);
                    }
                };

                //显示现金流
                self.showCashflowEvent = function (line) {
                    try {
                        if (self.JournalEntry.UIStatus() === "New") {
                            app.loading(true);
                            var args = {
                                app: app,
                                modelForm: true,
                                Method: "Search",
                                BusinessObjectName: "JournalEntryCashFlow",
                                BusinessObjectType: JournalEntryCashFlowViewModel,
                                html: "Views/JournalEntry/JournalEntryCashFlow.html",
                                Models: line.JournalEntryLineCashFlows,
                                baseObject: line,
                                baseBO: options.baseObject
                            };
                            Common.Utilities.show(args);
                        } else {
                            //app.loading(true);
                            //var args = {
                            //    app: app,
                            //    modelForm: true,
                            //    Method: "Search",
                            //    BusinessObjectName: "JournalEntryCashFlow",
                            //    BusinessObjectType: JournalEntryCashFlowViewModel,
                            //    html: "Views/JournalEntry/JournalEntryCashFlow.html",
                            //    Models: null,
                            //    baseObject: line
                            //};
                            //Common.Utilities.show(args);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

        };
        return JournalEntryViewModel;
    });