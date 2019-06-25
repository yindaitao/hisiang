require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AdvPayRqtUseLogModel: "Views/Models/AdvPayRqtUseLogModel",
        AdvancePayRequestModel: "Views/Models/AdvancePayRequestModel",
        //ImageShowFormViewModel: 'Views/AdvPayRqtUseLog/ImageShowFormViewModel'
    },
});
define(['Enumerator', 'AdvPayRqtUseLogModel', 'ChooseFormList', 'AdvancePayRequestModel'],
    function (Enumerator, AdvPayRqtUseLogModel, ChooseFormList, AdvancePayRequestModel) {
        var AdvPayRqtUseLogViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "AdvPayRqtUseLogInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AdvPayRqtUseLogModel();

            //业务Model1
            var myModel1 = new AdvancePayRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //绑定对象到UI
            self.AdvPayRqtUseLogList = ko.observableArray();

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //是否是管理员
            self.isManager = ko.observable(false);
            if (app.user.userType() === "Manager") {
                self.isManager(true);
            }

            //收款核销
            self.AdvPayRqtUseLog = new myModel.AdvPayRqtUseLog({});

            self.AdvancePayRequestLine = {
                DocEntry: ko.observable(),
                LineNum: ko.observable(),
                ItemName: ko.observable(),
                DetailType: ko.observable(),
                OpenTotalAmount: ko.observable(),
                OpenTotalCount: ko.observable(),
                LineStatus: ko.observable()
            };
            self.AdvancePayRequestLine.DocEntry(options.baseObject.DocEntry);
            self.AdvancePayRequestLine.LineNum(options.baseObject.LineNum);
            self.AdvancePayRequestLine.ItemName(options.baseObject.ItemName);
            self.AdvancePayRequestLine.DetailType(options.baseObject.DetailType);
            self.AdvancePayRequestLine.OpenTotalAmount(options.baseObject.OpenTotalAmount);
            self.AdvancePayRequestLine.OpenTotalCount(options.baseObject.OpenTotalCount);
            self.AdvancePayRequestLine.LineStatus(options.baseObject.LineStatus);

            //已清状态不允许添加
            self.canSave = ko.observable(true);
            if (self.AdvancePayRequestLine.LineStatus() === "已清") {
                self.canSave(false);
            }

            self.useType = ko.observable();
            if (self.AdvancePayRequestLine.DetailType().toString().search("金额") !== -1) { self.useType("ByAmount"); }
            if (self.AdvancePayRequestLine.DetailType().toString().search("数量") !== -1) { self.useType("ByCount"); }

            //列表
            self.AdvPayRqtUseLogLineGridView = new MagicBox.GridView();

            //保存接着提交审核  验证是否借款使用
            self.isOtherSave = ko.observable(false);


            //ViewModel初始化
            self.initialize = function () {
                app.loading(false);
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        //Common.Utilities.InitNewObject(myModel.AdvPayRqtUseLog, options.baseObject, self.AdvPayRqtUseLog);
                    }

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.AdvPayRqtUseLogLineGridView.initializer({
                            objectName: "AdvPayRqtUseLogLineGridView",
                            tableId: self.modelId + "-gridview"
                        });

                        //gridView 加载数据
                        self.AdvPayRqtUseLogLineGridView.dataLoading({
                            url: "api/AdvPayRqtUseLog/GetRecords",
                            model: myModel.AdvPayRqtUseLog,
                            models: self.AdvPayRqtUseLogList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.AdvancePayRequestLine.DocEntry(), Relationship: "AND" },
                                    { FieldName: "BaseLineNum", Operation: "EQUAL", ConditionValue: self.AdvancePayRequestLine.LineNum() }
                                ],
                                Sorts: [
                                    { FieldName: "DocEntry", type: "Descending" }
                                ]
                            },
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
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
                            app.AdvPayRqtUseLogClose(args);
                        }
                    });
                }
                else {
                    app.AdvPayRqtUseLogClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("AdvPayRqtUseLog"));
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
                                self.AdvPayRqtUseLog.Canceled("Yes");
                                self.AdvPayRqtUseLog.UIStatus("Modify");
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
                        if (!self.canSave()) {
                            toastr.warning("已清数据不允许再添加使用记录"); return false;
                        }

                        //保存前验证
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "Load",
                                Conditions: [
                                    { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: self.AdvancePayRequestLine.DocEntry() }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/AdvancePayRequest/GetRecords", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                //TODO
                                var isNull = false;
                                switch (response.data[0].AdvanceUseLimitType) {
                                    case "Common":
                                        ko.utils.arrayForEach(self.AdvPayRqtUseLogList(), function (item, index) {
                                            if (item.UIStatus() === "New") {
                                                if (Common.Utilities.isEmpty(item.UseUserId()) && Common.Utilities.isEmpty(item.InvOrganizationCode())) {
                                                    isNull = true;
                                                    toastr.warning("第" + (index + 1) + "行，请选择部门或者人员"); return false;
                                                }
                                            }
                                        });
                                        if (isNull) {
                                            return false;
                                        }
                                        break;
                                    case "SomeOrganization":
                                        ko.utils.arrayForEach(self.AdvPayRqtUseLogList(), function (item, index) {
                                            if (item.UIStatus() === "New") {
                                                if (Common.Utilities.isEmpty(item.InvOrganizationCode())) {
                                                    isNull = true;
                                                    toastr.warning("第" + (index + 1) + "行，请选择部门"); return false;
                                                } else {
                                                    var isInAuthors = false;
                                                    ko.utils.arrayForEach(response.data[0].AdvancePayRequestOriginators, function (_item, _index) {
                                                        if (item.InvOrganizationCode() === _item.OrganizationCode) {
                                                            isInAuthors = true;
                                                        }
                                                    });
                                                    if (!isInAuthors) {
                                                        toastr.warning("选定部门没有使用权限");
                                                        isNull = true;
                                                        return false;
                                                    }
                                                }
                                            }
                                        });
                                        if (isNull) {
                                            return false;
                                        }
                                        break;
                                    case "SomePeople":
                                        ko.utils.arrayForEach(self.AdvPayRqtUseLogList(), function (item, index) {
                                            if (item.UIStatus() === "New") {
                                                if (Common.Utilities.isEmpty(item.UseUserId())) {
                                                    isNull = true;
                                                    toastr.warning("第" + (index + 1) + "行，请选择人员"); return false;
                                                }
                                                else {
                                                    var isInAuthors = false;
                                                    ko.utils.arrayForEach(response.data[0].AdvancePayRequestOriginators, function (_item, _index) {
                                                        if (item.UseUserId() === _item.UserId) {
                                                            isInAuthors = true;
                                                        }
                                                    });
                                                    if (!isInAuthors) {
                                                        toastr.warning("选定人员没有使用权限");
                                                        isNull = true;
                                                        return false;
                                                    }
                                                }
                                            }
                                        });
                                        if (isNull) {
                                            return false;
                                        }
                                        break;
                                    default:
                                }
                                //验证金额
                                ko.utils.arrayForEach(self.AdvPayRqtUseLogList(), function (item, index) {
                                    if (item.UIStatus() === "New") {
                                        if (self.useType() === "ByAmount" && (parseFloat(item.Amount()) <= 0 || parseFloat(item.Amount()).toString() === 'NaN')) {
                                            isNull = true; toastr.warning("第" + (index + 1) + "行，请输入正确的金额"); return false;
                                        }
                                    }
                                });
                                if (isNull) {
                                    return false;
                                }
                                //验证数量
                                ko.utils.arrayForEach(self.AdvPayRqtUseLogList(), function (item, index) {
                                    if (item.UIStatus() === "New") {
                                        if (self.useType() === "ByCount" && (parseFloat(item.Count()) <= 0 || parseFloat(item.Count()).toString() === 'NaN')) {
                                            isNull = true; toastr.warning("第" + (index + 1) + "行，请输入正确的数量"); return false;
                                        }
                                    }
                                });
                                if (isNull) {
                                    return false;
                                }
                                //保存
                                self.DoSave();
                            } else {
                                toastr.warning("获取预支申请单失败"); return false;
                            }
                        }, function (error) {
                            throw error;
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {
                    //主表金额重新赋值



                    var handleDataList = [];

                    for (var i in self.AdvPayRqtUseLogList()) {
                        var line = self.AdvPayRqtUseLogList()[i];
                        if (line.UIStatus() === "New") {
                            handleDataList.push(line);
                        }
                    }
                    var total = 0;
                    ko.utils.arrayForEach(handleDataList, function (item, index) {
                        if (self.useType() === "ByAmount") {
                            total = total + parseFloat(item.Amount()).toFixed(2);
                        }
                        if (self.useType() === "ByCount") {
                            total = total + parseFloat(item.Count()).toFixed(2);
                        }
                    });

                    var submitUrl = "api/AdvPayRqtUseLog/Add";
                    if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                        submitUrl = "api/AdvPayRqtUseLog/ManagerAdd";
                    }
                    app.loading(true);
                    Common.Utilities.ajax(submitUrl, ko.toJSON(handleDataList),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                self.isSave(false);
                                self.AdvancePayRequestLine.OpenTotalAmount(parseFloat(parseFloat(self.AdvancePayRequestLine.OpenTotalAmount()) - parseFloat(total)).toFixed(2));
                                self.AdvancePayRequestLine.OpenTotalCount(parseInt(parseInt(self.AdvancePayRequestLine.OpenTotalCount()) - parseInt(total)));
                                toastr.success('保存成功!'); app.loading(false);
                                self.AdvPayRqtUseLogLineGridView.refresh();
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
                        self.AdvPayRqtUseLog.Approve("Yes");
                        self.AdvPayRqtUseLog.ApproveStatus("Pending");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        if (!self.canSave()) {
                            toastr.warning("已清数据不允许再添加使用记录"); return false;
                        }
                        self.AdvPayRqtUseLogLineGridView.addRow({
                            DocEntry: Common.Utilities.GetMaxDocEntry("AdvPayRqtUseLog"),
                            DocNum: 1,
                            BaseEntry: self.AdvancePayRequestLine.DocEntry(),
                            BaseLineNum: self.AdvancePayRequestLine.LineNum(),
                            CreatorId: app.user.userId(),
                            Creator: app.user.userName(),
                            CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                            DocDate: (new Date()).format("yyyy-MM-dd"),
                            Amount: 0.00,
                            Count: 1,
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        self.isSave(true);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行(交通费)
                self.newLineEvent = function () {
                    try {
                        //TODO
                    } catch (e) {
                        app.message(e);
                    }
                };
                //管理员删除
                self.maDeleteEvent = function () {
                    try {
                        if (self.AdvPayRqtUseLogLineGridView.isSelected() === true) {
                            var line = self.AdvPayRqtUseLogList()[self.AdvPayRqtUseLogLineGridView.selectedRowIndex];
                            if (line.UIStatus() === "Original") {
                                line.UIStatus("Delete");
                                app.loading(true);
                                Common.Utilities.ajax('api/AdvPayRqtUseLog/Delete', ko.toJSON(line),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            self.AdvancePayRequestLine.OpenTotalAmount(parseFloat(parseFloat(self.AdvancePayRequestLine.OpenTotalAmount()) + parseFloat(line.Amount())).toFixed(2));
                                            self.AdvancePayRequestLine.OpenTotalCount(parseInt(parseInt(self.AdvancePayRequestLine.OpenTotalCount()) + parseInt(line.Count())));
                                            toastr.success('保存成功!');
                                            self.isSave(false);
                                            self.AdvPayRqtUseLogLineGridView.refresh();
                                        }
                                        else {
                                            app.message(response.data);
                                        }
                                        app.loading(false);
                                    },
                                    //执行错误
                                    function (e) {
                                        app.loading(false);
                                        app.message(e);
                                    }
                                );
                            }
                            else {
                                toastr.warning("请选择已保存的数据删除");
                            }
                        } else {
                            toastr.warning("请先选中一行删除"); return false;
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行(交通费)
                self.deleteEvent = function () {
                    try {
                        if (self.AdvPayRqtUseLogLineGridView.isSelected() === true) {
                            var line = self.AdvPayRqtUseLogList()[self.AdvPayRqtUseLogLineGridView.selectedRowIndex];
                            if (line.UIStatus() === "New") {
                                line.UIStatus("Delete");
                                self.AdvPayRqtUseLogLineGridView.deleteRow();
                            }
                            else {
                                toastr.warning("已保存的数据不允许删除或联系管理员删除");
                            }
                        } else {
                            toastr.warning("请先选中一行删除"); return false;
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //查询事件
                self.searchEvent = function (columnName, fieldValue) {
                    try {
                        var conds = [
                            { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.AdvancePayRequestLine.DocEntry(), Relationship: "AND" },
                            { FieldName: "BaseLineNum", Operation: "EQUAL", ConditionValue: self.AdvancePayRequestLine.LineNum(), Relationship: "AND" }];
                        if (!Common.Utilities.isEmpty(fieldValue)) {
                            if (Common.Utilities.isEmpty(columnName.Code)) {
                                app.message("请选择查询依据的字段名称");
                                return;
                            }
                            conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue });
                        }
                        //gridView 加载数据
                        self.AdvPayRqtUseLogLineGridView.dataLoading({
                            url: "api/AdvPayRqtUseLog/GetRecords",
                            model: myModel.AdvPayRqtUseLog,
                            models: self.AdvPayRqtUseLogList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: conds,
                                Sorts: [
                                    { FieldName: "DocEntry", type: "Descending" }
                                ]
                            },
                        });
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
                                        self.AdvPayRqtUseLog.CostTypeCode(selectedData.CostTypeCode);
                                        self.AdvPayRqtUseLog.CostTypeName(selectedData.CostTypeName);
                                        //当选择类型为车辆费用时
                                        if (self.AdvPayRqtUseLog.CostTypeCode() === "QCFY") {
                                            //self.isSelectVehicleManent(true);
                                        }
                                        else {
                                            //self.isSelectVehicleManent(false);
                                            //self.AdvPayRqtUseLog.VehicleManagementCode(null);
                                            //self.AdvPayRqtUseLog.VehicleManagementName(null);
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
                                        line.VehicleManagementCode(selectedData.Code);
                                        line.VehicleManagementName(selectedData.PlateNumber);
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
                                        line.VehicleManagementCode(response.data[0].Code);
                                        line.VehicleManagementName(response.data[0].PlateNumber);
                                    } else {
                                        self.selectVehicleManagementEvent(line, conditions);
                                    }
                                } else {
                                    line.VehicleManagementCode(null);
                                    line.VehicleManagementName(null);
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
                                        self.AdvPayRqtUseLog.InvOrganizationCode(line.code());
                                        self.AdvPayRqtUseLog.InvOrganizationName(line.name());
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
                                            item.InvCompanyId(response.data.Code);
                                            item.InvCompanyName(response.data.Name);
                                        } else {
                                            item.InvCompanyId("");
                                            item.InvCompanyName("");
                                        }
                                        item.UseUserId("");
                                        item.UseUserName("");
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
                                self.AdvPayRqtUseLog.Imgs(files + result[0].filePath);
                                self.AdvPayRqtUseLog.ImgName(files + result[0].rawFileName);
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
                                        //TODO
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
                                if (Common.Utilities.isEmpty(self.AdvPayRqtUseLog.Imgs()) === false) {
                                    files = self.AdvPayRqtUseLog.Imgs();
                                }
                                self.AdvPayRqtUseLog.Imgs(files + fileObject[0].filePath + "|");
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //下载文件
                        self.downloadAttachmentEvent = function () {
                            try {
                                for (var i in self.AdvPayRqtUseLog.Imgs().split(";")) {
                                    var filePath = self.AdvPayRqtUseLog.Imgs().split(";")[i];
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
                            objType: self.AdvPayRqtUseLog.ObjectType(),
                            FieldValue: self.AdvPayRqtUseLog.DocEntry()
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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.AdvPayRqtUseLog.ObjectType() },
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
                                                'ParameterValue': self.AdvPayRqtUseLog.DocEntry(),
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
                                    self.AdvPayRqtUseLog.VatCode(selectedData.VatCode);
                                    self.AdvPayRqtUseLog.VatName(selectedData.VatName);
                                    self.AdvPayRqtUseLog.VatRate(selectedData.VatRate);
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
                    if (self.AdvPayRqtUseLog.PayType() !== undefined && self.AdvPayRqtUseLog.PayType() !== "银行转账") {
                        self.AdvPayRqtUseLog.AcceptingUnit(self.AdvPayRqtUseLog.PayType());
                    }
                    else {
                        self.AdvPayRqtUseLog.AcceptingUnit("");
                        self.AdvPayRqtUseLog.AccountNumber("");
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
                                        { name: "DocEntry", description: "公司编码", width: 80 },
                                        { name: "BranchName", description: "公司名称", width: 250 },
                                        { name: "Name", description: "公司简称", width: 250 }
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
                                    self.AdvPayRqtUseLog.InvCompanyId(selectedData.DocEntry);
                                    self.AdvPayRqtUseLog.InvCompanyName(selectedData.BranchName);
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
                                title: "所属公司",
                                searchField: "名称",
                                primaryKey: "PayToCompanyName",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "公司编码", width: 80 },
                                        { name: "BranchName", description: "公司名称", width: 250 },
                                        { name: "Name", description: "公司简称", width: 250 }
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
                                    self.AdvPayRqtUseLog.PayToCompanyId(selectedData.DocEntry);
                                    self.AdvPayRqtUseLog.PayToCompanyName(selectedData.BranchName);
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
                                        { name: "UserName", description: "人员名称", width: 100 },
                                        { name: "UserCode", description: "人员账号", width: 80 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                        { name: "OrganizationCode", description: "部门编码", width: 100 },
                                        { name: "UserId", description: "人员编码", width: 80 },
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
                                    line.UseUserId(selectedData.UserId);
                                    line.UseUserName(selectedData.UserName);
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
                                        line.InvCompanyId(response.data.Code);
                                        line.InvCompanyName(response.data.Name);
                                    } else {
                                        line.InvCompanyId("");
                                        line.InvCompanyName("");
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
                                    line.UseUserId(response.data[0].UserId);
                                    line.UseUserName(response.data[0].UserName);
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
                                        line.InvCompanyId(_response.data.Code);
                                        line.InvCompanyName(_response.data.Name);
                                    } else {
                                        line.InvCompanyId("");
                                        line.InvCompanyName("");
                                    }
                                } else {
                                    self.selectUserNameEvent(line, conditions)
                                }
                            } else {
                                line.UseUserId(null);
                                line.UseUserName(null);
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
        };
        return AdvPayRqtUseLogViewModel;
    });