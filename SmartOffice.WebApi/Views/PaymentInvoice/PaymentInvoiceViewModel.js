require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PaymentInvoiceModel: "Views/Models/PaymentInvoiceModel"
    }
});
define(['Enumerator', 'PaymentInvoiceModel'],
    function (Enumerator, PaymentInvoiceModel) {
        var PaymentInvoiceViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PaymentInvoiceInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new PaymentInvoiceModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.PaymentInvoice = new myModel.PaymentInvoice({});

            //表格初始化
            self.PaymentInvoiceLineGridView = new MagicBox.GridView();
            self.PaymentInvoiceSourceGridView = new MagicBox.GridView();

            //合计计算
            self.sum = {
                //分摊明细金额
                AmountTotal: ko.observable(0),

                costAmountTotal: ko.observable(0),
                //不含税金额
                AmountBeforeVatTotal: ko.observable(0),
                //税额
                AmountVatTotal: ko.observable(0)
            }

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView1 初始化【来源单据明细】
                        self.PaymentInvoiceSourceGridView.initializer({
                            objectName: "PaymentInvoiceSourceGridView",
                            tableId: self.modelId + "-PaymentInvoiceSource-gridview",
                            isNavigator: false,
                            model: myModel.PaymentInvoiceSource,
                            models: self.PaymentInvoice.PaymentInvoiceSources,
                        });

                    }

                    //gridView 初始化
                    {
                        //gridView1 初始化【发票项目明细】
                        self.PaymentInvoiceLineGridView.initializer({
                            objectName: "PaymentInvoiceLineGridView",
                            tableId: self.modelId + "-PaymentInvoiceLine-gridview",
                            isNavigator: false,
                            model: myModel.PaymentInvoiceLine,
                            models: self.PaymentInvoice.PaymentInvoiceLines,
                        });

                    }


                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.PaymentInvoice, "", self.PaymentInvoice);

                                    flagData(true);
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
                        var State1 = self.PaymentInvoiceSourceGridView.loading();
                        var State2 = self.PaymentInvoiceLineGridView.loading();
                        if (flagData() === true && State1 === false && State2 === false) {
                            if ((self.PaymentInvoice.Canceled() === "Yes"//单据已取消
                                || self.PaymentInvoice.DocStatus() === "Close"//单据已关闭
                                || (self.PaymentInvoice.DocStatus() === "Open"
                                    && self.PaymentInvoice.Approve() === "Yes"
                                    && self.PaymentInvoice.ApproveStatus() !== 'Rejected')
                                || (self.PaymentInvoice.UIStatus() !== "New"
                                    && self.PaymentInvoice.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) && self.baseFrom() !== "approveNote"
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
                            self.sum.AmountTotal(0);
                            self.sum.AmountBeforeVatTotal(0);
                            self.sum.AmountVatTotal(0);
                            self.sum.costAmountTotal(0);

                            //发票项目明细
                            for (var i in self.PaymentInvoice.PaymentInvoiceLines()) {
                                var line = self.PaymentInvoice.PaymentInvoiceLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.AmountTotal((self.sum.AmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());

                                    self.sum.AmountBeforeVatTotal((self.sum.AmountBeforeVatTotal() + Common.Convert.ToDouble(line.AmountBeforeVat())).Digits2());
                                    self.sum.AmountVatTotal((self.sum.AmountVatTotal() + Common.Convert.ToDouble(line.AmountVat())).Digits2());

                                }
                            }
                            //发票项目明细
                            for (var i in self.PaymentInvoice.PaymentInvoiceSources()) {
                                var line1 = self.PaymentInvoice.PaymentInvoiceSources()[i];
                                if (line1.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line1.Amount())).Digits2());
                                }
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

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: options.Method,
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ]
                    }
                };
                Common.Utilities.ajax("api/PaymentInvoice/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.PaymentInvoice, response.data[0], self.PaymentInvoice);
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
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.PaymentInvoiceClose(args);
                        }
                    });
                }
                else {
                    app.PaymentInvoiceClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("PaymentInvoice"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
            };

            //事件处理
            {

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.PaymentInvoice.Canceled("Yes");
                                self.PaymentInvoice.UIStatus("Modify");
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
                            if (Common.Utilities.isEmpty(self.PaymentInvoice.isFirstMoney())) {
                                app.message("请选择开票类型");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PaymentInvoice.BPName())) {
                                app.message("请选择客户公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PaymentInvoice.BranchName())) {
                                app.message("请选择开票公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PaymentInvoice.InvoiceType())) {
                                app.message("请选择发票类型");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PaymentInvoice.InvoiceTitle())) {
                                app.message("请选择发票抬头");
                                return false;
                            }
                            if (self.PaymentInvoice.Amount() === 0 && self.PaymentInvoice.PaymentInvoiceInvoiceItems().length <= 0 && self.PaymentInvoice.isFirstMoney === 'Ticket') {
                                app.message("请添加发票项目");
                                return false;
                            }
                        }
                        //验证明细内容-发票项目明细
                        {
                            var isNull = false;
                            self.InvoiceAmount(0);
                            $.each(self.PaymentInvoice.PaymentInvoiceInvoiceItems(), function (index, data) {
                                console.log(data);
                                if (data.UIStatus() !== "Delete") {
                                    self.InvoiceAmount(self.InvoiceAmount() + data.Amount());
                                }
                                if (self.PaymentInvoice.isFirstMoney() === 'Ticket') {
                                    if (Common.Utilities.isEmpty(data.InvoiceItemName())) {
                                        app.message("发票项目,第" + (index + 1) + "行，请填写发票项目名称");
                                        isNull = true;
                                        return false;
                                    }
                                    if (Common.Utilities.isEmpty(data.Num())) {
                                        app.message("发票项目,第" + (index + 1) + "行，请填写数量");
                                        isNull = true;
                                        return false;
                                    }
                                    if (Common.Utilities.isEmpty(data.Amount())) {
                                        app.message("发票项目,第" + (index + 1) + "行，请填写金额");
                                        isNull = true;
                                        return false;
                                    }
                                }

                            });
                            if (isNull) {
                                return false;
                            }
                            if (self.PaymentInvoice.Amount() !== self.InvoiceAmount() && self.PaymentInvoice.isFirstMoney === 'Ticket') {
                                app.message("发票项目金额和开票金额不符，请检查");
                                return false;
                            }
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
                        self.PaymentInvoice.PaymentInvoiceLines().push(line);
                    });
                    DeleteDataList2.forEach(function (line) {
                        self.PaymentInvoice.PaymentInvoiceSources().push(line);
                    });

                    Common.Utilities.ajax("api/PaymentInvoice/Save", ko.toJSON(self.PaymentInvoice),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                dataloading(response.data.DocEntry);
                                if (options.Method === "Search") {
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    if (self.baseFrom() !== "approveNote") {
                                        options.Models.splice(0, 0, new myModel.PaymentInvoice(response.data));
                                    }
                                    if (options.callback) {
                                        options.callback(response.data.DocEntry);
                                    }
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

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.PaymentInvoice.Approve("Yes");
                        self.PaymentInvoice.ApproveStatus("Pending");
                        // self.PaymentInvoice.ApprovalCount(Common.Convert.ToInt(self.PaymentInvoice.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.PaymentInvoice, "", self.PaymentInvoice);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //gridview(发票明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.PaymentInvoiceLineGridView.addRow({
                                DocEntry: self.PaymentInvoice.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.PaymentInvoice.PaymentInvoiceLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.PaymentInvoice.PaymentInvoiceLines().concat(DeleteDataList)),
                                Count: 1,
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.PaymentInvoiceLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.PaymentInvoice.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PaymentInvoiceLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }
                //gridview(来源单据明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList2 = [];

                    //添加行
                    self.newSourceEvent = function () {
                        try {

                            var conds = [
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "OpenAmount", Operation: "GRATER_THAN", ConditionValue: "0", Relationship: "AND" },
                                //{ FieldName: "BPCode", Operation: "EQUAL", ConditionValue: self.Collection.BPCode(), Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/PaymentRequest/GetRecords",
                                isSingle: false,
                                title: "未开票的收款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "ObjectType", description: "单据类型", width: 100 },
                                        { name: "DocEntry", description: "收款单号", width: 100 },
                                        { name: "Amount", description: "收款金额", width: 100 },
                                        { name: "Remarks", description: "备注", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        self.PaymentInvoiceSourceGridView.addRow({
                                            DocEntry: self.PaymentInvoice.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.PaymentInvoice.PaymentInvoiceSources().concat(DeleteDataList2)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.PaymentInvoice.PaymentInvoiceSources().concat(DeleteDataList2)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            Amount: selectedData.Amount,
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
                            var line = self.PaymentInvoiceSourceGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.PaymentInvoice.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PaymentInvoiceSourceGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.PaymentInvoice.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/PaymentInvoice/GetRecords", self.PaymentInvoice.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复制
                self.copyEvent = function () {
                    try {
                        self.PaymentInvoice.UIStatus("New");
                        self.PaymentInvoice.DocEntry(Common.Utilities.GetMaxDocEntry("PaymentInvoice"));
                        self.PaymentInvoice.CreatorId(app.user.userId());
                        self.PaymentInvoice.Creator(app.user.userName());
                        self.PaymentInvoice.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));


                        self.PaymentInvoice.Canceled("No");
                        self.PaymentInvoice.DocStatus("Open");
                        self.PaymentInvoice.Approve(null);
                        self.PaymentInvoice.ApproveStatus(null);
                        self.PaymentInvoice.ApprovalCount(null);

                        for (var i = 0; i < self.PaymentInvoice.PaymentInvoiceLines().length; i++) {
                            var line = self.PaymentInvoice.PaymentInvoiceLines()[i];
                            line.UIStatus("New");
                        }
                        for (var j = 0; j < self.PaymentInvoice.PaymentInvoiceSources().length; j++) {
                            var line1 = self.PaymentInvoice.PaymentInvoiceSources()[j];
                            line1.UIStatus("New");
                        }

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
                                    obj.BranchId(selectedData.ACCode);
                                    obj.BranchName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.BranchId(null);
                                        obj.BranchName(null);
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
                                obj.BranchId(null);
                                obj.BranchName(null);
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
                                    obj.BranchId(response.data[0].ACCode);
                                    obj.BranchName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.BranchId(null);
                                obj.BranchName(null);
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

                /////////////供应商/////////////////////////////////////////////////////////
                {
                    //供应商
                    self.selectBusinessPartnerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "供应商",
                                searchField: "公司名称",
                                primaryKey: "BPName",
                                init: {
                                    fields: [
                                        { name: "BPName", description: "公司名称", width: 250 },
                                        { name: "BPCode", description: "公司编码", width: 80 }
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
                    self.changeBusinessPartnerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.BPCode(null);
                                obj.BPName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BPCode(response.data[0].BPCode);
                                    obj.BPName(response.data[0].BPName);

                                } else {
                                    self.selectBusinessPartnerEvent(obj, conditions);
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
                    }
                }


                //表格 - 漏斗
                {

                    /////////////来源单据类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedBaseTypeEvent = function (line, conditions) {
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
                                        if (!Common.Utilities.isEmpty(line.Amount())) {
                                            line.AmountVat(Common.Convert.ToDouble(line.Amount() - line.Amount() / (1 + line.VatRate())).Digits2());
                                            line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() / (1 + line.VatRate())).Digits2());
                                        }
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.VatCode(null);
                                            line.VatName(null);
                                            line.VatRate(null);
                                            line.AmountVat(null);
                                            line.AmountBeforeVat(null);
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
                                    line.AmountVat(null);
                                    line.AmountBeforeVat(null);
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
                                        if (!Common.Utilities.isEmpty(line.Amount())) {
                                            line.AmountVat(Common.Convert.ToDouble(line.Amount() * line.VatRate()).Digits2());
                                            line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() * (1 - line.VatRate())).Digits2());
                                        }
                                    } else {
                                        self.selectedVatEvent(line, conditions);
                                    }
                                } else {
                                    line.VatCode(null);
                                    line.VatName(null);
                                    line.VatRate(null);
                                    line.AmountVat(null);
                                    line.AmountBeforeVat(null);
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
        return PaymentInvoiceViewModel;
    });