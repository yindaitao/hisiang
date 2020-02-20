require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AccountingCompanyModel: "Views/Models/AccountingCompanyModel",
        JESettingViewModel: "Views/JESetting/JESettingViewModel"
    }
});
define(['Enumerator', 'AccountingCompanyModel', 'JESettingViewModel'],
    function (Enumerator, AccountingCompanyModel, JESettingViewModel) {
        var AccountingCompanyViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "AccountingCompanyInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AccountingCompanyModel();
            //收款核销
            self.AccountingCompany = new myModel.AccountingCompany({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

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
                                    CreateNewObject(myModel.AccountingCompany, "", self.AccountingCompany);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: options.baseObject.ACCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/AccountingCompany/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.AccountingCompany, response.data[0], self.AccountingCompany);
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
                            app.AccountingCompanyClose(args);
                        }
                    });
                }
                else {
                    app.AccountingCompanyClose(args);
                }
            };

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
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.AccountingCompany, "", self.AccountingCompany);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.AccountingCompany.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.AccountingCompany.ACCode())) {
                            app.message("请输入编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AccountingCompany.ACName())) {
                            app.message("请输入名称");
                            return false;
                        }
                        Common.Utilities.ajax("api/AccountingCompany/Save", ko.toJSON(self.AccountingCompany),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.AccountingCompany, response.data, self.AccountingCompany);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.AccountingCompany(response.data));
                                        self.isSave(false);
                                    }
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

                //创建凭证模板
                self.createJESettingEvent = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "New",
                            BusinessObjectName: "JESetting",
                            BusinessObjectType: JESettingViewModel,
                            html: "Views/JESetting/JESetting.html",
                            Models: null,
                            baseObject: self.AccountingCompany,
                            callback: function () {

                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            /////////////合作伙伴/////////////////////////////////////////////////////////
            {
                //合作伙伴
                self.selectBusinessNameEvent = function (obj, conditions) {
                    try {
                        var conds = [
                            //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/BusinessPartner/GetRecords",
                            isSingle: true,
                            title: "合作伙伴",
                            searchField: "合作伙伴",
                            primaryKey: "Name",
                            init: {
                                fields: [
                                    { name: "BPCode", description: "合作伙伴编码", width: 80 },
                                    { name: "BPName", description: "合作伙伴名称", width: 250 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.BPCode = ko.observable(entity.BPCode);
                                myself.BPName = ko.observable(entity.BPName);

                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {

                                obj.BPCode(selectedData.BPCode);
                                obj.BPName(selectedData.BPName);
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据

                                    obj.BPCode(null);
                                    obj.BPName(null);

                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //值改变时触发
                self.changeBusinessNameEvent = function (obj, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {

                            obj.BPCode(null);
                            obj.BPName(null);

                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            //{ FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions
                            }
                        };
                        var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {

                                obj.BPCode(response.data[0].BPCode);
                                obj.BPName(response.data[0].BPName);

                            } else {
                                self.selectBusinessNameEvent(obj, conditions);
                            }
                        } else {

                            obj.BPCode(null);
                            obj.BPName(null);

                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                    catch (e) {
                        app.message(e);
                    } finally {
                        app.loading(false);
                    }
                };
            }
        };
        return AccountingCompanyViewModel;
    });