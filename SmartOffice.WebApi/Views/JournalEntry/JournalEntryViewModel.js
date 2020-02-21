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

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        var criteria = {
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
                        Common.Utilities.ajax("api/JournalEntry/GetEntity", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                //加载数据
                                Common.Utilities.InitNewObject(myModel.JournalEntry, response.data[0], self.JournalEntry);
                            } else {
                                //创建新订单
                                CreateNewObject(myModel.JournalEntry, "", self.JournalEntry);
                                //加载测算数据
                                var cri = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.CompanyId(), Relationship: "AND" },
                                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.InvCompanyId(), Relationship: "AND" },
                                            { FieldName: "ObjType", Operation: "EQUAL", ConditionValue: options.baseObject.ObjectType(), Relationship: "AND" },
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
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
                                                UIStatus: 'New'
                                            });
                                            self.JournalEntry.Year((new Date()).format("yyyy"));
                                            self.JournalEntry.Period((new Date()).format("M"));
                                            self.JournalEntry.DocDate((new Date()).format("yyyy-MM-dd"));
                                            self.JournalEntry.JournalEntryLines.push(newLine);
                                        }
                                        self.JournalEntry.Enter(app.user.userName());
                                    }
                                    flagData(true);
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
                        if (Common.Utilities.isEmpty(self.JournalEntry.BPCode())) {
                            app.message("请输入公司编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.JournalEntry.BPName())) {
                            app.message("请输入公司名称");
                            return false;
                        }
                        //公司唯一判断
                        if (self.JournalEntry.BPName()) {
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "BPName", Operation: "EQUAL", ConditionValue: self.JournalEntry.BPName(), Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                                    ]
                                }
                            };
                            Common.Utilities.ajax("api/JournalEntry/GetRecords", JSON.stringify(criteria), function (response) {
                                if (response.RecordCount >= 1) {
                                    //有返回值
                                    app.message("公司名称已被使用");
                                    return false;
                                }
                                else {
                                    Common.Utilities.ajax("api/JournalEntry/Save", ko.toJSON(self.JournalEntry),
                                        //执行成功
                                        function (response) {
                                            if (response.RecordCount >= 1) {
                                                Common.Utilities.InitNewObject(myModel.JournalEntry, response.data, self.JournalEntry);
                                                self.JournalEntry.UIStatus("Modify");
                                                if (options.Method === "Search") {
                                                    self.isSave(false);
                                                    app.loading(false);
                                                }
                                                else {
                                                    options.Models.splice(0, 0, new myModel.JournalEntry(response.data));
                                                    self.isSave(false);
                                                }
                                                toastr.success('保存成功!');
                                                app.loading(false);
                                                if (options.callback) {
                                                    options.callback();
                                                }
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
                            });
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.JournalEntry.JournalEntryLines().push(line);
                        });
                    }
                    catch (e) {
                        app.message(e);
                    }
                };

            }

        };
        return JournalEntryViewModel;
    });