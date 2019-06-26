require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AdvancePayRequestModel: "Views/Models/AdvancePayRequestModel",
        AdvPayRqtUseLogViewModel: "Views/AdvPayRqtUseLog/AdvPayRqtUseLogViewModel"
        //ImageShowFormViewModel: 'Views/AdvancePayRequest/ImageShowFormViewModel'
    },
});
define(['Enumerator', 'AdvancePayRequestModel', 'ChooseFormList', 'ImageListShow', 'AdvPayRqtUseLogViewModel'],
    function (Enumerator, AdvancePayRequestModel, ChooseFormList, ImageListShow, AdvPayRqtUseLogViewModel) {
        var AdvancePayRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "AdvancePayRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AdvancePayRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //对象集合
            self.AdvPayRqtUseLogList = ko.observableArray();

            //收款核销
            self.AdvancePayRequest = new myModel.AdvancePayRequest({});

            //列表
            self.AdvancePayRequestLineGridView = new MagicBox.GridView();
            //列表1【报销明细】
            self.AdvancePayRequestLineGridView1 = new MagicBox.GridView();
            //列表2【冲销明细】
            self.AdvancePayRequestLineGridView2 = new MagicBox.GridView();
            //列表3【指定消耗范围】
            self.AdvancePayRequestLineGridView3 = new MagicBox.GridView();

            //标记审批阶段可以修改数据
            self.canEditData = ko.observable(false);
            self.ApproveFlag = ko.observable(false);
            if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                self.isSave(true);
                self.canEditData(true);
                self.OrderEdit(false);
                self.ApproveFlag(options.ApproveFlag);
            }

            //标记是否完结
            self._FinalState = ko.observable("");

            //使用范围
            self.AdvanceUseLimitArr = ko.observableArray();
            self.AdvanceUseLimitArr([
                { Code: 'Common', Name: '公共', checked: ko.observable(true) },
                { Code: 'SomeOrganization', Name: '指定部门', checked: ko.observable(false) },
                { Code: 'SomePeople', Name: '指定人员', checked: ko.observable(false) }
            ]);
            self.checkOnChange = function (_$data, value) {
                value.target.checked = true;
                return true;
            };
            self.CheckBoxClick = function (_$data, value) {
                ko.utils.arrayForEach(self.AdvanceUseLimitArr(), function (item, index) {
                    if (_$data === item.Code) {
                        item.checked(true);
                        self.AdvancePayRequest.AdvanceUseLimitType(item.Code);
                        self.AdvancePayRequest.AdvanceUseLimit(item.Code);
                    }
                    else {
                        item.checked(false);
                    }
                });
                if (self.AdvanceUseLimitArr()[0].checked() && !$("#ApprovalTemplate").hasClass('active')) {
                    $("#ApprovalTemplate").addClass('active');
                    $("#Terms").removeClass('active');
                    $("#" + self.modelId + "-ApprovalTemplate-tabinfo").addClass('active in');
                    $("#" + self.modelId + "-Terms-tabinfo").removeClass('active in');
                }
                return true;
            };

            //保存接着提交审核  验证是否借款使用
            self.isOtherSave = ko.observable(false);

            //请求基础数据
            {
                self.BaseDataDictionaryDetail = ko.observableArray([]);
                var criteriaDataBase = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "Code", Operation: "EQUAL", ConditionValue: "AdvancePayType" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/DataDictionaryDetail/GetRecordsByCategory", JSON.stringify(criteriaDataBase), function (response) {
                    if (response.RecordCount >= 1) {
                        self.BaseDataDictionaryDetail(response.data);
                        console.log(self.BaseDataDictionaryDetail());
                    }
                }, function (error) {
                    throw error;
                });
            };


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
                                    CreateNewObject(myModel.AdvancePayRequest, "", self.AdvancePayRequest);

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
                                    Common.Utilities.ajax("api/AdvancePayRequest/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.AdvancePayRequest, response.data[0], self.AdvancePayRequest);
                                            ko.utils.arrayForEach(self.AdvanceUseLimitArr(), function (item, index) {
                                                if (self.AdvancePayRequest.AdvanceUseLimitType() === item.Code) {
                                                    item.checked(true);
                                                    self.AdvancePayRequest.AdvanceUseLimit(item.Code);
                                                } else {
                                                    item.checked(false);
                                                }
                                            });
                                            if (self.isSave()) {
                                                self.isSave(false);
                                            }
                                        }
                                        app.loading(false);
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
                                    Common.Utilities.ajax("api/AdvancePayRequest/GetRecords", JSON.stringify(_criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.AdvancePayRequest, response.data[0], self.AdvancePayRequest);
                                            self.AdvancePayRequest.Approve("No");
                                            self.AdvancePayRequest.ApproveStatus(null);
                                            self.AdvancePayRequest.Canceled("No");
                                            self.AdvancePayRequest.Closed("No");
                                            self.AdvancePayRequest.DocStatus("Open");
                                            self.AdvancePayRequest._IsApproving("No");
                                            self.AdvancePayRequest.FinalState("Waitting");
                                            self.AdvancePayRequest.UIStatus("New");
                                            self.AdvancePayRequest.ApprovalCount(parseInt(self.AdvancePayRequest.ApprovalCount()) + 1);
                                            self.AdvancePayRequest.OriginalDocEntry(self.AdvancePayRequest.DocEntry());
                                            self.AdvancePayRequest.DocEntry(Common.Utilities.GetMaxDocEntry("AdvancePayRequest"));
                                            self.AdvancePayRequest.DocNum(self.AdvancePayRequest.DocEntry());

                                            ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestLines(), function (item, index) {
                                                item.DocEntry(self.AdvancePayRequest.DocEntry());
                                                item.UIStatus("New");
                                            });
                                            ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestOriginators(), function (item, index) {
                                                item.DocEntry(self.AdvancePayRequest.DocEntry());
                                                item.UIStatus("New");
                                            });
                                            ko.utils.arrayForEach(self.AdvanceUseLimitArr(), function (item, index) {
                                                if (self.AdvancePayRequest.AdvanceUseLimitType() === item.Code) {
                                                    item.checked(true);
                                                    self.AdvancePayRequest.AdvanceUseLimit(item.Code);
                                                } else {
                                                    item.checked(false);
                                                }
                                            });
                                            if (self.isSave()) {
                                                self.isSave(false);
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
                        self.AdvancePayRequestLineGridView.initializer({
                            objectName: "AdvancePayRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.AdvancePayRequestLine,
                            models: self.AdvancePayRequest.AdvancePayRequestLines,
                        });

                        //gridView1 初始化【报销明细】
                        self.AdvancePayRequestLineGridView1.initializer({
                            objectName: "AdvancePayRequestLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.AdvancePayRequestLine,
                            models: self.AdvancePayRequest.AdvancePayRequestLines,
                        });

                        //gridView3 初始化【指定消耗范围】
                        self.AdvancePayRequestLineGridView3.initializer({
                            objectName: "AdvancePayRequestLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.AdvancePayRequestOriginator,
                            models: self.AdvancePayRequest.AdvancePayRequestOriginators,
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.AdvancePayRequestLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.AdvancePayRequest.Canceled() === "Yes"//单据已取消
                                    || self.AdvancePayRequest.DocStatus() === "Close"//单据已关闭
                                    || (self.AdvancePayRequest.DocStatus() === "Open"
                                        && self.AdvancePayRequest.Approve() === "Yes"
                                        && self.AdvancePayRequest.ApproveStatus() !== "Rejected")
                                    || (self.AdvancePayRequest.UIStatus() !== "New"
                                        && self.AdvancePayRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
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
                        });
                    }

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    var isCalculateRunning = true;
                    {
                        //总计金额
                        ko.computed(function (val) {
                            self.sum.amount(0);//金额
                            self.sum.amountA(0);
                            self.sum.amountC(0);
                            var _uiStatus = ""; var _status = "";
                            for (var i in self.AdvancePayRequest.AdvancePayRequestLines()) {
                                var line = self.AdvancePayRequest.AdvancePayRequestLines()[i];
                                if (line.DetailType() === "ByAmount" || line.DetailType() === "A") {
                                    self.sum.amountA((Common.Convert.ToDouble(self.sum.amountA()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                                }
                                if (line.DetailType() === "ByCount" || line.DetailType() === "C") {
                                    self.sum.amountC((Common.Convert.ToDouble(self.sum.amountC()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                                }
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amountA()) + Common.Convert.ToDouble(self.sum.amountC())).toFixed(2));
                                _uiStatus = line.UIStatus(); _status = line.Status();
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
                amountA: ko.observable(0),//按金额消耗合计
                amountC: ko.observable(0),//按数量消耗合计
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave() && !self.OrderEdit()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.AdvancePayRequestClose(args);
                        }
                    });
                }
                else {
                    app.AdvancePayRequestClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("AdvancePayRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.AdvanceUseLimit("Common");
                bindUIModel.AdvanceUseLimitType("Common");
            };

            //事件处理
            {
                //补贴金额失去焦点
                self.AllowanceAmountblur = function () {
                };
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

                //失去焦点（可用金额）
                self.inputBlurAmount = function (line) {
                    line.OpenTotalAmount(line.TotalAmount());
                };
                //失去焦点（可用数量）
                self.inputBlurCount = function (line) {
                    line.OpenTotalCount(line.TotalCount());
                };

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.AdvancePayRequest.Canceled("Yes");
                                self.AdvancePayRequest.UIStatus("Modify");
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
                        //保存前验证
                        if (Common.Utilities.isEmpty(self.AdvancePayRequest.DocDate())) {
                            app.message("请选择预支日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AdvancePayRequest.CostTypeCode())) {
                            app.message("请选择预费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AdvancePayRequest.AdvancePayType())) {
                            app.message("请选择预支付方式");
                            return false;
                        }

                        if (Common.Utilities.isEmpty(self.AdvancePayRequest.InvCompanyId())) {
                            app.message("请选择所属分公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AdvancePayRequest.InvOrganizationCode())) {
                            app.message("请选择所属部门");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AdvancePayRequest.VatCode())) {
                            app.message("请选择发票类型");
                            return false;
                        }
                        if (self.AdvancePayRequest.AdvancePayRequestLines().length <= 0) {
                            app.message("请添加预支报销明细");
                            return false;
                        }
                        if (self.AdvancePayRequest.AdvanceUseLimitType() !== "Common") {
                            if (self.AdvancePayRequest.AdvancePayRequestOriginators().length <= 0) {
                                app.message("请指定消耗部门或者人员");
                                return false;
                            }
                        }
                        //验证明细内容-报销明细
                        var isNull = false;
                        $.each(self.AdvancePayRequest.AdvancePayRequestLines(), function (index, data) {
                            if (data.DetailType() === "ByAmount" || data.DetailType() === "A") {
                                if (Common.Utilities.isEmpty(data.ItemName())) {
                                    app.message("按金额消耗,第" + (index + 1) + "行，请填写项目名称");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("按金额消耗,第" + (index + 1) + "行，请填写花费金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.TotalAmount())) {
                                    app.message("按金额消耗,第" + (index + 1) + "行，请填写可消耗金额");
                                    isNull = true;
                                    return false;
                                }
                            }
                            if (data.DetailType() === "ByCount" || data.DetailType() === "C") {
                                if (Common.Utilities.isEmpty(data.ItemName())) {
                                    app.message("按数量消耗,第" + (index + 1) + "行，请填写项目名称");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.UnitPrice())) {
                                    app.message("按数量消耗,第" + (index + 1) + "行，请填写单价");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Count())) {
                                    app.message("按数量消耗,第" + (index + 1) + "行，请填写数量");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("按数量消耗,第" + (index + 1) + "行，请填写花费金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.TotalCount())) {
                                    app.message("按数量消耗,第" + (index + 1) + "行，请填写可消耗数量");
                                    isNull = true;
                                    return false;
                                }
                            }
                        });
                        if (isNull) {
                            return false;
                        }
                        //验证明细内容-指定消耗范围
                        ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestOriginators(), function (data, index) {
                            if (Common.Utilities.isEmpty(data.OrganizationCode())) {
                                app.message("指定消耗范围,第" + (index + 1) + "行，请选择部门");
                                isNull = true;
                                return false;
                            }
                        });
                        if (isNull) {
                            return false;
                        }
                        //分拣长途费用、按数量消耗
                        var _arrayT = [], _arrayO = [];
                        //ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestLines(), function (item, index) {
                        //    if (item.DetailType() === 'T' || item.DetailType === '交通费用') {
                        //        _arrayT.push(item);
                        //    }
                        //    if (item.DetailType() === 'O' || item.DetailType === '按数量消耗') {
                        //        _arrayO.push(item);
                        //    }
                        //});
                        //验证长途费用一个表格是否有其他（费用名称）
                        var firstName = "";
                        //ko.utils.arrayForEach(_arrayT, function (item, index) {
                        //    if (index === 0) {
                        //        firstName = item.ReimbursementTypeCode();
                        //    }
                        //    if (firstName !== item.ReimbursementTypeCode()) {
                        //        app.message("按金额消耗明细不允许选择多种费用名称");
                        //        isNull = true;
                        //        return false;
                        //    }
                        //});
                        //if (isNull) {
                        //    return false;
                        //}
                        //验证按数量消耗一个表格是否有其他（费用名称）
                        //ko.utils.arrayForEach(_arrayO, function (item, index) {
                        //    if (index === 0) {
                        //        firstName = item.ReimbursementTypeCode();
                        //    }
                        //    if (firstName !== item.ReimbursementTypeCode()) {
                        //        app.message("按数量消耗明细不允许选择多种费用名称");
                        //        isNull = true;
                        //        return false;
                        //    }
                        //});
                        //if (isNull) {
                        //    return false;
                        //}
                        //验证完毕检查是否有借款

                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {
                    //继续保存-开始

                    if (options.Method === "Search") {
                        //删除重组
                        ko.utils.arrayForEach(DeleteDataList3, function (item, index) {
                            self.AdvancePayRequest.AdvancePayRequestOriginators().push(item);
                        });
                        //报销删除重组
                        ko.utils.arrayForEach(DeleteDataList, function (item, index) {
                            self.AdvancePayRequest.AdvancePayRequestLines().push(item);
                        });
                    }

                    //指定可用范围
                    ko.utils.arrayForEach(self.AdvanceUseLimitArr(), function (item, index) {
                        if (item.checked()) {
                            self.AdvancePayRequest.AdvanceUseLimitType(item.Code);
                        }
                    });

                    //公用删除指定
                    if (self.AdvanceUseLimitArr()[0].checked() && self.AdvancePayRequest.AdvancePayRequestOriginators().length > 0) {
                        ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestOriginators(), function (item, index) {
                            item.UIStatus("Delete");
                        });
                    }


                    //主表金额重新赋值
                    self.AdvancePayRequest.Amount(self.sum.amount());//预支报销总金额
                    var submitUrl = "api/AdvancePayRequest/Add";
                    if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                        submitUrl = "api/AdvancePayRequest/ManagerAdd";
                    }
                    app.loading(true);
                    Common.Utilities.ajax(submitUrl, ko.toJSON(self.AdvancePayRequest),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {

                                Common.Utilities.InitNewObject(myModel.AdvancePayRequest, response.data, self.AdvancePayRequest);
                                if (options.Method === "Search") {
                                    //Common.Utilities.InitNewObject(myModel.AdvancePayRequest, response.data, options.baseObject);
                                    app.loading(false);
                                    self.isSave(false);
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.AdvancePayRequest(response.data));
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
                        self.AdvancePayRequest.Approve("Yes");
                        self.AdvancePayRequest.ApproveStatus("Pending");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.AdvancePayRequest, "", self.AdvancePayRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(交通费)
                self.newLineEvent = function () {
                    try {
                        self.AdvancePayRequestLineGridView.addRow({
                            DocEntry: self.AdvancePayRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestLines().concat(DeleteDataList)),
                            DetailType: "ByAmount",
                            Currency: "CNY",
                            Amount: 0.00,
                            Count: 1,
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.AdvancePayRequest.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(其他费)
                self.newLineEvent1 = function () {
                    try {
                        self.AdvancePayRequestLineGridView1.addRow({
                            DocEntry: self.AdvancePayRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestLines().concat(DeleteDataList)),
                            DetailType: "ByCount",
                            Amount: 0,
                            Currency: "CNY",
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.AdvancePayRequest.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };


                //添加行(指定消耗范围)
                self.newLineEvent3 = function () {
                    try {
                        self.AdvancePayRequestLineGridView3.addRow({
                            DocEntry: self.AdvancePayRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestOriginators().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestOriginators().concat(DeleteDataList)),
                            Canceled: "No",
                            Closed: "No",
                            UserId: "",
                            Count: 1,
                            Amount: 0,
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        //self.AdvancePayRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(交通费)
                self.deleteLineEvent = function () {
                    try {
                        var line = self.AdvancePayRequest.AdvancePayRequestLines()[self.AdvancePayRequestLineGridView.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList.push(line);
                        self.AdvancePayRequestLineGridView.deleteRow();
                        //self.AdvancePayRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(其他费)
                self.deleteLineEvent1 = function () {
                    try {
                        var line = self.AdvancePayRequest.AdvancePayRequestLines()[self.AdvancePayRequestLineGridView1.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList.push(line);
                        self.AdvancePayRequestLineGridView1.deleteRow();
                        //self.AdvancePayRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };


                //删除行(指定消耗范围)
                self.deleteLineEvent3 = function () {
                    try {

                        var line = self.AdvancePayRequest.AdvancePayRequestOriginators()[self.AdvancePayRequestLineGridView3.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList3.push(line);
                        self.AdvancePayRequestLineGridView3.deleteRow();
                        //self.AdvancePayRequest.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };

                //查看使用记录
                self.showUseLogDetail = function (line) {
                    try {
                        var SelRowObj = {
                            DocEntry: line.DocEntry(),
                            LineNum: line.LineNum(),
                            ItemName: line.ItemName(),
                            DetailType: line.DetailType() === "ByAmount" ? '按金额消耗' : '按数量消耗',
                            OpenTotalAmount: line.OpenTotalAmount(),
                            OpenTotalCount: line.OpenTotalCount(),
                            LineStatus: line.LineStatus() === 'Open' ? '未清' : '已清'
                        };
                        var args = {
                            app: app,
                            BusinessObjectName: "AdvPayRqtUseLog",
                            BusinessObjectType: AdvPayRqtUseLogViewModel,
                            html: "Views/AdvPayRqtUseLog/AdvPayRqtUseLog.html",
                            Method: "New",//New And Search
                            Models: self.AdvPayRqtUseLogList,
                            baseObject: SelRowObj,
                            callback: function () {
                                self.refreshJqGrid();
                            }
                        };
                        Common.Utilities.show(args);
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
                                        self.AdvancePayRequest.CostTypeCode(selectedData.CostTypeCode);
                                        self.AdvancePayRequest.CostTypeName(selectedData.CostTypeName);
                                        //当选择类型为车辆费用时
                                        if (self.AdvancePayRequest.CostTypeCode() === "QCFY") {
                                            //self.isSelectVehicleManent(true);
                                        }
                                        else {
                                            //self.isSelectVehicleManent(false);
                                            //self.AdvancePayRequest.VehicleManagementCode(null);
                                            //self.AdvancePayRequest.VehicleManagementName(null);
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
                                        self.AdvancePayRequest.InvOrganizationCode(line.code());
                                        self.AdvancePayRequest.InvOrganizationName(line.name());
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


                    //指定消耗范围选择组织机构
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
                                                                self.AdvancePayRequestLineGridView3.addRow({
                                                                    DocEntry: self.AdvancePayRequest.DocEntry(),
                                                                    LineNum: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestOriginators().concat(DeleteDataList)),
                                                                    VisOrder: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestOriginators().concat(DeleteDataList)),
                                                                    Canceled: "No",
                                                                    Closed: "No",
                                                                    Count: 1,
                                                                    Amount: 0,
                                                                    CompanyCode: _companyid,
                                                                    CompanyName: _companyname,
                                                                    OrganizationCode: item.OrganizationCode,
                                                                    OrganizationName: item.OrganizationName,
                                                                    UserId: item.UserId,
                                                                    UserName: item.UserName,
                                                                    UIStatus: "New",
                                                                    LineStatus: "Open"
                                                                });
                                                            });
                                                            //self.AdvancePayRequest.UIStatus("Modify");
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
                                        item.OrganizationCode(line.code());
                                        item.OrganizationName(line.name());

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
                        self.uploadComplatedEvent = function (result, fileObject) {
                            try {
                                var files = "";
                                self.AdvancePayRequest.Imgs(files + result[0].filePath);
                                self.AdvancePayRequest.ImgName(files + result[0].rawFileName);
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
                                        self.AdvancePayRequestLineGridView3.addRow({
                                            DocEntry: self.AdvancePayRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestOriginators().concat(DeleteDataList)),
                                            VisOrder: Common.Utilities.GetNextLineNum(self.AdvancePayRequest.AdvancePayRequestOriginators().concat(DeleteDataList)),
                                            Canceled: "No",
                                            Closed: "No",
                                            Count: item.count,
                                            Amount: item.Amount,
                                            CompanyCode: item.companycode,
                                            CompanyName: item.companyname,
                                            OrganizationCode: item.OrganizationCode,
                                            OrganizationName: item.Name,
                                            UserId: item.UserId,
                                            UserName: item.UserName,
                                            UIStatus: "New",
                                            LineStatus: "Open"
                                        });
                                        //self.AdvancePayRequest.UIStatus("Modify");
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
                                if (Common.Utilities.isEmpty(self.AdvancePayRequest.Imgs()) === false) {
                                    files = self.AdvancePayRequest.Imgs();
                                }
                                self.AdvancePayRequest.Imgs(files + fileObject[0].filePath + "|");
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //下载文件
                        self.downloadAttachmentEvent = function () {
                            try {
                                for (var i in self.AdvancePayRequest.Imgs().split(";")) {
                                    var filePath = self.AdvancePayRequest.Imgs().split(";")[i];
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
                            objType: self.AdvancePayRequest.ObjectType(),
                            FieldValue: self.AdvancePayRequest.DocEntry()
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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.AdvancePayRequest.ObjectType() },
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
                                                'ParameterValue': self.AdvancePayRequest.DocEntry(),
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
                                    self.AdvancePayRequest.VatCode(selectedData.Code);
                                    self.AdvancePayRequest.VatName(selectedData.Name);
                                    self.AdvancePayRequest.VatRate(selectedData.Rate);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        //line.ReimbursementTypeCode(null);
                                        //line.ReimbursementTypeName(null);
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
                                    self.AdvancePayRequest.VatCode(response.data[0].Code);
                                    self.AdvancePayRequest.VatName(response.data[0].Name);
                                } else {
                                    self.selectedVatEvent(line, conditions)
                                }
                            } else {
                                self.AdvancePayRequest.VatCode(null);
                                self.AdvancePayRequest.VatName(null);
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
                    if (self.AdvancePayRequest.PayType() !== undefined && self.AdvancePayRequest.PayType() !== "银行转账") {
                        self.AdvancePayRequest.AcceptingUnit(self.AdvancePayRequest.PayType());
                    }
                    else {
                        self.AdvancePayRequest.AcceptingUnit("");
                        self.AdvancePayRequest.AccountNumber("");
                    }
                };
                //报销类型选择改变
                self.ItemTypeSelectChange = function (e) {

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
                                    self.AdvancePayRequest.InvCompanyId(selectedData.DocEntry);
                                    self.AdvancePayRequest.InvCompanyName(selectedData.BranchName);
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
                                    self.AdvancePayRequest.PayToCompanyId(selectedData.DocEntry);
                                    self.AdvancePayRequest.PayToCompanyName(selectedData.BranchName);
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


                /////////////指定消耗范围选择所属公司/////////////////////////////////////////////////////////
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

                /////////////选择人员/////////////////////////////////////////////////////////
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
                                title: "选择人员",
                                searchField: "名称",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "人员编码", width: 80 },
                                        { name: "UserCode", description: "账号", width: 80 },
                                        { name: "UserName", description: "人员名称", width: 100 },
                                        { name: "OrganizationCode", description: "部门编码", width: 100 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                        //{ name: "CompanyCode", description: "部门名称", width: 100 },
                                        //{ name: "CompanyName", description: "部门名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                    //myself.CompanyCode = ko.observable(entity.CompanyId);
                                    //myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                    line.OrganizationCode(selectedData.OrganizationCode);
                                    line.OrganizationName(selectedData.OrganizationName);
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
                                    line.UserId(response.data[0].UserId);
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
            }

            //报销功能按钮
            {
                self.EditText = ko.observable(0);
                self.EditCount3 = function () {
                    if (Common.Validate.isDouble(self.EditText())) {
                        app.message("输入内容的格式不正确"); return false;
                    }
                    ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestOriginators(), function (item, index) {
                        item.Count(self.EditText());
                    });
                };
                self.EditAmount3 = function () {
                    if (Common.Validate.isDouble(self.EditText())) {
                        app.message("输入内容的格式不正确"); return false;
                    }
                    ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestOriginators(), function (item, index) {
                        item.Amount(self.EditText());
                    });
                    self.sum.amountFT((parseFloat(self.EditText()) * self.AdvancePayRequest.AdvancePayRequestOriginators().length).toFixed(2));
                };
                self.EditDate3 = function () {
                    if (Common.Validate.IsDate(self.EditText())) {
                        app.message("输入内容的格式不正确"); return false;
                    }
                    ko.utils.arrayForEach(self.AdvancePayRequest.AdvancePayRequestOriginators(), function (item, index) {
                        item.DocDate(self.EditText());
                    });
                };
            }

        };
        return AdvancePayRequestViewModel;
    });