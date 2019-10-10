require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel"
    }
});
define(['Enumerator', 'ReimbursementRequestModel'],
    function (Enumerator, ReimbursementRequestModel) {
        var ReimbursementRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ReimbursementRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ReimbursementRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.ReimbursementRequest = new myModel.ReimbursementRequest({});

            //列表1【报销明细】
            self.ReimbursementRequestLineGridView = new MagicBox.GridView();
            //列表2【冲销明细】
            self.ReimbursementRequestLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.ReimbursementRequestLineGridView3 = new MagicBox.GridView();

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

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView1 初始化【报销明细】
                        self.ReimbursementRequestLineGridView.initializer({
                            objectName: "ReimbursementRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestLine,
                            models: self.ReimbursementRequest.ReimbursementRequestLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.ReimbursementRequestLineGridView2.initializer({
                            objectName: "ReimbursementRequestLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestRepaymentLine,
                            models: self.ReimbursementRequest.ReimbursementRequestRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.ReimbursementRequestLineGridView3.initializer({
                            objectName: "ReimbursementRequestLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestDividingLine,
                            models: self.ReimbursementRequest.ReimbursementRequestDividingLines,
                        });

                    }

                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.ReimbursementRequest, "", self.ReimbursementRequest);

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
                                    Common.Utilities.ajax("api/ReimbursementRequest/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data[0], self.ReimbursementRequest);
                                            if (self.ReimbursementRequest.IsRepaymentBorrow() === "Yes" || self.ReimbursementRequest.IsRepaymentBorrow() === "Y") {
                                                self.checkStatus.ischecked(true);
                                            }
                                            if (self.ReimbursementRequest.Code() === "QCFY") {
                                                self.isSelectVehicleManent(true);
                                            }
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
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
                                    Common.Utilities.ajax("api/ReimbursementRequest/GetRecords", JSON.stringify(_criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data[0], self.ReimbursementRequest);
                                            self.ReimbursementRequest.Approve("No");
                                            self.ReimbursementRequest.ApproveStatus(null);
                                            self.ReimbursementRequest.Canceled("No");
                                            self.ReimbursementRequest.Closed("No");
                                            self.ReimbursementRequest.DocStatus("Open");
                                            self.ReimbursementRequest._IsApproving("No");
                                            self.ReimbursementRequest.FinalState("Waitting");
                                            self.ReimbursementRequest.UIStatus("New");
                                            self.ReimbursementRequest.ApprovalCount(parseInt(self.ReimbursementRequest.ApprovalCount()) + 1);
                                            self.ReimbursementRequest.OriginalDocEntry(self.ReimbursementRequest.DocEntry());
                                            self.ReimbursementRequest.DocEntry(Common.Utilities.GetMaxDocEntry("ReimbursementRequest"));
                                            self.ReimbursementRequest.DocNum(self.ReimbursementRequest.DocEntry());

                                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                                                item.DocEntry(self.ReimbursementRequest.DocEntry());
                                                item.UIStatus("New");
                                            });
                                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (item, index) {
                                                item.DocEntry(self.ReimbursementRequest.DocEntry());
                                                item.UIStatus("New");
                                            });
                                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestLines(), function (item, index) {
                                                item.DocEntry(self.ReimbursementRequest.DocEntry());
                                                item.UIStatus("New");
                                            });


                                            if (self.ReimbursementRequest.IsRepaymentBorrow() === "Yes" || self.ReimbursementRequest.IsRepaymentBorrow() === "Y") {
                                                self.checkStatus.ischecked(true);
                                            }
                                            if (self.ReimbursementRequest.Code() === "QCFY") {
                                                self.isSelectVehicleManent(true);
                                            }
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
                        var State = self.ReimbursementRequestLineGridView.loading();
                        var State2 = self.ReimbursementRequestLineGridView2.loading();
                        var State3 = self.ReimbursementRequestLineGridView3.loading();
                        if (flagData() === true && borrowBalanceflagData() === true && State === false && State2 === false && State3 === false) {
                            if (self.ReimbursementRequest.Canceled() === "Yes"//单据已取消
                                || self.ReimbursementRequest.DocStatus() === "Close"//单据已关闭
                                || self.ReimbursementRequest.FinalState() === 'Finish'//单据审批完成
                                || (self.ReimbursementRequest.DocStatus() === "Open"
                                    && self.ReimbursementRequest.Approve() === "Yes"
                                    && self.ReimbursementRequest.ApproveStatus() !== 'Rejected')
                                || (self.ReimbursementRequest.UIStatus() !== "New"
                                    && self.ReimbursementRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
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


                        if (self.ReimbursementRequest.FinalState() === "Finish") {
                            self._FinalState(false);
                        }

                    });

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    {
                        //总计金额
                        ko.computed(function () {

                            console.log("line computed");

                            if (self.ReimbursementRequest.UIStatus() !== "Original") {
                                self.ReimbursementRequest.ReimbursmentAmount(0);
                                self.ReimbursementRequest.ReimbursementRequestLines().forEach(function (line) {
                                    console.log("line computed ReimbursementRequestLine");
                                    if (line.UIStatus() !== "Delete") {
                                        self.ReimbursementRequest.ReimbursmentAmount(Common.Convert.ToDouble(self.ReimbursementRequest.ReimbursmentAmount()).Digits2() + Common.Convert.ToDouble(line.Amount()).Digits2());
                                    }
                                });

                                self.ReimbursementRequest.WriteOffAmount(0);
                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines().forEach(function (line) {
                                    console.log("line computed ReimbursementRequestRepaymentLine");
                                    if (line.UIStatus() !== "Delete") {
                                        self.ReimbursementRequest.WriteOffAmount(Common.Convert.ToDouble(self.ReimbursementRequest.WriteOffAmount()).Digits2() + Common.Convert.ToDouble(line.Amount()).Digits2());
                                    }
                                });

                                self.ReimbursementRequest.Amount(self.ReimbursementRequest.ReimbursmentAmount() - self.ReimbursementRequest.WriteOffAmount());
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ReimbursementRequestClose(args);
                        }
                    });
                }
                else {
                    app.ReimbursementRequestClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ReimbursementRequest"));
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

            };

            //事件处理
            {

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.ReimbursementRequest.Canceled("Yes");
                                self.ReimbursementRequest.UIStatus("Modify");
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
                        if (Common.Utilities.isEmpty(self.ReimbursementRequest.Code())) {
                            app.message("请选择费用类型");
                            return false;
                        }
                        if (self.ReimbursementRequest.Code() === "QCFY") {
                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.VehicleManagementCode())) {
                                app.message("请选择费用车辆");
                                return false;
                            }
                        }
                        if (Common.Utilities.isEmpty(self.ReimbursementRequest.InvCompanyName())) {
                            app.message("请选择所属分公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ReimbursementRequest.InvOrganizationName())) {
                            app.message("请选择所属部门");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ReimbursementRequest.ItemType())) {
                            app.message("请选择报销类型");
                            return false;
                        }
                        if (self.ReimbursementRequest.ItemType() === "Share" || self.ReimbursementRequest.ItemType() === "S") {
                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.FenTanType())) {
                                app.message("请选择分摊类型");
                                return false;
                            }
                        }
                        if (self.sum.amountBL() > 0) {
                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.PayType())) {
                                app.message("请选择分支付方式");
                                return false;
                            }
                        }
                        if (self.ReimbursementRequest.ReimbursementRequestLines().length <= 0) {
                            app.message("请添加报销明细");
                            return false;
                        }
                        if (self.ReimbursementRequest.ItemType() === "Share" || self.ReimbursementRequest.ItemType() === "S") {
                            if (self.ReimbursementRequest.ReimbursementRequestDividingLines().length <= 0) {
                                app.message("请添加分摊明细");
                                return false;
                            }
                        }
                        if (self.checkStatus.ischecked()) {
                            if (self.ReimbursementRequest.ReimbursementRequestRepaymentLines().length <= 0) {
                                app.message("请添加冲销明细");
                                return false;
                            }
                        }
                        //验证明细内容-报销明细
                        var isNull = false;
                        $.each(self.ReimbursementRequest.ReimbursementRequestLines(), function (index, data) {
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
                            //if (Common.Utilities.isEmpty(data.ImgName())) {
                            //    app.message("费用明细,第" + (index + 1) + "行，请上传电子发票,格式仅为：PDF");
                            //    isNull = true;
                            //    return false;
                            //}
                        });
                        if (isNull) {
                            return false;
                        }
                        //验证明细内容-冲销明细
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (data, index) {
                            if (Common.Utilities.isEmpty(data.BorrowRequestDocEntry())) {
                                app.message("冲销明细,第" + (index + 1) + "行，请选择借款单据");
                                isNull = true;
                                return false;
                            }
                            if (Common.Utilities.isEmpty(data.Amount())) {
                                app.message("冲销明细,第" + (index + 1) + "行，请输入冲销金额");
                                isNull = true;
                                return false;
                            }
                            //if (parseFloat(data.Amount()) > parseFloat(data.LastAmount())) {
                            //    app.message("冲销明细,第" + (index + 1) + "行，本次冲销不允许大于未清借款金额");
                            //    isNull = true;
                            //    return false;
                            //}
                        });
                        if (isNull) {
                            return false;
                        }
                        //验证明细内容-分摊明细
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (data, index) {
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
                        //分摊总金额是否等于报销总金额
                        if (self.ReimbursementRequest.ItemType() === "Share" || self.ReimbursementRequest.ItemType() === "S") {
                            if (self.sum.amountFT().toString() !== self.sum.amount().toString()) {
                                app.message("分摊总金额不等于报销总金额");
                                return false;
                            }
                        }
                        //验证明细表格是否有其他（费用名称）
                        var firstName = "";
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestLines(), function (item, index) {
                            if (index === 0) {
                                firstName = item.ReimbursementTypeCode();
                            }
                            if (firstName !== item.ReimbursementTypeCode()) {
                                app.message("费用明细不允许选择多种费用名称");
                                isNull = true;
                                return false;
                            }
                        });
                        if (isNull) {
                            return false;
                        }

                        //验证完毕检查是否有借款
                        if (!self.checkStatus.ischecked() && options.Method === "New" && !self.isOtherSave()) {
                            try {
                                var conds = [
                                    { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                    { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },
                                    { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                    { FieldName: "FinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
                                    { FieldName: "isBack", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                    { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                ];
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: conds
                                    }
                                };
                                Common.Utilities.ajax("api/Borrow/GetBorrowBalance",
                                    JSON.stringify(""),
                                    function (res) {
                                        if (res.data >= 1) {
                                            app.message("您当前有借款未还清，是否要冲销？", "YesNo", function (result) {
                                                if (result) {
                                                    self.ReimbursementRequest.IsRepaymentBorrow("Y");
                                                    self.checkStatus.ischecked(true);
                                                    $("#ApprovalTemplate").removeClass("active");
                                                    $("#Terms").removeClass("active");
                                                    $("#Stages").addClass("active");
                                                    $("#" + self.modelId + "-ApprovalTemplate-tabinfo").removeClass('active in');
                                                    $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                                                    $("#" + self.modelId + "-Stages-tabinfo").addClass('active in');
                                                    self.ReimbursementRequestLineGridView2.addRow({
                                                        DocEntry: self.ReimbursementRequest.DocEntry(),
                                                        LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestRepaymentLines().concat(DeleteDataList)),
                                                        VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestRepaymentLines().concat(DeleteDataList)),
                                                        Canceled: "No",
                                                        Closed: "No",
                                                        UserId: app.user.userId(),
                                                        //DetailType: "O",
                                                        RepaymentAmount: 0,
                                                        DocDate: (new Date()).format("yyyy-MM-dd"),
                                                        UIStatus: "New",
                                                        LineStatus: "Open"
                                                    });
                                                    //self.selectBorrowRequestEvent(self.ReimbursementRequestLineGridView2()[0], null);
                                                    //弹出选择借款-开始
                                                    try {
                                                        conds = [];
                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                            conds.push({ FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: item.DocEntry, Relationship: "OR" });
                                                        });
                                                        //    { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                                        //    { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },
                                                        //    { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                        //    { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                                        //    { FieldName: "FinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
                                                        //    { FieldName: "isBack", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                                        //    { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                                        //];
                                                        //if (conditions) {
                                                        //    conds = conditions;
                                                        //}
                                                        var args = {
                                                            url: "api/BorrowRequest/GetRecords",
                                                            isSingle: true,
                                                            title: "选择借款单",
                                                            searchField: "名称",
                                                            primaryKey: "BorrowRequestDocEntry",
                                                            init: {
                                                                fields: [
                                                                    { name: "BorrowDate", description: "借款日期", width: 80 },
                                                                    { name: "BorrowRequestDocEntry", description: "借款单号", width: 100 },
                                                                    { name: "BorrowReason", description: "借款用途", width: 100 },
                                                                    { name: "TotalAmount", description: "借款金额", width: 100 },
                                                                    { name: "RepaymentAmount", description: "已还金额", width: 100 },
                                                                    { name: "LastAmount", description: "未还金额", width: 100 }
                                                                ]
                                                            },
                                                            model: function (entity) {
                                                                var myself = this;
                                                                myself.Choosed = ko.observable(false);
                                                                myself.BorrowDate = ko.observable(entity.CreateDate);
                                                                myself.BorrowRequestDocEntry = ko.observable(entity.DocEntry);
                                                                myself.BorrowReason = ko.observable(entity.Remarks);
                                                                myself.TotalAmount = ko.observable(entity.Amount);
                                                                myself.RepaymentAmount = ko.observable(entity.CloseAmount);
                                                                myself.LastAmount = ko.observable(entity.OpenAmount);
                                                            },
                                                            searchCriteria: {
                                                                LoadChildren: "NoLoad",
                                                                Conditions: conds
                                                            },
                                                            selectedCallBack: function (selectedData) {
                                                                //验证是否已选
                                                                var ReadySelect = false;
                                                                ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (item, index) {
                                                                    if (item.BorrowRequestDocEntry() === selectedData.BorrowRequestDocEntry) {
                                                                        ReadySelect = true;
                                                                    }
                                                                });
                                                                if (ReadySelect) {
                                                                    app.message("已选择该借款单据");
                                                                    return false;
                                                                }
                                                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[0].BorrowDate(selectedData.BorrowDate);
                                                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[0].BorrowRequestDocEntry(selectedData.BorrowRequestDocEntry);
                                                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[0].BorrowReason(selectedData.BorrowReason);
                                                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[0].TotalAmount(selectedData.TotalAmount);
                                                                //self.sum.amountJK();
                                                                self.sum.amountJK(0);
                                                                ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (item, index) {
                                                                    self.sum.amountJK((parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));
                                                                });
                                                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[0].RepaymentAmount(selectedData.RepaymentAmount);
                                                                self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[0].LastAmount(selectedData.LastAmount);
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
                                                    //弹出选择借款-结束
                                                    return false;
                                                }
                                                else {
                                                    self.isOtherSave(true);
                                                    self.DoSave();
                                                    return true;
                                                }
                                            });
                                        } else {
                                            self.DoSave();
                                            return true;
                                        }
                                    },
                                    function (err) {
                                        app.message("查询借款异常");
                                        self.checkStatus.ischecked(false);
                                        self.ReimbursementRequest.IsRepaymentBorrow("N");
                                    }
                                );

                            } catch (e) {
                                app.message(e.message);
                            }
                        }
                        if (!self.checkStatus.ischecked() && options.Method === "Search") {
                            self.DoSave();
                            return true;
                        }
                        if (!self.checkStatus.ischecked() && options.Method === "SearchNew") {
                            self.DoSave();
                            return true;
                        }
                        if (self.checkStatus.ischecked()) {
                            self.DoSave();
                            return true;
                        }
                        if (self.isOtherSave()) {
                            self.DoSave();
                            return true;
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {
                    //继续保存-开始

                    if (options.Method === "Search") {
                        //分摊删除重组
                        ko.utils.arrayForEach(DeleteDataList3, function (item, index) {
                            self.ReimbursementRequest.ReimbursementRequestDividingLines().push(item);
                        });
                        //冲销删除重组
                        ko.utils.arrayForEach(DeleteDataList2, function (item, index) {
                            self.ReimbursementRequest.ReimbursementRequestRepaymentLines().push(item);
                        });
                        //报销删除重组
                        ko.utils.arrayForEach(DeleteDataList, function (item, index) {
                            self.ReimbursementRequest.ReimbursementRequestLines().push(item);
                        });
                    }

                    //冲销必填字段赋值
                    //ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (data, index) {
                    //    data.LastAmount(data._LastAmount());
                    //});
                    //是否冲销重新赋值
                    self.ReimbursementRequest.IsRepaymentBorrow("No");
                    if (self.checkStatus.ischecked()) {
                        self.ReimbursementRequest.IsRepaymentBorrow("Yes");
                    }
                    if (!self.checkStatus.ischecked()) {
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (data, index) {
                            data.UIStatus = "Delete";
                        });
                    }
                    //主表金额重新赋值
                    self.ReimbursementRequest.Amount(self.sum.amount());//报销总金额
                    self.ReimbursementRequest.RepaymentAmount(self.sum.amountCX());//冲销总金额
                    self.ReimbursementRequest.RepaymentAmount(self.sum.amountCX());//预借总金额
                    self.ReimbursementRequest.BorrowAmount(self.sum.amountJK());//预借总金额
                    self.ReimbursementRequest.ReceiveAmount(self.sum.amountBL());//补领总金额
                    self.ReimbursementRequest.ReturnAmount(self.sum.amountSY());//剩余未还金额
                    self.ReimbursementRequest.IsRepaymentBorrow("No");
                    if (self.checkStatus.ischecked()) {
                        self.ReimbursementRequest.IsRepaymentBorrow("Yes");
                    }
                    var submitUrl = "api/ReimbursementRequest/Add";
                    if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                        submitUrl = "api/ReimbursementRequest/ManagerAdd";
                    }
                    Common.Utilities.ajax(submitUrl, ko.toJSON(self.ReimbursementRequest),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data, self.ReimbursementRequest);
                                if (options.Method === "Search") {
                                    //Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data, options.baseObject);
                                    app.loading(false);
                                    self.isSave(false);
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.ReimbursementRequest(response.data));
                                    self.isSave(false);
                                    //self.newEvent();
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
                    //继续保存-结束
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.ReimbursementRequest.Approve("Yes");
                        self.ReimbursementRequest.ApproveStatus("Pending");
                        self.RepaymentRequest.ApprovalCount(parseInt(self.RepaymentRequest.ApprovalCount()) + 1);
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.ReimbursementRequest, "", self.ReimbursementRequest);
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
                            self.ReimbursementRequestLineGridView.addRow({
                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                Currency: "CNY",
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
                            var line = self.ReimbursementRequestLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView.deleteRow();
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
                                        self.ReimbursementRequestLineGridView2.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestRepaymentLines().concat(DeleteDataList)),
                                            VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestRepaymentLines().concat(DeleteDataList)),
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
                            var line = self.ReimbursementRequestLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView2.deleteRow();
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
                            self.ReimbursementRequestLineGridView3.addRow({
                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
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
                            var line = self.ReimbursementRequestLineGridView3.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView3.deleteRow();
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
                            approveNoteEntry: self.ReimbursementRequest.ApproveNoteEntry()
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
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                        self.sum.amountFT((parseFloat(self.EditText()) * self.ReimbursementRequest.ReimbursementRequestDividingLines().length).toFixed(2));
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                            item.DocDate(self.EditText());
                        });
                    };


                    //（批量上传）上传文件
                    self.uploadComplatedEvent1 = function (result, fileObject) {
                        try {
                            if (result.RecordCount <= 0) {
                                toastr.error(result.data);
                                return false;
                            }
                            ko.utils.arrayForEach(result.data, function (item, index) {
                                try {
                                    self.ReimbursementRequestLineGridView3.addRow({
                                        DocEntry: self.ReimbursementRequest.DocEntry(),
                                        LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList)),
                                        VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList)),
                                        Canceled: "No",
                                        Closed: "No",
                                        Count: item.count,
                                        Amount: parseFloat(item.Amount).toFixed(2),
                                        CompanyCode: item.companycode,
                                        CompanyName: item.companyname,
                                        InvOrganizationCode: item.OrganizationCode,
                                        InvOrganizationName: item.Name,
                                        UserId: item.UserId,
                                        UserName: item.UserName,
                                        DocDate: (new Date()).format("yyyy-MM-dd"),
                                        UIStatus: "New",
                                        LineStatus: "Open"
                                    });
                                    //self.ReimbursementRequest.UIStatus("Modify");
                                } catch (e) {
                                    app.message(e);
                                }
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //分摊明细选择组织机构
                    self.selectOrganizationEvent = function (columnline, param) {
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


                                        var conds = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                            { FieldName: "Code", Operation: "EQUAL", ConditionValue: line.code(), Relationship: "AND" }
                                        ];
                                        var criteria = {
                                            type: "Search",
                                            Parameter: {
                                                Conditions: conds
                                            },
                                            Sort: [
                                                { FieldName: "VisOrder", type: "Descending" }
                                            ]
                                        };
                                        Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(criteria),
                                            function (res) {
                                                if (res.length > 0) {
                                                    var _searchUserConds = [
                                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                    ];

                                                    ko.utils.arrayForEach(res, function (el, index) {
                                                        if (res.length <= 1) {
                                                            _searchUserConds.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: el.Code, Relationship: "AND" });
                                                        } else {
                                                            if (index === 0) {
                                                                _searchUserConds.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: el.Code, Relationship: "OR", BracketOpenNum: "1" });
                                                            }
                                                            else if (index === (res.length - 1)) {
                                                                _searchUserConds.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: el.Code, BracketCloseNum: "1" });
                                                            }
                                                            else {
                                                                _searchUserConds.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: el.Code, Relationship: "OR" });
                                                            }
                                                        }
                                                    });
                                                    var _criteria = {
                                                        type: "Search",
                                                        Parameter: {
                                                            Conditions: _searchUserConds
                                                        }
                                                    };
                                                    Common.Utilities.ajax("api/User/GetUsers", JSON.stringify(_criteria), function (ret) {
                                                        if (ret.RecordCount > 0) {
                                                            //请求分支机构
                                                            var criteria = {
                                                                type: "Search",
                                                                Parameter: {
                                                                    LoadChildren: "NoLoad",
                                                                    Conditions: [{ FieldName: "Code", Operation: "EQUAL", ConditionValue: line.code(), Relationship: "AND" }],
                                                                },
                                                            };
                                                            var _companyid = "", _companyname = "";
                                                            var response = Common.Utilities.ajaxAsync("api/Organization/GetBranchCompanyEntity", criteria);
                                                            if (response.RecordCount >= 1) {
                                                                _companyid = response.data.Code;
                                                                _companyname = response.data.Name;
                                                            }
                                                            //自动添加行
                                                            ko.utils.arrayForEach(ret.data, function (item, index) {
                                                                self.ReimbursementRequestLineGridView3.addRow({
                                                                    DocEntry: self.ReimbursementRequest.DocEntry(),
                                                                    LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                                    VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                                    InvCompanyCode: _companyid,
                                                                    InvCompanyName: _companyname,
                                                                    InvOrganizationCode: item.OrganizationCode,
                                                                    InvOrganizationName: item.OrganizationName,
                                                                    UserId: item.UserId,
                                                                    UserName: item.UserName,
                                                                    DocDate: (new Date()).format("yyyy-MM-dd"),
                                                                    UIStatus: "New",
                                                                });
                                                            });
                                                        }
                                                    }, function (err) {
                                                        app.message(err);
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

                        } catch (e) {
                            app.message(e);
                        }
                    }


                }

            }


            //漏斗事件
            {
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

                /////////////费用车辆/////////////////////////////////////////////////////////
                {
                    //选择
                    self.selectVehicleEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions > 0) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/VehicleManagement/GetRecords",
                                isSingle: true,
                                title: "请选择费用车辆",
                                searchField: "名称",
                                primaryKey: "PlateNumber",
                                init: {
                                    fields: [
                                        { name: "Name", description: "费用车辆名称", width: 80 },
                                        { name: "PlateNumber", description: "车牌号", width: 100 },
                                        { name: "Code", description: "费用车辆编码", width: 50 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.PlateNumber = ko.observable(entity.PlateNumber);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.VehicleCode(selectedData.Code);
                                    obj.VehicleName(selectedData.PlateNumber);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.VehicleCode(null);
                                        obj.VehicleName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeVehicleEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.VehicleCode(null);
                                obj.VehicleName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "PlateNumber", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/VehicleManagement/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.VehicleCode(response.data[0].Code);
                                    obj.VehicleName(response.data[0].PlateNumber);
                                } else {
                                    self.selectVehicleEvent(obj, conditions);
                                }
                            } else {
                                obj.VehicleCode(null);
                                obj.VehicleName(null);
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
        return ReimbursementRequestViewModel;
    });