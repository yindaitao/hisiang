require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PePrePaymentRequestModel: "Views/Models/PePrePaymentRequestModel"
    }
});
define(['Enumerator', 'PePrePaymentRequestModel'],
    function (Enumerator, PePrePaymentRequestModel) {
        var PePrePaymentRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PePrePaymentRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new PePrePaymentRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.PePrePaymentRequest = new myModel.PePrePaymentRequest({});


            //列表5【冲应付明细】
            self.PePrePaymentRequestLineGridView5 = new MagicBox.GridView();


            //应付款余额
            self.accountsPayableBalance = ko.observable(0);


            //合计计算
            self.sum = {
                
                //费用明细金额
                costAmountTotal: ko.observable(0),
                //不含税金额
                AmountBeforeVatTotal: ko.observable(0),
                //税额
                AmountVatTotal: ko.observable(0),
                //费用明细单据张数
                costQtyTotal: ko.observable(0),

                //冲应付明细---应付款
                writeOffAccountsPayable: ko.observable(0),
                writeOffAccountsPayableTotal: ko.observable(0)
            };

            var flagData = ko.observable(false);
            var accountsPayableBalanceflagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/


                    //gridView5 初始化【冲应付明细】
                    self.PePrePaymentRequestLineGridView5.initializer({
                        objectName: "PePrePaymentRequestLineGridView5",
                        tableId: self.modelId + "-gridview5",
                        isNavigator: false,
                        model: myModel.PePrePaymentRequestAccountsPayableLine,
                        models: self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines,
                    });

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.PePrePaymentRequest, "", self.PePrePaymentRequest);
                                    OpenAccountsPayable(self.BusinessTravelRequest.CreatorId());
                                    accountsPayableBalanceflagData(true);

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
                        var State5 = self.PePrePaymentRequestLineGridView5.loading();

                        if (flagData() === true && State5 === false) {
                            if ((self.PePrePaymentRequest.Canceled() === "Yes"//单据已取消
                                || self.PePrePaymentRequest.DocStatus() === "Close"//单据已关闭
                                //|| self.PePrePaymentRequest.FinalState() === 'Finish'//单据审批完成
                                || (self.PePrePaymentRequest.DocStatus() === "Open"
                                    && self.PePrePaymentRequest.Approve() === "Yes"
                                    && self.PePrePaymentRequest.ApproveStatus() !== 'Rejected')
                                || (self.PePrePaymentRequest.UIStatus() !== "New"
                                    && self.PePrePaymentRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            }
                            //只要单据完结，都不可以修改
                            else if (self.PePrePaymentRequest.FinalState() === 'Finish') {
                                self.OrderDisable(true);
                            }
                            else {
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
                            self.sum.writeOffAccountsPayable(0);
                            self.sum.writeOffAccountsPayableTotal(0);

                            //冲应付明细
                            for (var i in self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines()) {
                                var line = self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffAccountsPayable((self.sum.writeOffAccountsPayable() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAccountsPayableTotal((self.sum.writeOffAccountsPayableTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //记录状态
                            var uiStatus = self.PePrePaymentRequest.UIStatus();
                            var status = self.PePrePaymentRequest.Status();

                            //回写状态
                            self.PePrePaymentRequest.UIStatus(uiStatus);
                            self.PePrePaymentRequest.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };


            var OpenAccountsPayable = function (val) {
                var Creator = val.toString();
                //获取余额
                Common.Utilities.ajax("api/AccountsPayable/GetAccountsPayableBalance", Creator, function (response) {
                    self.accountsPayableBalance(response.data);
                    accountsPayableBalanceflagData(true);
                }, function (error) {
                    app.message(error);
                });
            }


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
                Common.Utilities.ajax("api/PePrePaymentRequest/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        OpenAccountsPayable(response.data[0].CreatorId);
                        Common.Utilities.InitNewObject(myModel.PePrePaymentRequest, response.data[0], self.PePrePaymentRequest);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.PePrePaymentRequestClose(args);
                        }
                    });
                }
                else {
                    app.PePrePaymentRequestClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("PePrePaymentRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());

            };

            //事件处理
            {

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.PePrePaymentRequest.Canceled("Yes");
                                self.PePrePaymentRequest.UIStatus("Modify");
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
                        var isNull = false;
                        app.loading(true);
                        //保存前验证
                        {
                            
                            //与用友同步的
                            //if (Common.Utilities.isEmpty(self.PePrePaymentRequest.PaymentCode())) {
                            //    app.message("请选择支付方式");
                            //    return false;
                            //}
                            if (Common.Utilities.isEmpty(self.PePrePaymentRequest.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PePrePaymentRequest.Amount())) {
                                app.message("请填写金额");
                                return false;
                            }

                            if (Common.Utilities.isEmpty(self.PePrePaymentRequest.InvCompanyId())) {
                                app.message("请选择记账公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PePrePaymentRequest.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }
                            if (self.PePrePaymentRequest.Amount() > 0 && Common.Utilities.isEmpty(self.PePrePaymentRequest.PayType())) {
                                app.message("请选择支付方式");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PePrePaymentRequest.BPCode())) {
                                app.message("请选择收款公司");
                                return false;
                            }

                            if (self.PePrePaymentRequest.IsRepaymentAccountsPayable() === "Yes") {
                                if (self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines().length <= 0) {
                                    app.message("请添加冲应付款明细");
                                    return false;
                                }
                            }
                        }
                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };


                //执行保存
                self.DoSave = function () {


                    DeleteDataList5.forEach(function (line) {
                        self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines().push(line);
                    });


                    var saveUrl = "";
                    if (self.baseFrom() === "approveNote") {
                        saveUrl = "api/PePrePaymentRequest/ApproveingSave";
                    } else {
                        saveUrl = "api/PePrePaymentRequest/Save";
                    }
                    Common.Utilities.ajax(saveUrl, ko.toJSON(self.PePrePaymentRequest),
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
                                    if (self.baseFrom() !== "approveNote") {
                                        options.Models.splice(0, 0, new myModel.PePrePaymentRequest(response.data));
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

                };

                //保存发票信息
                self.InvoiceUploaderEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.PePrePaymentRequest.InvoiceNo()) === false) {
                            self.PePrePaymentRequest.IsWaitInvoice('No');

                            Common.Utilities.ajax("api/PePrePaymentRequest/SaveInvoice", ko.toJSON(self.PePrePaymentRequest),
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
                                            options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                            self.isSave(false);
                                        }
                                        toastr.success('保存成功!');
                                        DeleteDataList5 = [];
                                        app.loading(false);
                                    }
                                    else {
                                        app.message(response.data);
                                    }
                                },
                                //执行错误
                                function (e) {
                                    self.PePrePaymentRequest.IsWaitInvoice('Yes');
                                    app.message(e);
                                }
                            );
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.PePrePaymentRequest.Approve("Yes");
                        self.PePrePaymentRequest.ApproveStatus("Pending");
                        self.PePrePaymentRequest.ApprovalCount(Common.Convert.ToInt(self.PePrePaymentRequest.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.PePrePaymentRequest, "", self.PePrePaymentRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview(费用明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList2 = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            
                            if (Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDetailLines().concat(DeleteDataList2)) <= 1) {
                                self.PePrePaymentRequestLineGridView2.addRow({
                                    DocEntry: self.PePrePaymentRequest.DocEntry(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDetailLines().concat(DeleteDataList2)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDetailLines().concat(DeleteDataList2)),
                                    Currency: "CNY",
                                    Count: 1,
                                    UIStatus: "New",
                                    ObjectType: "PePrePaymentRequest"
                                });
                            } else if (Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDetailLines().concat(DeleteDataList2)) > 1) {
                                self.PePrePaymentRequestLineGridView2.addRow({
                                    DocEntry: self.PePrePaymentRequest.DocEntry(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDetailLines().concat(DeleteDataList2)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDetailLines().concat(DeleteDataList2)),
                                    ReimbursementTypeCode: self.PePrePaymentRequest.PePrePaymentRequestDetailLines()[0].ReimbursementTypeCode(),
                                    ReimbursementTypeName: self.PePrePaymentRequest.PePrePaymentRequestDetailLines()[0].ReimbursementTypeName(),
                                    Currency: "CNY",
                                    Count: 1,
                                    UIStatus: "New",
                                    ObjectType: "PePrePaymentRequest"
                                });
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.PePrePaymentRequestLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.PePrePaymentRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PePrePaymentRequestLineGridView2.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(分摊明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList3 = [];

                    //添加行
                    self.newLineEvent3 = function () {
                        try {
                            self.PePrePaymentRequestLineGridView.addRow({
                                DocEntry: self.PePrePaymentRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDividingLines().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDividingLines().concat(DeleteDataList3)),
                                InvCompanyCode: app.user.company(),
                                InvCompanyName: app.user.companyname(),
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent3 = function () {
                        try {
                            var line = self.PePrePaymentRequestLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.PePrePaymentRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PePrePaymentRequestLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            if (value !== "Share") {
                                self.PePrePaymentRequest.ShareType("");
                                DeleteDataList3 = [];
                                self.PePrePaymentRequest.PePrePaymentRequestDividingLines().forEach(function (PePrePaymentRequestDividing) {
                                    //var PePrePaymentRequestDividing = self.PePrePaymentRequest.PePrePaymentRequestDividingLines()[a];
                                    if (PePrePaymentRequestDividing.UIStatus() !== "New") {
                                        PePrePaymentRequestDividing.UIStatus("Delete");
                                        DeleteDataList3.push(PePrePaymentRequestDividing);
                                        self.PePrePaymentRequest.UIStatus("Modify");
                                    } else {
                                        console.log("PePrePaymentRequestDividing.UIStatus() === 'New'");
                                    }

                                });
                                self.PePrePaymentRequest.PePrePaymentRequestDividingLines([]);
                            } else {
                                console.log("不需要清空分摊明细");
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //分摊类型为全员分摊
                    self.changeShareType = function () {
                        if (self.PePrePaymentRequest.ShareType() === "All") {
                            self.PePrePaymentRequest.InvOrganizationCode("seajet");
                            self.PePrePaymentRequest.InvOrganizationName("总公司");
                        }
                    }

                    //全选
                    {
                        self.AllSelectedCheckbox = ko.observable("No");
                        self.selectedList = ko.observableArray();
                        self.enableDelete = ko.observable(false);
                        ko.computed(function () {
                            if (self.selectedList().length > 0) {
                                self.enableDelete(true);
                            } else {
                                self.enableDelete(false);
                            }
                        });
                        //全选操作
                        self.allSelectedEvent = function (obj, element, context) {
                            try {
                                if (self.AllSelectedCheckbox() === "Yes") {
                                    for (var i in self.PePrePaymentRequest.PePrePaymentRequestDividingLines()) {
                                        var line = self.PePrePaymentRequest.PePrePaymentRequestDividingLines()[i];
                                        if (line.Choosed() !== "Yes") {
                                            line.Choosed("Yes");
                                            self.selectedList.push(line);
                                        }
                                    }
                                } else {
                                    for (var i in self.selectedList()) {
                                        var line = self.selectedList()[i];
                                        line.Choosed("No");
                                    }
                                    self.selectedList([]);
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        }

                        //行选择操作
                        self.selectedEvent = function (line, element, context) {
                            try {
                                if (line.Choosed() === "Yes") {
                                    self.selectedList.push(line);
                                } else {
                                    for (var i in self.selectedList()) {
                                        var arg = self.selectedList()[i];
                                        if (arg === line) {
                                            self.selectedList.remove(arg);
                                        }
                                    };
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        }

                    }
                }


                //gridview(冲应付明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList5 = [];

                    //添加行
                    self.newLineEvent5 = function () {
                        try {

                            var conds = [];
                            var args = {
                                url: "api/AccountsPayable/GetOpenAccountsPayableList",
                                isSingle: false,
                                title: "未清的应付款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "应付单号", width: 100 },
                                        { name: "Amount", description: "应付款金额", width: 100 },
                                        { name: "OpenAmount", description: "未还金额", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {

                                        self.PePrePaymentRequestLineGridView5.addRow({
                                            DocEntry: self.PePrePaymentRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines().concat(DeleteDataList5)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestAccountsPayableLines().concat(DeleteDataList5)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenAmount() < newValue) {
                                                    app.message("本次冲销款金额不能大于未清的金额");
                                                    line.Amount(line.AmountOldValue);
                                                    return false;
                                                }
                                                console.log(newValue);
                                                return true;
                                            }
                                        });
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
                    };

                    //删除行
                    self.deleteLineEvent5 = function () {
                        try {
                            var line = self.PePrePaymentRequestLineGridView5.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList5.push(line);
                                self.PePrePaymentRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PePrePaymentRequestLineGridView5.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                {
                    //水单上传文件
                    //self.uploadComplatedEvent = function (obj, fileObject) {
                    //    try {
                    //        console.log(fileObject);
                    //        obj.Attachments(fileObject.filePath);
                    //    } catch (e) {
                    //        app.message(e);
                    //    }
                    //}
                    //上传文件（支付水单）
                    self.uploadComplatedEvent = function (fileObject) {
                        try {
                            console.log(fileObject);
                            self.PePrePaymentRequest.Attachments(fileObject[0].filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //设置发票行的数据
                    var invoiceInfoSetValue = function (line, fileObject) {
                        line.Enclosure(fileObject.filePath);
                        line.EnclosureName(fileObject.rawFileName);
                    }


                    //上传文件
                    self.uploadInvoiceComplatedEvent = function (line, fileObject) {
                        try {
                            invoiceInfoSetValue(line, fileObject);
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //显示上传文件的二维码
                    self.showUploaderQRCodeEvent = function (line) {
                        try {

                            var htmlContent = Common.Utilities.getHtmlString("publicPage/qrcode.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");

                            var newString = Common.Utilities.guid();
                            htmlContent = htmlContent.replace(reg, newString);

                            var intvalue = -1;
                            var args = {
                                init: {
                                    htmlContent: htmlContent,
                                    data: {
                                        qrcodeId: newString
                                    },
                                    initialize: function (msgSelf) {
                                        var _self = msgSelf;

                                        //创建临时文件
                                        Common.Utilities.ajaxAsync("api/Invoice/CreateTempFile", newString.toString());
                                        var delary = 0;
                                        //检查用户在手机端有没有上传
                                        intvalue = setInterval(function () {
                                            try {
                                                delary += 500;
                                                if (delary / 1000 > (15 * 60)) {
                                                    clearInterval(intvalue);
                                                    _self.closing();
                                                }
                                                Common.Utilities.ajax("api/Invoice/GetTempFile", JSON.stringify(newString.toString()), function (response) {
                                                    if (response.RecordCount >= 1) {
                                                        clearInterval(intvalue);

                                                        invoiceInfoSetValue(line, response.data);

                                                        _self.closing();
                                                    }
                                                });
                                            }
                                            catch (e) {
                                                clearInterval(intvalue);
                                                _self.closing();
                                            }
                                        }, 500);

                                    }
                                },
                                bindEventHandle: {

                                    cancel: function () {
                                        var thisSelf = this;

                                        console.log("clearInterval");
                                        // 执行一些动作...
                                        clearInterval(intvalue);
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowNoTitle(app, args);

                            //console.log("qrcode");
                            var qrcode = new QRCode(document.getElementById(newString), {
                                text: location.origin + "/publicPage/uploader.html?code=" + newString + "&timestamp=" + new Date().getTime(),
                                width: 256,
                                height: 256,
                                colorDark: "#000000",
                                colorLight: "#ffffff",
                                correctLevel: QRCode.CorrectLevel.H
                            });
                            //console.log(qrcode);

                        } catch (e) {
                            app.message(e);
                        }
                        return false;
                    }

                }

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.PePrePaymentRequest.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/PePrePaymentRequest/GetRecords", self.PePrePaymentRequest.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };

                //分摊报销功能按钮
                {
                    self.EditText = ko.observable(0);
                    self.EditCount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.PePrePaymentRequest.PePrePaymentRequestDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.PePrePaymentRequest.PePrePaymentRequestDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.PePrePaymentRequest.PePrePaymentRequestDividingLines(), function (item, index) {
                            item.DocDate(self.EditText());
                        });
                    };
                    //分摊明细选择组织机构
                    {
                        var eachOrganization = function (obj, array) {
                            if (array === undefined) {
                                array = [];
                                array.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                array.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" });
                            }
                            ko.utils.arrayForEach(obj, function (item, index) {

                                array.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: item.code, Relationship: "OR" });

                                if (item.children.length > 0) {
                                    eachOrganization(item.children, array);
                                }

                            });
                            return array;
                        }

                        //分摊明细选择组织机构
                        self.selectOrganizationEvent = function () {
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
                                        ],
                                    },
                                };

                                Common.Utilities.ajax("api/Organization/GetOrganizationTree", JSON.stringify(criteria), function (result) {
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

                                                app.loading(true);

                                                //获取当前部门下的部门
                                                {
                                                    Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(line.code()),
                                                        function (res) {
                                                            if (res.length > 0) {

                                                                var conds = eachOrganization(res);
                                                                if (conds.length > 0) {
                                                                    conds[2]["BracketOpenNum"] = 1;
                                                                    conds[conds.length - 1]["BracketCloseNum"] = 1;
                                                                }

                                                                //获取组织下的人员
                                                                {
                                                                    var criteria = {
                                                                        type: "Search",
                                                                        Parameter: {
                                                                            LoadChildren: "NoLoad",
                                                                            Conditions: conds
                                                                        }
                                                                    };

                                                                    Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria),
                                                                        function (res) {
                                                                            if (res.RecordCount > 0) {
                                                                                var avgAmount = (self.PePrePaymentRequest.Amount() / res.RecordCount).Digits2();
                                                                                var sumAvgAmount = 0.0;
                                                                                //自动添加行
                                                                                ko.utils.arrayForEach(res.data, function (item, index) {
                                                                                    if (res.RecordCount === (index + 1)) {
                                                                                        avgAmount = (self.PePrePaymentRequest.Amount() - sumAvgAmount).Digits2();
                                                                                    }
                                                                                    if (Common.Utilities.isEmpty(avgAmount) || avgAmount.toString() === "NaN") {
                                                                                        avgAmount = 0;
                                                                                    }
                                                                                    self.PePrePaymentRequestLineGridView.addRow({
                                                                                        DocEntry: self.PePrePaymentRequest.DocEntry(),
                                                                                        LineNum: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDividingLines().concat(DeleteDataList3)),
                                                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDividingLines().concat(DeleteDataList3)),
                                                                                        //InvCompanyCode: item.CompanyId,
                                                                                        //InvCompanyName: item.CompanyName,
                                                                                        InvOrganizationCode: item.OrganizationCode,
                                                                                        InvOrganizationName: item.OrganizationName,
                                                                                        EmployeeId: item.EmployeeId,
                                                                                        EmployeeName: item.EmployeeName,
                                                                                        Count: 1,
                                                                                        Amount: avgAmount,
                                                                                        DocDate: (new Date()).format("yyyy-MM-dd"),
                                                                                        UIStatus: "New"
                                                                                    });
                                                                                    sumAvgAmount += avgAmount;
                                                                                });

                                                                                app.loading(false);
                                                                            }

                                                                        },
                                                                        function (err) {
                                                                            app.message(err);
                                                                        });
                                                                }


                                                            }
                                                        },
                                                        function (err) {
                                                            app.message(err);
                                                        });
                                                }

                                                thisSelf.closing();
                                            },
                                            cancel: function () {
                                                var thisSelf = this;
                                                thisSelf.closing();
                                            }
                                        }
                                    };
                                    Common.message.ShowCustomer(app, args);

                                }, function (error) {
                                    app.message(error);
                                });

                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }

                    //excel导入功能
                    self.excelImportToGridView3Event = function (files, gridViewId) {
                        try {
                            var file = files[0];
                            var reader = new FileReader();

                            reader.onload = function (e) {
                                try {
                                    var data = e.target.result;

                                    var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                        type: 'base64'
                                    });
                                    app.loading(true);
                                    //wb.SheetNames[0]是获取Sheets中第一个Sheet的名字
                                    //wb.Sheets[Sheet名]获取第一个Sheet的数据
                                    self.cn = 0;
                                    var dataList = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
                                    var recordCount = dataList.length;
                                    for (var i = 0; i < recordCount; i++) {
                                        var line = dataList[i];
                                        if (Common.Utilities.isEmpty(line["姓名"])) {
                                            app.message("EXCEL表中不存在【姓名】数据列，请检查");
                                            return;
                                        }

                                        var newLine = self.PePrePaymentRequestLineGridView.addRow({
                                            DocEntry: self.PePrePaymentRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDividingLines().concat(DeleteDataList3)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.PePrePaymentRequest.PePrePaymentRequestDividingLines().concat(DeleteDataList3)),
                                            Count: parseFloat(line["数量"]),
                                            Amount: parseFloat(line["金额"]),
                                            DocDate: (new Date(line["分摊日期"])).format("yyyy-MM-dd"),
                                            UIStatus: "New"
                                        });

                                        var InvOrganizationName = line["部门"];
                                        var EmployeeName = line["姓名"];

                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ];
                                        if (Common.Utilities.isEmpty(InvOrganizationName) === false) {
                                            conditions.push({ FieldName: "OrganizationName", Operation: "CONTAIN", ConditionValue: InvOrganizationName, Relationship: "AND" });
                                        }
                                        if (Common.Utilities.isEmpty(EmployeeName) === false) {
                                            conditions.push({ FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: EmployeeName, Relationship: "AND" });
                                        }
                                        //获取分支机构
                                        var criteria = {
                                            type: "Search",
                                            Parameter: {
                                                LoadChildren: "NoLoad",
                                                Conditions: conditions
                                            }
                                        };
                                        var requestData = {
                                            newLine: newLine,
                                            RecordCount: recordCount
                                        };
                                        Common.Utilities.ajaxWithData("api/Employee/GetRecords", criteria, requestData, function (response, requestData) {
                                            if (response.RecordCount >= 1) {
                                                requestData.newLine.InvOrganizationCode(response.data[0].OrganizationCode);
                                                requestData.newLine.InvOrganizationName(response.data[0].OrganizationName);
                                                requestData.newLine.EmployeeId(response.data[0].EmployeeId);
                                                requestData.newLine.EmployeeName(response.data[0].EmployeeName);
                                                self.cn++;
                                                if (requestData.RecordCount === self.cn) {
                                                    app.loading(false);
                                                }
                                            }
                                        }, function (e) {
                                            app.message(e);
                                        });
                                    }
                                }
                                catch (e) {
                                    app.message(e);
                                }
                            };

                            reader.onloadend = function (arg1) {
                                console.log(arg1);
                                app.loading(false);
                            }

                            reader.readAsArrayBuffer(file);

                        } catch (e) {
                            app.message(e);
                        }

                    }

                }

                //复制
                self.copyEvent = function () {
                    try {
                        self.PePrePaymentRequest.UIStatus("New");
                        self.PePrePaymentRequest.DocEntry(Common.Utilities.GetMaxDocEntry("PePrePaymentRequest"));
                        self.PePrePaymentRequest.CreatorId(app.user.userId());
                        self.PePrePaymentRequest.Creator(app.user.userName());
                        self.PePrePaymentRequest.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.PePrePaymentRequest.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                        self.PePrePaymentRequest.CompanyId(app.user.company());
                        self.PePrePaymentRequest.CompanyName(app.user.companyname());
                        self.PePrePaymentRequest.OrganizationCode(app.user.organization());
                        self.PePrePaymentRequest.OrganizationName(app.user.organizationname());

                        self.PePrePaymentRequest.Canceled("No");
                        self.PePrePaymentRequest.DocStatus("Open");
                        self.PePrePaymentRequest.FinalState("Waitting");
                        self.PePrePaymentRequest.Approve(null);
                        self.PePrePaymentRequest.ApproveStatus(null);
                        self.PePrePaymentRequest.ApprovalCount(null);

                        for (var i = 0; i < self.PePrePaymentRequest.PePrePaymentRequestDetailLines().length; i++) {
                            var line = self.PePrePaymentRequest.PePrePaymentRequestDetailLines()[i];
                            line.UIStatus("New");
                        }
                        //for (var j = 0; j < self.PePrePaymentRequest.PePrePaymentRequestRepaymentLines().length; j++) {
                        //    var line1 = self.PePrePaymentRequest.PePrePaymentRequestRepaymentLines()[j];
                        //    line1.UIStatus("New");
                        //}
                        for (var n = 0; n < self.PePrePaymentRequest.PePrePaymentRequestDividingLines().length; n++) {
                            var line2 = self.PePrePaymentRequest.PePrePaymentRequestDividingLines()[n];
                            line2.UIStatus("New");
                        }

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
                                    Conditions: conds,
                                    Sorts: [
                                        { FieldName: "VisOrder", type: "Ascending" }
                                    ]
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
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                                    ]
                                }
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser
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
                    };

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
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }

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
                                    Conditions: conditions
                                }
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
                    };
                }


                //
                self.changePaymentInnerSettleEvent = function (conds) {


                }

                /////////////合作伙伴/////////////////////////////////////////////////////////
                {
                    //合作伙伴
                    self.selectBusinessNameEvent = function (obj, conditions) {
                        try {
                            var conds = [

                            ];
                            //self.changePaymentInnerSettleEvent(conds);
                            //console.log(conds);


                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                        { FieldName: "PaymentInnerSettle", Operation: "EQUAL", ConditionValue: "Y" },
                                    ]
                                },

                            };
                            Common.Utilities.ajax("api/Initialize/GetInitialize", JSON.stringify(criteria), function (response) {
                                if (response.RecordCount >= 1) {
                                    conds = [
                                        //{ FieldName: "BPType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },

                                    ];
                                }
                                else {
                                    conds = [];
                                }
                                var args = {
                                    url: "api/BusinessPartner/GetRecords",
                                    isSingle: true,
                                    title: "合作伙伴",
                                    searchField: "合作伙伴",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "BPCode", description: "合作伙伴编码", width: 100 },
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
                                        var cri = {
                                            type: "Search",
                                            Parameter: {
                                                RowsPerPage: 1,
                                                PageIndex: 1,
                                                Conditions: [
                                                    { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                                ],
                                            },
                                        };

                                        Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                            if (res.RecordCount >= 1) {
                                                obj.Bank(res.data[0].Bank);
                                                obj.AccountName(res.data[0].AccountName);
                                                obj.AccountCode(res.data[0].AccountCode);
                                                obj.Currency(res.data[0].Currency);
                                            } else {
                                                obj.Bank(null);
                                                obj.AccountName(null);
                                                obj.AccountCode(null);
                                                obj.Currency(null);
                                            }
                                        }, function (error) {
                                            app.message(error);
                                        });

                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据

                                            obj.BPCode(null);
                                            obj.BPName(null);

                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);




                            }, function (error) {
                                app.message(error);
                            });

                            //console.log(conds);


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
                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                            ],
                                        },
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });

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

                /////////////合同/////////////////////////////////////////////////////////
                {
                    //合同
                    self.selectContractNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Contract/GetRecords",
                                isSingle: true,
                                title: "合同名称",
                                searchField: "合同",
                                primaryKey: "Name",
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
                            var response = Common.Utilities.ajaxAsync("api/Contract/GetRecords", criteria);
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

                /////////////支付方式////////////////////////////////////////////////////
                {
                    //支付方式
                    self.selectPaymentNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.PePrePaymentRequest.InvCompanyId(), Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetPaymentList",
                                isSingle: true,
                                title: "支付方式",
                                searchField: "支付方式",
                                primaryKey: "PaymentName",
                                init: {
                                    fields: [
                                        { name: "PaymentCode", description: "支付方式编码", width: 110 },
                                        { name: "PaymentName", description: "支付方式名称", width: 110 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.PaymentCode = ko.observable(entity.PaymentCode);
                                    myself.PaymentName = ko.observable(entity.PaymentName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    console.log(obj);
                                    obj.PaymentCode(selectedData.PaymentCode);
                                    obj.PaymentName(selectedData.PaymentName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PaymentCode(null);
                                        obj.PaymentName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changePaymentNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PaymentCode(null);
                                obj.PaymentName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.PePrePaymentRequest.InvCompanyId(), Relationship: "AND" },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetPaymentList", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PaymentCode(response.data[0].PaymentCode);
                                    obj.PaymentName(response.data[0].PaymentName);
                                } else {
                                    self.selectContractNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PaymentCode(null);
                                obj.PaymentName(null);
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


                /////////////收款公司/////////////////////////////////////////////////////////
                {
                    //收款公司
                    self.selectBusinessPartnerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "收款公司",
                                searchField: "公司名称",
                                primaryKey: "BPName",
                                init: {
                                    fields: [
                                        { name: "BPCode", description: "公司编码", width: 80 },
                                        { name: "ShortName", description: "公司简称", width: 120 },
                                        { name: "BPName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BPCode = ko.observable(entity.BPCode);
                                    myself.BPName = ko.observable(entity.BPName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BPCode(selectedData.BPCode);
                                    obj.BPName(selectedData.BPName);

                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });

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
                                { FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value }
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


                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });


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
                    };
                }

                /////////////账户信息/////////////////////////////////////////////////////////
                {
                    //账户信息
                    self.selectAccountEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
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
                            var conditions = [
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                { FieldName: "AccountName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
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

                    /////////////报销类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedReimbursementTypeNameEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/ReimbursementType/GetRecords",
                                    isSingle: true,
                                    title: "报销类型",
                                    searchField: "名称",
                                    primaryKey: "ReimbursementTypeName",
                                    init: {
                                        fields: [
                                            { name: "ReimbursementTypeCode", description: "代码", width: 70 },
                                            { name: "ReimbursementTypeName", description: "名称", width: 140 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                        myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.ReimbursementTypeCode(selectedData.ReimbursementTypeCode);
                                        line.ReimbursementTypeName(selectedData.ReimbursementTypeName);
                                        if (self.PePrePaymentRequest.PePrePaymentRequestDetailLines().length > 1) {
                                            self.changeReim(line);
                                        }

                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.ReimbursementTypeCode(null);
                                            line.ReimbursementTypeName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //执行人的值改变时触发
                        self.changeReimbursementTypeNameEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.ReimbursementTypeCode(null);
                                    line.ReimbursementTypeName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value }
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions
                                    }
                                };
                                var response = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                        line.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                        if (self.PePrePaymentRequest.PePrePaymentRequestDetailLines().length > 1) {
                                            self.changeReim(line);
                                        }
                                    } else {
                                        self.selectedReimbursementTypeNameEvent(line, conditions);
                                    }
                                } else {
                                    line.ReimbursementTypeCode(null);
                                    line.ReimbursementTypeName(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        };

                        //费用名称改变时统一
                        self.changeReim = function (line) {
                            if (self.PePrePaymentRequest.PePrePaymentRequestDetailLines().length > 1) {
                                for (var m in self.PePrePaymentRequest.PePrePaymentRequestDetailLines()) {
                                    self.PePrePaymentRequest.PePrePaymentRequestDetailLines()[m].ReimbursementTypeCode(line.ReimbursementTypeCode());
                                    self.PePrePaymentRequest.PePrePaymentRequestDetailLines()[m].ReimbursementTypeName(line.ReimbursementTypeName());
                                }
                            }
                        }
                    }

                    /////////////发票类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedVatEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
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
                                            { name: "Code", description: "代码", width: 60 }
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

                    /////////////分摊明细选择所属部门/////////////////////////////////////////////////////////
                    {
                        //选择部门
                        self.selectLineDepartmentEvent = function (obj) {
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
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                        ]
                                    }
                                };

                                var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                                var organizationUser = ko.mapping.fromJS(result);

                                var args = {
                                    init: {
                                        title: "组织机构",
                                        data: {
                                            organizationUser: organizationUser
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
                        };

                        //清理选择部门
                        self.changeLineDepartmentEvent = function (obj, value) {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
                                return;
                            }
                        };
                    }

                    /////////////分摊选择人员/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectUserEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Employee/GetRecords",
                                    isSingle: true,
                                    title: "选择分摊人员",
                                    searchField: "姓名",
                                    primaryKey: "EmployeeName",
                                    init: {
                                        fields: [
                                            { name: "EmployeeName", description: "姓名", width: 100 },
                                            { name: "OrganizationName", description: "部门名称", width: 100 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        console.log(entity);
                                        console.log(myself);
                                        myself.Choosed = ko.observable(false);
                                        myself.EmployeeId = ko.observable(entity.EmployeeId);
                                        myself.EmployeeName = ko.observable(entity.EmployeeName);
                                        myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                        myself.OrganizationName = ko.observable(entity.OrganizationName);
                                        //myself.CompanyId = ko.observable(entity.CompanyId);
                                        //myself.CompanyName = ko.observable(entity.CompanyName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },

                                    selectedCallBack: function (selectedData) {

                                        line.EmployeeId(selectedData.EmployeeId);
                                        line.EmployeeName(selectedData.EmployeeName);
                                        line.InvOrganizationCode(selectedData.OrganizationCode);
                                        line.InvOrganizationName(selectedData.OrganizationName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.EmployeeId(null);
                                            line.EmployeeName(null);
                                            line.InvOrganizationCode(null);
                                            line.InvOrganizationName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeUserEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.EmployeeId(null);
                                    line.EmployeeName(null);
                                    line.InvOrganizationCode(null);
                                    line.InvOrganizationName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value }
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions
                                    }
                                };
                                var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.EmployeeId(response.data[0].EmployeeId);
                                        line.EmployeeName(response.data[0].EmployeeName);
                                        line.InvOrganizationCode(response.data[0].OrganizationCode);
                                        line.InvOrganizationName(response.data[0].OrganizationName);
                                    } else {
                                        self.selectUserEvent(line, conditions);
                                    }
                                } else {
                                    line.EmployeeId(null);
                                    line.EmployeeName(null);
                                    line.InvOrganizationCode(null);
                                    line.InvOrganizationName(null);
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

                }

            }

        };
        return PePrePaymentRequestViewModel;
    });