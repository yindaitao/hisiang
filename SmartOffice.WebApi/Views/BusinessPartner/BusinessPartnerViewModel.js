require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessPartnerModel: "Views/Models/BusinessPartnerModel",
        ContractModel: "Views/Contract/ContractViewModel",
        
    },
});
define(['Enumerator', 'BusinessPartnerModel', 'ContractViewModel','ContractModel'],
    function (Enumerator, BusinessPartnerModel, ContractViewModel, ContractModel) {
        var BusinessPartnerViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BusinessPartnerInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BusinessPartnerModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.BusinessPartner = new myModel.BusinessPartner({});

            //列表
            self.BusinessPartnerLineGridView = new MagicBox.GridView();

            //合同列表
            self.ContractListGridView = new MagicBox.GridView();

            //合同列表绑定ko
            self.ContractList = ko.observableArray([]);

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
                                    CreateNewObject(myModel.BusinessPartner, "", self.BusinessPartner);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: options.baseObject.BPCode() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/BusinessPartner/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.BusinessPartner, response.data[0], self.BusinessPartner);

                                            self.ContractListDataLoading();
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
                        self.BusinessPartnerLineGridView.initializer({
                            objectName: "BusinessPartnerLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.BusinessPartnerLine,
                            models: self.BusinessPartner.BusinessPartnerLines,
                        });

                        //gridView 初始化 合同列表
                        self.ContractListGridView.initializer({
                            objectName: "ContractListGridView",
                            tableId: self.modelId + "-contractlists-gridview",
                            //isNavigator: false
                            //model: myContractModel.Contract,
                            //models: self.ContactList,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.BusinessPartnerLineGridView.loading();
                            if (flagData() === true && State === false) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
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


            self.ContractListDataLoading = function () {
                try {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.BusinessPartner.BPCode(), Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'BusinessPartner', Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/Contract/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            //
                            ko.utils.arrayForEach(response.data, function (item, index) {
                                self.ContractList.push(item);

                            });
                            /**/
                        }

                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    /**/
                }
            };

            //合同详情
            self.showContractListDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "BusinessSeach",
                        BusinessObjectName: "Contract",
                        BusinessObjectType: ContractViewModel,
                        html: "Views/Contract/Contract.html",
                        Models: self.ContractList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BusinessPartnerClose(args);
                        }
                    });
                }
                else {
                    app.BusinessPartnerClose(args);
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
                bindUIModel.Activated("Yes");
            };

            //事件处理
            {

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.BusinessPartner.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.BusinessPartner.BPCode())) {
                            app.message("请输入公司编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BusinessPartner.BPName())) {
                            app.message("请输入公司名称");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.BusinessPartner.BusinessPartnerLines().push(line);
                        });


                        Common.Utilities.ajax("api/BusinessPartner/Save", ko.toJSON(self.BusinessPartner),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.BusinessPartner, response.data, self.BusinessPartner);
                                    self.BusinessPartner.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.BusinessPartner(response.data));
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.BusinessPartner, "", self.BusinessPartner);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.BusinessPartnerLineGridView.addRow({
                                BPCode: self.BusinessPartner.BPCode(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessPartner.BusinessPartnerLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessPartner.BusinessPartnerLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.BusinessPartnerLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.BusinessPartner.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessPartnerLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //获取一个新编码
                self.getNewCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/BusinessPartner/GetNewCode", null);
                        self.BusinessPartner.BPCode(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加合同
                self.NewContractEvent = function () {
                    try {
                        var bpn = self.BusinessPartner.BPName();
                        var bpc = self.BusinessPartner.BPCode();
                        var bpsn = self.BusinessPartner.ShortName();
                        var basetype = "BusinessPartner";
                        var obje = { bpn: bpn, bpc: bpc, bpsn: bpsn, basetype: basetype };
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Contract",
                            BusinessObjectType: ContractViewModel,
                            html: "Views/Contract/Contract.html",
                            Method: "BusinessPartner",//New And Search
                            Models: self.ContractList,
                            baseObject: obje,
                            callback: function () {
                                //self.ContactListGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            


            

            //漏斗事件
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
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
                                    Conditions: conditions
                                }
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
                    };
                }

                {
                    //汇报对象
                    self.selectBankEvent = function (obj, conditions) {
                        try {
                            var args = {
                                url: "api/AccountBank/GetRecords",
                                isSingle: true,
                                title: "开户行",
                                searchField: "开户行",
                                primaryKey: "BankName",
                                init: {
                                    fields: [
                                        { name: "BankName", description: "开户行", width: 280 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BankName = ko.observable(entity.BankName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.Bank(selectedData.BankName);
                                },
                                noSelectedValueCallBack: function () {
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBankEvent = function (obj, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/AccountBank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.Bank(response.data[0].BankName);
                                } else {
                                    self.selectBankEvent(obj, conditions);
                                } selectBankEvent
                            } else {
                                obj.Bank(null);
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
        return BusinessPartnerViewModel;
    });