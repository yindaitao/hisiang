require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PaymentModel: "Views/Models/PaymentModel",
        JournalEntryViewViewModel: "Views/JournalEntry/JournalEntryViewViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    },
});
define(['Enumerator', 'PaymentModel', 'JournalEntryViewViewModel', 'FI_JournalEntry_ViewViewModel'],
    function (Enumerator, PaymentModel, JournalEntryViewViewModel, FI_JournalEntry_ViewViewModel) {
        var PaymentViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PaymentInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new PaymentModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //收款核销
            self.Payment = new myModel.Payment({});

            //列表1【付款明细】
            self.PaymentLineGridView = new MagicBox.GridView();

            //列表3【分摊明细】
            self.PaymentDividingLineGridView = new MagicBox.GridView();


            //列表2【冲销明细】
            self.ReimbursementLineGridView2 = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);

            //合计计算
            self.sum = {
                //分摊明细数量
                qtyTotal: ko.observable(0),
                //分摊明细金额
                amountTotal: ko.observable(0),
                //费用明细金额
                costAmountTotal: ko.observable(0),
                //费用明细单据张数
                costQtyTotal: ko.observable(0),
                //冲销明细
                writeOffBorrowTotal: ko.observable(0),
                //还款金额
                writeOffAmountTotal: ko.observable(0),
                //付款行总金额
                LineAmountTotal: ko.observable(0),
            }

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    console.log('Payment')
                    //gridView 初始化
                    {
                        //gridView 初始化【付款明细】
                        self.PaymentLineGridView.initializer({
                            objectName: "PaymentLineGridView",
                            tableId: self.modelId + "-Line-gridview",
                            isNavigator: false,
                            model: myModel.PaymentLine,
                            models: self.Payment.PaymentLines,
                        });

                        //gridView 初始化【分摊明细】
                        self.PaymentDividingLineGridView.initializer({
                            objectName: "PaymentDividingLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.PaymentDividingLine,
                            models: self.Payment.PaymentDividingLines,
                        });

                    }

                    /*-------------------------------------------------------------*/

                    switch (options.Method) {
                        case "New"://创建新订单
                            {
                                CreateNewObject(myModel.Payment, "", self.Payment);

                                flagData(true);
                            }
                            break;
                        case "Search"://根据单据号加载
                            {
                                //初始化数据
                                dataloading();
                            }
                            break;
                    }
                    


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.PaymentDividingLineGridView.loading();
                        if (flagData() === true && State === false) {
                            if (self.Payment.Canceled() === "Yes"//单据已取消
                                || self.Payment.DocStatus() === "Close"//单据已关闭
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager"
                                || (self.Payment.CreatorId() !== undefined && self.Payment.CreatorId().toString() === app.user.userId())) {
                                self.isDividing(true);
                            } else {
                                self.isDividing(false);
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
                            console.log("line computed");

                            self.sum.qtyTotal(0)
                            self.sum.amountTotal(0);
                            self.sum.costAmountTotal(0);
                            self.sum.costQtyTotal(0);
                            self.sum.writeOffBorrowTotal(0);
                            self.sum.writeOffAmountTotal(0);
                            self.sum.LineAmountTotal(0);

                            self.sum.costAmountTotal(self.Payment.Amount());
                            self.sum.costQtyTotal(1);

                            //分摊明细
                            for (var i in self.Payment.PaymentDividingLines()) {
                                var line = self.Payment.PaymentDividingLines()[i];
                                console.log("line computed PaymentDividingLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            for (var i = 0; i < self.Payment.PaymentLines().length; i++) {
                                var line = self.Payment.PaymentLines()[i];
                                self.sum.LineAmountTotal((self.sum.LineAmountTotal() + line.Amount()).Digits2());
                                self.Payment.Amount(self.sum.LineAmountTotal());
                            }

                            //if (self.Payment.Amount() > 0 && self.Payment.PaymentType() === 'NoNeedPay') {
                            //    app.message("需要支付的金额不为零，不能选择无需支付");
                            //    self.Payment.PaymentType("");
                            //}

                            //记录状态
                            var uiStatus = self.Payment.UIStatus();
                            var status = self.Payment.Status();

                            //self.Payment.ReimbursementAmount(self.sum.costAmountTotal());
                            //self.Payment.WriteOffAmount(self.sum.writeOffAmountTotal());
                            //self.Payment.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal()).Digits2());

                            //回写状态
                            self.Payment.UIStatus(uiStatus);
                            self.Payment.Status(status);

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
                Common.Utilities.ajax("api/V_Payment/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Payment, response.data[0], self.Payment);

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
                            app.CashClose(args);
                        }
                    });
                }
                else {
                    app.CashClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.PaymentOrderType("Cash");
                bindUIModel.BaseType("Cash");
                bindUIModel.BaseEntry("-1");
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());

                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Payment"));
            };

            //事件处理
            {

                //打开详情
                self.openDetail = function (value) {
                    try {
                        //ToDo
                        app.loading(true);
                        var args = {};
                        var BaseObj = ko.observable();
                        BaseObj.DocEntry = ko.observable();
                        BaseObj.DocEntry(value.BaseEntry());
                        switch (value.BaseType()) {
                            case "ReimbursementRequest":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "ReimbursementRequest",
                                    BusinessObjectType: requirejs("ReimbursementRequestViewModel"),
                                    html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                                    baseObject: BaseObj
                                };
                                break;
                            case "Reimbursement":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Reimbursement",
                                    BusinessObjectType: requirejs("ReimbursementViewModel"),
                                    html: "Views/Reimbursement/Reimbursement.html",
                                    baseObject: BaseObj
                                };
                                break;
                            case "BusinessTravelRequest":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "BusinessTravelRequest",
                                    BusinessObjectType: requirejs("BusinessTravelRequestViewModel"),
                                    html: "Views/BusinessTravelRequest/BusinessTravelRequest.html",
                                    baseObject: BaseObj
                                };
                                break;
                            case "BusinessTravel":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "BusinessTravel",
                                    BusinessObjectType: requirejs("BusinessTravelViewModel"),
                                    html: "Views/BusinessTravel/BusinessTravel.html",
                                    baseObject: BaseObj
                                };
                                break;
                            case "RepaymentRequest":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "RepaymentRequest",
                                    BusinessObjectType: requirejs("RepaymentRequestViewModel"),
                                    html: "Views/RepaymentRequest/RepaymentRequest.html",
                                    baseObject: BaseObj
                                };
                                break;
                            case "Repayment":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Repayment",
                                    BusinessObjectType: requirejs("RepaymentViewModel"),
                                    html: "Views/Repayment/Repayment.html",
                                    baseObject: BaseObj
                                };
                                break;

                            default:
                        }
                        Common.Utilities.show(args);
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
                                self.Payment.Canceled("Yes");
                                self.Payment.FinalState("Finish");
                                self.Payment.UpdatorId(app.user.userId());
                                self.Payment.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Payment.UIStatus("Modify");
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
                        app.message("确认要付款吗？", "YesNo", function (result) {
                            if (result) {
                                //完结前验证
                                if (Common.Utilities.isEmpty(self.Payment.VoucherNo()) && self.Payment.Amount() > 0 && self.Payment.PaymentType() !== 'NoNeedPay') {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Payment.PayDate())) {
                                    self.Payment.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (self.Payment.Amount() > 0 && self.Payment.PaymentType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.Payment.BankName())) {
                                        app.message("请选择受理银行！");
                                        return false;
                                    }
                                }
                                //if (self.Payment.Amount() > 0 && self.Payment.PaymentType() !== 'NoNeedPay') {
                                //    if (Common.Utilities.isEmpty(self.Payment.PaymentCode())) {
                                //        app.message("请选择支付方式");
                                //        return false;
                                //    }
                                //}
                                if (Common.Utilities.isEmpty(self.Payment.InvCompanyId())) {
                                    app.message("请选择记账公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Payment.InvOrganizationCode())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }
                                //if (self.Payment.ReimbursementType() === "Share") {
                                //    if (self.Payment.PaymentDividingLines().length <= 0) {
                                //        app.message("请添加分摊明细");
                                //        return false;
                                //    }
                                //}

                                app.loading(true);
                                self.Payment.Canceled("No");
                                self.Payment.Closed("Yes");
                                self.Payment.DocStatus("Close");
                                self.Payment.UpdatorId(app.user.userId());
                                self.Payment.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Payment.FinalState("Finish");
                                self.saveEvent(null, null, self.jouranlAccountEvent);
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

                            //if (Common.Utilities.isEmpty(self.Payment.ReimbursementType())) {
                            //    app.message("请选择报销类型");
                            //    return false;
                            //}
                            //if (self.Payment.Amount() > 0 && self.Payment.PaymentType() !== 'NoNeedPay') {
                            //    if (Common.Utilities.isEmpty(self.Payment.PaymentCode())) {
                            //        app.message("请选择支付方式");
                            //        return false;
                            //    }
                            //}
                            //if (Common.Utilities.isEmpty(self.Payment.CostTypeCode())) {
                            //    app.message("请选择费用类型");
                            //    return false;
                            //}
                            if (Common.Utilities.isEmpty(self.Payment.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Payment.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }

                            //if (self.Payment.ReimbursementType() === "Share") {
                            //    if (self.Payment.PaymentDividingLines().length <= 0) {
                            //        app.message("请添加分摊明细");
                            //        return false;
                            //    }
                            //}

                        }

                        //验证明细内容-分摊明细
                        //{
                        //    var isNull = false;
                        //    ko.utils.arrayForEach(self.Payment.PaymentDividingLines(), function (data, index) {
                        //        if (Common.Utilities.isEmpty(data.EmployeeId())) {
                        //            app.message("分摊明细,第" + (index + 1) + "行，请选择分摊人员");
                        //            isNull = true;
                        //            return false;
                        //        }
                        //        if (Common.Utilities.isEmpty(data.Amount())) {
                        //            app.message("分摊明细,第" + (index + 1) + "行，请输入分摊金额");
                        //            isNull = true;
                        //            return false;
                        //        }
                        //    });

                        //    if (isNull) {
                        //        return false;
                        //    }
                        //}

                        self.DoSave(callback);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function (callback) {

                    //子对象删除行处理
                    DeleteDataList3.forEach(function (line) {
                        self.Payment.PaymentDividingLines().push(line);
                    });

                    Common.Utilities.ajax("api/Payment/Save", ko.toJSON(self.Payment),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                callback();
                                console.log("保存");
                                dataloading(response.data.DocEntry);
                                if (options.Method === "Search") {
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.Payment(response.data));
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

                //保存发票信息
                self.InvoiceUploaderEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.Payment.InvoiceNo()) === false) {
                            self.Payment.IsWaitInvoice('No');

                            Common.Utilities.ajax("api/Payment/SaveInvoice", ko.toJSON(self.Payment),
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
                                        app.loading(false);
                                    }
                                    else {
                                        app.message(response.data);
                                    }
                                },
                                //执行错误
                                function (e) {
                                    self.Payment.IsWaitInvoice('Yes');
                                    app.message(e);
                                }
                            );
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: "Cash",
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Payment.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //下拉款值改变时，将分摊明细表清空
                self.selectChange = function (value) {
                    try {
                        if (value !== "Share") {
                            self.Payment.ShareType("");
                            DeleteDataList3 = [];
                            
                        } else {
                            console.log("不需要清空分摊明细");
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //gridview(分摊明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];
                    var DeleteDataList3 = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.PaymentLineGridView.addRow({
                                DocEntry: self.Payment.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.PaymentLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Payment.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PaymentLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //添加行
                    self.newLineEvent3 = function () {
                        try {
                            self.PaymentDividingLineGridView.addRow({
                                DocEntry: self.Payment.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentDividingLines().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentDividingLines().concat(DeleteDataList3)),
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
                            var line = self.PaymentDividingLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.Payment.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PaymentDividingLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            if (value !== "Share") {
                                self.Payment.ShareType("");
                                DeleteDataList3 = [];
                                self.Payment.PaymentDividingLines().forEach(function (PaymentDividing) {
                                    //var PaymentDividing = self.Payment.PaymentDividingLines()[a];
                                    if (PaymentDividing.UIStatus() !== "New") {
                                        PaymentDividing.UIStatus("Delete");
                                        DeleteDataList3.push(PaymentDividing);
                                        self.Payment.UIStatus("Modify");
                                    } else {
                                        console.log("PaymentDividing.UIStatus() === 'New'");
                                    }

                                });
                                self.Payment.PaymentDividingLines([]);
                            } else {
                                console.log("不需要清空分摊明细");
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }

                }


                {
                    //水单上传文件
                    self.uploadComplatedEvent = function (obj, fileObject) {
                        try {
                            obj.Attachments(fileObject[0].filePath);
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

                //银行水单上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.Payment.Attachments(fileObject.filePath);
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


                //分摊报销功能按钮
                {
                    self.EditText = ko.observable(0);
                    self.EditCount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.Payment.PaymentDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.Payment.PaymentDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.Payment.PaymentDividingLines(), function (item, index) {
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
                                                                                var avgAmount = (self.Payment.Amount() / res.RecordCount).Digits2();
                                                                                var sumAvgAmount = 0.0;
                                                                                //自动添加行
                                                                                ko.utils.arrayForEach(res.data, function (item, index) {
                                                                                    if (res.RecordCount === (index + 1)) {
                                                                                        avgAmount = (self.Payment.Amount() - sumAvgAmount).Digits2();
                                                                                    }
                                                                                    self.PaymentDividingLineGridView.addRow({
                                                                                        DocEntry: self.Payment.DocEntry(),
                                                                                        LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentDividingLines().concat(DeleteDataList3)),
                                                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentDividingLines().concat(DeleteDataList3)),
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
                        }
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

                                        var newLine = self.PaymentDividingLineGridView.addRow({
                                            DocEntry: self.Payment.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentDividingLines().concat(DeleteDataList3)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentDividingLines().concat(DeleteDataList3)),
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

                //财务记账
                //self.jouranlAccountEvent = function () {
                //    try {
                //        app.loading(true);
                //        var args = {
                //            modelForm: true,
                //            app: app,
                //            Method: "Search",
                //            BusinessObjectName: "JournalEntryView",
                //            BusinessObjectType: JournalEntryViewViewModel,
                //            html: "Views/JournalEntry/JournalEntryView.html",
                //            Models: null,
                //            baseObject: self.Payment,
                //            callback: function (value) {
                //                dataloading(value);
                //            }
                //        };
                //        Common.Utilities.show(args);
                //    } catch (e) {
                //        app.message(e);
                //    }
                //}
                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.Payment.IsJE() === 'Yes') {
                            var args = {
                                modelForm: true,
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "FI_JournalEntry_View",
                                BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                Models: null,
                                baseOrder: self.Payment,
                                baseTemplate: null,
                                callback: function (value) {
                                    dataloading(self.Payment.DocEntry());
                                }
                            };
                            Common.Utilities.show(args);
                            return;
                        }
                        var conds = [
                            { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Payment', Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },//记账公司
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
                                    baseOrder: self.Payment,
                                    baseTemplate: selectedData,
                                    callback: function (value) {
                                        dataloading(self.Payment.DocEntry());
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
                                    self.Payment.PaymentLines([]);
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

                /////////////收款公司////////////////改成付款申请的/////////////////////////////////////////
                {
                    //收款公司
                    //self.selectBusinessPartnerEvent = function (obj, conditions) {
                    //    try {
                    //        var conds = [
                    //            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    //        ];
                    //        if (conditions) {
                    //            conds = conditions;
                    //        }
                    //        var args = {
                    //            url: "api/BusinessPartner/GetRecords",
                    //            isSingle: true,
                    //            title: "收款公司",
                    //            searchField: "名称",
                    //            primaryKey: "BPName",
                    //            init: {
                    //                fields: [
                    //                    { name: "BPCode", description: "公司编码", width: 80 },
                    //                    { name: "ShortName", description: "公司简称", width: 120 },
                    //                    { name: "BPName", description: "公司名称", width: 250 }
                    //                ]
                    //            },
                    //            model: function (entity) {
                    //                var myself = this;
                    //                myself.Choosed = ko.observable(false);
                    //                myself.BPCode = ko.observable(entity.BPCode);
                    //                myself.BPName = ko.observable(entity.BPName);
                    //                myself.ShortName = ko.observable(entity.ShortName);
                    //            },
                    //            searchCriteria: {
                    //                LoadChildren: "NoLoad",
                    //                Conditions: conds
                    //            },
                    //            selectedCallBack: function (selectedData) {
                    //                obj.BPCode(selectedData.BPCode);
                    //                obj.BPName(selectedData.BPName);


                    //                var cri = {
                    //                    type: "Search",
                    //                    Parameter: {
                    //                        RowsPerPage: 1,
                    //                        PageIndex: 1,
                    //                        Conditions: [
                    //                            { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                    //                        ],
                    //                    },
                    //                };

                    //                Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                    //                    if (res.RecordCount >= 1) {
                    //                        obj.Bank(res.data[0].Bank);
                    //                        obj.AccountName(res.data[0].AccountName);
                    //                        obj.AccountCode(res.data[0].AccountCode);
                    //                        obj.Currency(res.data[0].Currency);
                    //                    } else {
                    //                        obj.Bank(null);
                    //                        obj.AccountName(null);
                    //                        obj.AccountCode(null);
                    //                        obj.Currency(null);
                    //                    }
                    //                }, function (error) {
                    //                    app.message(error);
                    //                });

                    //            },
                    //            noSelectedValueCallBack: function () {
                    //                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                    //                    obj.BPCode(null);
                    //                    obj.BPName(null);
                    //                }
                    //            }
                    //        };
                    //        Common.ChooseFormList.show(app, args);
                    //    } catch (e) {
                    //        app.message(e);
                    //    }
                    //};

                    ////值改变时触发
                    //self.changeBusinessPartnerEvent = function (obj, value) {
                    //    try {
                    //        if (Common.Utilities.isEmpty(value)) {
                    //            obj.BPCode(null);
                    //            obj.BPName(null);
                    //            return;
                    //        }
                    //        app.loading(true);
                    //        var conditions = [
                    //            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    //            { FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value },
                    //        ];
                    //        //获取执行人
                    //        var criteria = {
                    //            type: "Search",
                    //            Parameter: {
                    //                LoadChildren: "NoLoad",
                    //                Conditions: conditions,
                    //            },
                    //        };
                    //        var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                    //        if (response.RecordCount >= 1) {
                    //            if (response.RecordCount === 1) {
                    //                obj.BPCode(response.data[0].BPCode);
                    //                obj.BPName(response.data[0].BPName);


                    //                var cri = {
                    //                    type: "Search",
                    //                    Parameter: {
                    //                        RowsPerPage: 1,
                    //                        PageIndex: 1,
                    //                        Conditions: [
                    //                            { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                    //                        ],
                    //                    },
                    //                };

                    //                Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                    //                    if (res.RecordCount >= 1) {
                    //                        obj.Bank(res.data[0].Bank);
                    //                        obj.AccountName(res.data[0].AccountName);
                    //                        obj.AccountCode(res.data[0].AccountCode);
                    //                        obj.Currency(res.data[0].Currency);
                    //                    } else {
                    //                        obj.Bank(null);
                    //                        obj.AccountName(null);
                    //                        obj.AccountCode(null);
                    //                        obj.Currency(null);
                    //                    }
                    //                }, function (error) {
                    //                    app.message(error);
                    //                });

                    //            } else {
                    //                self.selectBusinessPartnerEvent(obj, conditions);
                    //            }
                    //        } else {
                    //            obj.BPCode(null);
                    //            obj.BPName(null);
                    //            app.message("您输入的值不存在，请重新输入");
                    //        }
                    //    }
                    //    catch (e) {
                    //        app.message(e);
                    //    } finally {
                    //        app.loading(false);
                    //    }
                    //}
                }

                /////////////收款公司/////////////////////////////////////////////////////////
                {
                    //合作伙伴
                    self.selectBusinessNameEvent = function (obj, conditions) {
                        try {
                            var conds = [

                            ];

                            //self.changePaymentInnerSettleEvent(conds);
                            //console.log(conds);

                            var conds = [

                            ];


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
                                    var conds = [
                                        { FieldName: "BPType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },

                                    ];
                                }
                                else {
                                    var conds = [];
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

                /////////////账户信息/////////////////////////////////////////////////////////
                {
                    //账户信息
                    self.selectAccountEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetBusinessPartnerAccounts",
                                isSingle: true,
                                title: "业务伙伴账户信息",
                                searchField: "账户名称",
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
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////支付方式////////////////////////////////////////////////////
                {
                    //支付方式
                    self.selectPaymentTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetPaymentList",
                                isSingle: true,
                                title: "支付方式",
                                searchField: "支付方式",
                                primaryKey: "PaymentTypeName",
                                init: {
                                    fields: [
                                        { name: "PaymentTypeCode", description: "支付方式编码", width: 110 },
                                        { name: "PaymentTypeName", description: "支付方式名称", width: 110 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.PaymentTypeCode = ko.observable(entity.PaymentTypeCode);
                                    myself.PaymentTypeName = ko.observable(entity.PaymentTypeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    console.log(obj);
                                    obj.PaymentTypeCode(selectedData.PaymentTypeCode);
                                    obj.PaymentTypeName(selectedData.PaymentTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PaymentTypeCode(null);
                                        obj.PaymentTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changePaymentTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PaymentTypeCode(null);
                                obj.PaymentTypeName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },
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
                                    obj.PaymentTypeCode(response.data[0].PaymentTypeCode);
                                    obj.PaymentTypeName(response.data[0].PaymentTypeName);
                                } else {
                                    self.selectContractNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PaymentTypeCode(null);
                                obj.PaymentTypeName(null);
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

                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions) {
                        try {

                            if (Common.Utilities.isEmpty(self.Payment.PaymentType())) {
                                app.message("请选择付款的方式");
                                return;
                            }

                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];

                            if (self.Payment.PaymentType() === "Company") {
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
                                        { name: "Code", description: "默认简码", width: 40 },
                                        { name: "Name", description: "简码", width: 60 },
                                        { name: "BankName", description: "银行", width: 150 },
                                        { name: "Currency", description: "币种", width: 50 },
                                        { name: "Account", description: "账户", width: 150 },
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
                                    myself.VoucherRoleO = ko.observable(Bank.VoucherRoleO);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Payment.BankCode(selectedData.Code);
                                    self.Payment.BankName(selectedData.BankName);
                                    self.Payment.BankAccount(selectedData.Account);
                                    self.Payment.CommiessionCurrency(selectedData.Currency);
                                    self.Payment.VoucherNo(selectedData.VoucherRoleO);
                                    self.Payment.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss"));
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Payment.BankCode(null);
                                        self.Payment.BankName(null);
                                        self.Payment.BankAccount(null);
                                        self.Payment.CommiessionCurrency(null);
                                        self.Payment.VoucherNo(null);
                                        self.Payment.PayDate(null);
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

                            if (Common.Utilities.isEmpty(self.Payment.PaymentType())) {
                                self.Payment.BankName(null);
                                app.message("请选择付款的方式");
                                return;
                            }

                            if (Common.Utilities.isEmpty(value)) {
                                self.Payment.BankCode(null);
                                self.Payment.BankName(null);
                                self.Payment.BankAccount(null);
                                self.Payment.CommiessionCurrency(null);
                                self.Payment.VoucherNo(null);
                                self.Payment.PayDate(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },//记账公司
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.Payment.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.Payment.PaymentType() === "Company") {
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
                                    self.Payment.BankCode(response.data[0].Code);
                                    self.Payment.BankName(response.data[0].BankName);
                                    self.Payment.BankAccount(response.data[0].Account);
                                    self.Payment.CommiessionCurrency(response.data[0].Currency);
                                    self.Payment.VoucherNo(response.data[0].VoucherRoleO);
                                    self.Payment.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Payment.BankCode(null);
                                self.Payment.BankName(null);
                                self.Payment.BankAccount(null);
                                self.Payment.CommiessionCurrency(null);
                                self.Payment.VoucherNo(null);
                                self.Payment.PayDate(null);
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
                                        { name: "Name", description: "名称", width: 180 },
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


                //表格 - 漏斗
                {

                    /////////////报销类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedReimbursementTypeNameEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                    { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                        line.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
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
                        }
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
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                        self.changeLineDepartmentEvent = function (obj, value) {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
                                return;
                            }
                        }
                    }

                    /////////////分摊选择人员/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectUserEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                            { name: "OrganizationName", description: "部门名称", width: 100 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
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
                                    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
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
                        }
                    }
                    //////////////////////////单据类型//////////////////////
                    {
                        self.selectOrder = function () {
                            var htmlContent = Common.Utilities.getHtmlString("Views/Cash/selectOrderType.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var args = {
                                init: {
                                    title: "选择来源单据",
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    //选择订单
                                    showReiEvent: function () { var thisSelf = this; selectReiEvent(); thisSelf.closing(); },
                                    showBroEvent: function () { var thisSelf = this; selectBroEvent(); thisSelf.closing(); },
                                    //selectExternalOrderEvent: function () { var thisSelf = this; showExternalOrder(); thisSelf.closing(); },
                                    cancel: function () {
                                        var thisSelf = this;
                                        self.closing();
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        }
                    }
                    ///////////////////////报销单///////////////////////////////////////////////
                    {
                        //报销单
                        var selectReiEvent = function (line, conditions) {
                            try {
                                if (Common.Utilities.isEmpty(self.Payment.InvCompanyId())) {
                                    app.message('请选择记账公司');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "FinalState", Operation: "EQUAL", ConditionValue: "W", Relationship: "AND" },//未完结
                                    { FieldName: "IsJE", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },//已记账
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },//记账公司
                                    { FieldName: "Amount", Operation: "GRATER_THAN", ConditionValue: 0, Relationship: "AND" },//需要付款的
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Reimbursement/GetRecords",
                                    isSingle: false,
                                    title: "选择报销单",
                                    searchField: "单据编号",
                                    primaryKey: "DocEntry",
                                    init: {
                                        fields: [
                                            { name: "DocEntry", description: "单据编号", width: 100 },
                                            { name: "Amount", description: "需支付金额", width: 100 },
                                            { name: "CostTypeName", description: "费用类型", width: 100 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.DocEntry = ko.observable(entity.DocEntry);
                                        myself.Amount = ko.observable(entity.Amount);
                                        myself.ObjectType = ko.observable(entity.ObjectType);
                                        myself.CostTypeName = ko.observable(entity.CostTypeName);
                                        //myself.CompanyId = ko.observable(entity.CompanyId);
                                        //myself.CompanyName = ko.observable(entity.CompanyName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedDatas) {

                                        selectedDatas.forEach(function (selectedData) {
                                            self.PaymentLineGridView.addRow({
                                                DocEntry: self.Payment.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                                UIStatus: "New",
                                                BaseEntry: selectedData.DocEntry,
                                                BaseType: selectedData.ObjectType,
                                                BaseTypeName: '费用报销',
                                                Amount: selectedData.Amount
                                            });
                                        });
                                        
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
                        self.changeReiEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.BaseEntry(null);
                                    line.BaseType(null);
                                    line.Amount(null);
                                    return;
                                }
                                app.loading(true);
                                selectReiEvent(line);
                                //var conditions = [
                                //    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                                //];
                                ////获取执行人
                                //var criteria = {
                                //    type: "Search",
                                //    Parameter: {
                                //        LoadChildren: "NoLoad",
                                //        Conditions: conditions,
                                //    },
                                //};
                                //var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                                //if (response.RecordCount >= 1) {
                                //    if (response.RecordCount === 1) {
                                //        line.EmployeeId(response.data[0].EmployeeId);
                                //        line.EmployeeName(response.data[0].EmployeeName);
                                //        line.InvOrganizationCode(response.data[0].OrganizationCode);
                                //        line.InvOrganizationName(response.data[0].OrganizationName);
                                //    } else {
                                //        self.selectUserEvent(line, conditions);
                                //    }
                                //} else {
                                //    line.EmployeeId(null);
                                //    line.EmployeeName(null);
                                //    line.InvOrganizationCode(null);
                                //    line.InvOrganizationName(null);
                                //    app.message("您输入的值不存在，请重新输入");
                                //}
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }
                    }

                    ////////////////////////借款单//////////////////////////////////////////////
                    {
                        //获取执行人
                        var selectBroEvent = function (line, conditions) {
                            try {
                                var args = {
                                    url: "api/Borrow/GetOpenBorrowList",
                                    isSingle: false,
                                    title: "未清的借款单",
                                    searchField: "名称",
                                    primaryKey: "DocEntry",
                                    init: {
                                        fields: [
                                            { name: "DocEntry", description: "借款单号", width: 100 },
                                            { name: "CreateDate", description: "借款日期", width: 80 },
                                            { name: "Amount", description: "借款金额", width: 100 },
                                            { name: "OpenAmount", description: "未还金额", width: 100 },
                                            { name: "Remarks", description: "借款用途", width: 100 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.ObjectType = ko.observable(entity.ObjectType);
                                        myself.DocEntry = ko.observable(entity.DocEntry);
                                        myself.CreateDate = ko.observable(entity.CreateDate);
                                        myself.Amount = ko.observable(entity.Amount);
                                        myself.OpenAmount = ko.observable(entity.OpenAmount);
                                        myself.Remarks = ko.observable(entity.Remarks);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: []
                                    },
                                    selectedCallBack: function (selectedDatas) {
                                        selectedDatas.forEach(function (selectedData) {
                                            self.PaymentLineGridView.addRow({
                                                DocEntry: self.Payment.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                                UIStatus: "New",
                                                BaseEntry: selectedData.DocEntry,
                                                BaseType: selectedData.ObjectType,
                                                BaseTypeName: '借款单',
                                                Amount: selectedData.Amount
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

                        //值改变时触发
                        var changeBroEvent = function (line, value) {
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
                                    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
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
                        }
                    }
                    /////////////////////////////未清需要付款的/////////////////////////////
                    {
                        self.selectOrderEvent = function (line, conditions) {
                            try {
                                if (Common.Utilities.isEmpty(self.Payment.InvCompanyId())) {
                                    app.message('请选择记账公司');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },//记账公司                                    
                                ];
                                var args = {
                                    url: "api/Payment/GetOpenOrder",
                                    isSingle: false,
                                    title: "需要付款单据",
                                    searchField: "名称",
                                    primaryKey: "DocEntry",
                                    init: {
                                        fields: [
                                            { name: "ObjectTypeName", description: "单据名称", width: 100 },
                                            { name: "DocNum", description: "单据单号", width: 100 },
                                            { name: "ReimbursementTypeName", description: "费用名称", width: 100 },
                                            { name: "Amount", description: "支付金额", width: 100 },
                                            { name: "Creator", description: "申请人", width: 100 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.ObjType = ko.observable(entity.ObjType);
                                        myself.ObjectTypeName = ko.observable(entity.ObjectTypeName);
                                        myself.DocEntry = ko.observable(entity.DocEntry);
                                        myself.DocNum = ko.observable(entity.DocNum);
                                        myself.Creator = ko.observable(entity.Creator);
                                        myself.Amount = ko.observable(entity.Amount);
                                        myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                        myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                        myself.BPCode = ko.observable(entity.BPCode);
                                        myself.BPName = ko.observable(entity.BPName);
                                        myself.AccountCode = ko.observable(entity.AccountCode);
                                        myself.Bank = ko.observable(entity.Bank);
                                        myself.AccountName = ko.observable(entity.AccountName);
                                        myself.Currency = ko.observable(entity.Currency);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedDatas) {
                                        selectedDatas.forEach(function (selectedData) {
                                            self.PaymentLineGridView.addRow({
                                                DocEntry: self.Payment.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Payment.PaymentLines().concat(DeleteDataList)),
                                                UIStatus: "New",
                                                BaseEntry: selectedData.DocEntry,
                                                BaseNum: selectedData.DocNum,
                                                BaseType: selectedData.ObjType,
                                                BaseTypeName: selectedData.ObjectTypeName,
                                                Amount: selectedData.Amount,
                                                ReimbursementTypeName: selectedData.ReimbursementTypeName,
                                                ReimbursementTypeCode: selectedData.ReimbursementTypeCode,
                                                CreatorId: selectedData.CreatorId,
                                                Creator: selectedData.Creator

                                            });
                                            if (Common.Utilities.isEmpty(self.Payment.BPCode()) && !Common.Utilities.isEmpty(selectedData.BPCode)) {
                                                self.Payment.BPCode(selectedData.BPCode);
                                                self.Payment.BPName(selectedData.BPName);
                                            }
                                            if (Common.Utilities.isEmpty(self.Payment.AccountCode()) && !Common.Utilities.isEmpty(selectedData.AccountCode)) {
                                                self.Payment.AccountCode(selectedData.AccountCode);
                                            }
                                            if (Common.Utilities.isEmpty(self.Payment.Bank()) && !Common.Utilities.isEmpty(selectedData.Bank)) {
                                                self.Payment.Bank(selectedData.Bank);
                                            }
                                            if (Common.Utilities.isEmpty(self.Payment.AccountName()) && !Common.Utilities.isEmpty(selectedData.AccountName)) {
                                                self.Payment.AccountName(selectedData.AccountName);
                                            }
                                            if (Common.Utilities.isEmpty(self.Payment.Currency()) && !Common.Utilities.isEmpty(selectedData.Currency)) {
                                                self.Payment.Currency(selectedData.Currency);
                                            }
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

                        //值改变时触发
                        self.changeOrderEvent = function (line, value) {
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
                                    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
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
                        }
                    }
                }

            }


        };
        return PaymentViewModel;
    });