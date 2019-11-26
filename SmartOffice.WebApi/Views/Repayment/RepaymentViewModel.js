require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RepaymentModel: "Views/Models/RepaymentModel"
    },
});
define(['Enumerator', 'RepaymentModel'],
    function (Enumerator, RepaymentModel) {
        var RepaymentViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "RepaymentInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new RepaymentModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否有复核权限
            self.iscfo = ko.observable(false);
            if (app.user.isCFO() === "Yes" || app.user.userType() === "Manager") {
                self.iscfo(true);
            }

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Repayment = new myModel.Repayment({});

            //列表
            self.RepaymentLineGridView = new MagicBox.GridView();

            //是否复核
            self.IsInspectAgainFlag = ko.observable(false);
            self.IsInspectAgainFlag.subscribe(function (val) {
                if (self.Repayment.IsInspectAgain() === "No" || self.Repayment.IsInspectAgain() === "N") {
                    if (val) {
                        app.message("确定复核?", "YesNo", function (result) {
                            if (result) {
                                self.DoInspectAgain();
                            }
                            else {
                                self.IsInspectAgainFlag(false);
                            }
                        });
                    }
                }
            });

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    //CreateNewObject(myModel.Repayment, "", self.Repayment);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Repayment/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Repayment, response.data[0], self.Repayment);


                                            //可用不可用状态控制
                                            if (self.Repayment.Canceled() === "Yes"//单据已取消
                                                || self.Repayment.DocStatus() === "Close"//单据已关闭
                                                || (self.Repayment.UIStatus() !== "New"
                                                    && self.Repayment.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                            ) {
                                                self.OrderDisable(true);  //
                                            } else {
                                                self.OrderDisable(false);
                                            }
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.RepaymentLineGridView.initializer({
                            objectName: "RepaymentLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.RepaymentLine,
                            models: self.Repayment.RepaymentLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.RepaymentLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.Repayment.Canceled() === "Yes"//单据已取消
                                    || self.Repayment.DocStatus() === "Close"//单据已关闭
                                    || (self.Repayment.UIStatus() !== "New"
                                        && self.Repayment.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) {
                                    self.OrderDisable(true);  //只读
                                } else {
                                    self.OrderDisable(false);

                                }
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                                self.OrderDisable(true);
                            }
                            if (self.Repayment.IsInspectAgain() === "Yes" || self.Repayment.IsInspectAgain() === "Y") {
                                self.IsInspectAgainFlag(true);
                            }
                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.RepaymentClose(args);
                        }
                    });
                }
                else {
                    app.RepaymentClose(args);
                }
            };
            /*==============================================================================*/

            //事件处理
            {
                //完结事件(完结处理)
                self.finalEvent = function () {
                    try {
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {

                                if (Common.Utilities.isEmpty(self.Repayment.Amount())) {
                                    app.message("请输入金额");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Repayment.RePayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Repayment.VoucherNo())) {
                                    app.message("请输入凭证号");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Repayment.PayDate())) {
                                    app.message("处理日期不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Repayment.PaymentType())) {
                                    app.message("请选择收款账户");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Repayment.InvCompanyName())) {
                                    app.message("请选择所属公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Repayment.InvOrganizationName())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }

                                app.loading(true);
                                self.Repayment.Canceled("No");
                                self.Repayment.Closed("Yes");
                                self.Repayment.DocStatus("Close");
                                //self.Repayment.ApproveStatus("Approved");
                                self.Repayment.FinalState("Finish");
                                self.Repayment.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复核处理
                self.DoInspectAgain = function () {
                    app.loading(true);
                    self.Repayment.IsInspectAgain("Yes");
                    self.Repayment.InspectUserId(app.user.userId());
                    self.Repayment.InspectUserName(app.user.userName());
                    self.Repayment.UIStatus("Modify");
                    self.saveEvent();
                };

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Repayment.Canceled("Yes");
                                //self.Repayment.ApproveStatus("Rejected");
                                self.Repayment.FinalState("Finish");
                                //self.Repayment.UpdatorId(app.user.userId());
                                //self.Repayment.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Repayment.UIStatus("Modify");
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
                        if (Common.Utilities.isEmpty(self.Repayment.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Repayment.RePayType())) {
                            app.message("请选择支付方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Repayment.VoucherNo())) {
                            app.message("请输入凭证号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Repayment.PaymentType())) {
                            app.message("请输选择收款账户");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Repayment.InvCompanyName())) {
                            app.message("请输选择所属公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Repayment.InvOrganizationName())) {
                            app.message("请输选择所属部门");
                            return false;
                        }

                        Common.Utilities.ajax("api/Repayment/Save", ko.toJSON(self.Repayment),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Repayment, response.data, self.Repayment);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.Repayment, response.data, options.baseObject);
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Repayment(response.data));
                                        //self.newEvent();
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打印
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Repayment.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Repayment.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.RepaymentRequest.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.OtherCash = ko.observable(false);
                self.PaymentTypeChangeEvent = function (value) {
                    try {
                        console.log(value);
                        if (value === "OtherCash") {
                            self.OtherCash(true);
                        } else {
                            self.OtherCash(false);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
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

                /////////////部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        obj.InvOrganizationCode(line.code());
                                        obj.InvOrganizationName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                    }
                }

                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions, arg1, arg2, arg3) {
                        try {

                            if (Common.Utilities.isEmpty(self.Repayment.PaymentType())) {
                                app.message("请输选择收款账户");
                                return false;
                            }

                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];

                            if (self.Repayment.PaymentType() === "Company") {
                                conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                            }

                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "请选择银行",
                                searchField: "名称",
                                primaryKey: "BankName",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 40 },
                                        { name: "Name", description: "简码", width: 60 },
                                        { name: "BankName", description: "银行", width: 100 },
                                        { name: "Currency", description: "币种", width: 50 },
                                        { name: "Account", description: "账户", width: 100 },
                                        { name: "UserName", description: "开户名", width: 100 },
                                    ]
                                },
                                model: function (Bank) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(Bank.Code);
                                    myself.Name = ko.observable(Bank.Name);
                                    myself.BankName = ko.observable(Bank.BankName);
                                    myself.Currency = ko.observable(Bank.Currency);
                                    myself.Account = ko.observable(Bank.Account);
                                    myself.UserName = ko.observable(Bank.UserName);
                                    myself.VoucherRoleI = ko.observable(Bank.VoucherRoleI);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Repayment.BankCode(selectedData.Code);
                                    self.Repayment.BankName(selectedData.BankName);
                                    self.Repayment.BankAccount(selectedData.Account);
                                    self.Repayment.CommiessionCurrency(selectedData.Currency);
                                    self.Repayment.VoucherNo(selectedData.VoucherRoleI);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Repayment.BankCode(null);
                                        self.Repayment.BankName(null);
                                        self.Repayment.BankAccount(null);
                                        self.Repayment.CommiessionCurrency(null);
                                        self.Repayment.VoucherNo(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //银行值发生改变时触发
                    self.changeBankNameEvent = function (value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                self.Repayment.BankCode(null);
                                self.Repayment.BankName(null);
                                self.Repayment.BankAccount(null);
                                self.Repayment.CommiessionCurrency(null);
                                self.Repayment.VoucherNo(null);
                                return;
                            }

                            if (Common.Utilities.isEmpty(self.Repayment.PaymentType())) {
                                app.message("请输选择收款账户");
                                return false;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.Repayment.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.Repayment.PaymentType() === "Company") {
                                    conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                                } else {
                                    conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                }
                            }
                            //获取数据
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.Repayment.BankCode(response.data[0].Code);
                                    self.Repayment.BankName(response.data[0].BankName);
                                    self.Repayment.BankAccount(response.data[0].Account);
                                    self.Repayment.CommiessionCurrency(response.data[0].Currency);
                                    self.Repayment.VoucherNo(response.data[0].VoucherRoleI);
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Repayment.BankCode(null);
                                self.Repayment.BankName(null);
                                self.Repayment.BankAccount(null);
                                self.Repayment.CommiessionCurrency(null);
                                self.Repayment.VoucherNo(null);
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

                /////////////备用金账户/////////////////////////////////////////////////////////
                {
                    //获取备用金账户
                    self.selectPettyCashNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 250 }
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
                                    obj.PettyCashCode(selectedData.Code);
                                    obj.PettyCashName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PettyCashCode(null);
                                        obj.PettyCashName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //备用金账户的值改变时触发
                    self.changePettyCashNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PettyCashCode(response.data[0].Code);
                                    obj.PettyCashName(response.data[0].Name);
                                } else {
                                    self.selectPettyCashNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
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
        return RepaymentViewModel;
    });