

require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BorrowRequestModel: "Views/Models/BorrowRequestModel",
        RepaymentBorrowDetailLineModel: "Views/Models/RepaymentBorrowDetailLineModel"
    },
});
define(['Enumerator', 'BorrowRequestModel', 'RepaymentBorrowDetailLineModel'],
    function (Enumerator, BorrowRequestModel, RepaymentBorrowDetailLineModel) {
        var BorrowRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BorrowRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BorrowRequestModel();

            //业务冲销明细Model
            var myDetailModel = new RepaymentBorrowDetailLineModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.BorrowRequest = new myModel.BorrowRequest({});

            //列表
            self.RepaymentBorrowDetailLineGridView = new MagicBox.GridView();

            //冲销明细
            self.RepaymentBorrowDetailLines = ko.observableArray();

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

                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.RepaymentBorrowDetailLineGridView.initializer({
                        objectName: "RepaymentBorrowDetailLineGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myDetailModel.RepaymentBorrowDetailLine,
                        models: self.RepaymentBorrowDetailLines,
                    });
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {

                                    CreateNewObject(myModel.BorrowRequest, "", self.BorrowRequest);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/BorrowRequest/GetRecords", JSON.stringify(criteria), function (response) {


                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data[0], self.BorrowRequest);


                                            //可用不可用状态控制
                                            if (self.BorrowRequest.Canceled() === "Yes"//单据已取消
                                                || self.BorrowRequest.DocStatus() === "Close"//单据已关闭
                                                || (self.BorrowRequest.DocStatus() === "Open"
                                                    && self.BorrowRequest.Approve() === "Yes"
                                                    && self.BorrowRequest.ApproveStatus() !== "Rejected")
                                                || (self.BorrowRequest.UIStatus() !== "New"
                                                    && self.BorrowRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                                || self.ApproveFlag()) {
                                                self.OrderDisable(true);  //
                                                if (self.canEditData() && !self.ApproveFlag()) {
                                                    self.OrderDisable(false);
                                                }
                                            } else {
                                                self.OrderDisable(false);
                                            }

                                            //表格加载数据
                                            self.RepaymentBorrowDetailLineGridView.dataLoading({
                                                url: "api/BorrowRequest/GetRepmentDetailRecords",
                                                model: myDetailModel.RepaymentBorrowDetailLine,
                                                models: self.RepaymentBorrowDetailLines,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: self.BorrowRequest.DocEntry(), Relationship: "AND" },
                                                        { FieldName: "BFinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                },
                                            });
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //还款金额
                    var isCalculateRunning = true;
                    {
                        //还款金额
                        ko.computed(function () {
                            self.sum.amount(0);
                            //总冲销金额
                            ko.utils.arrayForEach(self.RepaymentBorrowDetailLines(), function (item, index) {
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.ARepaymentAmount())).toFixed(2));
                            });

                        });
                    }

                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //还款金额
                amount: ko.observable(0)
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BorrowRequestClose(args);
                        }
                    });
                }
                else {
                    app.BorrowRequestClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("BorrowRequest"));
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

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
                bindUIModel.InvCompanyId(app.user.company());
                bindUIModel.InvCompanyName(app.user.companyname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.BorrowRequest.Canceled("Yes");
                                self.BorrowRequest.UIStatus("Modify");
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
                        if (Common.Utilities.isEmpty(self.BorrowRequest.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.PayType())) {
                            app.message("请选择支付方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.CostTypeName())) {
                            app.message("请输选择费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.BackDate())) {
                            app.message("请输选择还款日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.InvCompanyName())) {
                            app.message("请输选择所属公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.InvOrganizationName())) {
                            app.message("请输选择所属部门");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.BorrowRequest.CostTypeName())) {
                            app.message("请输选择费用类型");
                            return false;
                        }

                        var submitUrl = "api/BorrowRequest/Save";
                        if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                            submitUrl = "api/BorrowRequest/ManagerSave";
                        }
                        Common.Utilities.ajax(submitUrl, ko.toJSON(self.BorrowRequest),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data, self.BorrowRequest);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.BorrowRequest, response.data, options.baseObject);
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {

                                        options.Models.splice(0, 0, new myModel.BorrowRequest(response.data));
                                        self.isSave(false);
                                    }
                                    //监控是否可编辑
                                    self.OrderDisable(false);
                                    if (self.BorrowRequest.Approve() === "Yes") {
                                        self.OrderDisable(true);
                                    }
                                    if (self.BorrowRequest.Canceled() === "Yes") {
                                        self.OrderDisable(true);
                                    }
                                    if (self.BorrowRequest.ApproveStatus() === "Pending" || self.BorrowRequest.ApproveStatus() === "Approved") {
                                        self.OrderDisable(true);
                                    }
                                    if (self.BorrowRequest.Closed() === "Yes" && self.BorrowRequest.DocStatus() === "Close") {
                                        self.OrderDisable(true);
                                    }
                                    if (self.BorrowRequest.FinalState() === "Finish") {
                                        self.OrderDisable(true);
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.BorrowRequest.Approve("Yes");
                        self.BorrowRequest.ApproveStatus("Pending");
                        self.BorrowRequest.ApprovalCount(parseInt(self.BorrowRequest.ApprovalCount()) + 1);
                        self.BorrowRequest.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {

                        CreateNewObject(myModel.BorrowRequest, "", self.BorrowRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.BorrowRequest.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.BorrowRequest.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.BorrowRequest.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

            }

            //漏斗选择器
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
                                        self.BorrowRequest.InvCompanyId(line.code());
                                        self.BorrowRequest.InvCompanyName(line.name());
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

                /////////////部门/////////////////////////////////////////////////////////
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
                                        self.BorrowRequest.InvOrganizationCode(line.code());
                                        self.BorrowRequest.InvOrganizationName(line.name());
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
                    //获取执行人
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
                                    if (selectedData.Type === "BackupCash") {
                                        obj.IsPettyCash("Yes");
                                    } else {
                                        obj.IsPettyCash("No");
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.IsPettyCash(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeCostTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.IsPettyCash(null);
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
                                    if (selectedData.Type === "BackupCash") {
                                        obj.IsPettyCash("Yes");
                                    } else {
                                        obj.IsPettyCash("No");
                                    }
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.IsPettyCash(null);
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

                /////////////备用金账户/////////////////////////////////////////////////////////
                {
                    //获取备用金账户
                    self.selectPettyCashNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.PettyCashCode(selectedData.Code);
                                    obj.PettyCashName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PettyCashCode(null);
                                        obj.PettyCashName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //备用金账户的值改变时触发
                    self.changePettyCashNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PettyCashCode(response.data[0].Code);
                                    obj.PettyCashName(response.data[0].Name);
                                } else {
                                    self.selectPettyCashNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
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

        return BorrowRequestViewModel;
    });