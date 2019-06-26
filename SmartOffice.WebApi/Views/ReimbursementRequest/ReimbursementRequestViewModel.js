require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel",
        //ImageShowFormViewModel: 'Views/ReimbursementRequest/ImageShowFormViewModel'
    },
});
define(['Enumerator', 'ReimbursementRequestModel', 'ChooseFormList', 'ImageListShow'],
    function (Enumerator, ReimbursementRequestModel, ChooseFormList, ImageListShow) {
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
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.ReimbursementRequest = new myModel.ReimbursementRequest({});

            //列表
            self.ReimbursementRequestLineGridView = new MagicBox.GridView();
            //列表1【报销明细】
            //self.ReimbursementRequestLineGridView1 = new MagicBox.GridView();
            //列表2【冲销明细】
            self.ReimbursementRequestLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.ReimbursementRequestLineGridView3 = new MagicBox.GridView();

            //标记审批阶段可以修改数据
            self.canEditData = ko.observable(false);
            self.ApproveFlag = ko.observable(false);
            if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                self.isSave(true);
                self.canEditData(true);
                self.OrderEdit(false);
                self.ApproveFlag(options.ApproveFlag);
            }

            //标记是否选择费用车辆
            self.isSelectVehicleManent = ko.observable(false);

            //标记是否完结
            self._FinalState = ko.observable(true);

            //标记是否冲销借款
            self.checkStatus = {
                ischecked: ko.observable(false)
            };
            self.checkStatus.ischecked.subscribe(function (value) {
                if (!self.checkStatus.ischecked()) {
                    if ($("#Stages").hasClass('active')) {
                        $("#ApprovalTemplate").addClass('active');
                        $("#Stages").removeClass('active');
                        $("#" + self.modelId + "-ApprovalTemplate-tabinfo").addClass('in active');
                        $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                    }
                    return false;
                }
                if (self.ReimbursementRequest.FinalState() === "Finish" || self.ReimbursementRequest.FinalState() === "Delete") {
                    return false;
                }

                //查看原始单据进来不用查询
                if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                    return false;
                }

                //先查询有没有借款申请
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
                    Common.Utilities.ajax("api/BorrowRequest/GetRecords",
                        JSON.stringify(criteria),
                        function (res) {
                            if (res.RecordCount >= 1) {
                                //self.ReimbursementRequest.IsRepaymentBorrow("Y");
                                return true;
                            }
                            else {
                                self.checkStatus.ischecked(false);
                                //self.ReimbursementRequest.IsRepaymentBorrow("N");
                                app.message("您当前没有借款");
                                //return false;
                            }
                        },
                        function (err) {
                            app.message("查询借款异常");
                            self.checkStatus.ischecked(false);
                            //self.ReimbursementRequest.IsRepaymentBorrow("N");
                        }
                    );

                } catch (e) {
                    app.message(e.message);
                }
            });

            //保存接着提交审核  验证是否借款使用
            self.isOtherSave = ko.observable(false);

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
                                            if (self.ReimbursementRequest.CostTypeCode() === "QCFY") {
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
                                            if (self.ReimbursementRequest.CostTypeCode() === "QCFY") {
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

                    }

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.ReimbursementRequestLineGridView.initializer({
                            objectName: "ReimbursementRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestLine,
                            models: self.ReimbursementRequest.ReimbursementRequestLines,
                        });

                        //gridView1 初始化【报销明细】
                        //self.ReimbursementRequestLineGridView1.initializer({
                        //    objectName: "ReimbursementRequestLineGridView1",
                        //    tableId: self.modelId + "-gridview1",
                        //    isNavigator: false,
                        //    model: myModel.ReimbursementRequestLine,
                        //    models: self.ReimbursementRequest.ReimbursementRequestLines,
                        //});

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

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.ReimbursementRequestLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.ReimbursementRequest.Canceled() === "Yes"//单据已取消
                                    || self.ReimbursementRequest.DocStatus() === "Close"//单据已关闭
                                    || self.ReimbursementRequest.FinalState() === 'Finish'//单据审批完成
                                    || (self.ReimbursementRequest.DocStatus() === "Open"
                                        && self.ReimbursementRequest.Approve() === "Yes"
                                        && self.ReimbursementRequest.ApproveStatus() !== 'Rejected')
                                    || (self.ReimbursementRequest.UIStatus() !== "New"
                                        && self.ReimbursementRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                    || self.ApproveFlag()) {
                                    self.OrderEdit(true);
                                    if (self.canEditData() && !self.ApproveFlag()) {
                                        self.OrderEdit(false);
                                    }
                                } else {
                                    self.OrderEdit(false);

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
                    }

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    var isCalculateRunning = true;
                    {
                        //总计金额
                        ko.computed(function () {
                            self.sum.amount(0);//金额
                            self.sum.amountT(0);
                            self.sum.amountO(0);
                            self.sum.amountFT(0);
                            self.sum.amountCX(0);
                            self.sum.amountBL(0);
                            self.sum.amountSY(0);
                            self.sum.amountJK(0);
                            var _uiStatus = ""; var _status = "";
                            for (var i in self.ReimbursementRequest.ReimbursementRequestLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestLines()[i];
                                //if (line.DetailType() === "T" || line.DetailType() === "交通费用") {
                                //    self.sum.amountT((Common.Convert.ToDouble(self.sum.amountT()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                                //}
                                //if (line.DetailType() === "O" || line.DetailType() === "其他费用") {
                                //    self.sum.amountO((Common.Convert.ToDouble(self.sum.amountO()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                                //}
                                self.sum.amountT((Common.Convert.ToDouble(self.sum.amountT()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                                //self.sum.amount((Common.Convert.ToDouble(self.sum.amountT()) + Common.Convert.ToDouble(self.sum.amountO())).toFixed(2));
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amountT())).toFixed(2));
                                _uiStatus = line.UIStatus(); _status = line.Status();
                            }

                            //分摊总金额合计
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                                self.sum.amountFT(parseFloat(parseFloat(item.Amount()) + parseFloat(self.sum.amountFT())).toFixed(2));
                            });
                            //冲销总金额合计
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (item, index) {
                                if (Common.Utilities.isEmpty(item.TotalAmount())) {
                                    item.RepaymentAmount(0);
                                    item._LastAmount(0);
                                }
                                else {
                                    if (parseFloat(item.Amount()).toString() === 'NaN') {
                                        item.Amount(0);
                                        item._LastAmount(parseFloat(item.LastAmount()).toFixed(2));
                                    }
                                    else {
                                        self.sum.amountCX(parseFloat(parseFloat(item.Amount()) + parseFloat(self.sum.amountCX())).toFixed(2));//冲销总金额
                                        self.sum.amountJK(parseFloat(parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));//借款总金额
                                        item._LastAmount(parseFloat(parseFloat(item.LastAmount()) - parseFloat(item.Amount())).toFixed(2));//单条明细剩余
                                    }
                                }
                            });
                            //计算剩余借款或者补领金额
                            if ((self.sum.amount() - self.sum.amountCX()) > 0) {
                                self.sum.amountBL(parseFloat(self.sum.amount() - self.sum.amountCX()).toFixed(2));
                                self.sum.amountSY(0);
                                //self.sum.amountSY(parseFloat(parseFloat(self.sum.amountJK()) - parseFloat(self.sum.amountCX())).toFixed(2));//剩余借款总金额
                            }
                            if ((self.sum.amount() - self.sum.amountCX()) <= 0) {
                                //self.sum.amountBL(0);
                                //self.sum.amountSY(parseFloat(self.sum.amountCX() - self.sum.amount()).toFixed(2));
                            }
                            //记录状态
                            if (options.Method === "New") {
                                self.ReimbursementRequest.Amount(self.sum.amount());

                                self.ReimbursementRequest.UIStatus(_uiStatus);
                                self.ReimbursementRequest.Status(_status);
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

            self.sum = {
                //金额
                amount: ko.observable(0),//报销总金额
                amountT: ko.observable(0),//差旅费费用合计
                amountO: ko.observable(0),//其他费用合计
                amountFT: ko.observable(0),//分摊总金额
                amountCX: ko.observable(0),//冲销总金额
                amountJK: ko.observable(0),//借款总金额
                amountBL: ko.observable(0),//补领金额
                amountSY: ko.observable(0)//剩余应还
            };
            self.sum.amountCX.subscribe(function (val) {
                if (self.sum.amountCX() <= 0) { return false; }
                if (self.sum.amountCX() - self.sum.amount() > 0) {
                    app.message("冲销总金额不得大于报销总金额");
                    self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[self.ReimbursementRequestLineGridView2.selectedRowIndex].Amount(0);
                    self.sum.amountCX(0);
                    return false;
                }
                //if (self.sum.amount() - self.sum.amountCX() > 0) {
                //    var line = self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[self.ReimbursementRequestLineGridView2.selectedRowIndex];//.TotalAmount();
                //    if (line !== undefined && self.sum.amountCX() - parseFloat(self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[self.ReimbursementRequestLineGridView2.selectedRowIndex].TotalAmount()).toFixed(2) > 0) {
                //        app.message("冲销总金额不得大于借款总金额");
                //        self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[self.ReimbursementRequestLineGridView2.selectedRowIndex].Amount(0);
                //        self.sum.amountCX(0);
                //        return false;
                //    }
                //}
            });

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
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ReimbursementRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                //bindUIModel.CostTypeName("差旅费");
                //bindUIModel.CostTypeCode("CLF");

            };

            //事件处理
            {
                //图片展示
                self.imgShowEvent = function (value) {
                    var args = {
                        url: value.Imgs(),
                        isSingle: true,
                        title: "图片展示",
                        searchField: "",
                        primaryKey: "ImageListShow",
                        init: {}
                    };
                    Common.ImageListShow.show(app, args);
                };

                //删除事件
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

                //被删除行的集合
                var DeleteDataList = [];
                var DeleteDataList2 = [];
                var DeleteDataList3 = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //保存前验证
                        if (Common.Utilities.isEmpty(self.ReimbursementRequest.CostTypeCode())) {
                            app.message("请选择费用类型");
                            return false;
                        }
                        if (self.ReimbursementRequest.CostTypeCode() === "QCFY") {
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
                                Common.Utilities.ajax("api/BorrowRequest/GetRecords",
                                    JSON.stringify(criteria),
                                    function (res) {
                                        if (res.RecordCount >= 1) {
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
                                                        conds = [
                                                            { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                                            { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },
                                                            { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                            { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                                            { FieldName: "FinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
                                                            { FieldName: "isBack", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                                            { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                                        ];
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
                        self.OrderEdit(false);
                        self.ReimbursementRequest.Approve("Yes");
                        self.ReimbursementRequest.ApproveStatus("Pending");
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

                //添加行(交通费)
                self.newLineEvent = function () {
                    try {
                        self.ReimbursementRequestLineGridView.addRow({
                            DocEntry: self.ReimbursementRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                            // DetailType: "T",
                            Currency: "CNY",
                            Amount: 0,
                            DocDate: (new Date()).format("yyyy-MM-dd"),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.ReimbursementRequest.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(其他费)
                //self.newLineEvent1 = function () {
                //    try {
                //        self.ReimbursementRequestLineGridView1.addRow({
                //            DocEntry: self.ReimbursementRequest.DocEntry(),
                //            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                //            VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                //            DetailType: "O",
                //            Amount: 0,
                //            DocDate: (new Date()).format("yyyy-MM-dd"),
                //            Currency: "CNY",
                //            UIStatus: "New",
                //            LineStatus: "Open"
                //        });
                //        //self.ReimbursementRequest.UIStatus("Modify");

                //    } catch (e) {
                //        app.message(e);
                //    }
                //};

                //添加行(冲销明细)
                self.newLineEvent2 = function () {
                    try {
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
                        //self.ReimbursementRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(分摊明细)
                self.newLineEvent3 = function () {
                    try {
                        self.ReimbursementRequestLineGridView3.addRow({
                            DocEntry: self.ReimbursementRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList)),
                            //DetailType: "O",
                            Canceled: "No",
                            Closed: "No",
                            UserId: app.user.userId(),
                            Count: 1,
                            Amount: 0,
                            //DetailType: "O",
                            DocDate: (new Date()).format("yyyy-MM-dd"),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.ReimbursementRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(交通费)
                self.deleteLineEvent = function () {
                    try {
                        var line = self.ReimbursementRequest.ReimbursementRequestLines()[self.ReimbursementRequestLineGridView.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList.push(line);
                        self.ReimbursementRequestLineGridView.deleteRow();
                        //self.ReimbursementRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(其他费)
                //self.deleteLineEvent1 = function () {
                //    try {
                //        var line = self.ReimbursementRequest.ReimbursementRequestLines()[self.ReimbursementRequestLineGridView1.selectedRowIndex];
                //        line.UIStatus("Delete");
                //        DeleteDataList.push(line);
                //        self.ReimbursementRequestLineGridView1.deleteRow();
                //        //self.ReimbursementRequest.UIStatus("Modify");
                //    } catch (e) {
                //        app.message(e);
                //    }
                //};

                //删除行(冲销明细)
                self.deleteLineEvent2 = function () {
                    try {
                        var line = self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[self.ReimbursementRequestLineGridView2.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList2.push(line);
                        self.ReimbursementRequestLineGridView2.deleteRow();
                        //self.ReimbursementRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(分摊明细)
                self.deleteLineEvent3 = function () {
                    try {

                        var line = self.ReimbursementRequest.ReimbursementRequestDividingLines()[self.ReimbursementRequestLineGridView3.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList3.push(line);
                        self.ReimbursementRequestLineGridView3.deleteRow();
                        //self.ReimbursementRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                {
                    /////////////费用类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectCostTypeNameEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                                ];
                                if (conditions.length > 0) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/CostType/GetRecords",
                                    isSingle: true,
                                    title: "费用类型",
                                    searchField: "名称",
                                    primaryKey: "CostTypeName",
                                    init: {
                                        fields: [
                                            { name: "CostTypeCode", description: "费用编码", width: 80 },
                                            { name: "CostTypeName", description: "费用名称", width: 250 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.CostTypeCode = ko.observable(entity.CostTypeCode);
                                        myself.CostTypeName = ko.observable(entity.CostTypeName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        self.ReimbursementRequest.CostTypeCode(selectedData.CostTypeCode);
                                        self.ReimbursementRequest.CostTypeName(selectedData.CostTypeName);
                                        //当选择类型为车辆费用时
                                        if (self.ReimbursementRequest.CostTypeCode() === "QCFY") {
                                            self.isSelectVehicleManent(true);
                                        }
                                        else {
                                            self.isSelectVehicleManent(false);
                                            self.ReimbursementRequest.VehicleManagementCode(null);
                                            self.ReimbursementRequest.VehicleManagementName(null);
                                        }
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

                        //执行人的值改变时触发
                        self.changeCostTypeNameEvent = function (line, value) {
                            try {
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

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
                                        line.CostTypeCode(response.data[0].CostTypeCode);
                                        line.CostTypeName(response.data[0].CostTypeName);
                                    } else {
                                        self.selectCostTypeNameEvent(line, conditions)
                                    }
                                } else {
                                    line.CostTypeCode(null);
                                    line.CostTypeName(null);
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
                        //获取执行人
                        self.selectVehicleManagementEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                                ];
                                if (conditions.length > 0) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/VehicleManagement/GetRecords",
                                    isSingle: true,
                                    title: "请选择费用车辆",
                                    searchField: "名称",
                                    primaryKey: "VehicleManagementName",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "费用车辆名称", width: 250 },
                                            { name: "PlateNumber", description: "车牌号", width: 250 },
                                            { name: "Code", description: "费用车辆编码", width: 80 },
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
                                        self.ReimbursementRequest.VehicleManagementCode(selectedData.Code);
                                        self.ReimbursementRequest.VehicleManagementName(selectedData.PlateNumber);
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

                        //执行人的值改变时触发
                        self.changeVehicleManagementEvent = function (line, value) {
                            try {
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
                                        self.ReimbursementRequest.VehicleManagementCode(response.data[0].Code);
                                        self.ReimbursementRequest.VehicleManagementName(response.data[0].PlateNumber);
                                    } else {
                                        self.selectVehicleManagementEvent(line, conditions);
                                    }
                                } else {
                                    self.ReimbursementRequest.VehicleManagementCode(null);
                                    self.ReimbursementRequest.VehicleManagementName(null);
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

                //选择组织机构
                {
                    //选择组织机构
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
                                        self.ReimbursementRequest.InvOrganizationCode(line.code());
                                        self.ReimbursementRequest.InvOrganizationName(line.name());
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


                    //分摊明细选择组织机构
                    self.selectOrganizationEvent1 = function (columnline, param) {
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
                                        //columnline.InvOrganizationCode(line.code());
                                        //columnline.InvOrganizationName(line.name());

                                        var conds = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                            //{ FieldName: "ParentId", Operation: "EQUAL", ConditionValue: line.code(), Relationship: "OR", BracketOpenNum: "1" },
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

                                                    //var conditions = [
                                                    //    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                    //    { FieldName: "EmployeeId", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                                    //    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" },
                                                    //];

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
                                                                    LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList)),
                                                                    VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList)),
                                                                    //DetailType: "O",
                                                                    Canceled: "No",
                                                                    Closed: "No",
                                                                    Count: 1,
                                                                    Amount: 0,
                                                                    CompanyCode: _companyid,
                                                                    CompanyName: _companyname,
                                                                    InvOrganizationCode: item.OrganizationCode,
                                                                    InvOrganizationName: item.OrganizationName,
                                                                    UserId: item.UserId,
                                                                    UserName: item.UserName,
                                                                    //DetailType: "O",
                                                                    DocDate: (new Date()).format("yyyy-MM-dd"),
                                                                    UIStatus: "New",
                                                                    LineStatus: "Open"
                                                                });
                                                            });
                                                            //self.ReimbursementRequest.UIStatus("Modify");
                                                        }
                                                    }, function (err) {

                                                    });
                                                }
                                            },
                                            function (err) {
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

                    //选择组织机构2
                    self.selectOrganizationEvent2 = function (item, value) {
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
                                        item.InvOrganizationCode(line.code());
                                        item.InvOrganizationName(line.name());

                                        var criteria = {
                                            type: "Search",
                                            Parameter: {
                                                LoadChildren: "NoLoad",
                                                Conditions: [{ FieldName: "Code", Operation: "EQUAL", ConditionValue: line.code(), Relationship: "AND" }],
                                            },
                                        };
                                        var response = Common.Utilities.ajaxAsync("api/Organization/GetBranchCompanyEntity", criteria);
                                        if (response.RecordCount >= 1) {
                                            item.CompanyCode(response.data.Code);
                                            item.CompanyName(response.data.Name);
                                        } else {
                                            item.CompanyCode("");
                                            item.CompanyName("");
                                        }
                                        item.UserId("");
                                        item.UserName("");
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

                //上传附件操作
                {

                    {

                        //下载文件
                        self.downloadFileEvent = function (line) {
                            try {
                                for (var i in line.Imgs().split("|")) {
                                    var filePath = line.Imgs().split("|")[i];
                                    if (Common.Utilities.isEmpty(filePath)) { continue; }
                                    Common.Utilities.myXhr({
                                        url: "api/download/file",
                                        type: 'POST',
                                        data: JSON.stringify(filePath),
                                        dataType: "json",
                                        contentType: "application/json",
                                        async: true,
                                        fileName: "template" + i + "." + filePath.split('.')[1],
                                        done: function (result, fileName) {
                                            app.loading(false);
                                            Common.Utilities.saveFile(result, fileName);
                                        },
                                        fail: function (error) {
                                            app.loading(false);
                                            app.message(error);
                                        }
                                    });
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //下载文件另存为
                        self.downloadFileSaveAsEvent = function (line) {
                            try {
                                let href = line.Imgs();
                                var a = document.createElement('a');
                                var event = new MouseEvent('click');

                                a.download = '附件名称';
                                a.href = href

                                a.dispatchEvent(event)


                            } catch (e) {
                                app.message(e);
                            }
                        }


                        //上传文件
                        self.uploadComplatedEvent = function (line, fileObject) {
                            try {
                                var files = "";
                                //if (Common.Utilities.isEmpty(line.Imgs()) === false) {
                                //    files = line.Imgs();
                                //}
                                line.Imgs(files + fileObject[0].filePath);
                                line.ImgName(files + fileObject[0].rawFileName);
                            } catch (e) {
                                app.message(e);
                            }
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
                                            Amount: item.Amount,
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

                    }

                    //上传附件操作
                    {
                        //上传图片
                        self.uploadComplated = function (fileObject) {
                            try {
                                var files = "";
                                if (Common.Utilities.isEmpty(self.ReimbursementRequest.Imgs()) === false) {
                                    files = self.ReimbursementRequest.Imgs();
                                }
                                self.ReimbursementRequest.Imgs(files + fileObject[0].filePath + "|");
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //下载文件
                        self.downloadAttachmentEvent = function () {
                            try {
                                for (var i in self.ReimbursementRequest.Imgs().split(";")) {
                                    var filePath = self.ReimbursementRequest.Imgs().split(";")[i];
                                    if (Common.Utilities.isEmpty(filePath)) { continue; }
                                    Common.Utilities.myXhr({
                                        url: "api/download/file",
                                        type: 'POST',
                                        data: JSON.stringify(filePath),
                                        dataType: "json",
                                        contentType: "application/json",
                                        async: true,
                                        fileName: "template" + i + "." + filePath.split('.')[1],
                                        done: function (result, fileName) {
                                            app.loading(false);
                                            Common.Utilities.saveFile(result, fileName);
                                        },
                                        fail: function (error) {
                                            app.loading(false);
                                            app.message(error);
                                        }
                                    });
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //显示图片
                        self.showAttaEvent = function (args) {
                            try {

                                var img = $(args).attr("id");
                                $("body #" + img).zoomify();

                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }

                }


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            objType: self.ReimbursementRequest.ObjectType(),
                            FieldValue: self.ReimbursementRequest.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.printEvent = function () {
                    try {
                        app.loading(true);
                        //获取打印服务的地址
                        $.ajax({
                            url: "api/ReportViewer/GetPrintServicesURL",
                            async: false,
                            type: "GET",
                        }).done(function (url) {
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                        { FieldName: "ReportType", Operation: "EQUAL", ConditionValue: "D", Relationship: "AND" },
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.ReimbursementRequest.ObjectType() },
                                    ],
                                },
                            };
                            //获取当前订单的打印模板

                            Common.Utilities.ajax("api/PrintServices/GetPrintReport", JSON.stringify(criteria), function (result) {
                                if (result.RecordCount <= 0) {
                                    app.message("报表模板不存在，请联系管理员");
                                    return;
                                }
                                var reportId = result.data[0].ReportId;
                                var queryString = {
                                    "timelint": (new Date()).getTime(),
                                    "ReportId": reportId,
                                    "CurrentUserId": app.user.userId(),
                                    "branchId": app.user.company(),
                                    "Parameters": JSON.stringify({
                                        'ReportId': reportId,
                                        'ReportParameters': [
                                            {
                                                'PlainData': '{DocEntry}',
                                                'ParameterValue': self.ReimbursementRequest.DocEntry(),
                                            }
                                        ]
                                    })
                                };
                                queryString = Common.Utilities.Base64_Encode(JSON.stringify(queryString));
                                app.loading(false);
                                window.open(url + "?" + queryString);
                            }, function (error) {
                                app.message(error);
                            })
                        }).fail(function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };
            }

            //报销类型、发票类型选择
            {

                /////////////报销类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedReimbursementTypeNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "DataType", Operation: "EQUAL", ConditionValue: "P", Relationship: "AND" }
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
                                        { name: "ReimbursementTypeCode", description: "代码", width: 80 },
                                        { name: "ReimbursementTypeName", description: "名称", width: 250 }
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
                                    self.selectedReimbursementTypeNameEvent(line, conditions)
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
                                //{ FieldName: "DataType", Operation: "EQUAL", ConditionValue: "P", Relationship: "AND" }
                            ];
                            if (conditions.length > 0) {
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
                                        { name: "Name", description: "名称", width: 250 },
                                        { name: "Rate", description: "税率", width: 100 },
                                        { name: "Code", description: "代码", width: 80 },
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
                                    self.selectedVatEvent(line, conditions)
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

            //支付方式选择
            {
                //支付方式选择改变
                self.PayTypeSelectChange = function (e) {
                    if (self.ReimbursementRequest.PayType() !== undefined && self.ReimbursementRequest.PayType() !== "银行转账") {
                        self.ReimbursementRequest.AcceptingUnit(self.ReimbursementRequest.PayType());
                    }
                    else {
                        self.ReimbursementRequest.AcceptingUnit("");
                        self.ReimbursementRequest.AccountNumber("");
                    }
                };
                //报销类型选择改变
                self.ItemTypeSelectChange = function (e) {
                    if (self.ReimbursementRequest.ItemType() !== undefined && (self.ReimbursementRequest.ItemType() !== "Share" || self.ReimbursementRequest.ItemType() !== "S")) {
                        if ($("#Terms").hasClass('active')) {
                            $("#ApprovalTemplate").addClass('active');
                            $("#Terms").removeClass('active');
                            $("#" + self.modelId + "-ApprovalTemplate-tabinfo").addClass('in active');
                            $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                        }
                    }
                    if (self.ReimbursementRequest.ItemType() === undefined) {
                        if ($("#Terms").hasClass('active')) {
                            $("#ApprovalTemplate").addClass('active');
                            $("#Terms").removeClass('active');
                            $("#" + self.modelId + "-ApprovalTemplate-tabinfo").addClass('in active');
                            $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                        }
                    }
                };
            }

            //公司、人员、借款单选择
            {

                /////////////所属公司/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectOrganizationNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                //{ FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/BranchSetting/GetRecords",
                                isSingle: true,
                                title: "所属公司",
                                searchField: "名称",
                                primaryKey: "InvCompanyName",
                                init: {
                                    fields: [
                                        { name: "Name", description: "公司简称", width: 250 },
                                        { name: "BranchName", description: "公司名称", width: 250 },
                                        { name: "DocEntry", description: "公司编码", width: 80 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.BranchName = ko.observable(entity.BranchName);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.ReimbursementRequest.InvCompanyId(selectedData.DocEntry);
                                    self.ReimbursementRequest.InvCompanyName(selectedData.BranchName);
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

                    //执行人的值改变时触发
                    self.changeOrganizationNameEvent = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BranchSetting/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.InvCompanyId(response.data[0].InvCompanyId);
                                    line.InvCompanyName(response.data[0].InvCompanyName);
                                } else {
                                    self.selectOrganizationNameEvent(line, conditions);
                                }
                            } else {
                                line.InvCompanyId(null);
                                line.InvCompanyName(null);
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
                    //获取执行人
                    self.selectOrganizationNameEvent4PayTo = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                //{ FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/BranchSetting/GetRecords",
                                isSingle: true,
                                title: "收款公司",
                                searchField: "名称",
                                primaryKey: "PayToCompanyName",
                                init: {
                                    fields: [
                                        { name: "Name", description: "公司简称", width: 250 },
                                        { name: "BranchName", description: "公司名称", width: 250 },
                                        { name: "DocEntry", description: "公司编码", width: 80 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.BranchName = ko.observable(entity.BranchName);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.ReimbursementRequest.PayToCompanyId(selectedData.DocEntry);
                                    self.ReimbursementRequest.PayToCompanyName(selectedData.BranchName);
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.PayToCompanyId(null);
                                    //    line.PayToCompanyName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeOrganizationNameEvent4PayTo = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BranchSetting/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.PayToCompanyId(response.data[0].PayToCompanyId);
                                    line.PayToCompanyName(response.data[0].PayToCompanyName);
                                } else {
                                    self.selectOrganizationNameEvent4PayTo(line, conditions);
                                }
                            } else {
                                line.PayToCompanyId(null);
                                line.PayToCompanyName(null);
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
                    //获取执行人
                    self.selectOrganizationNameEvent1 = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/Organization/GetOrganizations",
                                isSingle: true,
                                title: "所属公司",
                                searchField: "名称",
                                primaryKey: "InvCompanyName",
                                init: {
                                    fields: [
                                        { name: "InvCompanyId", description: "公司编码", width: 80 },
                                        { name: "InvCompanyName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.InvCompanyId = ko.observable(entity.DocEntry);
                                    myself.InvCompanyName = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.CompanyCode(selectedData.InvCompanyId);
                                    line.CompanyName(selectedData.InvCompanyName);
                                    var conds = [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                        { FieldName: "ParentId", Operation: "EQUAL", ConditionValue: line.code() },
                                    ];
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: conds
                                        }
                                    };
                                    Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(criteria),
                                        function (res) {
                                        },
                                        function (err) {
                                            console.log(err);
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

                    //执行人的值改变时触发
                    self.changeOrganizationNameEvent1 = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyName", Operation: "CONTAIN", ConditionValue: value },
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
                                    line.InvCompanyId(response.data[0].InvCompanyId);
                                    line.InvCompanyName(response.data[0].InvCompanyName);
                                } else {
                                    self.selectOrganizationNameEvent(line, conditions)
                                }
                            } else {
                                line.InvCompanyId(null);
                                line.InvCompanyName(null);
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

                /////////////分摊选择人员/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectUserNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" },
                            ];
                            if (conditions.length > 0) {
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
                                        { name: "UserCode", description: "人员编码", width: 80 },
                                        //{ name: "CompanyId", description: "公司编码", width: 100 },
                                        //{ name: "CompanyName", description: "公司名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserCode = ko.observable(entity.UserCode);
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
                                    line.UserId(selectedData.UserCode);
                                    line.UserName(selectedData.UserName);
                                    line.InvOrganizationCode(selectedData.OrganizationCode);
                                    line.InvOrganizationName(selectedData.OrganizationName);
                                    //line.CompanyCode(selectedData.CompanyId);
                                    //line.CompanyName(selectedData.CompanyName);
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [{ FieldName: "Code", Operation: "EQUAL", ConditionValue: selectedData.OrganizationCode, Relationship: "AND" }],
                                        },
                                    };
                                    var response = Common.Utilities.ajaxAsync("api/Organization/GetBranchCompanyEntity", criteria);
                                    if (response.RecordCount >= 1) {
                                        line.CompanyCode(response.data.Code);
                                        line.CompanyName(response.data.Name);
                                    } else {
                                        line.CompanyCode("");
                                        line.CompanyName("");
                                    }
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

                    //执行人的值改变时触发
                    self.changeUserNameEvent = function (line, value) {
                        try {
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
                                    line.UserId(response.data[0].UserCode);
                                    line.UserName(response.data[0].UserName);
                                    line.InvOrganizationCode(response.data[0].OrganizationCode);
                                    line.InvOrganizationName(response.data[0].OrganizationName);

                                    criteria = {
                                        type: "Search",
                                        Parameter: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [{ FieldName: "Code", Operation: "EQUAL", ConditionValue: response.data[0].OrganizationCode, Relationship: "AND" }],
                                        },
                                    };
                                    var _response = Common.Utilities.ajaxAsync("api/Organization/GetBranchCompanyEntity", criteria);
                                    if (_response.RecordCount >= 1) {
                                        line.CompanyCode(_response.data.Code);
                                        line.CompanyName(_response.data.Name);
                                    } else {
                                        line.CompanyCode("");
                                        line.CompanyName("");
                                    }
                                } else {
                                    self.selectUserNameEvent(line, conditions)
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


                /////////////选择借款单/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectBorrowRequestEvent = function (line, conditions) {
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
                                    //验证是否填写报销明细
                                    if (self.ReimbursementRequest.ReimbursementRequestLines().length <= 0) {
                                        app.message("请先填写报销明细");
                                        return false;
                                    }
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
                                    line.BorrowDate(selectedData.BorrowDate);
                                    line.BorrowRequestDocEntry(selectedData.BorrowRequestDocEntry);
                                    line.BorrowReason(selectedData.BorrowReason);
                                    line.TotalAmount(selectedData.TotalAmount);
                                    //self.sum.amountJK();
                                    self.sum.amountJK(0);
                                    ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (item, index) {
                                        self.sum.amountJK((parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));
                                    });
                                    line.RepaymentAmount(selectedData.RepaymentAmount);
                                    line.LastAmount(selectedData.LastAmount);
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

                    //执行人的值改变时触发
                    self.changeBorrowRequestEvent = function (line, value) {
                        app.message("请选择借款单");
                        line.InvCompanyId(response.data[0].InvCompanyId);
                        line.InvCompanyName(response.data[0].InvCompanyName);
                        return false;
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyName", Operation: "CONTAIN", ConditionValue: value },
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
                                    line.InvCompanyId(response.data[0].InvCompanyId);
                                    line.InvCompanyName(response.data[0].InvCompanyName);
                                } else {
                                    self.selectOrganizationNameEvent(line, conditions)
                                }
                            } else {
                                line.InvCompanyId(null);
                                line.InvCompanyName(null);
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
            }

        };
        return ReimbursementRequestViewModel;
    });