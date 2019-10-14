require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PettyCashModel: "Views/Models/PettyCashModel",
        PettyCashDetailsModel: "Views/Models/PettyCashDetailsModel"
    },
});
define(['Enumerator', 'PettyCashModel', 'PettyCashDetailsModel'],
    function (Enumerator, PettyCashModel, PettyCashDetailsModel) {
        var PettyCashViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PettyCashInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new PettyCashModel();

            //业务冲销明细Model
            var myDetailModel = new PettyCashDetailsModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.PettyCash = new myModel.PettyCash({});

            //列表
            self.PettyCashDetailsGridView = new MagicBox.GridView();

            //冲销明细
            self.PettyCashDetailsList = ko.observableArray();

            //标记审批阶段可以修改数据
            self.canEditData = ko.observable(false);
            self.ApproveFlag = ko.observable(false);
            if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                self.isSave(true);
                self.canEditData(true);
                self.OrderDisable(false);
                self.ApproveFlag(options.ApproveFlag);
            }


            //ViewModel初始化
            self.initialize = function () {
                try {

                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.PettyCashDetailsGridView.initializer({
                        objectName: "PettyCashDetailsGridView",
                        tableId: self.modelId + "-gridview",
                        model: myDetailModel.PettyCashDetails,
                        models: self.PettyCashDetailsList
                    });
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: options.baseObject.PettyCashCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/PettyCash/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.PettyCash, response.data[0], self.PettyCash);

                                            //加载借款冲销明细
                                            self.PettyCashDetailsGridView.dataLoading({
                                                url: "api/PettyCashDetails/GetRecords",
                                                model: myDetailModel.PettyCashDetails,
                                                models: self.PettyCashDetailsList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "PettyCashCode", Operation: "EQUAL", ConditionValue: self.PettyCash.PettyCashCode(), Relationship: "AND" },
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                },
                                            });
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //还款金额
                    {
                        //还款金额
                        ko.computed(function () {
                            self.sum.amount(0);
                            //总冲销金额
                            ko.utils.arrayForEach(self.PettyCashDetailsList(), function (item, index) {
                                var direction = item.Direction();
                                if (direction === "Out") {
                                    self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) - Common.Convert.ToDouble(item.Amount())).Digits2());
                                } else {
                                    self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).Digits2());
                                }
                            });

                        });
                    }

                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //余额额
                amount: ko.observable(0)
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.PettyCashClose(args);
                        }
                    });
                }
                else {
                    app.PettyCashClose(args);
                }
            };
            /*==============================================================================*/

            //事件处理
            {
              
                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.PettyCash.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.PettyCash.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

            }

            //漏斗选择器
            {

            }
        };

        return PettyCashViewModel;
    });