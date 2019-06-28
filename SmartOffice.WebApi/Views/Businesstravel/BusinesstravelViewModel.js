require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinesstravelModel: "Views/Models/BusinesstravelModel",
        //ImageShowFormViewModel: 'Views/Businesstravel/ImageShowFormViewModel'
    },
});
define(['Enumerator', 'BusinesstravelModel', 'ChooseFormList', 'ImageListShow'],
    function (Enumerator, BusinesstravelModel, ChooseFormList, ImageListShow) {
        var BusinesstravelViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BusinesstravelInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BusinesstravelModel();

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

            //分摊页签显示隐藏
            self.isShowDividing = ko.observable(false);

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //明细列表是否可编辑
            self.DetailEdit = ko.observable(false);

            //用户类型
            self.UserType = app.user.userType();

            //是否复核
            self.IsInspectAgainFlag = ko.observable(false);
            self.IsInspectAgainFlag.subscribe(function (val) {
                if (self.Businesstravel.IsInspectAgain() === "No" || self.Businesstravel.IsInspectAgain() === "N") {
                    if (val) {
                        app.message("确定复核?", "YesNo", function (result) {
                            if (result) {
                                //app.BusinesstravelClose(args);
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
            self.Businesstravel = new myModel.Businesstravel({});

            //列表
            self.BusinesstravelLineGridView = new MagicBox.GridView();
            //列表1【报销明细】
            self.BusinesstravelLineGridView1 = new MagicBox.GridView();
            //列表2【冲销明细】
            self.BusinesstravelLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.BusinesstravelLineGridView3 = new MagicBox.GridView();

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
                if (self.Businesstravel.FinalState() === "Finish") {
                    return false;
                }
                if (true) {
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
                                self.Businesstravel.IsRepaymentBorrow("Y");
                                return true;
                            }
                            else {
                                self.checkStatus.ischecked(false);
                                self.Businesstravel.IsRepaymentBorrow("N");
                                app.message("您当前没有借款");
                                //return false;
                            }
                        },
                        function (err) {
                            app.message("查询借款异常");
                            self.checkStatus.ischecked(false);
                            self.Businesstravel.IsRepaymentBorrow("N");
                        }
                    );

                } catch (e) {
                    app.message(e.message);
                }
            });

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
                                    CreateNewObject(myModel.Businesstravel, "", self.Businesstravel);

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
                                    Common.Utilities.ajax("api/Businesstravel/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Businesstravel, response.data[0], self.Businesstravel);
                                            if (self.Businesstravel.IsRepaymentBorrow() === "Yes" || self.Businesstravel.IsRepaymentBorrow() === "Y") {
                                                self.checkStatus.ischecked(true);
                                            }

                                            if (self.Businesstravel.ItemType() === 'Share') {
                                                self.isShowDividing(true);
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
                        self.BusinesstravelLineGridView.initializer({
                            objectName: "BusinesstravelLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.BusinesstravelLine,
                            models: self.Businesstravel.BusinesstravelLines,
                        });

                        //gridView1 初始化【报销明细】
                        self.BusinesstravelLineGridView1.initializer({
                            objectName: "BusinesstravelLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.BusinesstravelLine,
                            models: self.Businesstravel.BusinesstravelLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.BusinesstravelLineGridView2.initializer({
                            objectName: "BusinesstravelLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.BusinesstravelRepaymentLine,
                            models: self.Businesstravel.BusinesstravelRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.BusinesstravelLineGridView3.initializer({
                            objectName: "BusinesstravelLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.BusinesstravelDividingLine,
                            models: self.Businesstravel.BusinesstravelDividingLines,
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.BusinesstravelLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.Businesstravel.Canceled() === "Yes"//单据已取消
                                    || self.Businesstravel.DocStatus() === "Close"//单据已关闭
                                    || (self.Businesstravel.DocStatus() === "Open"
                                        && self.Businesstravel.Approve() === "Yes"
                                        && self.Businesstravel.ApproveStatus() !== "Rejected")
                                    || (self.Businesstravel.UIStatus() !== "New"
                                        && self.Businesstravel.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) {
                                    //self.OrderEdit(true);

                                } else {
                                    self.OrderEdit(false);

                                }
                                app.loading(false);
                            }
                            else {
                                self.OrderEdit(true);
                                app.loading(true);
                            }

                            //if (self.Businesstravel.IsRepaymentBorrow() === "Yes" || self.Businesstravel.IsRepaymentBorrow() === "Y") {
                            //    self.checkStatus.ischecked(true);
                            //}
                            if (self.Businesstravel.IsInspectAgain() === "Yes" || self.Businesstravel.IsInspectAgain() === "Y") {
                                self.IsInspectAgainFlag(true);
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
                            for (var i in self.Businesstravel.BusinesstravelLines()) {
                                var line = self.Businesstravel.BusinesstravelLines()[i];
                                if (line.DetailType() === "T" || line.DetailType() === "交通费用") {
                                    self.sum.amountT((Common.Convert.ToDouble(self.sum.amountT()) + Common.Convert.ToDouble(line.Amount()) + Common.Convert.ToDouble(line.AllowanceAmount())).toFixed(2));
                                }
                                if (line.DetailType() === "O" || line.DetailType() === "其他费用") {
                                    self.sum.amountO((Common.Convert.ToDouble(self.sum.amountO()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                                }
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amountT()) + Common.Convert.ToDouble(self.sum.amountO())).toFixed(2));
                                _uiStatus = line.UIStatus(); _status = line.Status();
                            }
                            if (parseFloat(self.Businesstravel.AllowanceAmount()).toString() !== 'NaN') {
                                self.sum.amount(parseFloat(parseFloat(self.sum.amount()) + parseFloat(self.Businesstravel.AllowanceAmount())).toFixed(2));
                            }
                            //分摊总金额合计
                            ko.utils.arrayForEach(self.Businesstravel.BusinesstravelDividingLines(), function (item, index) {
                                self.sum.amountFT(parseFloat(parseFloat(item.Amount()) + parseFloat(self.sum.amountFT())).toFixed(2));
                            });
                            //冲销总金额合计
                            ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (item, index) {
                                if (Common.Utilities.isEmpty(item.TotalAmount())) {
                                    item.RepaymentAmount(0);
                                    item._LastAmount(0);
                                }
                                else {
                                    if (parseFloat(item.RepaymentAmount()).toString() === 'NaN') {
                                        item.RepaymentAmount(0);
                                        item._LastAmount(parseFloat(item.TotalAmount()).toFixed(2));
                                    }
                                    else {
                                        self.sum.amountCX(parseFloat(parseFloat(item.Amount()) + parseFloat(self.sum.amountCX())).toFixed(2));//冲销总金额
                                        self.sum.amountJK(parseFloat(parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));//借款总金额
                                        item._LastAmount(parseFloat(parseFloat(item.TotalAmount()) - parseFloat(item.RepaymentAmount())).toFixed(2));//单条明细剩余
                                    }
                                }
                            });
                            //计算剩余借款或者补领金额
                            if ((self.sum.amount() - self.sum.amountCX()) > 0) {
                                self.sum.amountBL(parseFloat(self.sum.amount() - self.sum.amountCX()).toFixed(2));
                                self.sum.amountSY(0);
                                self.sum.amountSY(parseFloat(parseFloat(self.sum.amountJK()) - parseFloat(self.sum.amountCX())).toFixed(2));//剩余借款总金额
                            }
                            if ((self.sum.amount() - self.sum.amountCX()) <= 0) {
                                self.sum.amountBL(0);
                                self.sum.amountSY(parseFloat(self.sum.amountCX() - self.sum.amount()).toFixed(2));
                            }
                            //记录状态
                            if (options.Method === "New") {
                                self.Businesstravel.Amount(self.sum.amount());

                                self.Businesstravel.UIStatus(_uiStatus);
                                self.Businesstravel.Status(_status);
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
                    self.Businesstravel.BusinesstravelRepaymentLines()[self.BusinesstravelLineGridView2.selectedRowIndex].RepaymentAmount(0);
                    self.sum.amountCX(0);
                    return false;
                }
                if (self.sum.amount() - self.sum.amountCX() > 0) {
                    var line = self.Businesstravel.BusinesstravelRepaymentLines()[self.BusinesstravelLineGridView2.selectedRowIndex];//.TotalAmount();
                    if (line !== undefined && self.sum.amountCX() - parseFloat(self.Businesstravel.BusinesstravelRepaymentLines()[self.BusinesstravelLineGridView2.selectedRowIndex].TotalAmount()).toFixed(2) > 0) {
                        app.message("冲销总金额不得大于借款总金额");
                        self.Businesstravel.BusinesstravelRepaymentLines()[self.BusinesstravelLineGridView2.selectedRowIndex].RepaymentAmount(0);
                        self.sum.amountCX(0);
                        return false;
                    }
                }
            });

            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BusinesstravelClose(args);
                        }
                    });
                }
                else {
                    app.BusinesstravelClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Businesstravel"));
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
                bindUIModel.CostTypeName("差旅费用");
                bindUIModel.CostTypeCode("DLFY");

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
                                self.Businesstravel.Canceled("Yes");
                                self.Businesstravel.ApproveStatus("Rejected");
                                self.Businesstravel.FinalState("Finish");
                                self.Businesstravel.UpdatorId(app.user.userId());
                                self.Businesstravel.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Businesstravel.UIStatus("Modify");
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
                                app.loading(true);
                                self.Businesstravel.Canceled("No");
                                self.Businesstravel.Closed("Yes");
                                self.Businesstravel.DocStatus("Close");
                                self.Businesstravel.ApproveStatus("Approved");
                                self.Businesstravel.FinalState("Finish");
                                self.Businesstravel.UIStatus("Modify");
                                self.Businesstravel.UpdatorId(app.user.userId());
                                self.Businesstravel.UpdateDate(new Date().format("yyyy-MM-dd"));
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
                    self.Businesstravel.IsInspectAgain("Yes");
                    self.Businesstravel.InspectUserId(app.user.userId());
                    self.Businesstravel.InspectUserName(app.user.userName());
                    self.Businesstravel.UIStatus("Modify");
                    self.saveEvent();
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
                        if (Common.Utilities.isEmpty(self.Businesstravel.InvCompanyName())) {
                            app.message("请选择所属分公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Businesstravel.InvOrganizationName())) {
                            app.message("请选择所属部门");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Businesstravel.ItemType())) {
                            app.message("请选择报销类型");
                            return false;
                        }
                        if (self.Businesstravel.ItemType() === "Share" || self.Businesstravel.ItemType() === "S") {
                            if (Common.Utilities.isEmpty(self.Businesstravel.FenTanType())) {
                                app.message("请选择分摊类型");
                                return false;
                            }
                        }
                        if (self.sum.amountBL() > 0) {
                            if (Common.Utilities.isEmpty(self.Businesstravel.PayType())) {
                                app.message("请选择分支付方式");
                                return false;
                            }
                        }
                        if (self.Businesstravel.BusinesstravelLines().length <= 0) {
                            app.message("请添加报销明细");
                            return false;
                        }
                        if (self.Businesstravel.ItemType() === "Share" || self.Businesstravel.ItemType() === "S") {
                            if (self.Businesstravel.BusinesstravelDividingLines().length <= 0) {
                                app.message("请添加分摊明细");
                                return false;
                            }
                        }
                        if (self.checkStatus.ischecked()) {
                            if (self.Businesstravel.BusinesstravelRepaymentLines().length <= 0) {
                                app.message("请添加冲销明细");
                                return false;
                            }
                        }
                        //验证明细内容-报销明细
                        var isNull = false;
                        $.each(self.Businesstravel.BusinesstravelLines(), function (index, data) {
                            if (data.DetailType() === "T" || data.DetailType() === "交通费用") {
                                if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请选择费用名称");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.DocDateStart())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请选择开始日期");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.StartPlace())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请输入出发地点");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.DocDateArrive())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请选择到达日期");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.ArrivePlace())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请输入到达地点");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.TrafficType())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请选择交通工具");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Count())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请填写单据数量");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.VatName())) {
                                    app.message("长途交通费用,第" + (index + 1) + "行，请选择发票类型");
                                    isNull = true;
                                    return false;
                                }
                                //if (Common.Utilities.isEmpty(data.ImgName())) {
                                //    app.message("长途交通费用,第" + (index + 1) + "行，请上传电子发票,格式仅为：PDF");
                                //    isNull = true;
                                //    return false;
                                //}
                            }
                            if (data.DetailType() === "O" || data.DetailType() === "其他费用") {
                                if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                    app.message("其他费用,第" + (index + 1) + "行，请选择费用名称");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("其他费用,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Count())) {
                                    app.message("其他费用,第" + (index + 1) + "行，请填写单据数量");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.VatName())) {
                                    app.message("其他费用,第" + (index + 1) + "行，请选择发票类型");
                                    isNull = true;
                                    return false;
                                }
                                //if (Common.Utilities.isEmpty(data.ImgName())) {
                                //    app.message("其他费用,第" + (index + 1) + "行，请上传电子发票,格式仅为：PDF");
                                //    isNull = true;
                                //    return false;
                                //}
                            }
                        });
                        if (isNull) {
                            return false;
                        }
                        //验证明细内容-冲销明细
                        ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (data, index) {
                            if (Common.Utilities.isEmpty(data.BorrowRequestDocEntry())) {
                                app.message("冲销明细,第" + (index + 1) + "行，请选择借款单据");
                                isNull = true;
                                return false;
                            }
                            if (Common.Utilities.isEmpty(data.RepaymentAmount())) {
                                app.message("冲销明细,第" + (index + 1) + "行，请输入冲销金额");
                                isNull = true;
                                return false;
                            }
                        });
                        if (isNull) {
                            return false;
                        }
                        //验证明细内容-分摊明细
                        ko.utils.arrayForEach(self.Businesstravel.BusinesstravelDividingLines(), function (data, index) {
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
                        //验证完毕检查是否有借款
                        if (!self.checkStatus.ischecked() && options.Method === "New") {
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
                                                    self.Businesstravel.IsRepaymentBorrow("Y");
                                                    $("#ApprovalTemplate").removeClass("active");
                                                    $("#Terms").removeClass("active");
                                                    $("#Stages").addClass("active");
                                                    $("#" + self.modelId + "-ApprovalTemplate-tabinfo").removeClass('active in');
                                                    $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                                                    $("#" + self.modelId + "-Stages-tabinfo").addClass('active in');
                                                    self.BusinesstravelLineGridView2.addRow({
                                                        DocEntry: self.Businesstravel.DocEntry(),
                                                        LineNum: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelRepaymentLines().concat(DeleteDataList)),
                                                        VisOrder: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelRepaymentLines().concat(DeleteDataList)),
                                                        Canceled: "No",
                                                        Closed: "No",
                                                        UserId: app.user.userId(),
                                                        //DetailType: "O",
                                                        RepaymentAmount: 0,
                                                        DocDate: (new Date()).format("yyyy-MM-dd"),
                                                        UIStatus: "New",
                                                        LineStatus: "Open"
                                                    });
                                                    //self.selectBorrowRequestEvent(self.BusinesstravelLineGridView2()[0], null);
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
                                                                    //{ name: "CompanyCode", description: "部门名称", width: 100 },
                                                                    //{ name: "CompanyName", description: "部门名称", width: 100 }
                                                                ]
                                                            },
                                                            model: function (entity) {
                                                                var myself = this;
                                                                myself.Choosed = ko.observable(false);
                                                                myself.BorrowDate = ko.observable(entity.CreateDate);
                                                                myself.BorrowRequestDocEntry = ko.observable(entity.DocEntry);
                                                                myself.BorrowReason = ko.observable(entity.Remarks);
                                                                myself.TotalAmount = ko.observable(entity.Amount);
                                                                //myself.CompanyCode = ko.observable(entity.CompanyId);
                                                                //myself.CompanyName = ko.observable(entity.CompanyName);
                                                            },
                                                            searchCriteria: {
                                                                LoadChildren: "NoLoad",
                                                                Conditions: conds
                                                            },
                                                            selectedCallBack: function (selectedData) {
                                                                //验证是否已选
                                                                var ReadySelect = false;
                                                                ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (item, index) {
                                                                    if (item.BorrowRequestDocEntry() === selectedData.BorrowRequestDocEntry) {
                                                                        ReadySelect = true;
                                                                    }
                                                                });
                                                                if (ReadySelect) {
                                                                    app.message("已选择该借款单据");
                                                                    return false;
                                                                }
                                                                self.Businesstravel.BusinesstravelRepaymentLines()[0].BorrowDate(selectedData.BorrowDate);
                                                                self.Businesstravel.BusinesstravelRepaymentLines()[0].BorrowRequestDocEntry(selectedData.BorrowRequestDocEntry);
                                                                self.Businesstravel.BusinesstravelRepaymentLines()[0].BorrowReason(selectedData.BorrowReason);
                                                                self.Businesstravel.BusinesstravelRepaymentLines()[0].TotalAmount(selectedData.TotalAmount);
                                                                //self.sum.amountJK();
                                                                self.sum.amountJK(0);
                                                                ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (item, index) {
                                                                    self.sum.amountJK((parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));
                                                                });
                                                                //line.CompanyCode(selectedData.CompanyId);
                                                                //line.CompanyName(selectedData.CompanyName);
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
                                                    self.DoSave();
                                                }
                                            });
                                        } else {
                                            self.DoSave();
                                        }
                                    },
                                    function (err) {
                                        app.message("查询借款异常");
                                        self.checkStatus.ischecked(false);
                                        self.Businesstravel.IsRepaymentBorrow("N");
                                    }
                                );

                            } catch (e) {
                                app.message(e.message);
                            }
                        }
                        if (!self.checkStatus.ischecked() && options.Method === "Search") {
                            self.DoSave();
                        }
                        if (self.checkStatus.ischecked()) {
                            self.DoSave();
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {
                    //继续保存-开始

                    //分摊删除重组
                    ko.utils.arrayForEach(DeleteDataList3, function (item, index) {
                        self.Businesstravel.BusinesstravelDividingLines().push(item);
                    });
                    //冲销删除重组
                    ko.utils.arrayForEach(DeleteDataList2, function (item, index) {
                        self.Businesstravel.BusinesstravelRepaymentLines().push(item);
                    });
                    //报销删除重组
                    ko.utils.arrayForEach(DeleteDataList, function (item, index) {
                        self.Businesstravel.BusinesstravelLines().push(item);
                    });

                    //冲销必填字段赋值
                    ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (data, index) {
                        data.Amount(data.RepaymentAmount());
                        data.LastAmount(data._LastAmount());
                    });
                    //是否冲销重新赋值
                    self.Businesstravel.IsRepaymentBorrow("No");
                    if (self.checkStatus.ischecked()) {
                        self.Businesstravel.IsRepaymentBorrow("Yes");
                    }
                    if (!self.checkStatus.ischecked()) {
                        ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (data, index) {
                            data.UIStatus = "Delete";
                        });
                    }
                    //主表金额重新赋值
                    self.Businesstravel.Amount(self.sum.amount());//报销总金额
                    self.Businesstravel.RepaymentAmount(self.sum.amountCX());//冲销总金额
                    self.Businesstravel.RepaymentAmount(self.sum.amountCX());//预借总金额
                    self.Businesstravel.BorrowAmount(self.sum.amountJK());//预借总金额
                    self.Businesstravel.ReceiveAmount(self.sum.amountBL());//补领总金额
                    self.Businesstravel.ReturnAmount(self.sum.amountSY());//剩余未还金额
                    var submitUrl = "api/Businesstravel/Save";
                    Common.Utilities.ajax(submitUrl, ko.toJSON(self.Businesstravel),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Businesstravel, response.data, self.Businesstravel);
                                if (options.Method === "Search") {
                                    //Common.Utilities.InitNewObject(myModel.Businesstravel, response.data, options.baseObject);
                                    app.loading(false);
                                    self.isSave(false);
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.Businesstravel(response.data));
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
                        self.Businesstravel.Approve("Yes");
                        self.Businesstravel.ApproveStatus("Pending");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Businesstravel, "", self.Businesstravel);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(交通费)
                self.newLineEvent = function () {
                    try {
                        self.BusinesstravelLineGridView.addRow({
                            DocEntry: self.Businesstravel.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelLines().concat(DeleteDataList)),
                            DetailType: "T",
                            Currency: "CNY",
                            Amount: 0,
                            DocDate: (new Date()).format("yyyy-MM-dd"),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.Businesstravel.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(其他费)
                self.newLineEvent1 = function () {
                    try {
                        self.BusinesstravelLineGridView1.addRow({
                            DocEntry: self.Businesstravel.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelLines().concat(DeleteDataList)),
                            DetailType: "O",
                            Amount: 0,
                            DocDate: (new Date()).format("yyyy-MM-dd"),
                            Currency: "CNY",
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.Businesstravel.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(冲销明细)
                self.newLineEvent2 = function () {
                    try {
                        self.BusinesstravelLineGridView2.addRow({
                            DocEntry: self.Businesstravel.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelRepaymentLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelRepaymentLines().concat(DeleteDataList)),
                            Canceled: "No",
                            Closed: "No",
                            UserId: app.user.userId(),
                            //DetailType: "O",
                            RepaymentAmount: 0,
                            DocDate: (new Date()).format("yyyy-MM-dd"),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.Businesstravel.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(分摊明细)
                self.newLineEvent3 = function () {
                    try {
                        self.BusinesstravelLineGridView3.addRow({
                            DocEntry: self.Businesstravel.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelDividingLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelDividingLines().concat(DeleteDataList)),
                            DetailType: "O",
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
                        //self.Businesstravel.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(交通费)
                self.deleteLineEvent = function () {
                    try {
                        var line = self.Businesstravel.BusinesstravelLines()[self.BusinesstravelLineGridView.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList.push(line);
                        self.BusinesstravelLineGridView.deleteRow();
                        //self.Businesstravel.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(其他费)
                self.deleteLineEvent1 = function () {
                    try {
                        var line = self.Businesstravel.BusinesstravelLines()[self.BusinesstravelLineGridView1.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList.push(line);
                        self.BusinesstravelLineGridView1.deleteRow();
                        //self.Businesstravel.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(冲销明细)
                self.deleteLineEvent2 = function () {
                    try {
                        var line = self.Businesstravel.BusinesstravelRepaymentLines()[self.BusinesstravelLineGridView2.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList2.push(line);
                        self.BusinesstravelLineGridView2.deleteRow();
                        //self.Businesstravel.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(分摊明细)
                self.deleteLineEvent3 = function () {
                    try {

                        var line = self.Businesstravel.BusinesstravelDividingLines()[self.BusinesstravelLineGridView3.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList3.push(line);
                        self.BusinesstravelLineGridView3.deleteRow();
                        //self.Businesstravel.UIStatus("Modify");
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
                                //if (conditions) {
                                //    conds = conditions;
                                //}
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
                                        self.Businesstravel.CostTypeCode(selectedData.CostTypeCode);
                                        self.Businesstravel.CostTypeName(selectedData.CostTypeName);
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
                                        self.Businesstravel.InvOrganizationCode(line.code());
                                        self.Businesstravel.InvOrganizationName(line.name());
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
                                                            ko.utils.arrayForEach(ret.data, function (item, index) {
                                                                self.BusinesstravelLineGridView3.addRow({
                                                                    DocEntry: self.Businesstravel.DocEntry(),
                                                                    LineNum: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelDividingLines().concat(DeleteDataList)),
                                                                    VisOrder: Common.Utilities.GetNextLineNum(self.Businesstravel.BusinesstravelDividingLines().concat(DeleteDataList)),
                                                                    DetailType: "O",
                                                                    Canceled: "No",
                                                                    Closed: "No",
                                                                    Count: 1,
                                                                    Amount: 0,
                                                                    CompanyCode: item.CompanyId,
                                                                    CompanyName: item.CompanyName,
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
                                                            //self.Businesstravel.UIStatus("Modify");
                                                        }
                                                    }, function (err) {

                                                    });
                                                }
                                            },
                                            function (err) {
                                                console.log(err);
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
                                if (Common.Utilities.isEmpty(line.Imgs()) === false) {
                                    files = line.Imgs();
                                }
                                line.Imgs(files + fileObject[0].filePath);
                                line.ImgName(files + fileObject[0].rawFileName);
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
                                if (Common.Utilities.isEmpty(self.Businesstravel.Imgs()) === false) {
                                    files = self.Businesstravel.Imgs();
                                }
                                self.Businesstravel.Imgs(files + fileObject[0].filePath + "|");
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //下载文件
                        self.downloadAttachmentEvent = function () {
                            try {
                                for (var i in self.Businesstravel.Imgs().split(";")) {
                                    var filePath = self.Businesstravel.Imgs().split(";")[i];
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
                            objType: self.Businesstravel.ObjectType(),
                            FieldValue: self.Businesstravel.DocEntry()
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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.Businesstravel.ObjectType() },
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
                                                'ParameterValue': self.Businesstravel.DocEntry(),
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
                            //if (conditions) {
                            //    conds = conditions;
                            //}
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
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/Vat/GetRecords",
                                isSingle: true,
                                title: "发票类型",
                                searchField: "名称",
                                primaryKey: "VatName",
                                init: {
                                    fields: [
                                        { name: "VatCode", description: "代码", width: 80 },
                                        { name: "VatName", description: "名称", width: 250 },
                                        { name: "VatRate", description: "税率", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.VatCode = ko.observable(entity.Code);
                                    myself.VatName = ko.observable(entity.Name);
                                    myself.VatRate = ko.observable(entity.Rate);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.VatCode(selectedData.VatCode);
                                    line.VatName(selectedData.VatName);
                                    line.VatRate(selectedData.VatRate);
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
                    self.changeVatEvent = function (line, value) {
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
            }

            //支付方式选择
            {
                //支付方式选择改变
                self.PayTypeSelectChange = function (e) {
                    if (self.Businesstravel.PayType() !== undefined && self.Businesstravel.PayType() !== "银行转账") {
                        self.Businesstravel.AcceptingUnit(self.Businesstravel.PayType());
                    }
                    else {
                        self.Businesstravel.AcceptingUnit("");
                        self.Businesstravel.AccountNumber("");
                    }
                };
                //报销类型选择改变
                self.ItemTypeSelectChange = function (e) {
                    if (self.Businesstravel.ItemType() !== undefined && (self.Businesstravel.ItemType() !== "Share" || self.Businesstravel.ItemType() !== "S")) {
                        if ($("#Terms").hasClass('active')) {
                            $("#ApprovalTemplate").addClass('active');
                            $("#Terms").removeClass('active');
                            $("#" + self.modelId + "-ApprovalTemplate-tabinfo").addClass('in active');
                            $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                        }
                    }
                    if (self.Businesstravel.ItemType() === undefined) {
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
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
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
                                        { name: "InvCompanyId", description: "公司编码", width: 80 },
                                        { name: "InvCompanyName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.InvCompanyId = ko.observable(entity.DocEntry);
                                    myself.InvCompanyName = ko.observable(entity.BranchName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Businesstravel.InvCompanyId(selectedData.InvCompanyId);
                                    self.Businesstravel.InvCompanyName(selectedData.InvCompanyName);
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



                /////////////收款公司/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectOrganizationNameEvent4PayTo = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/BranchSetting/GetRecords",
                                isSingle: true,
                                title: "所属公司",
                                searchField: "名称",
                                primaryKey: "PayToCompanyName",
                                init: {
                                    fields: [
                                        { name: "PayToCompanyId", description: "公司编码", width: 80 },
                                        { name: "PayToCompanyName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.PayToCompanyId = ko.observable(entity.DocEntry);
                                    myself.PayToCompanyName = ko.observable(entity.BranchName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Businesstravel.PayToCompanyId(selectedData.PayToCompanyId);
                                    self.Businesstravel.PayToCompanyName(selectedData.PayToCompanyName);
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
                                    myself.InvCompanyId = ko.observable(entity.Code);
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
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "选择分摊人员",
                                searchField: "名称",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "人员编码", width: 80 },
                                        { name: "UserName", description: "人员名称", width: 100 },
                                        { name: "InvOrganizationCode", description: "部门编码", width: 100 },
                                        { name: "InvOrganizationName", description: "部门名称", width: 100 },
                                        { name: "CompanyCode", description: "部门名称", width: 100 },
                                        { name: "CompanyName", description: "部门名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserName = ko.observable(entity.UserName);
                                    myself.InvOrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.InvOrganizationName = ko.observable(entity.OrganizationName);
                                    myself.CompanyCode = ko.observable(entity.CompanyId);
                                    myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                    line.InvOrganizationCode(selectedData.InvOrganizationCode);
                                    line.InvOrganizationName(selectedData.InvOrganizationName);
                                    line.CompanyCode(selectedData.CompanyCode);
                                    line.CompanyName(selectedData.CompanyName);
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
                                        //{ name: "CompanyCode", description: "部门名称", width: 100 },
                                        //{ name: "CompanyName", description: "部门名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BorrowDate = ko.observable(entity.CreateDate);
                                    myself.BorrowRequestDocEntry = ko.observable(entity.DocEntry);
                                    myself.BorrowReason = ko.observable(entity.Remarks);
                                    myself.TotalAmount = ko.observable(entity.Amount);
                                    //myself.CompanyCode = ko.observable(entity.CompanyId);
                                    //myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    //验证是否已选
                                    var ReadySelect = false;
                                    ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (item, index) {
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
                                    ko.utils.arrayForEach(self.Businesstravel.BusinesstravelRepaymentLines(), function (item, index) {
                                        self.sum.amountJK((parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));
                                    });
                                    //line.CompanyCode(selectedData.CompanyId);
                                    //line.CompanyName(selectedData.CompanyName);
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
                    ko.utils.arrayForEach(self.Businesstravel.BusinesstravelDividingLines(), function (item, index) {
                        item.Count(self.EditText());
                    });
                };
                self.EditAmount3 = function () {
                    if (Common.Validate.isDouble(self.EditText())) {
                        app.message("输入内容的格式不正确"); return false;
                    }
                    ko.utils.arrayForEach(self.Businesstravel.BusinesstravelDividingLines(), function (item, index) {
                        item.Amount(self.EditText());
                    });
                    self.sum.amountFT((parseFloat(self.EditText()) * self.Businesstravel.BusinesstravelDividingLines().length).toFixed(2));
                };
                self.EditDate3 = function () {
                    if (Common.Validate.IsDate(self.EditText())) {
                        app.message("输入内容的格式不正确"); return false;
                    }
                    ko.utils.arrayForEach(self.Businesstravel.BusinesstravelDividingLines(), function (item, index) {
                        item.DocDate(self.EditText());
                    });
                };
            }

        };
        return BusinesstravelViewModel;
    });