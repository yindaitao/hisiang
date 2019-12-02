require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryItemModel: "Views/Models/SalaryItemModel"
    }
});
define(['Enumerator', 'SalaryItemModel'],
    function (Enumerator, SalaryItemModel) {
        var SalaryItemViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalaryItemInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new SalaryItemModel();

            //收款核销
            self.SalaryItem = new myModel.SalaryItem({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);


                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.SalaryItem, "", self.SalaryItem);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/SalaryItem/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.SalaryItem, response.data[0], self.SalaryItem);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }
                    }

                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.SalaryItemClose(args);
                        }
                    });
                }
                else {
                    app.SalaryItemClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("SalaryItem"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.BaseEntry(options.baseObject.DocEntry());
                bindUIModel.BaseName(options.baseObject.SolutionName());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.SalaryItem.Canceled("Yes");
                                self.SalaryItem.UIStatus("Modify");
                                Common.Utilities.ajax("api/SalaryItem/Save", ko.toJSON(self.SalaryItem),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.SalaryItem, response.data, self.SalaryItem);
                                            toastr.success('作废成功!');
                                            self.closing();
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //if (Common.Utilities.isEmpty(self.SalaryItem.HolidayTypeName())) {
                        //    app.message("请选择请假类型");
                        //    return false;
                        //}

                        Common.Utilities.ajax("api/SalaryItem/Save", ko.toJSON(self.SalaryItem),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.SalaryItem, response.data, self.SalaryItem);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.SalaryItem(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.SalaryItem, "", self.SalaryItem);
                    } catch (e) {
                        app.message(e);
                    }
                };

            }

            //漏斗
            {

            }

        };
        return SalaryItemViewModel;
    });