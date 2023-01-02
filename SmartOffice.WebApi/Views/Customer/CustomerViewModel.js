require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CustomerModel: "Views/Models/CustomerModel",
        ContactModel: "Views/Models/ContactModel",
        ContractModel: "Views/Models/ContractModel",
        ContactViewModel: "Views/Contact/ContactViewModel",
        EventViewModel: "Views/Event/EventViewModel",
        ContactListViewModel: "Views/Contact/ContactListViewModel",
        ChanceViewModel: "Views/Chance/ChanceViewModel",
        CaseViewModel: "Views/Case/CaseViewModel"
    }
});
define(['Enumerator', 'CustomerModel', 'ContactModel', 'ContactViewModel', 'EventViewModel', 'ContractViewModel', 'ChanceViewModel', 'ContractModel', 'CaseViewModel',],
    function (Enumerator, CustomerModel, ContactModel, ContactViewModel, EventViewModel, ContractViewModel, ChanceViewModel, ContractModel, CaseViewModel) {
        var CustomerViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "CustomerInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new CustomerModel();

            //Model
            var myContractModel = new ContractModel();

            //联系人Model
            var myContactModel = new ContactModel();

            //联系人明细
            self.ContactList = ko.observableArray();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Customer = new myModel.Customer({});

            //联系人
            self.Contact = new myContactModel.Contact({});

            //联系人表格
            self.ContactGridView = new MagicBox.GridView();

            //发票表格
            self.CustomerInvoiceGridView = new MagicBox.GridView();

            //收货人表格
            self.CustomerConsigneeGridView = new MagicBox.GridView();

            //属性表格
            self.CustomerPropertyGridView = new MagicBox.GridView();

            //附件表格
            self.CustomerUploadGridView = new MagicBox.GridView();

            //合同列表
            self.ContractListGridView = new MagicBox.GridView();

            //文本框绑定ko
            self.eventContent = ko.observable("");

            //合同列表绑定ko
            self.ContractList = ko.observableArray([]);

            //线索列表
            self.ChanceListGridView = new MagicBox.GridView();

            //线索列表
            self.ChanceList = ko.observableArray([]);


            //商机列表
            self.CaseListGridView = new MagicBox.GridView();

            //商机列表
            self.CaseList = ko.observableArray([]);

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
                                    CreateNewObject(myModel.Customer, "", self.Customer);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: options.baseObject.CustCode() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Customer/GetDetailRecord_NoAu", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Customer, response.data[0], self.Customer);
                                            //文本框初始化
                                            self.textInit();
                                            //加载联系人数据
                                            self.contactDataLoading();
                                            //此客户下合同
                                            self.ContractListDataLoading();
                                            //此客户下线索
                                            self.ChanceListDataLoading();
                                            //此客户下商机
                                            self.CaseListDataLoading();
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        app.message(error);
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 初始化 联系人
                        self.ContactGridView.initializer({
                            objectName: "ContactGridView",
                            tableId: self.modelId + "-contact-gridview",
                            isNavigator: false,
                            model: myContactModel.Contact,
                            models: self.ContactList
                        });


                        //gridView 初始化 发票信息
                        self.CustomerInvoiceGridView.initializer({
                            objectName: "CustomerInvoiceGridView",
                            tableId: self.modelId + "-invoices-gridview",
                            isNavigator: false,
                            model: myModel.CustomerInvoice,
                            models: self.Customer.CustomerInvoices
                        });

                        //gridView 初始化 收货信息
                        self.CustomerConsigneeGridView.initializer({
                            objectName: "CustomerConsigneeGridView",
                            tableId: self.modelId + "-consignee-gridview",
                            isNavigator: false,
                            model: myModel.CustomerConsignee,
                            models: self.Customer.CustomerConsignees
                        });

                        //gridView 初始化 属性
                        self.CustomerPropertyGridView.initializer({
                            objectName: "CustomerPropertyGridView",
                            tableId: self.modelId + "-property-gridview",
                            isNavigator: false,
                            model: myModel.CustomerProperty,
                            models: self.Customer.CustomerProperties
                        });

                        //gridView 初始化 附件
                        self.CustomerUploadGridView.initializer({
                            objectName: "CustomerUploadGridView",
                            tableId: self.modelId + "-upload-gridview",
                            isNavigator: false,
                            model: myModel.CustomerUpload,
                            models: self.Customer.CustomerUploads
                        });

                        //gridView 初始化 合同列表
                        self.ContractListGridView.initializer({
                            objectName: "ContractListGridView",
                            tableId: self.modelId + "-contractlists-gridview",
                            isNavigator: false
                            //model: myContractModel.Contract,
                            //models: self.ContactList,
                        });

                        //gridView 初始化 线索列表
                        self.ChanceListGridView.initializer({
                            objectName: "ChanceListGridView",
                            tableId: self.modelId + "-ChanceList-gridview",
                            isNavigator: false
                            //model: myContractModel.Contract,
                            //models: self.ContactList,
                        });

                        //gridView 初始化 线索列表
                        self.CaseListGridView.initializer({
                            objectName: "CaseListGridView",
                            tableId: self.modelId + "-CaseList-gridview",
                            isNavigator: false
                            //model: myContractModel.Contract,
                            //models: self.ContactList,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State1 = self.ContactGridView.loading();
                            var State2 = self.CustomerInvoiceGridView.loading();
                            var State3 = self.CustomerConsigneeGridView.loading();
                            var State4 = self.CustomerPropertyGridView.loading();
                            var State5 = self.CustomerUploadGridView.loading();

                            if (flagData() === true && State1 === false && State2 === false && State3 === false && State4 === false && State5 === false) {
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

            //查询此客户下的合同
            self.ContractListDataLoading = function () {
                try {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.Customer.CustCode(), Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Customer', Relationship: "AND" },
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

            //查询线索
            self.ChanceListDataLoading = function () {
                try {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.Customer.CustCode(), Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Customer', Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/Chance/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            //
                            ko.utils.arrayForEach(response.data, function (item, index) {
                                self.ChanceList.push(item);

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

            //查询线索
            self.CaseListDataLoading = function () {
                try {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.Customer.CustCode(), Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Customer', Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/Case/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            //
                            ko.utils.arrayForEach(response.data, function (item, index) {
                                self.CaseList.push(item);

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

            self.contactDataLoading = function () {
                //gridView 加载数据
                self.ContactGridView.dataLoading({

                    url: "api/Contact/GetRecords",
                    model: myContactModel.Contact,
                    models: self.ContactList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: [
                            { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: options.baseObject.CustCode() }
                        ]
                    }
                });

            };

            self.enableCustomerName = ko.observable(false);

            ko.computed(function () {
                self.enableCustomerName(self.Customer.UIStatus() !== 'New');
            });

            //文本框初始化
            self.textInit = function () {
                try {
                    Common.Utilities.ajax("api/Customer/CustCodeEventRequest", ko.toJSON({ CompanyId: self.Customer.CompanyId(), UserId: self.Customer.CustCode() }),

                        //执行成功
                        function (response1) {
                            if (response1.RecordCount < 1) { self.eventContent("无数据"); }
                            if (response1.RecordCount >= 1) {
                                //Common.Utilities.InitNewObject(myModel.Customer, response.data, self.Customer);
                                let strContent = "";
                                ko.utils.arrayForEach(response1.data, function (item, index) {
                                    strContent = "<strong>[" + item.RecordDate + "]</strong><br>" + item.Content + strContent;
                                });
                                self.eventContent(strContent);

                            }
                            else {
                                //app.message(response1.data);
                            }
                        },
                        //执行错误
                        function (e) {
                            app.message(e);
                        }
                    );


                } catch (e) {
                    /**/
                }
            };

            self.showContractListDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "CustomerSeach",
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

            self.showChanceDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "CustomerSeach",
                        BusinessObjectName: "Chance",
                        BusinessObjectType: ChanceViewModel,
                        html: "Views/Chance/Chance.html",
                        Models: self.ChanceList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            self.showCaseDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "CustomerSeach",
                        BusinessObjectName: "Case",
                        BusinessObjectType: CaseViewModel,
                        html: "Views/Case/Case.html",
                        Models: self.CaseList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.CustomerClose(args);
                        }
                    });
                }
                else {
                    app.CustomerClose(args);
                }
            };

            //上传文件
            self.uploadComplatedEvent = function (obj, files) {
                try {
                    obj.UploadRoute(files[0].filePath);
                    obj.UploadName(files[0].rawFileName);
                } catch (e) {
                    app.message(e);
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

                bindUIModel.OwnerId(app.user.userId());
                bindUIModel.Owner(app.user.userName());

                bindUIModel.AreaCode("M01");
                bindUIModel.AreaName("亚太区");
                bindUIModel.CountryCode("M01");
                bindUIModel.CountryName("中国");
                bindUIModel.ProvinceCode("M01");
                bindUIModel.ProvinceName("山东");
            };

            //事件处理
            {

                //窗体最大化按钮
                self.winformMaxEvent = function (element) {
                    try {
                        if ($(element).hasClass("max-max")) {
                            $("#" + self.modelId + " .content-frame").css("height", document.body.clientHeight - 220);
                        }
                        else {
                            $("#" + self.modelId + " .content-frame").css("height", 610);
                        }

                    } catch (e) {
                        app.messagee(e);
                    }
                };

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要删除此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Customer.UIStatus("Delete");
                                self.saveEvent();
                                self.isSave(false);
                                self.closing();

                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //客户添加合同页面
                self.ContactNewContractEvent = function () {
                    try {
                        var bpn = self.Customer.CustName();
                        var bpc = self.Customer.CustCode();
                        var bpsn = self.Customer.ShortName();
                        var basetype = "Customer";
                        var obje = { bpn: bpn, bpc: bpc, bpsn: bpsn, basetype: basetype };
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Contract",
                            BusinessObjectType: ContractViewModel,
                            html: "Views/Contract/Contract.html",
                            Method: "Customer",//New And Search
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

                //客户添加线索
                self.NewChanceEvent = function () {
                    try {
                        var bpn = self.Customer.CustName();
                        var bpc = self.Customer.CustCode();
                        var basetype = "Customer";
                        var obje = { bpn: bpn, bpc: bpc, basetype: basetype };
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Chance",
                            BusinessObjectType: ChanceViewModel,
                            html: "Views/Chance/Chance.html",
                            Method: "Customer",//New And Search
                            Models: self.ChanceList,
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

                //指派事件
                self.ContactNewWithEvent = function () {
                    try {



                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                        ];
                        //if (conditions) {
                        //    conds = conditions;
                        //}
                        var args = {
                            url: "api/User/GetUsers",
                            isSingle: true,
                            title: "指派人员",
                            searchField: "UserName",
                            primaryKey: "UserName",
                            init: {
                                fields: [
                                    { name: "UserId", description: "编码", width: 100 },
                                    { name: "UserName", description: "名称", width: 250 }

                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.UserId = ko.observable(entity.UserId);
                                myself.UserName = ko.observable(entity.UserName);

                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                self.Customer.OwnerId(selectedData.UserId);
                                self.Customer.Owner(selectedData.UserName);
                                console.log(self.Customer.Owner());
                            },
                            noSelectedValueCallBack: function () {
                                //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                //    obj.OwnerId(null);
                                //    obj.Owner(null);
                                //}
                            }
                        };
                        Common.ChooseFormList.show(app, args);





                    } catch (e) {
                        app.message(e);
                    }
                };

                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Customer.CustName())) {
                            app.message("请输入公司名称");
                            return false;
                        }
                        //子对象删除行处理
                        ContactDeleteDataList.forEach(function (line) {
                            self.Customer.ContactList().push(line);
                        });
                        InvoiceDeleteDataList.forEach(function (line) {
                            self.Customer.CustomerInvoices().push(line);
                        });
                        ConsigneeDeleteDataList.forEach(function (line) {
                            self.Customer.CustomerConsignees().push(line);
                        });
                        PropertyDeleteDataList.forEach(function (line) {
                            self.Customer.CustomerProperties().push(line);
                        });
                        UploadDeleteDataList.forEach(function (line) {
                            self.Customer.CustomerUploads().push(line);
                        });

                        Common.Utilities.ajax("api/Customer/Save", ko.toJSON(self.Customer),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Customer, response.data, self.Customer);
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Customer(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('操作成功!');
                                    app.loading(false);
                                    //if (options.callback) {
                                    //    console.log(options.callback);

                                    //    options.callback();

                                    //}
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
                        CreateNewObject(myModel.Customer, "", self.Customer);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件事件
                self.ContactNewCustomerEvent = function () {
                    try {
                        var event = "Customer";
                        var cc = self.Customer.CustCode();
                        var cn = self.Customer.CustName();
                        var obje = { cc: cc, cn: cn, event: event };
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Event",
                            BusinessObjectType: EventViewModel,
                            html: "Views/Event/Event.html",
                            Method: "Event",//New And Search
                            Models: self.EventList,
                            baseObject: obje,
                            callback: function () {
                                //self.ContactListGridView.refresh();
                                self.textInit();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //标记为签约客户
                self.CooperateEvent = function () {
                    self.Customer.IsContract("Yes");
                    self.saveEvent();
                }

                //gridview添加行删除行处理
                {
                    //联系人表格
                    {
                        //被删除行的集合
                        var ContactDeleteDataList = [];

                        //添加行
                        //self.ContactNewLineEvent = function() {
                        //    try {

                        //        self.ContactGridView.addRow({
                        //            CustCode: self.Customer.CustCode(),
                        //            VisibleOrder: Common.Utilities.GetNextLineNum(self.ContactList().concat(ContactDeleteDataList)),
                        //            UIStatus: "New"
                        //        });
                        //    } catch (e) {
                        //        app.message(e);
                        //    }
                        //};
                        //添加事件
                        self.ContactNewLineEvent = function () {
                            try {
                                var cc = self.Customer.CustCode();
                                var cn = self.Customer.CustName();
                                var obje = { cc: cc, cn: cn };
                                app.loading(true);
                                var args = {
                                    app: app,
                                    BusinessObjectName: "Contact",
                                    BusinessObjectType: ContactViewModel,
                                    html: "Views/Contact/Contact.html",
                                    Method: "Customer",//New And Search
                                    Models: self.ContactList,
                                    baseObject: obje,
                                    //callback: function () {
                                    //    self.ContactListGridView.refresh();
                                    //}
                                };
                                Common.Utilities.show(args);
                            } catch (e) {
                                app.message(e);
                            }
                        }



                        //删除行
                        self.ContactDeleteLineEvent = function () {
                            try {
                                var line = self.ContactGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message("未选中任何行");
                                    return;
                                }
                                //新添加的行可以直接删除，不需要传到后台
                                if (line.UIStatus() !== "New") {
                                    line.UIStatus("Delete");
                                    ContactDeleteDataList.push(line);
                                    self.Customer.UIStatus("Modify");
                                }
                                self.isSave(true);
                                self.ContactGridView.deleteRow();
                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }

                    //发票信息表格
                    {
                        //被删除行的集合
                        var InvoiceDeleteDataList = [];

                        //添加行
                        self.InvoiceNewLineEvent = function () {
                            try {
                                var newLine = self.CustomerInvoiceGridView.addRow({
                                    //CustCode: self.Customer.CustCode(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.Customer.CustomerInvoices().concat(InvoiceDeleteDataList)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.Customer.CustomerInvoices().concat(InvoiceDeleteDataList)),
                                    UIStatus: "New"
                                });
                                self.CustomerInvoicesSelectedRowEvent(newLine);
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //删除行
                        self.InvoiceDeleteLineEvent = function () {
                            try {
                                var line = self.CustomerInvoiceGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message("未选中任何行");
                                    return;
                                }
                                //新添加的行可以直接删除，不需要传到后台
                                if (line.UIStatus() !== "New") {
                                    line.UIStatus("Delete");
                                    InvoiceDeleteDataList.push(line);
                                    self.Customer.UIStatus("Modify");
                                }
                                self.isSave(true);
                                self.CustomerInvoiceGridView.deleteRow();
                            } catch (e) {
                                app.message(e);
                            }
                        }

                        //当前选择的发票信息
                        self.CustomerInvoice = new myModel.CustomerInvoice({});

                        //行单击事件
                        self.CustomerInvoicesSelectedRowEvent = function (line, data) {
                            //console.log(arlineg1.LineNum());
                            console.log(line);
                            console.log("-------------------------");
                            console.log(data)
                            try {
                                //self.CustomerInvoicesSelectedRowEvent() = line;
                                //name值
                                {
                                    if (self.CustomerInvoice.nameSubscribeCIName) {
                                        self.CustomerInvoice.nameSubscribeCIName.dispose();
                                        self.CustomerInvoice.nameSubscribeCIName = null;
                                    }
                                    self.CustomerInvoice.Name(line.Name());
                                    self.CustomerInvoice.nameSubscribeCIName = self.CustomerInvoice.Name.subscribe(function (newValue) {
                                        //console.log(newValue);
                                        //console.log(this.Name());
                                        line.Name(newValue);
                                        //console.log(self.CustomerInvoice.Name() + "   " + this.Name());
                                    }, line);

                                }


                                //纳税人识别号
                                {
                                    if (self.CustomerInvoice.nameSubscribeCIUniqueCode) {
                                        self.CustomerInvoice.nameSubscribeCIUniqueCode.dispose();
                                        self.CustomerInvoice.nameSubscribeCIUniqueCode = null;
                                    }
                                    self.CustomerInvoice.UniqueCode(line.UniqueCode());
                                    self.CustomerInvoice.nameSubscribeCIUniqueCode = self.CustomerInvoice.UniqueCode.subscribe(function (newValue) {
                                        this.UniqueCode(newValue);
                                    }, line);
                                }
                                //地址
                                {
                                    if (self.CustomerInvoice.nameSubscribeCIAddress) {
                                        self.CustomerInvoice.nameSubscribeCIAddress.dispose();
                                        self.CustomerInvoice.nameSubscribeCIAddress = null;
                                    }
                                    self.CustomerInvoice.Address(line.Address());
                                    self.CustomerInvoice.nameSubscribeCIAddress = self.CustomerInvoice.Address.subscribe(function (newValue) {
                                        this.Address(newValue);
                                    }, line);
                                }
                                //电话
                                {
                                    if (self.CustomerInvoice.nameSubscribeCITel) {
                                        self.CustomerInvoice.nameSubscribeCITel.dispose();
                                        self.CustomerInvoice.nameSubscribeCITel = null;
                                    }
                                    self.CustomerInvoice.Tel(line.Tel());
                                    self.CustomerInvoice.nameSubscribeCITel = self.CustomerInvoice.Tel.subscribe(function (newValue) {
                                        this.Tel(newValue);
                                    }, line);
                                }
                                //银行
                                {
                                    if (self.CustomerInvoice.nameSubscribeCIBank) {
                                        self.CustomerInvoice.nameSubscribeCIBank.dispose();
                                        self.CustomerInvoice.nameSubscribeCIBank = null;
                                    }
                                    self.CustomerInvoice.Bank(line.Bank());
                                    self.CustomerInvoice.nameSubscribeCIBank = self.CustomerInvoice.Bank.subscribe(function (newValue) {
                                        this.Bank(newValue);
                                    }, line);
                                }

                                //开户号
                                {
                                    if (self.CustomerInvoice.nameSubscribeCIAccount) {
                                        self.CustomerInvoice.nameSubscribeCIAccount.dispose();
                                        self.CustomerInvoice.nameSubscribeCIAccount = null;
                                    }
                                    self.CustomerInvoice.Account(line.Account());
                                    self.CustomerInvoice.nameSubscribeCIAccount = self.CustomerInvoice.Account.subscribe(function (newValue) {
                                        this.Account(newValue);
                                    }, line);
                                }
                                //Remarks值
                                {
                                    if (self.CustomerInvoice.nameSubscribeCIRemarks) {
                                        self.CustomerInvoice.nameSubscribeCIRemarks.dispose();
                                        self.CustomerInvoice.nameSubscribeCIRemarks = null;
                                    }
                                    self.CustomerInvoice.Remarks(line.Remarks());
                                    self.CustomerInvoice.nameSubscribeCIRemarks = self.CustomerInvoice.Remarks.subscribe(function (newValue) {
                                        this.Remarks(newValue);
                                    }, line);
                                }
                                //self.CustomerInvoice.UIStatus("Original");
                                //console.log("self.CustomerInvoice");
                                //console.log(self.CustomerInvoice);


                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }

                    //收货信息表格
                    {
                        //被删除行的集合
                        var ConsigneeDeleteDataList = [];

                        //添加行
                        self.ConsigneeNewLineEvent = function () {
                            try {
                                var newLine = self.CustomerConsigneeGridView.addRow({
                                    //CustCode: self.Customer.CustCode(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.Customer.CustomerConsignees().concat(ConsigneeDeleteDataList)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.Customer.CustomerConsignees().concat(ConsigneeDeleteDataList)),
                                    UIStatus: "New"
                                });
                                self.CustomerConsigneesSelectedRowEvent(newLine);
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //删除行
                        self.ConsigneeDeleteLineEvent = function () {
                            try {
                                var line = self.CustomerConsigneeGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message("未选中任何行");
                                    return;
                                }
                                //新添加的行可以直接删除，不需要传到后台
                                if (line.UIStatus() !== "New") {
                                    line.UIStatus("Delete");
                                    ConsigneeDeleteDataList.push(line);
                                    self.Customer.UIStatus("Modify");
                                }
                                self.isSave(true);
                                self.CustomerConsigneeGridView.deleteRow();
                            } catch (e) {
                                app.message(e);
                            }
                        }

                        //当前选择的发票信息
                        self.CustomerConsignee = new myModel.CustomerConsignee({});

                        //行单击事件
                        self.CustomerConsigneesSelectedRowEvent = function (line) {
                            try {
                                //收货人
                                {
                                    if (self.CustomerConsignee.nameSubscribeCCName) {
                                        self.CustomerConsignee.nameSubscribeCCName.dispose();
                                        self.CustomerConsignee.nameSubscribeCCName = null;
                                    }
                                    self.CustomerConsignee.Name(line.Name());
                                    self.CustomerConsignee.nameSubscribeCCName = self.CustomerConsignee.Name.subscribe(function (newValue) {
                                        this.Name(newValue);
                                    }, line);

                                }

                                //电话
                                {
                                    if (self.CustomerConsignee.nameSubscribeCCTel) {
                                        self.CustomerConsignee.nameSubscribeCCTel.dispose();
                                        self.CustomerConsignee.nameSubscribeCCTel = null;
                                    }
                                    self.CustomerConsignee.Tel(line.Tel());
                                    self.CustomerConsignee.nameSubscribeCCTel = self.CustomerConsignee.Tel.subscribe(function (newValue) {
                                        this.Tel(newValue);
                                    }, line);
                                }

                                //地址
                                {
                                    if (self.CustomerConsignee.nameSubscribeCCAddress) {
                                        self.CustomerConsignee.nameSubscribeCCAddress.dispose();
                                        self.CustomerConsignee.nameSubscribeCCAddress = null;
                                    }
                                    self.CustomerConsignee.Address(line.Address());
                                    self.CustomerConsignee.nameSubscribeCCAddress = self.CustomerConsignee.Address.subscribe(function (newValue) {
                                        this.Address(newValue);
                                    }, line);
                                }

                                //Remarks值
                                {
                                    if (self.CustomerConsignee.nameSubscribeCCRemarks) {
                                        self.CustomerConsignee.nameSubscribeCCRemarks.dispose();
                                        self.CustomerConsignee.nameSubscribeCCRemarks = null;
                                    }
                                    self.CustomerConsignee.Remarks(line.Remarks());
                                    self.CustomerConsignee.nameSubscribeCCRemarks = self.CustomerConsignee.Remarks.subscribe(function (newValue) {
                                        this.Remarks(newValue);
                                    }, line);
                                }



                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }

                    //属性信息表格
                    {
                        //被删除行的集合
                        var PropertyDeleteDataList = [];

                        //添加行
                        self.PropertyNewLineEvent = function () {
                            try {
                                self.CustomerPropertyGridView.addRow({
                                    //CustCode: self.Customer.CustCode(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.Customer.CustomerProperties().concat(PropertyDeleteDataList)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.Customer.CustomerProperties().concat(PropertyDeleteDataList)),
                                    UIStatus: "New"
                                });
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //删除行
                        self.PropertyDeleteLineEvent = function () {
                            try {
                                var line = self.CustomerPropertyGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message("未选中任何行");
                                    return;
                                }
                                //新添加的行可以直接删除，不需要传到后台
                                if (line.UIStatus() !== "New") {
                                    line.UIStatus("Delete");
                                    PropertyDeleteDataList.push(line);
                                    self.Customer.UIStatus("Modify");
                                }
                                self.isSave(true);
                                self.CustomerPropertyGridView.deleteRow();
                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }


                    //附件信息表格
                    {
                        //被删除行的集合
                        var UploadDeleteDataList = [];

                        //添加行
                        self.UploadNewLineEvent = function () {
                            try {
                                self.CustomerUploadGridView.addRow({
                                    //CustCode: self.Customer.CustCode(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.Customer.CustomerUploads().concat(UploadDeleteDataList)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.Customer.CustomerUploads().concat(UploadDeleteDataList)),
                                    UIStatus: "New"
                                });
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //删除行
                        self.UploadDeleteLineEvent = function () {
                            try {
                                var line = self.CustomerUploadGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message("未选中任何行");
                                    return;
                                }
                                //新添加的行可以直接删除，不需要传到后台
                                if (line.UIStatus() !== "New") {
                                    line.UIStatus("Delete");
                                    UploadDeleteDataList.push(line);
                                    self.Customer.UIStatus("Modify");
                                }
                                self.isSave(true);
                                self.CustomerUploadGridView.deleteRow();
                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }



                }

                //获取一个新编码
                self.getNewCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/Customer/GetNewCode", null);
                        self.Customer.CustCode(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //打开联系人详情
                self.showContactDetail = function (value) {
                    try {
                        var line = self.ContactGridView.selectedRow;
                        console.log(value);
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "Contact",
                            BusinessObjectType: ContactViewModel,
                            html: "Views/Contact/Contact.html",
                            Models: self.ContactList,
                            baseObject: value,
                            callback: function () {
                                self.ContactGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);

                    } catch (e) {
                        app.message(e);
                    }
                }

                //查看企业公开的信息
                self.showCompanyOpenInfo = function () {
                    //var result = Common.Utilities.ajaxAsync("api/Customer/ShowCompanyOpenInfo", self.Customer.CustName());
                    //console.log(result);
                    //var url = "https://aiqicha.baidu.com/company_detail_" + result.data;
                    var url = "https://aiqicha.baidu.com/m/s?q=" + self.Customer.CustName() + "&t=0&VNK=d6b40bfa";
                    window.open(url, "_black");
                }

                //申请跟进
                self.GetCustomerEvent = function () {
                    self.Customer.OwnerId(app.user.userId());
                    self.Customer.Owner(app.user.userName());
                    self.Customer.AssignDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                    self.saveEvent();
                }

                //客户转移
                self.CustomerTransferOwnerEvent = function () {
                    var conds = [
                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                    ];

                    var args = {
                        url: "api/User/GetUsers",
                        isSingle: true,
                        title: "业务员",
                        searchField: "业务员",
                        primaryKey: "UserName",
                        init: {
                            fields: [
                                { name: "UserName", description: "业务员", width: 250 }

                            ]
                        },
                        model: function (entity) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.UserId = ko.observable(entity.UserId);
                            myself.UserName = ko.observable(entity.UserName);

                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                        selectedCallBack: function (selectedData) {
                            self.Customer.OwnerId(selectedData.UserId);
                            self.Customer.Owner(selectedData.UserName);
                            self.Customer.AssignDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                            self.saveEvent();
                        },
                        noSelectedValueCallBack: function () {

                        }
                    };

                    Common.ChooseFormList.show(app, args);

                }

                //企业更名
                self.CustomerNameChangeEvent = function () {
                    self.enableCustomerName(false);
                };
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

                /////////////所属行业/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectIndustryEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Industry/GetRecords",
                                isSingle: true,
                                title: "行业",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.IndustryCode(selectedData.Code);
                                    obj.IndustryName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.IndustryCode(null);
                                        obj.IndustryName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeIndustryEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.IndustryCode(null);
                                obj.IndustryName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Industry/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.IndustryCode(response.data[0].Code);
                                    obj.IndustryName(response.data[0].Name);
                                } else {
                                    self.selectIndustryEvent(obj, conditions);
                                }
                            } else {
                                obj.IndustryCode(null);
                                obj.IndustryName(null);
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

                /////////////客户来源/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectSourceEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Source/GetRecords",
                                isSingle: true,
                                title: "行业",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.SourceCode(selectedData.Code);
                                    obj.SourceName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SourceCode(null);
                                        obj.SourceName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeSourceEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SourceCode(null);
                                obj.SourceName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Source/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.SourceCode(response.data[0].Code);
                                    obj.SourceName(response.data[0].Name);
                                } else {
                                    self.selectSourceEvent(obj, conditions);
                                }
                            } else {
                                obj.SourceCode(null);
                                obj.SourceName(null);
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

                /////////////地区/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectAreaEvent = function (obj, conditions) {
                        try {


                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Area/GetRecords",
                                isSingle: true,
                                title: "地区",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.AreaCode(selectedData.Code);
                                    obj.AreaName(selectedData.Name);
                                    self.Customer.CountryCode(null);
                                    self.Customer.CountryName(null);
                                    self.Customer.ProvinceCode(null);
                                    self.Customer.ProvinceName(null);
                                    self.Customer.CityCode(null);
                                    self.Customer.CityName(null);
                                    self.Customer.CountyCode(null);
                                    self.Customer.CountyName(null);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.AreaCode(null);
                                        obj.AreaName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeAreaEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.AreaCode(null);
                                obj.AreaName(null);
                                obj.CountryCode(null);
                                obj.CountryName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Area/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.AreaCode(response.data[0].Code);
                                    obj.AreaName(response.data[0].Name);
                                } else {
                                    self.selectAreaEvent(obj, conditions);
                                }
                            } else {
                                obj.AreaCode(null);
                                obj.AreaName(null);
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

                /////////////国家Country/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCountryEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "AreaCode", Operation: "EQUAL", ConditionValue: self.Customer.AreaCode(), Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Country/GetRecords",
                                isSingle: true,
                                title: "国家",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.CountryCode(selectedData.Code);
                                    obj.CountryName(selectedData.Name);
                                    self.Customer.ProvinceCode(null);
                                    self.Customer.ProvinceName(null);
                                    self.Customer.CityCode(null);
                                    self.Customer.CityName(null);
                                    self.Customer.CountyCode(null);
                                    self.Customer.CountyName(null);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CountryCode(null);
                                        obj.CountryName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCountryEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CountryCode(null);
                                obj.CountryName(null);
                                obj.ProvinceCode(null);
                                obj.ProvinceName(null);

                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Country/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CountryCode(response.data[0].Code);
                                    obj.CountryName(response.data[0].Name);
                                } else {
                                    self.selectCountryEvent(obj, conditions);
                                }
                            } else {
                                obj.CountryCode(null);
                                obj.CountryName(null);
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

                /////////////省份Province/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectProvinceEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CountryCode", Operation: "EQUAL", ConditionValue: self.Customer.CountryCode(), Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Province/GetRecords",
                                isSingle: true,
                                title: "省份",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.ProvinceCode(selectedData.Code);
                                    obj.ProvinceName(selectedData.Name);
                                    self.Customer.CityCode(null);
                                    self.Customer.CityName(null);
                                    self.Customer.CountyCode(null);
                                    self.Customer.CountyName(null);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ProvinceCode(null);
                                        obj.ProvinceName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeProvinceEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ProvinceCode(null);
                                obj.ProvinceName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Province/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.ProvinceCode(response.data[0].Code);
                                    obj.ProvinceName(response.data[0].Name);
                                } else {
                                    self.selectProvinceEvent(obj, conditions);
                                }
                            } else {
                                obj.ProvinceCode(null);
                                obj.ProvinceName(null);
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

                /////////////城市City/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCityEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ProvinceCode", Operation: "EQUAL", ConditionValue: self.Customer.ProvinceCode(), Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/City/GetRecords",
                                isSingle: true,
                                title: "城市",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.CityCode(selectedData.Code);
                                    obj.CityName(selectedData.Name);
                                    self.Customer.CountyCode(null);
                                    self.Customer.CountyName(null);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CityCode(null);
                                        obj.CityName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCityEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CityCode(null);
                                obj.CityName(null);
                                self.Customer.CountyCode(null);
                                self.Customer.CountyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/City/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CityCode(response.data[0].Code);
                                    obj.CityName(response.data[0].Name);
                                } else {
                                    self.selectCityEvent(obj, conditions);
                                }
                            } else {
                                obj.CityCode(null);
                                obj.CityName(null);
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

                /////////////区县County/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCountyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CityCode", Operation: "EQUAL", ConditionValue: self.Customer.CityCode(), Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/County/GetRecords",
                                isSingle: true,
                                title: "区县",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.CountyCode(selectedData.Code);
                                    obj.CountyName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CountyCode(null);
                                        obj.CountyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCountyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CountyCode(null);
                                obj.CountyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/County/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CountyCode(response.data[0].Code);
                                    obj.CountyName(response.data[0].Name);
                                } else {
                                    self.selectCountyEvent(obj, conditions);
                                }
                            } else {
                                obj.CountyCode(null);
                                obj.CountyName(null);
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

                /////////////母公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCustomerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Customer/GetDetailRecord",
                                isSingle: true,
                                title: "母公司",
                                searchField: "名称",
                                primaryKey: "CustName",
                                init: {
                                    fields: [
                                        { name: "CustCode", description: "编码", width: 100 },
                                        { name: "CustName", description: "名称", width: 250 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CustCode = ko.observable(entity.CustCode);
                                    myself.CustName = ko.observable(entity.CustName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.GroupCode(selectedData.CustCode);
                                    obj.GroupName(selectedData.CustName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.GroupCode(null);
                                        obj.GroupName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCustomerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.GroupCode(null);
                                obj.GroupName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CustName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Customer/GetDetailRecord", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.GroupCode(response.data[0].CustCode);
                                    obj.GroupName(response.data[0].CustName);
                                } else {
                                    self.selectCustomerEvent(obj, conditions);
                                }
                            } else {
                                obj.GroupCode(null);
                                obj.GroupName(null);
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

                /////////////母公司地区/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectParentCountryEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Country/GetRecords",
                                isSingle: true,
                                title: "国家",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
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
                                    obj.GroupCountryCode(selectedData.Code);
                                    obj.GroupCountryName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.GroupCountryCode(null);
                                        obj.GroupCountryName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeParentCountryEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.GroupCountryCode(null);
                                obj.GroupCountryName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Country/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.GroupCountryCode(response.data[0].Code);
                                    obj.GroupCountryName(response.data[0].Name);
                                } else {
                                    self.selectParentCountryEvent(obj, conditions);
                                }
                            } else {
                                obj.GroupCountryCode(null);
                                obj.GroupCountryName(null);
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

                /////////////客服/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectEmployeeCustomerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "客服",
                                searchField: "客服",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserCode", description: "编码", width: 100 },
                                        { name: "UserName", description: "名称", width: 250 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.ServiceId(selectedData.UserId);
                                    obj.Service(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ServiceId(null);
                                        obj.Service(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeEmployeeCustomerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ServiceId(null);
                                obj.Service(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.ServiceId(response.data[0].UserId);
                                    obj.Service(response.data[0].UserName);
                                } else {
                                    self.selectEmployeeCustomerEvent(obj, conditions);
                                }
                            } else {
                                obj.ServiceId(null);
                                obj.Service(null);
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


                //表格 - 漏斗
                {
                    /////////////发票类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedPropertyEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                ];
                                if (conditions > 0) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Property/GetRecords",
                                    isSingle: true,
                                    title: "属性",
                                    searchField: "名称",
                                    primaryKey: "VatName",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "名称", width: 150 },

                                            { name: "Code", description: "代码", width: 60 },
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
                                        line.PropertyCode(selectedData.Code);
                                        line.PropertyName(selectedData.Name);

                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.PropertyCode(null);
                                            line.PropertyName(null);

                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //执行人的值改变时触发
                        self.changePropertyEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.PropertyCode(null);
                                    line.PropertyName(null);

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
                                        line.PropertyCode(response.data[0].Code);
                                        line.PropertyName(response.data[0].Name);

                                    } else {
                                        self.selectedPropertyEvent(line, conditions);
                                    }
                                } else {
                                    line.PropertyCode(null);
                                    line.PropertyName(null);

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

        };
        return CustomerViewModel;
    });