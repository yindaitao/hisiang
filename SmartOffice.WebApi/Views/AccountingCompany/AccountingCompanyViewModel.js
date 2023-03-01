require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AccountingCompanyModel: "Views/Models/AccountingCompanyModel",
        JESettingViewModel: "Views/JESetting/JESettingViewModel",
        BankModel: "Views/Models/BankModel",
    }
});
define(['Enumerator', 'AccountingCompanyModel', 'JESettingViewModel', 'BankModel'],
    function (Enumerator, AccountingCompanyModel, JESettingViewModel, BankModel) {
        var AccountingCompanyViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "AccountingCompanyInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AccountingCompanyModel();
            //记账公司主表
            self.AccountingCompany = new myModel.AccountingCompany({});

            //列表1【支付方式明细】
            self.AccountingCompanyPaymentTypeLineGridView = new MagicBox.GridView();
            var myBankModel = new BankModel();
            //列表（银行信息）
            self.BankGridView = new MagicBox.GridView();

            self.BankList = ko.observableArray();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //gridView 初始化
                    {
                        //gridView1 初始化【支付方式明细】
                        self.AccountingCompanyPaymentTypeLineGridView.initializer({
                            objectName: "AccountingCompanyPaymentTypeLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.AccountingCompanyPaymentTypeLine,
                            models: self.AccountingCompany.AccountingCompanyPaymentTypeLines,
                        });

                        //gridView 初始化
                        self.BankGridView.initializer({
                            objectName: "BankGridView",
                            tableId: self.modelId + "-gridview2",
                            model: myBankModel.Bank,
                            models: self.BankList
                        });

                        console.log(self.BankGridView);
                    }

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
                                            //gridView 加载数据
                                            self.BankGridView.dataLoading({
                                                url: "api/Bank/GetRecords",
                                                model: myBankModel.Bank,
                                                models: self.BankList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.ACCode(), Relationship: "AND" }
                                                    ]
                                                }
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
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AccountingCompanyPaymentTypeLineGridView.loading();
                        if (flagData() === true && State === false) {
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
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.AccountingCompany.AccountingCompanyPaymentTypeLines().push(line);
                        });
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.AccountingCompany.ACCode())) {
                            app.message("请输入编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AccountingCompany.ACName())) {
                            app.message("请输入名称");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AccountingCompany.VisOrder())) {
                            self.AccountingCompany.VisOrder(parseInt(self.AccountingCompany.ACCode()));
                        }
                        Common.Utilities.ajax("api/AccountingCompany/Save", ko.toJSON(self.AccountingCompany),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.AccountingCompany, response.data, self.AccountingCompany);
                                    //子对象删除行处理
                                    //DeleteDataList2.forEach(function (line) {
                                    //    self.BankList().push(line);
                                    //});
                                    //var cacheArr = [];
                                    //$.each(self.BankList(), function (index, data) {
                                    //    if (data.UIStatus !== "Delete") {
                                    //        //self.ExpendTypeGridView.deleteRow();
                                    //    } else {
                                    //        data.UIStatus = "Delete";
                                    //        data.Activated = "No";
                                    //        cacheArr.push(data);
                                    //    }
                                    //});
                                    //Common.Utilities.ajax("api/Bank/Save", ko.toJSON(cacheArr), function (response) {
                                    //    toastr.success('保存成功!');
                                    //    app.loading(false);
                                    //}, function (error) {
                                    //    app.message(error);
                                    //});
                                    //self.closing();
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

            //gridview(报销费用)添加行删除行处理
            {
                //被删除行的集合
                var DeleteDataList = [];

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.AccountingCompanyPaymentTypeLineGridView.addRow({
                            ACCode: self.AccountingCompany.ACCode(),
                            LineNum: Common.Utilities.GetNextLineNum(self.AccountingCompany.AccountingCompanyPaymentTypeLines().concat(DeleteDataList)),
                            VisibleOrder: Common.Utilities.GetNextLineNum(self.AccountingCompany.AccountingCompanyPaymentTypeLines().concat(DeleteDataList)),
                            PaymentTypeCode: "",
                            PaymentTypeName: "",
                            PaymentDefault: "否",
                            CollectionDefault: "否",
                            UIStatus: "New",
                            ObjectType: "AccountingCompany"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行
                self.deleteLineEvent = function () {
                    try {
                        var line = self.AccountingCompanyPaymentTypeLineGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList.push(line);
                            self.AccountingCompany.UIStatus("Modify");
                        }
                        self.isSave(true);
                        self.AccountingCompanyPaymentTypeLineGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //gridview(银行信息)添加行删除行处理
            {
                //被删除行的集合
                var DeleteDataList2 = [];
                //添加银行信息事件
                self.newBankEvent = function () {
                    try {
                        self.BankGridView.addRow({
                            Code: null,
                            Name: null,
                            IsPettyCash: "No",
                            CreatorId: app.user.userId(),
                            Creator: app.user.userName(),
                            CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                            Remarks: null,
                            UIStatus: "New",
                            CompanyId: app.user.company(),
                            Activated: "Yes"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //删除行
                self.deleteBankEvent = function () {
                    try {
                        var line = self.BankGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList2.push(line);
                            self.AccountingCompany.UIStatus("Modify");
                        }
                        Common.Utilities.ajax("api/Bank/Save", ko.toJSON(DeleteDataList2), function (response) {
                            self.BankGridView.refresh();
                            toastr.success('删除成功!');
                            app.loading(false);
                            self.isSave(false);
                        }, function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //保存事件
                self.saveBankEvent = function () {
                    try {
                        app.loading(true);
                        var handleDataList = [];
                        for (var i in self.BankList()) {
                            var line = self.BankList()[i];
                            if (line.UIStatus() === "New" || line.UIStatus === "Modify") {

                                handleDataList.push(line);
                            }
                        }

                        Common.Utilities.ajax("api/Bank/Save", ko.toJSON(handleDataList), function (response) {

                            self.BankGridView.refresh();

                            app.loading(false);
                            toastr.success('保存成功!');
                        }, function (error) {
                            app.message(error);
                        });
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

            /////////////科目///////////////////////////////////////////////////////
            {
                //科目
                self.selectActCodeEvent = function (line, conditions) {
                    try {
                        if (Common.Utilities.isEmpty(line.InvCompanyId)) {
                            app.message('请选择记账公司');
                            return;
                        }
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: line.InvCompanyId, Relationship: "AND", },
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/FI_Acco/GetRecords",
                            isSingle: true,
                            title: "科目",
                            searchField: "代码",
                            primaryKey: "Code",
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
                                myself.ActProj = ko.observable(entity.ActProj);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                line.ActCode = selectedData.Code;
                                line.ActName = selectedData.Name;
                                //if (line.isCashFlow() === 'Yes') {
                                //    self.showCashFlowEvent(line);
                                //}

                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    line.ActCode = null;
                                    line.ActName = null;
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //值改变时触发
                self.changeActCodeEvent = function (line, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            line.ActCode = null;
                            line.ActName = null;
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: line.InvCompanyId, Relationship: "AND", },
                            { FieldName: "Code", Operation: "EQUAL", ConditionValue: value, Relationship: "OR", BracketOpenNum: 1 },
                            { FieldName: "Name", Operation: "EQUAL", ConditionValue: value, Relationship: "AND", BracketCloseNum: 1 }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/FI_Acco/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                line.ActCode = response.data[0].Code;
                                line.ActName = response.data[0].Name;
                            } else {
                                self.selectActCodeEvent(line, conditions);
                            }
                        } else {
                            line.ActCode = null;
                            line.ActName = null;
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

            /////////////记账公司/////////////////////////////////////////////////////////
            {
                //记账公司
                self.selectInvCompanyEvent = function (obj, conditions) {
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
                self.changeInvCompanyEvent = function (obj, value) {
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
                        var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.InvCompanyId(response.data[0].ACCode);
                                obj.InvCompanyName(response.data[0].ACName);
                            } else {
                                self.selectInvCompanyEvent(obj, conditions);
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
        };
        return AccountingCompanyViewModel; 
    });