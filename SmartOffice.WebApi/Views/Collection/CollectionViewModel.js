require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CollectionModel: "Views/Models/CollectionModel",
        WriteOffForCollectionModel: "Views/Models/WriteOffForCollectionModel",
        JournalEntryViewViewModel: "Views/JournalEntry/JournalEntryViewViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    },
});
define(['Enumerator', 'CollectionModel', 'WriteOffForCollectionModel', 'JournalEntryViewViewModel','FI_JournalEntry_ViewViewModel'],
    function (Enumerator, CollectionModel, WriteOffForCollectionModel, JournalEntryViewViewModel, FI_JournalEntry_ViewViewModel) {
        var CollectionViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "CollectionInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new CollectionModel();

            //列表1【收款开票明细】
            self.CollectionSourceGridView = new MagicBox.GridView();
           
            //业务冲销明细Model
            var myDetailModel = new WriteOffForCollectionModel();
           
            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Collection = new myModel.Collection({});

            self.InvoiceAmount = ko.observable(0);

            //合计计算
            self.sum = {
                amountTotal: ko.observable(0),
                //金额
                amount: ko.observable(0),
            }

           
            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化【收款开票单据明细】
                        self.CollectionSourceGridView.initializer({
                            objectName: "CollectionSource",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.CollectionSource,
                            models: self.Collection.CollectionSources,
                        });

                    }
                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Collection, "", self.Collection);

                                    flagData(true);
                                }
                                break;
                            case "Base"://关联的单据打开
                                {
                                    DocEntry = options.baseObject.BaseEntry();
                                    dataloading(DocEntry);
                                }
                                break;
                            default:// case "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }
                    }
                 
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.CollectionSourceGridView.loading();
                        if (flagData() === true && State === false) {
                            if (self.Collection.Canceled() === "Yes"//单据已取消
                                || self.Collection.DocStatus() === "Close"//单据已关闭
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    {
                        //总计金额
                        ko.computed(function () {

                            self.sum.amountTotal(0);

                            //来源单据明细
                            for (var i in self.Collection.CollectionSources()) {
                                var line = self.Collection.CollectionSources()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                         
                            //记录状态
                            var uiStatus = self.Collection.UIStatus();
                            var status = self.Collection.Status();

                            //回写状态
                            self.Collection.UIStatus(uiStatus);
                            self.Collection.Status(status);

                        });
                    }

                /*-------------------------------------------------------------*/
                    //TODO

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
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ]
                    },

                };
                Common.Utilities.ajax("api/Collection/GetCollectionList", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Collection, response.data[0], self.Collection);                      
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.CollectionClose(args);
                        }
                    });
                }
                else {
                    app.CollectionClose(args);
                }
            };

            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    switch (value.ObjectType()) {
                        case "报销单":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Reimbursement",
                                BusinessObjectType: requirejs("ReimbursementViewModel"),
                                html: "Views/Reimbursement/Reimbursement.html",
                                baseObject: value
                            };
                            break;

                        default:
                    }
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.Closed("No");
                bindUIModel.DocStatus("Open");
                //bindUIModel.Approve("Yes");
                //bindUIModel.ApproveStatus("Approved");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Collection"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.PayDate((new Date()).format("yyyy-MM-dd"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
              
            };

            //事件处理
            {
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Collection, "", self.Collection);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Collection.Canceled("Yes");
                                self.Collection.FinalState("Finish");
                                self.Collection.UpdatorId(app.user.userId());
                                self.Collection.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Collection.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //完结事件(完结处理)
                self.finalEvent = function () {
                    try {
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {
                                //完结前验证
                                if (Common.Utilities.isEmpty(self.Collection.VoucherNo()) && self.Collection.Amount() > 0 && self.Collection.CollectionType() !== 'NoNeedPay') {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.PayDate())) {
                                    self.Collection.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (self.Collection.Amount() > 0 && self.Collection.CollectionType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.Collection.BankName())) {
                                        app.message("请选择受理银行！");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.Collection.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.CostTypeCode())) {
                                    app.message("请选择费用类型");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.InvCompanyId())) {
                                    app.message("请选择所属分公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.InvOrganizationCode())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }
                                //验证明细内容-来源单据明细
                                {
                                    self.InvoiceAmount(0);
                                    var isNull1 = false;
                                    $.each(self.Collection.CollectionSources(), function (index, data) {
                                        if (data.UIStatus() !== "Delete") {
                                            self.InvoiceAmount(self.InvoiceAmount() + data.Amount());
                                        }
                                    });
                                     //收款开票模块还没有正式开始使用，所以先注释掉
                                    //if (parseInt(self.Collection.Amount()) !== parseInt(self.InvoiceAmount()) && self.Collection.Invoice() === 'Yes') {
                                    //    app.message("收款金额和开票金额不符，请检查");
                                    //    return false;
                                    //}
                                }
                                //验证明细内容 - 冲预付款
                                console.log(self.Collection.Amount());
                                console.log(self.sum.writeOffPrepaymentTotal());
                                if (self.Collection.Amount() - self.sum.writeOffPrepaymentTotal() !== 0 && self.Collection.BaseEntry === "-999") {
                                    app.message("预付款总额与收款金额不符");
                                    return false;
                                }

                                //if (self.Collection.Amount() > 0 && self.Collection.CollectionType() === 'NoNeedPay') {
                                //    app.message("需要支付的金额不为零，不能选择无需支付");
                                //    self.Collection.CollectionType("");
                                //    return false;
                                //}
                                app.loading(true);
                                self.Collection.Canceled("No");
                                self.Collection.Closed("Yes");
                                self.Collection.DocStatus("Close");
                                self.Collection.UpdatorId(app.user.userId());
                                self.Collection.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Collection.FinalState("Finish");
                                if (self.Collection.UIStatus() !== 'New') {
                                    self.Collection.UIStatus("Modify");
                                }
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
                        //保存前验证
                        {


                            if (Common.Utilities.isEmpty(self.Collection.PayType())) {
                                app.message("请选择支付方式");
                                return false;
                            }                        
                            if (Common.Utilities.isEmpty(self.Collection.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Collection.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }
                             //收款开票模块还没有正式开始使用，所以先注释掉
                            //if (self.Collection.Invoice() === 'Yes') {
                            //    //发票明细
                            //    var InvoiceAmount = ko.observable(0);
                            //    for (var i in self.Collection.CollectionSources()) {
                            //        var line = self.Collection.CollectionSources()[i];
                            //        if (line.UIStatus() !== "Delete") {
                            //            InvoiceAmount += line.Amount;
                            //        }
                            //    }
                            //    if (parseInt(self.Collection.Amount()) !== parseInt(self.InvoiceAmount())) {
                            //        app.message("收款金额和开票金额不符，请检查");
                            //        return false;
                            //    }
                            //}
                        }
                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.Collection.CollectionSources().push(line);
                    });

                    Common.Utilities.ajax("api/Collection/Save", ko.toJSON(self.Collection),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                console.log("保存");
                                dataloading(response.data.DocEntry);
                                if (options.Method === "Search") {
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.Collection(response.data));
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

                }

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Collection.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Collection.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开详情
                self.openPayment = function () {
                    try {
                        //ToDo
                        app.loading(true);
                        var args = {};
                        self.Payment = new myModel.Collection({});
                        self.Payment.DocEntry(self.Collection.BaseEntry());
                        switch (self.Collection.BaseType()) {
                            case "Payment":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Payment",
                                    BusinessObjectType: requirejs("PaymentViewModel"),
                                    html: "Views/Payment/Payment.html",
                                    baseObject: self.Payment
                                };
                                break;
                            default:
                        }
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开订单详情模块---预付款
                self.showPepre = function (value) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Base",
                            BusinessObjectName: "PePrePayment",
                            BusinessObjectType: requirejs('PePrePaymentViewModel'),
                            html: "Views/PePrePayment/PePrePayment.html",
                            Models: self.PePrePaymentist,
                            baseObject: value,
                            BaseForm: 'PePrePayment',
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //gridview(收款开票单据)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newSourceEvent = function () {
                        try {
                            var self = this;
                            var conds = [
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "OpenAmount", Operation: "GRATER_THAN", ConditionValue: "0", Relationship: "AND" },
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: self.Collection.BPCode(), Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/ReceiptInvoice/GetRecords",
                                isSingle: false,
                                title: "收款开票单据",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "ObjectType", description: "单据类型", width: 100 },
                                        { name: "DocEntry", description: "开票单号", width: 100 },
                                        { name: "Amount", description: "开票金额", width: 100 },
                                        { name: "OpenAmount", description: "未清金额", width: 100 },
                                        { name: "Remarks", description: "备注", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        self.CollectionSourceGridView.addRow({
                                            DocEntry: self.Collection.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Collection.CollectionSources().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Collection.CollectionSources().concat(DeleteDataList)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            Amount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Remarks: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false);
                                    });
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.InvCompanyId(null);
                                    //    line.InvCompanyName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);

                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //删除行
                    self.deleteSourceEvent = function () {
                        try {
                            var line = self.CollectionSourceGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Collection.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.CollectionSourceGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(发票信息)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {

                            if (Common.Utilities.isEmpty(self.Collection.BPCode())) {
                                app.message("请选择客户，再选择合同信息");
                                return;
                            }

                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: self.Collection.BPCode(), Relationship: "AND" },
                                { FieldName: "OpenAmount", Operation: "GRATER_THAN", ConditionValue: 0, Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/ReceiptInvoice/GetRecords",
                                isSingle: true,
                                title: "收款发票 清单",
                                searchField: "名称",
                                primaryKey: "ReimbursementTypeName",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "单据号", width: 70 },
                                        { name: "Amount", description: "发票金额", width: 70 },
                                        { name: "OpenAmount", description: "未清金额", width: 70 },
                                        { name: "PayDate", description: "发票日期", width: 70 },
                                        { name: "InvoiceType", description: "发票类型", width: 140 },
                                        { name: "InvoiceTitle", description: "发票抬头", width: 140 },
                                        { name: "BranchName", description: "开票公司", width: 140 },
                                        { name: "Remarks", description: "发票备注", width: 140 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.ObjType = ko.observable(entity.ObjectType);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.PayDate = ko.observable(entity.PayDate);
                                    myself.InvoiceType = ko.observable(entity.InvoiceType);
                                    myself.InvoiceTitle = ko.observable(entity.InvoiceTitle);
                                    myself.BranchId = ko.observable(entity.BranchId);
                                    myself.BranchName = ko.observable(entity.BranchName);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.CollectionSourceGridView.addRow({
                                        DocEntry: self.Collection.DocEntry(),
                                        LineNum: Common.Utilities.GetNextLineNum(self.Collection.CollectionSources().concat(DeleteDataList)),
                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.Collection.CollectionSources().concat(DeleteDataList)),
                                        BaseType: selectedData.ObjType,
                                        BaseEntry: selectedData.DocEntry,
                                        InvoiceDate: selectedData.PayDate,
                                        Amount: selectedData.OpenAmount,
                                        InvCompanyId: selectedData.BranchId,
                                        InvCompanyName: selectedData.BranchName,
                                        InvoiceType: selectedData.InvoiceType,
                                        InvoiceTitle: selectedData.InvoiceTitle,
                                        InvoiceRemarks: selectedData.Remarks,
                                        UIStatus: "New"
                                    });
                                }
                            };
                            Common.ChooseFormList.show(app, args);

                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.CollectionSourceGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Collection.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.CollectionSourceGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //银行水单上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.Collection.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.OtherCash = ko.observable(false);
                self.CollectionTypeChangeEvent = function (value) {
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


                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.Collection.IsJE() === 'Yes') {
                            var args = {
                                modelForm: true,
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "FI_JournalEntry_View",
                                BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                Models: null,
                                baseOrder: self.Collection,
                                baseTemplate: null,
                                callback: function (value) {
                                    dataloading(value);
                                }
                            };
                            Common.Utilities.show(args);
                            return;
                        }
                        var conds = [
                            { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Collection', Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" },//记账公司
                        ];
                        var args = {
                            url: "api/V_FI_FinModel/GetRecords",
                            isSingle: true,
                            title: "分录配置",
                            searchField: "模板名称",
                            primaryKey: "TempName",
                            init: {
                                fields: [
                                    { name: "DocEntry", description: "模板编号", width: 100 },
                                    { name: "TempName", description: "模板名称", width: 250 },
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.DocEntry = ko.observable(entity.DocEntry);
                                myself.TempName = ko.observable(entity.TempName);
                                myself.PostingByName = ko.observable(entity.PostingByName);
                                myself.AbstractView = ko.observable(entity.AbstractView);
                                myself.ActName = ko.observable(entity.ActName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds,
                            },
                            selectedCallBack: function (selectedData) {
                                app.loading(true);
                                var args = {
                                    modelForm: true,
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "FI_JournalEntry_View",
                                    BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                    html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                    Models: null,
                                    baseOrder: self.Collection,
                                    baseTemplate: selectedData,
                                    callback: function (value) {
                                        dataloading(value);
                                    }
                                };
                                Common.Utilities.show(args);
                            },
                            noSelectedValueCallBack: function () {
                                //line.VendorView(null);
                                //line.VendorFrom(null);
                                //line.Vendor(null);
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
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

                /////////////所属部门/////////////////////////////////////////////////////////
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
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.InvOrganizationCode(response.data[0].Code);
                                obj.InvOrganizationName(response.data[0].Name);
                                app.loading(false);
                            } else {
                                self.selectDepartmentEvent(obj, conditions);
                            }
                        } else {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                }

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/CostType/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "费用编码", width: 80 },
                                        { name: "Name", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CostTypeCode(selectedData.Code);
                                    obj.CostTypeName(selectedData.Name);
                                    obj.CostTypeType(selectedData.Type);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.CostTypeType(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCostTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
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
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CostTypeCode(response.data[0].Code);
                                    obj.CostTypeName(response.data[0].Name);
                                    obj.CostTypeType(response.data[0].Type);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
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

                /////////////客户/////////////////////////////////////////////////////////
                {
                    //合作伙伴
                    self.selectCustomerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsContract", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Customer/GetRecords_NoAu",
                                isSingle: true,
                                title: "客户列表",
                                searchField: "客户名称",
                                primaryKey: "CustName",
                                init: {
                                    fields: [
                                        { name: "CustName", description: "客户名称", width: 250 },
                                        { name: "CustCode", description: "客户编码", width: 80 }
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

                                    obj.BPCode(selectedData.CustCode);
                                    obj.BPName(selectedData.CustName);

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
                    self.changeCustomerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {

                                obj.BPCode(null);
                                obj.BPName(null);

                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsContract", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Customer/GetRecords_NoAu", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {

                                    obj.BPCode(response.data[0].CustCode);
                                    obj.BPName(response.data[0].CustName);

                                } else {
                                    self.selectCustomerEvent(obj, conditions);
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

                /////////////合同/////////////////////////////////////////////////////////
                {
                    //合同
                    self.selectContractNameEvent = function (obj, conditions) {
                        try {
                            if (Common.Utilities.isEmpty(obj.BPCode())) {
                                app.message("请选择客户，再选择合同信息");
                                return;
                            }
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "ContractStatus", Operation: "EQUAL", ConditionValue: "R", Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Customer", Relationship: "AND" },
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Contract/GetRecords_NoAuth",
                                isSingle: true,
                                title: "合同 清单",
                                searchField: "合同名称",
                                primaryKey: "ContractName",
                                init: {
                                    fields: [
                                        { name: "ContractCode", description: "合同编码", width: 80 },
                                        { name: "ContractName", description: "合同名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.ContractCode = ko.observable(entity.ContractCode);
                                    myself.ContractName = ko.observable(entity.ContractName);
                                    myself.ContractTerm = ko.observable(entity.ContractTerm);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.ContractEntry(selectedData.DocEntry);
                                    obj.ContractCode(selectedData.ContractCode);
                                    obj.ContractName(selectedData.ContractName);
                                    obj.ContractTerm(selectedData.ContractTerm);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ContractEntry(null);
                                        obj.ContractCode(null);
                                        obj.ContractName(null);
                                        obj.ContractTerm(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeContractNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ContractEntry(null);
                                obj.ContractCode(null);
                                obj.ContractName(null);
                                obj.ContractTerm(null);
                                return;
                            }

                            if (Common.Utilities.isEmpty(obj.BPCode())) {
                                app.message("请选择客户，再选择合同信息");
                                return;
                            }
                            app.loading(true);
                            var conditions = [

                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "ContractStatus", Operation: "EQUAL", ConditionValue: "R", Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Customer", Relationship: "AND" },
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Contract/GetRecords_NoAuth", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.ContractEntry(response.data[0].DocEntry);
                                    obj.ContractCode(response.data[0].ContractCode);
                                    obj.ContractName(response.data[0].ContractName);
                                    obj.ContractTerm(response.data[0].ContractTerm);
                                } else {
                                    self.selectContractNameEvent(obj, conditions);
                                }
                            } else {
                                obj.ContractEntry(null);
                                obj.ContractCode(null);
                                obj.ContractName(null);
                                obj.ContractTerm(null);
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
                /////////////账户信息/////////////////////////////////////////////////////////
                {
                    //账户信息
                    self.selectAccountEvent = function (obj, conditions) {
                        try {
                            var args = {};
                            if (obj.CustType() === 'BranchOffice') {
                                var conds = [
                                    { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                args = {
                                    url: "api/BusinessPartner/GetBusinessPartnerAccounts",
                                    isSingle: true,
                                    title: "业务伙伴账户信息",
                                    searchField: "开户名",
                                    primaryKey: "AccountName",
                                    init: {
                                        fields: [
                                            { name: "Bank", description: "开户银行", width: 120 },
                                            { name: "AccountName", description: "开户名", width: 160 },
                                            { name: "AccountCode", description: "账号", width: 120 },
                                            { name: "Currency", description: "币种", width: 50 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Bank = ko.observable(entity.Bank);
                                        myself.AccountName = ko.observable(entity.AccountName);
                                        myself.AccountCode = ko.observable(entity.AccountCode);
                                        myself.Currency = ko.observable(entity.Currency);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        obj.Bank(selectedData.Bank);
                                        obj.AccountName(selectedData.AccountName);
                                        obj.AccountCode(selectedData.AccountCode);
                                        obj.Currency(selectedData.Currency);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }
                                };
                            } else if (obj.CustType() === 'OtherOffice') {
                                var conds1 = [
                                    { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds1 = conditions;
                                }
                                args = {
                                    url: "api/Customer/GetCustomerAccounts",
                                    isSingle: true,
                                    title: "发票抬头",
                                    searchField: "发票抬头",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "发票抬头", width: 120 },
                                            { name: "Bank", description: "开户行", width: 120 },
                                            { name: "Account", description: "银行账号", width: 180 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Name = ko.observable(entity.Name);
                                        myself.Bank = ko.observable(entity.Bank);
                                        myself.Account = ko.observable(entity.Account);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds1
                                    },
                                    selectedCallBack: function (selectedData) {
                                        obj.Bank(selectedData.Bank);
                                        obj.AccountName(selectedData.Name);
                                        obj.AccountCode(selectedData.Account);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }
                                };
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeAccountEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.Bank(null);
                                obj.AccountName(null);
                                obj.AccountCode(null);
                                obj.Currency(null);
                                return;
                            }
                            app.loading(true);
                            if (obj.CustType() === 'BranchOffice') {
                                var conditions = [
                                    { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                    { FieldName: "AccountName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetBusinessPartnerAccounts", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        obj.Bank(response.data[0].Bank);
                                        obj.AccountName(response.data[0].AccountName);
                                        obj.AccountCode(response.data[0].AccountCode);
                                        obj.Currency(response.data[0].Currency);
                                    } else {
                                        self.selectAccountEvent(obj, conditions);
                                    }
                                } else {
                                    obj.Bank(null);
                                    obj.AccountName(null);
                                    obj.AccountCode(null);
                                    obj.Currency(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            } else if (obj.CustType() === 'OtherOffice') {
                                var conditionso = [
                                    { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                ];
                                //获取执行人
                                var criteriao = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditionso,
                                    },
                                };
                                var responseo = Common.Utilities.ajaxAsync("api/Customer/GetCustomerAccounts", criteriao);
                                if (responseo.RecordCount >= 1) {
                                    if (responseo.RecordCount === 1) {
                                        obj.Bank(res.data[0].Bank);
                                        obj.AccountName(res.data[0].Name);
                                        obj.AccountCode(res.data[0].Account);
                                    } else {
                                        self.selectAccountEvent(obj, conditions);
                                    }
                                } else {
                                    obj.Bank(null);
                                    obj.AccountName(null);
                                    obj.AccountCode(null);
                                    obj.Currency(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            }

                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions) {
                        try {

                            if (Common.Utilities.isEmpty(self.Collection.CollectionType())) {
                                app.message("请选择付款的方式");
                                return;
                            }

                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];

                            if (self.Collection.CollectionType() === "Company") {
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
                                searchField: "简码",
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
                                    self.Collection.BankCode(selectedData.Code);
                                    self.Collection.BankName(selectedData.BankName);
                                    self.Collection.BankAccount(selectedData.Account);
                                    self.Collection.CommiessionCurrency(selectedData.Currency);
                                    self.Collection.VoucherNo(selectedData.VoucherRoleI);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Collection.BankCode(null);
                                        self.Collection.BankName(null);
                                        self.Collection.BankAccount(null);
                                        self.Collection.CommiessionCurrency(null);
                                        self.Collection.VoucherNo(null);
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

                            if (Common.Utilities.isEmpty(self.Collection.CollectionType())) {
                                self.Collection.BankName(null);
                                app.message("请选择付款的方式");
                                return;
                            }

                            if (Common.Utilities.isEmpty(value)) {
                                self.Collection.BankCode(null);
                                self.Collection.BankName(null);
                                self.Collection.BankAccount(null);
                                self.Collection.CommiessionCurrency(null);
                                self.Collection.VoucherNo(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" },//记账公司
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.Collection.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.Collection.CollectionType() === "Company") {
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
                                    self.Collection.BankCode(response.data[0].Code);
                                    self.Collection.BankName(response.data[0].BankName);
                                    self.Collection.BankAccount(response.data[0].Account);
                                    self.Collection.CommiessionCurrency(response.data[0].Currency);
                                    self.Collection.VoucherNo(response.data[0].VoucherRoleO);
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Collection.BankCode(null);
                                self.Collection.BankName(null);
                                self.Collection.BankAccount(null);
                                self.Collection.CommiessionCurrency(null);
                                self.Collection.VoucherNo(null);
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

                //表格 - 漏斗
                {

                    /////////////发票类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedVatEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                ];
                                if (conditions > 0) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Vat/GetRecords",
                                    isSingle: true,
                                    title: "发票类型",
                                    searchField: "名称",
                                    primaryKey: "VatName",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "名称", width: 150 },
                                            { name: "Rate", description: "税率", width: 80 },
                                            { name: "Code", description: "代码", width: 60 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Code = ko.observable(entity.Code);
                                        myself.Name = ko.observable(entity.Name);
                                        myself.Rate = ko.observable(entity.Rate);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.VatCode(selectedData.Code);
                                        line.VatName(selectedData.Name);
                                        line.VatRate(selectedData.Rate);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.VatCode(null);
                                            line.VatName(null);
                                            line.VatRate(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };
                        //执行人的值改变时触发
                        self.changeVatEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.VatCode(null);
                                    line.VatName(null);
                                    line.VatRate(null);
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
                                        line.VatCode(response.data[0].Code);
                                        line.VatName(response.data[0].Name);
                                        line.VatRate(response.data[0].Rate);
                                    } else {
                                        self.selectedVatEvent(line, conditions);
                                    }
                                } else {
                                    line.VatCode(null);
                                    line.VatName(null);
                                    line.VatRate(null);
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
        return CollectionViewModel;
    });