require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BankAccountModel: "Views/Models/BankAccountModel",
    },
});

define(['Enumerator', 'BankAccountModel'],
    function (Enumerator, BankAccountModel) {
        var BankAccountViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BankAccountInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBankAccountModel = new BankAccountModel();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
            ];

            ////有需要保存的数据
            self.isSave = true;

            self.BankAccount = {
                InvCompanyId: ko.observable(),
                InvCompanyName: ko.observable(),
                AccountCode: ko.observable(),
            };

            self.BankAccountModel = new myBankAccountModel.BankAccount({});

            self.initialize = function () {
                try {

                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };


            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                app.BankAccountClose(args);
            };

            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("BankAccount"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.InvCompanyId(self.BankAccount.InvCompanyId());
                bindUIModel.InvCompanyName(self.BankAccount.InvCompanyName());
                bindUIModel.VoucherNo(self.BankAccount.AccountCode());

            };



            {
                //导入成功事件
                self.ImportSuccessEvent = function (file, value) {
                    if (file.RecordCount > 0) {
                        toastr.success("导入成功");
                    } else {
                        toastr.error(file.data);
                    }
                };
                //先保存BankAccount主表
                self.ImportEXCEL = function () {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.BankAccount.InvCompanyId()) || Common.Utilities.isEmpty(self.BankAccount.AccountCode())) {
                            app.message("请确认已选择记账公司和银行科目");
                            app.loading(false);
                            return;
                        }
                        CreateNewObject(myBankAccountModel.BankAccount, "", self.BankAccountModel);
                        Common.Utilities.ajax("/api/BankAccount/Save", ko.toJSON(self.BankAccountModel), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.ajax("/api/BankAccount/ImportEXCEL", ko.toJSON(response.data), function (response) {
                                    if (res.RecordCount >= 1) {
                                        console.log("239456504321");
                                    }
                                    else {
                                        throw res.data;
                                    }
                                }, function (e) {
                                    app.message(e);
                                });
                            }
                            else {
                                throw response.data;
                            }
                        }, function (e) {
                            app.message(e);
                        });
                        app.loading(true);
                    } catch (e) {
                        app.loading(false);
                        app.message(e);
                    }
                }
            }

            //漏斗选择器
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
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
        return BankAccountViewModel;
    });