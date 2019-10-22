require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessTravelModel: "Views/Models/BusinessTravelModel"
    },
});
define(['Enumerator', 'BusinessTravelModel'],
    function (Enumerator, BusinessTravelModel) {
        var BusinessTravelViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BusinessTravelInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BusinessTravelModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否有复核权限
            self.iscfo = ko.observable(false);
            if (app.user.isCFO() === "Yes" || app.user.userType() === "Manager") {
                self.iscfo(true);
            }

            //是否是超管
            self.isManager = ko.observable(false);
            if (app.user.userType() === "Manager") {
                self.isManager(true);
            }
            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //是否复核
            self.IsInspectAgainFlag = ko.observable(false);
            self.IsInspectAgainFlag.subscribe(function (val) {
                if (self.BusinessTravel.IsInspectAgain() === "No" || self.BusinessTravel.IsInspectAgain() === "N") {
                    if (val) {
                        app.message("确定复核?", "YesNo", function (result) {
                            if (result) {
                                //app.BusinessTravelClose(args);
                                self.DoInspectAgain();
                            }
                            else {
                                self.IsInspectAgainFlag(false);
                            }
                        });
                    }
                }
            });

            //收款核销
            self.BusinessTravel = new myModel.BusinessTravel({});

            //列表
            self.BusinessTravelLineGridView = new MagicBox.GridView();
            //列表1【报销明细】
            self.BusinessTravelLineGridView1 = new MagicBox.GridView();
            //列表2【冲销明细】
            self.BusinessTravelLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.BusinessTravelLineGridView3 = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);

            //标记审批阶段可以修改数据
            self.canEditData = ko.observable(false);
            self.ApproveFlag = ko.observable(false);
            if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                self.isSave(true);
                self.canEditData(true);
                self.OrderDisable(false);
                self.ApproveFlag(options.ApproveFlag);
            }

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
                writeOffAmountTotal: ko.observable(0)
            }

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.BusinessTravelLineGridView.initializer({
                            objectName: "BusinessTravelLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.BusinessTravelLine,
                            models: self.BusinessTravel.BusinessTravelLines,
                        });

                        //gridView1 初始化【报销明细】
                        self.BusinessTravelLineGridView1.initializer({
                            objectName: "BusinessTravelLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.BusinessTravelLine,
                            models: self.BusinessTravel.BusinessTravelLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.BusinessTravelLineGridView2.initializer({
                            objectName: "BusinessTravelLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.BusinessTravelRepaymentLine,
                            models: self.BusinessTravel.BusinessTravelRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.BusinessTravelLineGridView3.initializer({
                            objectName: "BusinessTravelLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.BusinessTravelDividingLine,
                            models: self.BusinessTravel.BusinessTravelDividingLines,
                        });

                    }

                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.BusinessTravel, "", self.BusinessTravel);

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
                                    Common.Utilities.ajax("api/BusinessTravel/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.BusinessTravel, response.data[0], self.BusinessTravel);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        app.message(error);
                                    });
                                }
                                break;
                            case "SearchNew"://根据单据号加载
                                {
                                    var _criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/BusinessTravel/GetRecords", JSON.stringify(_criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.BusinessTravel, response.data[0], self.BusinessTravel);
                                            self.BusinessTravel.Approve("No");
                                            self.BusinessTravel.ApproveStatus(null);
                                            self.BusinessTravel.Canceled("No");
                                            self.BusinessTravel.Closed("No");
                                            self.BusinessTravel.DocStatus("Open");
                                            self.BusinessTravel._IsApproving("No");
                                            self.BusinessTravel.FinalState("Waitting");
                                            self.BusinessTravel.UIStatus("New");
                                            self.BusinessTravel.OriginalDocEntry(self.BusinessTravel.DocEntry());
                                            self.BusinessTravel.DocEntry(Common.Utilities.GetMaxDocEntry("BusinessTravel"));
                                            self.BusinessTravel.DocNum(self.BusinessTravel.DocEntry());

                                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
                                                item.DocEntry(self.BusinessTravel.DocEntry());
                                                item.UIStatus("New");
                                            });
                                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelLines(), function (item, index) {
                                                item.DocEntry(self.BusinessTravel.DocEntry());
                                                item.UIStatus("New");
                                            });
                                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelRepaymentLines(), function (item, index) {
                                                item.DocEntry(self.BusinessTravel.DocEntry());
                                                item.UIStatus("New");
                                            });

                                            if (self.BusinessTravel.IsRepaymentBorrow() === "Yes" || self.BusinessTravel.IsRepaymentBorrow() === "Y") {
                                                self.checkStatus.ischecked(true);
                                            }
                                            self.isSave(true);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                        var borrowBalanceflagData = ko.observable(false);
                        //获取借款余额
                        Common.Utilities.ajax("api/Borrow/GetBorrowBalance", JSON.stringify(""), function (response) {
                            self.borrowBalance(response.data);
                            borrowBalanceflagData(true);
                        }, function (error) {
                            app.message(error);
                        });

                    }


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinessTravelLineGridView.loading();
                        var State1 = self.BusinessTravelLineGridView1.loading();
                        var State2 = self.BusinessTravelLineGridView2.loading();
                        var State3 = self.BusinessTravelLineGridView3.loading();
                        if (flagData() === true && borrowBalanceflagData() === true && State === false && State1 === false && State2 === false && State3 === false) {
                            if (self.BusinessTravel.Canceled() === "Yes"//单据已取消
                                || self.BusinessTravel.DocStatus() === "Close"//单据已关闭
                                || (self.BusinessTravel.DocStatus() === "Open"
                                    && self.BusinessTravel.Approve() === "Yes"
                                    && self.BusinessTravel.ApproveStatus() !== "Rejected")
                                || (self.BusinessTravel.UIStatus() !== "New"
                                    && self.BusinessTravel.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                || self.ApproveFlag()
                            ) {
                                self.OrderDisable(true);
                                if (self.canEditData() && !self.ApproveFlag()) {
                                    self.OrderDisable(false);
                                }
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

                            console.log("line computed");

                            self.sum.qtyTotal(0)
                            self.sum.amountTotal(0);
                            self.sum.costAmountTotal(0);
                            self.sum.costQtyTotal(0);
                            self.sum.writeOffBorrowTotal(0);
                            self.sum.writeOffAmountTotal(0);

                            //费用明细
                            for (var i in self.BusinessTravel.BusinessTravelLines()) {
                                var line = self.BusinessTravel.BusinessTravelLines()[i];
                                console.log("line computed BusinessTravelLine");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                    self.sum.costQtyTotal((self.sum.costQtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                }
                            }

                            //分摊明细
                            for (var i in self.BusinessTravel.BusinessTravelDividingLines()) {
                                var line = self.BusinessTravel.BusinessTravelDividingLines()[i];
                                console.log("line computed BusinessTravelDividingLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲销明细
                            for (var i in self.BusinessTravel.BusinessTravelRepaymentLines()) {
                                var line = self.BusinessTravel.BusinessTravelRepaymentLines()[i];
                                console.log("line computed BusinessTravelRepaymentLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffBorrowTotal((self.sum.writeOffBorrowTotal() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAmountTotal((self.sum.writeOffAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //记录状态
                            var uiStatus = self.BusinessTravel.UIStatus();
                            var status = self.BusinessTravel.Status();
                            self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(self.BusinessTravel.AllowanceAmount())).Digits2());
                            self.BusinessTravel.ReimbursementAmount(self.sum.costAmountTotal());
                            self.BusinessTravel.WriteOffAmount(self.sum.writeOffAmountTotal());
                            self.BusinessTravel.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal()).Digits2());

                            //回写状态
                            self.BusinessTravel.UIStatus(uiStatus);
                            self.BusinessTravel.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave() && !self.OrderDisable()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BusinessTravelClose(args);
                        }
                    });
                }
                else {
                    app.BusinessTravelClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("BusinessTravel"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());

                bindUIModel.InvCompanyId(app.user.company());
                bindUIModel.InvCompanyName(app.user.companyname());
                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());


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

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //保存前验证
                        {
                            if (Common.Utilities.isEmpty(self.BusinessTravel.ReimbursementType())) {
                                app.message("请选择报销类型");
                                return false;
                            }
                            if (self.BusinessTravel.ReimbursementType() === "Share") {
                                if (Common.Utilities.isEmpty(self.BusinessTravel.ShareType())) {
                                    app.message("请选择分摊类型");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.PayType())) {
                                app.message("请选择分支付方式");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }

                            if (self.BusinessTravel.CostTypeType() === "Car") {
                                if (Common.Utilities.isEmpty(self.BusinessTravel.VehicleCode())) {
                                    app.message("请选择费用车辆");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }

                            if (self.BusinessTravel.BusinessTravelLines().length <= 0) {
                                app.message("请添加报销明细");
                                return false;
                            }
                            if (self.BusinessTravel.ReimbursementType() === "Share") {
                                if (self.BusinessTravel.BusinessTravelDividingLines().length <= 0) {
                                    app.message("请添加分摊明细");
                                    return false;
                                }
                            }
                            if (self.BusinessTravel.IsRepaymentBorrow() === "Yes") {
                                if (self.BusinessTravel.BusinessTravelRepaymentLines().length <= 0) {
                                    app.message("请添加冲销明细");
                                    return false;
                                }
                            }
                        }
                        //验证明细内容-报销明细
                        {
                            var isNull = false;
                            $.each(self.BusinessTravel.BusinessTravelLines(), function (index, data) {
                                if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择费用名称");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.DocDate())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择费用日期");
                                    isNull = true;
                                    return false;
                                }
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
                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelRepaymentLines(), function (data, index) {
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
                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.InvOrganizationCode())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请选择分摊部门");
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
                        if (self.BusinessTravel.ReimbursementAmount() - self.BusinessTravel.WriteOffAmount() !== self.BusinessTravel.Amount()) {
                            app.message("报销金额 - 冲销金额 ！= 需支付金额");
                            return false;
                        }
                        ////验证明细表格是否有其他（费用名称）
                        //{
                        //    var ReimbursementType = "";
                        //    ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelLines(), function (item, index) {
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
                        self.BusinessTravel.BusinessTravelLines().push(line);
                    });
                    DeleteDataList2.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelRepaymentLines().push(line);
                    });
                    DeleteDataList3.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelDividingLines().push(line);
                    });

                    Common.Utilities.ajax("api/BusinessTravel/Save", ko.toJSON(self.BusinessTravel),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.BusinessTravel, response.data, self.BusinessTravel);
                                if (options.Method === "Search") {
                                    app.loading(false);
                                    self.isSave(false);
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.BusinessTravel(response.data));
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!'); app.loading(false);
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

                }

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.BusinessTravel.Canceled("Yes");
                                self.BusinessTravel.ApproveStatus("Rejected");
                                self.BusinessTravel.FinalState("Finish");
                                self.BusinessTravel.UpdatorId(app.user.userId());
                                self.BusinessTravel.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.BusinessTravel.UIStatus("Modify");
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
                                if (Common.Utilities.isEmpty(self.BusinessTravel.VoucherNo())) {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.PayDate())) {
                                    app.message("处理日期不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.BankName())) {
                                    app.message("请选择受理银行！");
                                    return false;
                                }
                                app.loading(true);
                                self.BusinessTravel.Canceled("No");
                                self.BusinessTravel.Closed("Yes");
                                self.BusinessTravel.DocStatus("Close");
                                self.BusinessTravel.ApproveStatus("Approved");
                                self.BusinessTravel.FinalState("Finish");
                                self.BusinessTravel.UIStatus("Modify");
                                self.BusinessTravel.UpdatorId(app.user.userId());
                                self.BusinessTravel.UpdateDate(new Date().format("yyyy-MM-dd"));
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
                    self.BusinessTravel.IsInspectAgain("Yes");
                    self.BusinessTravel.InspectUserId(app.user.userId());
                    self.BusinessTravel.InspectUserName(app.user.userName());
                    self.BusinessTravel.UIStatus("Modify");
                    self.saveEvent();
                };

                //打印                
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.BusinessTravel.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.BusinessTravel.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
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
                            self.BusinessTravelLineGridView.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList)),
                                Currency: "CNY",
                                DetailType: "Traffic",
                                ReimbursementTypeCode: "JTF",
                                ReimbursementTypeName: "交通费",
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.BusinessTravelLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView.deleteRow();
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
                            self.BusinessTravelLineGridView.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList1)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList1)),
                                Currency: "CNY",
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
                            var line = self.BusinessTravelLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList1.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView.deleteRow();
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

                            var conds = [];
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
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        self.BusinessTravelLineGridView2.addRow({
                                            DocEntry: self.BusinessTravel.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelRepaymentLines().concat(DeleteDataList)),
                                            VisOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelRepaymentLines().concat(DeleteDataList)),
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
                            var line = self.BusinessTravelLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView2.deleteRow();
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
                            self.BusinessTravelLineGridView3.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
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
                            var line = self.BusinessTravelLineGridView3.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView3.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //上传文件
                self.uploadComplatedEvent = function (line, fileObject) {
                    try {
                        var files = "";
                        line.Imgs(files + fileObject[0].filePath);
                        line.ImgName(files + fileObject[0].rawFileName);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.BusinessTravel.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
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
                        ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
                            item.DocDate(self.EditText());
                        });
                    };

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

                                            Common.Utilities.ajax("api/User/GetUserListForOrganization", JSON.stringify(line.code()),
                                                function (res) {
                                                    if (res.RecordCount > 0) {

                                                        //自动添加行
                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                            self.BusinessTravelLineGridView3.addRow({
                                                                DocEntry: self.BusinessTravel.DocEntry(),
                                                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                                                VisOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                                                InvCompanyCode: item.CompanyId,
                                                                InvCompanyName: item.CompanyName,
                                                                InvOrganizationCode: item.OrganizationCode,
                                                                InvOrganizationName: item.OrganizationName,
                                                                UserId: item.UserId,
                                                                UserName: item.UserName,
                                                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                                                UIStatus: "New"
                                                            });
                                                        });
                                                    }

                                                },
                                                function (err) {
                                                    app.message(err);
                                                });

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
                                        if (Common.Utilities.isEmpty(line["公司"])) {
                                            app.message("EXCEL表中不存在【公司】数据列，请检查");
                                            return;
                                        }
                                        if (Common.Utilities.isEmpty(line["部门"])) {
                                            app.message("EXCEL表中不存在【部门】数据列，请检查");
                                            return;
                                        }
                                        if (Common.Utilities.isEmpty(line["姓名"])) {
                                            app.message("EXCEL表中不存在【姓名】数据列，请检查");
                                            return;
                                        }

                                        var newLine = self.BusinessTravelLineGridView3.addRow({
                                            DocEntry: self.BusinessTravel.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                            VisOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                            Count: line["数量"],
                                            Amount: line["金额"],
                                            DocDate: line["分摊日期"],
                                            UIStatus: "New"
                                        });

                                        var InvCompanyName = line["公司"];
                                        var InvOrganizationName = line["部门"];
                                        var UserName = line["姓名"];

                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyName", Operation: "CONTAIN", ConditionValue: InvCompanyName, Relationship: "AND" },
                                            { FieldName: "OrganizationName", Operation: "CONTAIN", ConditionValue: InvOrganizationName, Relationship: "AND" },
                                            { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: UserName, Relationship: "AND" },
                                        ];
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
                                        Common.Utilities.ajaxWithData("api/User/GetUsers", criteria, requestData, function (response, requestData) {
                                            if (response.RecordCount >= 1) {
                                                requestData.newLine.InvCompanyCode(response.data[0].CompanyId);
                                                requestData.newLine.InvCompanyName(response.data[0].CompanyName);
                                                requestData.newLine.InvOrganizationCode(response.data[0].OrganizationCode);
                                                requestData.newLine.InvOrganizationName(response.data[0].OrganizationName);
                                                requestData.newLine.UserId(response.data[0].UserId);
                                                requestData.newLine.UserName(response.data[0].UserName);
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

                            }

                            reader.readAsArrayBuffer(file);

                        } catch (e) {
                            app.message(e);
                        }

                    }

                }


                //银行水单上传文件
                self.bankDebitUploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.BusinessTravel.Attachments(fileObject[0].filePath);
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

            //漏斗事件
            {

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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
                                { FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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

                /////////////所属公司/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectCompanyEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var cons = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" }
                            ];

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: cons,
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "所属公司",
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
                                        obj.InvCompanyId(line.code());
                                        obj.InvCompanyName(line.name());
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
                    self.changeCompanyEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvCompanyId(null);
                            obj.InvCompanyName(null);
                            return;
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

                /////////////收款公司/////////////////////////////////////////////////////////
                {
                    //收款公司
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
                                title: "收款公司",
                                searchField: "名称",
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

                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions, arg1, arg2, arg3) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];

                            if (self.BusinessTravel.PaymentType() === "Company") {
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
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.BusinessTravel.BankCode(selectedData.Code);
                                    self.BusinessTravel.BankName(selectedData.BankName);
                                    self.BusinessTravel.BankAccount(selectedData.Account);
                                    self.BusinessTravel.CommiessionCurrency(selectedData.Currency);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.BusinessTravel.BankCode(null);
                                        self.BusinessTravel.BankName(null);
                                        self.BusinessTravel.BankAccount(null);
                                        self.BusinessTravel.CommiessionCurrency(null);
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
                                self.BusinessTravel.BankCode(null);
                                self.BusinessTravel.BankName(null);
                                self.BusinessTravel.BankAccount(null);
                                self.BusinessTravel.CommiessionCurrency(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.BusinessTravel.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.BusinessTravel.PaymentType() === "Company") {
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
                                    self.BusinessTravel.BankCode(response.data[0].Code);
                                    self.BusinessTravel.BankName(response.data[0].BankName);
                                    self.BusinessTravel.BankAccount(response.data[0].Account);
                                    self.BusinessTravel.CommiessionCurrency(response.data[0].Currency);
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.BusinessTravel.BankCode(null);
                                self.BusinessTravel.BankName(null);
                                self.BusinessTravel.BankAccount(null);
                                self.BusinessTravel.CommiessionCurrency(null);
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
                                            { name: "Name", description: "名称", width: 100 },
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

                    /////////////分摊明细选择所属公司/////////////////////////////////////////////////////////
                    {
                        //选择部门
                        self.selectLineCompanyEvent = function (obj) {
                            try {
                                app.loading(true);
                                var treeId = "#" + self.modelId + "-Organizationtree";
                                MagicBox.Tree.initializer(treeId);
                                var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                                //使用正则全部匹配
                                var reg = new RegExp("HtmlStringTemplate", "g");
                                var newString = self.modelId;
                                htmlContent = htmlContent.replace(reg, newString);
                                var cons = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" }
                                ];

                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: cons,
                                    },
                                };

                                var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                                var organizationUser = ko.mapping.fromJS(result);

                                var args = {
                                    init: {
                                        title: "所属公司",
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
                                            obj.InvCompanyId(line.code());
                                            obj.InvCompanyName(line.name());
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
                        self.changeLineCompanyEvent = function (obj, value) {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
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
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: obj.InvCompanyCode() },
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
                                    url: "api/User/GetUsers",
                                    isSingle: true,
                                    title: "选择分摊人员",
                                    searchField: "名称",
                                    primaryKey: "UserName",
                                    init: {
                                        fields: [
                                            { name: "UserName", description: "人员名称", width: 100 },
                                            { name: "OrganizationName", description: "部门名称", width: 100 },
                                            { name: "OrganizationCode", description: "部门编码", width: 100 },
                                            { name: "UserId", description: "人员编码", width: 80 },
                                            //{ name: "CompanyId", description: "公司编码", width: 100 },
                                            //{ name: "CompanyName", description: "公司名称", width: 100 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.UserId = ko.observable(entity.UserId);
                                        myself.UserName = ko.observable(entity.UserName);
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
                                        line.UserId(selectedData.UserId);
                                        line.UserName(selectedData.UserName);
                                        line.InvOrganizationCode(selectedData.OrganizationCode);
                                        line.InvOrganizationName(selectedData.OrganizationName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.UserId(null);
                                            line.UserName(null);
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
                                    line.UserId(null);
                                    line.UserName(null);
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
                                var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.UserId(response.data[0].UserId);
                                        line.UserName(response.data[0].UserName);
                                        line.InvOrganizationCode(response.data[0].OrganizationCode);
                                        line.InvOrganizationName(response.data[0].OrganizationName);
                                    } else {
                                        self.selectUserEvent(line, conditions);
                                    }
                                } else {
                                    line.UserId(null);
                                    line.UserName(null);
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
        return BusinessTravelViewModel;
    });