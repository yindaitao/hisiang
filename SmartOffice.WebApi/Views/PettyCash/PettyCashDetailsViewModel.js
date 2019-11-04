require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PettyCashDetailsModel: "Views/Models/PettyCashDetailsModel"
    }
});
define(['Enumerator', 'PettyCashDetailsModel'],
    function (Enumerator, PettyCashDetailsModel) {
        var PettyCashDetailsViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "PettyCashDetailsInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new PettyCashDetailsModel();
            //收款核销
            self.PettyCashDetails = new myModel.PettyCashDetails({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);
            self.OpenAmount = ko.observable(0);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    self.OpenAmount(options.baseObject.Balance());
                                    CreateNewObject(myModel.PettyCashDetails, "", self.PettyCashDetails);
                                    flagData(true);
                                   
                                }
                                break;
                            default://根据单据号加载
                                {
                                    debugger;
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    self.OpenAmount(options.baseObject.OpenAmount());
                                    Common.Utilities.ajax("api/PettyCashDetails/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.PettyCashDetails, response.data[0], self.PettyCashDetails);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }
                    }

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
                            app.PettyCashDetailsClose(args);
                        }
                    });
                }
                else {
                    app.PettyCashDetailsClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("PettyCashDetails"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.PettyCashCode(options.baseObject.PettyCashCode());
                bindUIModel.PettyCashName(options.baseObject.PettyCashName());
            };

            //保存事件
            self.Save = function (myself, event, callback) {
                try {
                    app.loading(true);
                    
                    if (Common.Utilities.isEmpty(self.PettyCashDetails.PettyCashCode())) {
                        app.message("请选择编码");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.PettyCashDetails.Amount())) {
                        app.message("请输入金额");
                        return false;
                    }
                    Common.Utilities.ajax("api/PettyCashDetails/Save", ko.toJSON(self.PettyCashDetails),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.PettyCashDetails, response.data, self.PettyCashDetails);
                                self.isSave(false);
                                toastr.success('保存成功!');
                                self.closing();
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
                } catch (e) {
                    app.message(e);
                }
            };

            //漏斗
            {
                ///////////////请假类型/////////////////////////////////////////////////////////
                //{
                //    //获取请假类型
                //    self.selectBaseType = function (conditions) {
                //        try {
                //            var conds = [
                //            ];
                //            if (conditions) {
                //                conds = conditions;
                //            }
                //            var args = {
                //                url: "api/BusinessObject/GetBusinessObjects",
                //                isSingle: true,
                //                title: "请选择类型",
                //                searchField: "类型名称",
                //                primaryKey: "Code",
                //                init: {
                //                    fields: [
                //                        { name: "ObjectCode", description: "编码", width: 80 },
                //                        { name: "ObjectName", description: "名称", width: 200 }
                //                    ]
                //                },
                //                model: function (branch) {
                //                    var myself = this;
                //                    myself.Choosed = ko.observable(false);
                //                    myself.ObjectCode = ko.observable(branch.ObjectCode);
                //                    myself.ObjectName = ko.observable(branch.ObjectName);
                //                    myself.Type = ko.observable(branch.Type);
                //                },
                //                searchCriteria: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conds
                //                },
                //                selectedCallBack: function (selectedData) {
                //                    self.PettyCashDetails.BaseType(selectedData.ObjectCode);
                //                    self.PettyCashDetails.BaseTypeName(selectedData.ObjectName);
                //                },
                //                noSelectedValueCallBack: function () {
                //                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                //                        self.PettyCashDetails.BaseType(null);
                //                        self.PettyCashDetails.BaseTypeName(null);
                //                    }
                //                }
                //            };
                //            Common.ChooseFormList.show(app, args);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    };

                //    //类型名称发生改变时触发
                //    self.changeBaseType = function (value) {
                //        try {
                //            app.loading(true);
                //            var conditions = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                //                { FieldName: "ObjectCode", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                //                { FieldName: "ObjectName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                //            ];
                //            //获取分支机构
                //            var criteria = {
                //                type: "Search",
                //                Parameter: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conditions
                //                }
                //            };
                //            var response = Common.Utilities.ajaxAsync("api/BusinessObject/GetBusinessObjects", criteria);
                //            if (response.RecordCount >= 1) {
                //                if (response.RecordCount === 1) {
                //                    self.BaseTypeName.BaseType(response.data[0].ObjectCode);
                //                    self.BaseTypeName.BaseTypeName(response.data[0].ObjectName);
                //                } else {
                //                    self.SelectProjectEvent(conditions);
                //                }
                //            } else {
                //                self.BaseTypeName.BaseType(null);
                //                self.BaseTypeName.BaseTypeName(null);
                //                app.message("您输入的值不存在，请重新输入");
                //            }
                //        }
                //        catch (e) {
                //            app.message(e);
                //        } finally {
                //            app.loading(false);
                //        }
                //    };
                //}

                ///////////////账户信息//////////////////////////////////////////////
                //{
                //    //获取请假类型
                //    self.selectHolidayType = function (conditions) {
                //        try {
                //            var conds = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                //            ];
                //            if (conditions) {
                //                conds = conditions;
                //            }
                //            var args = {
                //                url: "api/Bank/GetRecords",
                //                isSingle: true,
                //                title: "请选择类型",
                //                searchField: "类型名称",
                //                primaryKey: "Code",
                //                init: {
                //                    fields: [
                //                        { name: "Code", description: "编码", width: 80 },
                //                        { name: "Name", description: "名称", width: 200 }
                //                    ]
                //                },
                //                model: function (branch) {
                //                    var myself = this;
                //                    myself.Choosed = ko.observable(false);
                //                    myself.Code = ko.observable(branch.Code);
                //                    myself.Name = ko.observable(branch.Name);
                //                    myself.Type = ko.observable(branch.Type);
                //                },
                //                searchCriteria: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conds
                //                },
                //                selectedCallBack: function (selectedData) {
                //                    self.PettyCashDetails.PettyCashCode(selectedData.Code);
                //                    self.PettyCashDetails.PettyCashName(selectedData.Name);
                //                },
                //                noSelectedValueCallBack: function () {
                //                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                //                        self.PettyCashDetails.PettyCashCode(null);
                //                        self.PettyCashDetails.PettyCashName(null);
                //                    }
                //                }
                //            };
                //            Common.ChooseFormList.show(app, args);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    };

                //    //类型名称发生改变时触发
                //    self.changeHolidayType = function (value) {
                //        try {
                //            app.loading(true);
                //            var conditions = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                //                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                //                { FieldName: "Code", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                //            ];
                //            //获取分支机构
                //            var criteria = {
                //                type: "Search",
                //                Parameter: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conditions
                //                }
                //            };
                //            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                //            if (response.RecordCount >= 1) {
                //                if (response.RecordCount === 1) {
                //                    self.BaseTypeName.Code(response.data[0].Code);
                //                    self.BaseTypeName.Name(response.data[0].Name);
                //                } else {
                //                    self.SelectProjectEvent(conditions);
                //                }
                //            } else {
                //                self.BaseTypeName.Code(null);
                //                self.BaseTypeName.Name(null);
                //                app.message("您输入的值不存在，请重新输入");
                //            }
                //        }
                //        catch (e) {
                //            app.message(e);
                //        } finally {
                //            app.loading(false);
                //        }
                //    };
                //}
            }
        };
        return PettyCashDetailsViewModel;
    });