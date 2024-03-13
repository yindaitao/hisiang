require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessTravelRequestModel: "Views/Models/BusinessTravelRequestModel",
    },
});
define(['Enumerator', 'BusinessTravelRequestModel'],
    function (Enumerator, BusinessTravelRequestModel) {
        var BusinessTravelRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BusinessTravelRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new BusinessTravelRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.BusinessTravelRequest = new myModel.BusinessTravelRequest({});

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //列表
            self.BusinessTravelRequestLineGridView = new MagicBox.GridView();
            //列表1【报销明细】
            self.BusinessTravelRequestLineGridView1 = new MagicBox.GridView();
            //列表2【冲销明细】
            self.BusinessTravelRequestLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.BusinessTravelRequestLineGridView3 = new MagicBox.GridView();
            //列表【文件管理】
            self.BusinessTravelRequestLineGridView4 = new MagicBox.GridView();
            //列表5【冲应付明细】
            self.BusinessTravelRequestLineGridView5 = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);
            //应付款余额
            self.accountsPayableBalance = ko.observable(0);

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
                //冲应付明细---应付款
                writeOffAccountsPayable: ko.observable(0),
                writeOffAccountsPayableTotal: ko.observable(0)
            }
            //分摊行合计
            self.lineTotal = ko.observable("");

            var flagData = ko.observable(false);
            var borrowBalanceflagData = ko.observable(false);
            var accountsPayableBalanceflagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.BusinessTravelRequestLineGridView.initializer({
                            objectName: "BusinessTravelRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.BusinessTravelRequestLine,
                            models: self.BusinessTravelRequest.BusinessTravelRequestLines,
                        });

                        //gridView1 初始化【报销明细】
                        self.BusinessTravelRequestLineGridView1.initializer({
                            objectName: "BusinessTravelRequestLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.BusinessTravelRequestLine,
                            models: self.BusinessTravelRequest.BusinessTravelRequestLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.BusinessTravelRequestLineGridView2.initializer({
                            objectName: "BusinessTravelRequestLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.BusinessTravelRequestRepaymentLine,
                            models: self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.BusinessTravelRequestLineGridView3.initializer({
                            objectName: "BusinessTravelRequestLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.BusinessTravelRequestDividingLine,
                            models: self.BusinessTravelRequest.BusinessTravelRequestDividingLines,
                        });

                        //gridView4 初始化列表【文件管理】
                        self.BusinessTravelRequestLineGridView4.initializer({
                            objectName: "BusinessTravelRequestLineGridView4",
                            tableId: self.modelId + "-gridview4",
                            isNavigator: false,
                            model: myModel.BusinessTravelRequestAttLine,
                            models: self.BusinessTravelRequest.BusinessTravelRequestAttLines,
                        });

                        //gridView5 初始化【冲应付明细】
                        self.BusinessTravelRequestLineGridView5.initializer({
                            objectName: "BusinessTravelRequestLineGridView5",
                            tableId: self.modelId + "-gridview5",
                            isNavigator: false,
                            model: myModel.BusinessTravelRequestAccountsPayableLine,
                            models: self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines,
                        });

                    }

                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.BusinessTravelRequest, "", self.BusinessTravelRequest);
                                    OpenBorrow(self.BusinessTravelRequest.CreatorId());
                                    OpenAccountsPayable(self.BusinessTravelRequest.CreatorId());
                                    borrowBalanceflagData(true);
                                    accountsPayableBalanceflagData(true);
                                    flagData(true);
                                }
                                break;
                            default://  case "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }


                    }


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinessTravelRequestLineGridView.loading();
                        var State1 = self.BusinessTravelRequestLineGridView1.loading();
                        var State2 = self.BusinessTravelRequestLineGridView2.loading();
                        var State3 = self.BusinessTravelRequestLineGridView3.loading();
                        var State4 = self.BusinessTravelRequestLineGridView4.loading();
                        var State5 = self.BusinessTravelRequestLineGridView5.loading();
                        if (flagData() === true && borrowBalanceflagData() === true && State === false && State1 === false && State2 === false && State3 === false && State4 === false
                            && State5 === false) {
                            if ((self.BusinessTravelRequest.Canceled() === "Yes"//单据已取消
                                || self.BusinessTravelRequest.DocStatus() === "Close"//单据已关闭
                                || (self.BusinessTravelRequest.DocStatus() === "Open"
                                    && self.BusinessTravelRequest.Approve() === "Yes"
                                    && self.BusinessTravelRequest.ApproveStatus() !== "Rejected")
                                || (self.BusinessTravelRequest.UIStatus() !== "New"
                                    && self.BusinessTravelRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager" || app.user.userId() === 28 //谷总可见
                                || (self.BusinessTravelRequest.CreatorId() !== undefined && self.BusinessTravelRequest.CreatorId().toString() === app.user.userId())
                                || self.baseFrom() === "approveNote"
                            ) {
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
                            self.sum.writeOffAccountsPayable(0);
                            self.sum.writeOffAccountsPayableTotal(0);

                            //费用明细
                            for (var i in self.BusinessTravelRequest.BusinessTravelRequestLines()) {
                                var line = self.BusinessTravelRequest.BusinessTravelRequestLines()[i];
                                console.log("line computed BusinessTravelRequestLine");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                    self.sum.costQtyTotal((self.sum.costQtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                }
                                //如果税率和金额不为空，计算不含税金额和税额
                                if (!Common.Utilities.isEmpty(line.Amount()) && !Common.Utilities.isEmpty(line.VatRate())) {
                                    line.AmountVat(Common.Convert.ToDouble(line.Amount() - line.Amount() / (1 + line.VatRate())).Digits2());
                                    line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() / (1 + line.VatRate())).Digits2());
                                } else {
                                    line.AmountVat(null);
                                    line.AmountBeforeVat(null);
                                }
                            }

                            //分摊明细
                            for (var i in self.BusinessTravelRequest.BusinessTravelRequestDividingLines()) {
                                var line = self.BusinessTravelRequest.BusinessTravelRequestDividingLines()[i];
                                console.log("line computed BusinessTravelRequestDividingLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                            //行合计
                            self.lineTotal("");
                            self.lineTotal("行合计：" + self.sum.qtyTotal());

                            //冲销明细
                            for (var i in self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines()) {
                                var line = self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines()[i];
                                console.log("line computed BusinessTravelRequestRepaymentLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffBorrowTotal((self.sum.writeOffBorrowTotal() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAmountTotal((self.sum.writeOffAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲应付明细
                            for (var i in self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines()) {
                                var line = self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffAccountsPayable((self.sum.writeOffAccountsPayable() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAccountsPayableTotal((self.sum.writeOffAccountsPayableTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }


                            //记录状态
                            var uiStatus = self.BusinessTravelRequest.UIStatus();
                            var status = self.BusinessTravelRequest.Status();
                            //self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(self.BusinessTravelRequest.AllowanceAmount())).Digits2());
                            self.sum.costAmountTotal((self.sum.costAmountTotal()).Digits2());
                            self.BusinessTravelRequest.ReimbursementAmount(self.sum.costAmountTotal().Digits2());
                            self.BusinessTravelRequest.WriteOffAmount(self.sum.writeOffAmountTotal().Digits2());
                            self.BusinessTravelRequest.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal()).Digits2());

                            //回写状态
                            self.BusinessTravelRequest.UIStatus(uiStatus);
                            self.BusinessTravelRequest.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };

            var OpenBorrow = function (val) {
                var Creator = val.toString();
                //获取借款余额
                Common.Utilities.ajax("api/Borrow/GetBorrowBalance", Creator, function (response) {
                    self.borrowBalance(response.data);
                    borrowBalanceflagData(true);
                }, function (error) {
                    app.message(error);
                });
            }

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
                Common.Utilities.ajax("api/BusinessTravelRequest/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        OpenBorrow(response.data[0].CreatorId);
                        OpenAccountsPayable(response.data[0].CreatorId);
                        Common.Utilities.InitNewObject(myModel.BusinessTravelRequest, response.data[0], self.BusinessTravelRequest);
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
                if (self.isSave() && !self.OrderDisable()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BusinessTravelRequestClose(args);
                        }
                    });
                }
                else {
                    app.BusinessTravelRequestClose(args);
                }
            };


            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("BusinessTravelRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());

                //谷总要求  默认 差旅费用
                bindUIModel.CostTypeCode("DLFY");
                bindUIModel.CostTypeName("差旅费用");
                bindUIModel.CostTypeType("Traffic");


                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
                        ]
                    }
                };
                //获取借款余额
                var res = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                if (res.RecordCount >= 1) {
                    bindUIModel.CostTypeCode(res.data[0].Code);
                    bindUIModel.CostTypeName(res.data[0].Name);
                }

            };


            //事件处理
            {

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.BusinessTravelRequest.Canceled("Yes");
                                self.BusinessTravelRequest.UIStatus("Modify");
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
                            if (Common.Utilities.isEmpty(self.BusinessTravelRequest.ReimbursementType())) {
                                app.message("请选择报销类型");
                                return false;
                            }
                            if (self.BusinessTravelRequest.Amount() > 0) {
                                if (Common.Utilities.isEmpty(self.BusinessTravelRequest.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravelRequest.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }

                            if (self.BusinessTravelRequest.CostTypeType() === "Car") {
                                if (Common.Utilities.isEmpty(self.BusinessTravelRequest.VehicleCode())) {
                                    app.message("请选择费用车辆");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravelRequest.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            //if (Common.Utilities.isEmpty(self.BusinessTravelRequest.InvOrganizationCode())) {
                            //    app.message("请选择所属部门");
                            //    return false;
                            //}

                            if (self.BusinessTravelRequest.BusinessTravelRequestLines().length <= 0) {
                                app.message("请添加报销明细");
                                return false;
                            }
                            if (self.BusinessTravelRequest.ReimbursementType() === "Share") {
                                if (self.BusinessTravelRequest.BusinessTravelRequestDividingLines().length <= 0) {
                                    app.message("请添加分摊明细");
                                    return false;
                                }
                            }
                            if (!Common.Utilities.isEmpty(self.BusinessTravelRequest.ShareType())) {
                                if (self.BusinessTravelRequest.BusinessTravelRequestDividingLines().length <= 0) {
                                    app.message("请添加分摊明细");
                                    return false;
                                }
                            }
                            if (self.BusinessTravelRequest.IsRepaymentBorrow() === "Yes") {
                                if (self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines().length <= 0) {
                                    app.message("请添加冲销明细");
                                    return false;
                                }
                            }

                            if (self.BusinessTravelRequest.IsRepaymentAccountsPayable() === "Yes") {
                                if (self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines().length <= 0) {
                                    app.message("请添加冲应付款明细");
                                    return false;
                                }
                            }
                        }
                        //验证明细内容-报销明细
                        {
                            var isNull = false;
                            $.each(self.BusinessTravelRequest.BusinessTravelRequestLines(), function (index, data) {
                                if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择费用名称");
                                    isNull = true;
                                    return false;
                                }
                                //if (Common.Utilities.isEmpty(data.DocDate())) {
                                //    app.message("费用明细,第" + (index + 1) + "行，请选择费用日期");
                                //    isNull = true;
                                //    return false;
                                //}
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Count())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请填写单据数量");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.VatName())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择发票类型");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-冲销明细
                        {
                            ko.utils.arrayForEach(self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.BaseEntry())) {
                                    app.message("冲销明细,第" + (index + 1) + "行，请选择借款单据");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("冲销明细,第" + (index + 1) + "行，请输入冲销金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-分摊明细
                        {
                            ko.utils.arrayForEach(self.BusinessTravelRequest.BusinessTravelRequestDividingLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.EmployeeId())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请选择分摊人员");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请输入分摊金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //分摊总金额是否等于报销总金额

                        if ((self.BusinessTravelRequest.ReimbursementAmount() - self.BusinessTravelRequest.WriteOffAmount()).Digits2() !== self.BusinessTravelRequest.Amount().Digits2()) {
                            app.message("报销金额 - 冲销金额 ！= 需支付金额");
                            return false;
                        }
                        ////验证明细表格是否有其他（费用名称）
                        //{
                        //    var ReimbursementType = "";
                        //    ko.utils.arrayForEach(self.BusinessTravelRequest.BusinessTravelRequestLines(), function (item, index) {
                        //        if (index === 0) {
                        //            ReimbursementType = item.ReimbursementTypeCode();
                        //        }
                        //        if (ReimbursementType !== item.ReimbursementTypeCode()) {
                        //            app.message("费用明细不允许选择多种费用名称");
                        //            isNull = true;
                        //            return false;
                        //        }
                        //    });
                        //    if (isNull) {
                        //        return false;
                        //    }
                        //}

                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.BusinessTravelRequest.BusinessTravelRequestLines().push(line);
                    });
                    DeleteDataList1.forEach(function (line) {
                        self.BusinessTravelRequest.BusinessTravelRequestLines().push(line);
                    });
                    DeleteDataList2.forEach(function (line) {
                        self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines().push(line);
                    });
                    DeleteDataList3.forEach(function (line) {
                        self.BusinessTravelRequest.BusinessTravelRequestDividingLines().push(line);
                    });
                    DeleteDataList4.forEach(function (line) {
                        self.BusinessTravelRequest.BusinessTravelRequestAttLines().push(line);
                    });
                    DeleteDataList5.forEach(function (line) {
                        self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines().push(line);
                    });


                    var saveUrl = "";
                    if (self.baseFrom() === "approveNote") {
                        saveUrl = "api/BusinessTravelRequest/ApproveingSave";
                    } else {
                        saveUrl = "api/BusinessTravelRequest/Save";
                    }
                    Common.Utilities.ajax(saveUrl, ko.toJSON(self.BusinessTravelRequest),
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
                                        options.Models.splice(0, 0, new myModel.BusinessTravelRequest(response.data));
                                    }
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                DeleteDataList = [];
                                DeleteDataList1 = [];
                                DeleteDataList2 = [];
                                DeleteDataList3 = [];
                                DeleteDataList4 = [];
                                DeleteDataList5 = [];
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
                        if (self.BusinessTravelRequest.Canceled() !== "Yes" && self.BusinessTravelRequest.ReimbursementType() === "Share") {//没有作废的公司费用差旅报销
                            if (Common.Utilities.isEmpty(self.BusinessTravelRequest.TripEntry()) || self.BusinessTravelRequest.TripEntry() === 0) {//出差单号为空
                                var handlingMethod = function (result) {
                                    if (result) {
                                        console.log("单号为空但是提交提交提交");
                                        self.BusinessTravelRequest.Approve("Yes");
                                        self.BusinessTravelRequest.ApproveStatus("Pending");
                                        self.BusinessTravelRequest.ApprovalCount(Common.Convert.ToInt(self.BusinessTravelRequest.ApprovalCount()) + 1);
                                        self.saveEvent();
                                    }
                                };
                                app.message("尚未关联出差申请单，继续提交此申请将无法支付差旅补贴,是否继续提交？", "YesNo", handlingMethod);
                            } else {
                                console.log("单号不为空提交提交提交");
                                self.BusinessTravelRequest.Approve("Yes");
                                self.BusinessTravelRequest.ApproveStatus("Pending");
                                self.BusinessTravelRequest.ApprovalCount(Common.Convert.ToInt(self.BusinessTravelRequest.ApprovalCount()) + 1);
                                self.saveEvent();
                            }
                        } else {
                            console.log("单号不为空提交提交提交");
                            self.BusinessTravelRequest.Approve("Yes");
                            self.BusinessTravelRequest.ApproveStatus("Pending");
                            self.BusinessTravelRequest.ApprovalCount(Common.Convert.ToInt(self.BusinessTravelRequest.ApprovalCount()) + 1);
                            self.saveEvent();
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.BusinessTravelRequest, "", self.BusinessTravelRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开订单详情模块---出差
                self.showTripDetail = function (value) {
                    try {
                        //ToDo
                        app.loading(true);
                        var BaseObj = ko.observable();
                        BaseObj.DocEntry = ko.observable();
                        BaseObj.DocEntry(value.TripEntry());
                        var args = {
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "Trip",
                            BusinessObjectType: requirejs('TripViewModel'),
                            html: "Views/Trip/Trip.html",
                            baseObject: BaseObj
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.BusinessTravelRequestLineGridView.addRow({
                                DocEntry: self.BusinessTravelRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestLines().concat(DeleteDataList)),
                                Currency: "CNY",
                                Count: "1",
                                DetailType: "Traffic",
                                ReimbursementTypeCode: "JTF",
                                ReimbursementTypeName: "交通费",
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New",
                                ObjectType: "BusinessTravelRequest"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.BusinessTravelRequestLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.BusinessTravelRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelRequestLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList1 = [];

                    //添加行
                    self.newLineEvent1 = function () {
                        try {
                            self.BusinessTravelRequestLineGridView1.addRow({
                                DocEntry: self.BusinessTravelRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestLines().concat(DeleteDataList1)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestLines().concat(DeleteDataList1)),
                                Currency: "CNY",
                                Count: "1",
                                DetailType: "Other",
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent1 = function () {
                        try {
                            var line = self.BusinessTravelRequestLineGridView1.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList1.push(line);
                                self.BusinessTravelRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelRequestLineGridView1.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //gridview(冲销明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList2 = [];

                    //添加行
                    self.newLineEvent2 = function () {
                        try {
                            var Creator = self.BusinessTravel.CreatorId();
                            var conds = [
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: Creator, Relationship: "AND" },
                            ];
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
                                    //Creator,
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        var amount = self.BusinessTravelRequest.ReimbursementAmount() <= selectedData.OpenAmount ? self.BusinessTravelRequest.ReimbursementAmount() : selectedData.OpenAmount;

                                        self.BusinessTravelRequestLineGridView2.addRow({
                                            DocEntry: self.BusinessTravelRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestRepaymentLines().concat(DeleteDataList)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: selectedData.OpenAmount,
                                            BorrowDate: selectedData.CreateDate,
                                            BorrowReason: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenAmount() < newValue) {
                                                    app.message("本次还款金额不能大于未还的金额");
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
                    self.deleteLineEvent2 = function () {
                        try {
                            var line = self.BusinessTravelRequestLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.BusinessTravelRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelRequestLineGridView2.deleteRow();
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
                            self.BusinessTravelRequestLineGridView3.addRow({
                                DocEntry: self.BusinessTravelRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestDividingLines().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestDividingLines().concat(DeleteDataList3)),
                                InvCompanyCode: app.user.company(),
                                InvCompanyName: app.user.companyname(),
                                Count: 1,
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
                            var line = self.BusinessTravelRequestLineGridView3.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.BusinessTravelRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelRequestLineGridView3.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            if (value !== "Share") {
                                self.BusinessTravelRequest.ShareType("");
                                DeleteDataList3 = [];
                                self.BusinessTravelRequest.BusinessTravelRequestDividingLines().forEach(function (businessTravelRequestDividing) {
                                    //var businessTravelRequestDividing = self.BusinessTravelRequest.BusinessTravelRequestDividingLines()[a];
                                    if (businessTravelRequestDividing.UIStatus() !== "New") {
                                        businessTravelRequestDividing.UIStatus("Delete");
                                        DeleteDataList3.push(businessTravelRequestDividing);
                                        self.BusinessTravelRequest.UIStatus("Modify");
                                    } else {
                                        console.log("businessTravelRequestDividing.UIStatus() === 'New'");
                                    }

                                });
                                self.BusinessTravelRequest.BusinessTravelRequestDividingLines([]);
                            } else {

                                console.log("不需要清空分摊明细");
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(文件管理)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList4 = [];

                    //添加行
                    self.newLineEvent4 = function (obj, files) {
                        try {
                            self.BusinessTravelRequestLineGridView4.addRow({
                                DocEntry: self.BusinessTravelRequest.DocEntry(),
                                CompanyId: "seajet",
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestAttLines().concat(DeleteDataList4)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestAttLines().concat(DeleteDataList4)),
                                UploadDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                UploadUserId: app.user.userId(),
                                UploadUser: app.user.userName(),
                                Imgs: "",
                                ImgName: "",
                                UIStatus: "New",
                                ObjectType: "BusinessTravelRequest"
                            });
                            if (self.BusinessTravelRequest.UIStatus() === "Original")
                                self.BusinessTravelRequest.UIStatus("Modify");
                            self.isSave(true);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    self.saveAttachmentLine = function () { }

                    //删除行
                    self.deleteLineEvent4 = function () {
                        try {
                            var line = self.BusinessTravelRequestLineGridView4.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList4.push(line);
                                self.BusinessTravelRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelRequestLineGridView4.deleteRow();
                        } catch (e) {
                            app.message(e);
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

                                        self.BusinessTravelRequestLineGridView5.addRow({
                                            DocEntry: self.BusinessTravelRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines().concat(DeleteDataList5)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestAccountsPayableLines().concat(DeleteDataList5)),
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
                            var line = self.BusinessTravelRequestLineGridView5.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList5.push(line);
                                self.BusinessTravelRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelRequestLineGridView5.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.BusinessTravelRequest.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/BusinessTravelRequest/GetRecords", self.BusinessTravelRequest.DocEntry());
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
                        ko.utils.arrayForEach(self.BusinessTravelRequest.BusinessTravelRequestDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravelRequest.BusinessTravelRequestDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravelRequest.BusinessTravelRequestDividingLines(), function (item, index) {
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
                                                                                var avgAmount = (self.BusinessTravelRequest.ReimbursementAmount() / res.RecordCount).Digits2();
                                                                                var sumAvgAmount = 0.0;
                                                                                //自动添加行
                                                                                ko.utils.arrayForEach(res.data, function (item, index) {
                                                                                    if (res.RecordCount === (index + 1)) {
                                                                                        avgAmount = (self.BusinessTravelRequest.ReimbursementAmount() - sumAvgAmount).Digits2();
                                                                                    }
                                                                                    self.BusinessTravelRequestLineGridView3.addRow({
                                                                                        DocEntry: self.BusinessTravelRequest.DocEntry(),
                                                                                        LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestDividingLines().concat(DeleteDataList3)),
                                                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestDividingLines().concat(DeleteDataList3)),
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
                            app.loading(true);

                            reader.onload = function (e) {
                                try {
                                    var data = e.target.result;

                                    var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                        type: 'base64'
                                    });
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

                                        var newLine = self.BusinessTravelRequestLineGridView3.addRow({
                                            DocEntry: self.BusinessTravelRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestDividingLines().concat(DeleteDataList3)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravelRequest.BusinessTravelRequestDividingLines().concat(DeleteDataList3)),
                                            Count: parseFloat(line["数量"]) > 0 ? parseFloat(line["数量"]) : 1,
                                            Amount: parseFloat(line["金额"].replace(',', '')),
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

            }


            //漏斗事件
            {

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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
                                    console.log(obj.CostTypeType());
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
                                //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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

                /////////////私人费用人员选择/////////////////////////////////////////////////////////
                {
                    //私人费用人员选择
                    self.selectEmployeePersonNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },

                            ];
                            if (self.BusinessTravelRequest.ReimbursementType() === 'Person') {
                                conds.push({ FieldName: "IsPrivate", Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "私人费用",
                                searchField: "姓名",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeId", description: "工号", width: 80 },
                                        { name: "EmployeeName", description: "姓名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.EmployeePersonId(selectedData.EmployeeId);
                                    obj.EmployeePersonName(selectedData.EmployeeName);
                                    obj.InvOrganizationCode(selectedData.OrganizationCode);
                                    obj.InvOrganizationName(selectedData.OrganizationName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.EmployeePersonId(null);
                                        obj.EmployeePersonName(null);
                                        obj.InvOrganizationCode(null);
                                        obj.InvOrganizationName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeEmployeePersonName = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.EmployeePersonId(null);
                                obj.EmployeePersonName(null);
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
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.EmployeePersonId(response.data[0].EmployeeId);
                                    obj.EmployeePersonName(response.data[0].EmployeeName);
                                    obj.InvOrganizationCode(response.data[0].OrganizationCode);
                                    obj.InvOrganizationName(response.data[0].OrganizationName);
                                } else {
                                    self.selectEmployeePersonNameEvent(obj, conditions);
                                }
                            } else {
                                obj.EmployeePersonId(null);
                                obj.EmployeePersonName(null);
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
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

                /////////////出差单号选择/////////////////////////////////////////////////////////
                {
                    //出差单号选择
                    self.selectTripEntryEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "ISHRCancel", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },//HR没有作废
                                { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },//审批通过的
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },//创建人是申请人
                                { FieldName: "IsBusinessTravel", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },//没有关联差旅

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Trip/GetRecords",
                                isSingle: true,
                                title: "出差单据",
                                searchField: "出差单号",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "出差单号", width: 80 },
                                        { name: "BeginDate", description: "出发时间", width: 150 },
                                        { name: "EndDate", description: "到达时间", width: 150 },
                                        { name: "Cause", description: "出差事由", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.BeginDate = ko.observable(entity.BeginDate);
                                    myself.EndDate = ko.observable(entity.EndDate);
                                    myself.Cause = ko.observable(entity.Cause);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.TripEntry(selectedData.DocEntry);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.TripEntry(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeTripEntry = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.TripEntry(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "ISHRCancel", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },//HR没有作废
                                { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },//审批通过的
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },//创建人是申请人
                                { FieldName: "IsBusinessTravel", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },//没有关联差旅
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
                            var response = Common.Utilities.ajaxAsync("api/Trip/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.TripEntry(response.data[0].DocEntry);
                                } else {
                                    self.selectTripEntryEvent(obj, conditions);
                                }
                            } else {
                                obj.TripEntry(null);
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
                                            line.AmountVat(Common.Convert.ToDouble(line.Amount() - line.Amount() / (1 + line.VatRate())).Digits2());
                                            line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() / (1 + line.VatRate())).Digits2());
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
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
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
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Employee/GetRecords",
                                    isSingle: true,
                                    title: "选择分摊人员",
                                    searchField: "名称",
                                    primaryKey: "EmployeeName",
                                    init: {
                                        fields: [
                                            { name: "EmployeeName", description: "人员名称", width: 100 },
                                            { name: "OrganizationName", description: "部门名称", width: 100 },
                                            { name: "OrganizationCode", description: "部门编码", width: 100 },
                                            { name: "EmployeeId", description: "人员编码", width: 80 },
                                            //{ name: "CompanyId", description: "公司编码", width: 100 },
                                            //{ name: "CompanyName", description: "公司名称", width: 100 }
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
                                    { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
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
                        }
                    }

                }

            }


        };
        return BusinessTravelRequestViewModel;
    });