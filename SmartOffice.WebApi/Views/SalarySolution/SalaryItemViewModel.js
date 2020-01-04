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
                                    dataloading();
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

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/SalaryItem/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.SalaryItem, response.data[0], self.SalaryItem);

                        options.baseObject["DocEntry"](self.SalaryItem.SolutionId());
                        options.baseObject["SolutionName"] = function () { return self.SalaryItem.SolutionName(); };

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
                bindUIModel.SolutionId(options.baseObject.DocEntry());
                bindUIModel.SolutionName(options.baseObject.SolutionName());
            };

            //事件处理
            {
                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.SalaryItem.UIStatus("Delete");
                                self.saveEvent();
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

                        Common.Utilities.ajax("api/SalaryItem/Save", ko.toJSON(self.SalaryItem),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    if (options.Method === "New") {
                                        CreateNewObject(myModel.SalaryItem, "", self.SalaryItem);
                                    } else {
                                        dataloading(response.data.DocEntry);
                                    }
                                    self.isSave(true);
                                    if (options.callback) {
                                        options.callback();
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

                //上一条
                self.previousEvent = function () {
                    try {
                        var VisOrder = self.SalaryItem.VisOrder() - 1;
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalaryItem.SolutionId(), Relationship: "AND" },
                                    { FieldName: "VisOrder", Operation: "EQUAL", ConditionValue: VisOrder, Relationship: "AND" }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/SalaryItem/GetRecords", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.SalaryItem, response.data[0], self.SalaryItem);

                                options.baseObject["DocEntry"](self.SalaryItem.SolutionId());
                                options.baseObject["SolutionName"] = function () { return self.SalaryItem.SolutionName(); };

                            }
                            flagData(true);
                        }, function (error) {
                            flagData(false);
                            app.message(error);
                        });
                    }
                    catch (e) {
                        app.message(e);
                    }
                }

                //下一条
                self.nextEvent = function () {
                    try {
                        var VisOrder = self.SalaryItem.VisOrder() + 1;
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalaryItem.SolutionId(), Relationship: "AND" },
                                    { FieldName: "VisOrder", Operation: "EQUAL", ConditionValue: VisOrder, Relationship: "AND" }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/SalaryItem/GetRecords", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.SalaryItem, response.data[0], self.SalaryItem);

                                options.baseObject["DocEntry"](self.SalaryItem.SolutionId());
                                options.baseObject["SolutionName"] = function () { return self.SalaryItem.SolutionName(); };

                            }
                            flagData(true);
                        }, function (error) {
                            flagData(false);
                            app.message(error);
                        });
                    }
                    catch (e) {
                        app.message(e);
                    }
                }

            }

            //漏斗
            {

                /////////////员工薪资项目/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedSalaryItemEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions > 0) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/SalaryBaseItem/GetRecords",
                                isSingle: true,
                                title: "薪资项目",
                                searchField: "名称",
                                primaryKey: "SBIName",
                                init: {
                                    fields: [
                                        { name: "Name", description: "名称", width: 150 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.Value(selectedData.Code);
                                    line.SBIName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.Value(null);
                                        line.SBIName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeSalaryItemEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.Value(null);
                                line.SBIName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Vat/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.Value(response.data[0].Code);
                                    line.SBIName(response.data[0].Name);
                                } else {
                                    self.selectedSalaryItemEvent(line, conditions);
                                }
                            } else {
                                line.Value(null);
                                line.SBIName(null);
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

        };
        return SalaryItemViewModel;
    });