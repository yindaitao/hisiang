require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CollectionRequestModel: "Views/Models/CollectionRequestModel"
    }
});
define(['Enumerator', 'CollectionRequestModel'],
    function (Enumerator, CollectionRequestModel) {
        var CollectionRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "CollectionRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new CollectionRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款计算
            self.CollectionRequest = new myModel.CollectionRequest({});

            //列表1【发票信息】
            self.CollectionRequestLineGridView = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);

            //合计计算
            self.sum = {
                //费用明细金额
                costAmountTotal: ko.observable(0)
            };

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView1 初始化【发票信息】
                        self.CollectionRequestLineGridView.initializer({
                            objectName: "CollectionRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.CollectionRequestLine,
                            models: self.CollectionRequest.CollectionRequestLines,
                        });
                    }
                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.CollectionRequest, "", self.CollectionRequest);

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
                        var State = self.CollectionRequestLineGridView.loading();
                        if (flagData() === true && State === false) {
                            if ((self.CollectionRequest.Canceled() === "Yes"//单据已取消
                                || self.CollectionRequest.DocStatus() === "Close"//单据已关闭
                                || self.CollectionRequest.FinalState() === 'Finish'//单据审批完成
                                || (self.CollectionRequest.DocStatus() === "Open"
                                    && self.CollectionRequest.Approve() === "Yes"
                                    && self.CollectionRequest.ApproveStatus() !== 'Rejected')
                                || (self.CollectionRequest.UIStatus() !== "New"
                                    && self.CollectionRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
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
                            self.sum.costAmountTotal(0);

                            for (var i in self.CollectionRequest.CollectionRequestLines()) {
                                var line = self.CollectionRequest.CollectionRequestLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal(line.Amount());
                                }
                            }

                            //记录状态
                            var uiStatus = self.CollectionRequest.UIStatus();
                            var status = self.CollectionRequest.Status();

                            //回写状态
                            self.CollectionRequest.UIStatus(uiStatus);
                            self.CollectionRequest.Status(status);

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
                    type: options.Method,
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ]
                    }
                };
                Common.Utilities.ajax("api/CollectionRequest/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.CollectionRequest, response.data[0], self.CollectionRequest);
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
                            app.CollectionRequestClose(args);
                        }
                    });
                }
                else {
                    app.CollectionRequestClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("CollectionRequest"));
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
                                self.CollectionRequest.Canceled("Yes");
                                self.CollectionRequest.UIStatus("Modify");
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
                            if (Common.Utilities.isEmpty(self.CollectionRequest.CustCode())) {
                                app.message("请选择付款公司");
                                return false;
                            }

                            if (Common.Utilities.isEmpty(self.CollectionRequest.PayType())) {
                                app.message("请选择支付方式");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.CollectionRequest.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.CollectionRequest.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }
                        }
                        //验证明细内容-报销明细
                        {
                            var isNull = false;
                            $.each(self.CollectionRequest.CollectionRequestLines(), function (index, data) {

                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("收款发票单据,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.CollectionRequest.CollectionRequestLines().push(line);
                    });
                    var saveUrl = "";
                    if (self.baseFrom() === "approveNote") {
                        saveUrl = "api/CollectionRequest/ApproveingSave";
                    } else {
                        saveUrl = "api/CollectionRequest/Save";
                    }
                    Common.Utilities.ajax(saveUrl, ko.toJSON(self.CollectionRequest),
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
                                        options.Models.splice(0, 0, new myModel.CollectionRequest(response.data));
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

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.CollectionRequest.Approve("Yes");
                        self.CollectionRequest.ApproveStatus("Pending");
                        self.CollectionRequest.ApprovalCount(Common.Convert.ToInt(self.CollectionRequest.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.CollectionRequest, "", self.CollectionRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview(发票信息)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {

                            if (Common.Utilities.isEmpty(self.CollectionRequest.CustCode())) {
                                app.message("请选择客户，再选择合同信息");
                                return;
                            }

                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: self.CollectionRequest.CustCode(), Relationship: "AND" },
                                { FieldName: "OpenAmount", Operation: "GRATER_THAN", ConditionValue: 0, Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/ReceiptInvoice/GetRecords",
                                isSingle: true,
                                title: "收款发票 清单",
                                searchField: "名称",
                                primaryKey: "ReimbursementTypeName",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "单据号", width: 70 },
                                        { name: "Amount", description: "发票金额", width: 70 },
                                        { name: "OpenAmount", description: "未清金额", width: 70 },
                                        { name: "PayDate", description: "发票日期", width: 70 },
                                        { name: "InvoiceType", description: "发票类型", width: 140 },
                                        { name: "InvoiceTitle", description: "发票抬头", width: 140 },
                                        { name: "BranchName", description: "开票公司", width: 140 },
                                        { name: "Remarks", description: "发票备注", width: 140 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.ObjType = ko.observable(entity.ObjectType);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.PayDate = ko.observable(entity.PayDate);
                                    myself.InvoiceType = ko.observable(entity.InvoiceType);
                                    myself.InvoiceTitle = ko.observable(entity.InvoiceTitle);
                                    myself.BranchId = ko.observable(entity.BranchId);
                                    myself.BranchName = ko.observable(entity.BranchName);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    console.log(selectedData);
                                    self.CollectionRequestLineGridView.addRow({
                                        DocEntry: self.CollectionRequest.DocEntry(),
                                        LineNum: Common.Utilities.GetNextLineNum(self.CollectionRequest.CollectionRequestLines().concat(DeleteDataList)),
                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.CollectionRequest.CollectionRequestLines().concat(DeleteDataList)),
                                        BaseType: selectedData.ObjType,
                                        BaseEntry: selectedData.DocEntry,
                                        InvoiceDate: selectedData.PayDate,
                                        Amount: selectedData.OpenAmount,
                                        InvCompanyId: selectedData.BranchId,
                                        InvCompanyName: selectedData.BranchName,
                                        InvoiceType: selectedData.InvoiceType,
                                        InvoiceTitle: selectedData.InvoiceTitle,
                                        InvoiceRemarks: selectedData.Remarks,
                                        UIStatus: "New"
                                    });
                                }
                            };
                            Common.ChooseFormList.show(app, args);

                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.CollectionRequestLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.CollectionRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.CollectionRequestLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //上传文件（支付水单）
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.CollectionRequest.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //上传文件（发票）
                self.uploadComplatedEvent1 = function (line, fileObject) {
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
                            approveNoteEntry: self.CollectionRequest.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/CollectionRequest/GetRecords", self.CollectionRequest.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };


                //复制
                self.copyEvent = function () {
                    try {
                        self.CollectionRequest.UIStatus("New");
                        self.CollectionRequest.DocEntry(Common.Utilities.GetMaxDocEntry("CollectionRequest"));
                        self.CollectionRequest.CreatorId(app.user.userId());
                        self.CollectionRequest.Creator(app.user.userName());
                        self.CollectionRequest.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.CollectionRequest.DocDate((new Date()).format("yyyy-MM-dd"));

                        self.CollectionRequest.CompanyId(app.user.company());
                        self.CollectionRequest.CompanyName(app.user.companyname());
                        self.CollectionRequest.OrganizationCode(app.user.organization());
                        self.CollectionRequest.OrganizationName(app.user.organizationname());

                        self.CollectionRequest.Canceled("No");
                        self.CollectionRequest.DocStatus("Open");
                        self.CollectionRequest.FinalState("Waitting");
                        self.CollectionRequest.Approve(null);
                        self.CollectionRequest.ApproveStatus(null);
                        self.CollectionRequest.ApprovalCount(null);

                        for (var i = 0; i < self.CollectionRequest.CollectionRequestLines().length; i++) {
                            var line = self.CollectionRequest.CollectionRequestLines()[i];
                            line.UIStatus("New");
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
                                    Conditions: conds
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

                /////////////客户/////////////////////////////////////////////////////////
                {
                    //合作伙伴
                    self.selectCustomerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsContract", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Customer/GetRecords_NoAu",    
                                isSingle: true,
                                title: "客户列表",
                                searchField: "客户名称",
                                primaryKey: "CustName",
                                init: {
                                    fields: [
                                        { name: "CustName", description: "客户名称", width: 250 },
                                        { name: "CustCode", description: "客户编码", width: 80 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);

                                    myself.CustCode = ko.observable(entity.CustCode);
                                    myself.CustName = ko.observable(entity.CustName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {

                                    obj.CustCode(selectedData.CustCode);
                                    obj.CustName(selectedData.CustName);

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据

                                        obj.CustCode(null);
                                        obj.CustName(null);

                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCustomerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {

                                obj.CustCode(null);
                                obj.CustName(null);

                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsContract", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Customer/GetRecords_NoAu", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {

                                    obj.CustCode(response.data[0].CustCode);
                                    obj.CustName(response.data[0].CustName);

                                } else {
                                    self.selectCustomerEvent(obj, conditions);
                                }
                            } else {

                                obj.CustCode(null);
                                obj.CustName(null);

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
                            if (Common.Utilities.isEmpty(obj.CustCode())) {
                                app.message("请选择客户，再选择合同信息");
                                return;
                            }
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "ContractStatus", Operation: "EQUAL", ConditionValue: "R", Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Customer", Relationship: "AND" },
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: obj.CustCode(), Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Contract/GetRecords_NoAuth",
                                isSingle: true,
                                title: "合同 清单",
                                searchField: "合同名称",
                                primaryKey: "ContractName",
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

                            if (Common.Utilities.isEmpty(obj.CustCode())) {
                                app.message("请选择客户，再选择合同信息");
                                return;
                            }
                            app.loading(true);
                            var conditions = [

                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "ContractStatus", Operation: "EQUAL", ConditionValue: "R", Relationship: "AND" },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: "Customer", Relationship: "AND" },
                                { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: obj.CustCode(), Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Contract/GetRecords_NoAuth", criteria);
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
            }

        };
        return CollectionRequestViewModel;
    });