require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        //SalesOrder: "Views/SalesOrder/SalesOrderViewModel",
        ReimbursementModel: "Views/Models/ReimbursementModel",
    },
});
define(['Enumerator', 'ReimbursementModel', 'ChooseFormList'],
    function (Enumerator, ReimbursementModel, ChooseFormList) {
        var ReimbursementViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ReimbursementInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ReimbursementModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Reimbursement = new myModel.Reimbursement({});

            //列表
            self.ReimbursementLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                console.log(1)
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New":
                                //创建新订单
                                {
                                    CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
                                    flagData(true);
                                }
                                break;
                            case "Search":
                                //根据单据号加载
                                {
                                    var criteria = {

                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() },
                                            ],
                                        },
                                    };
                                    Common.Utilities.ajax("/api/Reimbursement/GetReimbursementDetail", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Reimbursement, response.data[0], self.Reimbursement);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            case "CopyFromSalesOrder":
                                {
                                    var reReimbursement = options.BaseObject;
                                    var obj = {
                                        Canceled: "No",
                                        UIStatus: "New",
                                        BPCode: reReimbursement.CustomerId(),
                                        BPName: reReimbursement.CustomerName(),
                                        Amount: reReimbursement.ReceiveInvoices(),
                                        OpenAmount: reReimbursement.ReceiptPayment(),
                                        ReimbursementLines: [{
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: self.Reimbursement.ReimbursementLines().length + 1,
                                            ObjType: self.Reimbursement.ObjectType(),
                                            BaseType: reReimbursement.ObjectType(),
                                            BaseEntry: reReimbursement.DocEntry(),
                                            Total: reReimbursement.OpenDocTotal(),

                                            Remarks: reReimbursement.Remarks(),
                                            UIStatus: "New",
                                        }]
                                    };
                                    CreateNewObject(myModel.Reimbursement, obj, self.Reimbursement);
                                    flagData(true);
                                }
                                break;
                        }
                    }

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.ReimbursementLineGridView.initializer({
                            objectName: "ReimbursementLineGridView",
                            tableId: self.modelId + "-line-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementLine,
                            models: self.Reimbursement.ReimbursementLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.ReimbursementLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.Reimbursement.Canceled() === "Yes"//单据已取消
                                    || self.Reimbursement.DocStatus() === "Close"//单据已关闭
                                    || Common.Utilities.isEmpty(self.Reimbursement.Attachment()) === false
                                    //已上传附件
                                    || (self.Reimbursement.DocStatus() === "Open"
                                        && self.Reimbursement.Approve() === "Yes"
                                        && self.Reimbursement.ApproveStatus() !== "Rejected")
                                    || (self.Reimbursement.UIStatus() !== "New"
                                    && self.Reimbursement.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) {
                                    self.OrderEdit(true);  //
                                } else {
                                    self.OrderEdit(false);
                                }
                                app.loading(false);
                            }
                            else
                                app.loading(true);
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
                            self.sum.openAmount(0);//未清金额

                            for (var i in self.Reimbursement.ReimbursementLines()) {
                                var line = self.Reimbursement.ReimbursementLines()[i];
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.Total())).toFixed(2));
                                self.sum.openAmount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.Total())).toFixed(2));
                            }

                            //记录状态
                            var uiStatus = self.Reimbursement.UIStatus();
                            var status = self.Reimbursement.Status();

                            self.Reimbursement.Amount(self.sum.amount());
                            self.Reimbursement.OpenAmount(self.sum.amount());

                            //回写状态
                            self.Reimbursement.UIStatus(uiStatus);
                            self.Reimbursement.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //金额
                amount: ko.observable(0),
                //未清金额
                openAmount: ko.observable(0),
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ReimbursementClose(args);
                        }
                    });
                }
                else {
                    app.ReimbursementClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Reimbursement"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }

            //事件处理
            {
                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Reimbursement.Canceled("Yes");
                                self.Reimbursement.UIStatus("Modify");
                                save();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //被删除行的集合
                var DeleteDataList = [];
                //self.ReceiptPaymentRequestLineDelete = function () {
                //    var line = self.GridView.selectedRow;
                //    if (line.UIStatus() !== "New") {
                //        line.UIStatus("Delete")
                //        self.ReceiptPaymentRequest.UIStatus("Modify");
                //        DeleteDataList.push(line);
                //        self.isSave(true);
                //    }
                //    self.GridView.deleteRow();
                //}

                //单据保存
                {
                    var save = function () {
                        app.loading(true);
                        Common.Utilities.ajax("/api/Reimbursement/Save", ko.toJSON(self.Reimbursement),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Reimbursement, response.data, self.Reimbursement);
                                    if (options.Method === "Search") {
                                        Common.Utilities.InitNewObject(myModel.Reimbursement, response.data, options.baseObject);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Reimbursement(response.data));
                                        self.newEvent();
                                    }
                                    app.message("保存成功！");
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

                    //保存事件
                    self.saveEvent = function (myself, event, callback) {
                        try {
                            var sd = self.Reimbursement;
                            //判断客户
                            if (Common.Utilities.isEmpty(sd.BPCode())) {
                                app.message("客户不能为空！！");
                                return;

                            }
                            var lines = sd.ReimbursementLines();
                            if (lines.length === 0) {
                                app.message("请添加业务单据！！");
                                return;
                            }
                            for (var item in lines) {
                                //判断填写金额  与单据未清金额
                                var temp1 = parseFloat(lines[item].TempBalance());
                                var temp2 = parseFloat(lines[item].Total());
                                if (temp2 > temp1) {
                                    app.message("业务单据填写的金额大于订单的未清金额，请重新填写！！");
                                    return;
                                }
                            }

                            //判断附件是否存在
                            if (Common.Utilities.isEmpty(sd.Attachment())) {
                                app.message("没有上传打款截图，是否继续", "YesNo", function (result) {
                                    if (result) {
                                        save();
                                    }
                                });
                            } else {
                                save();
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加未清数据
                {
                    //未清的销售订单数据
                    var openSalesOrderListEvent = function () {
                        var thisSelf = this;
                        var conds = [{ FieldName: "CustomerId", Operation: "EQUAL", ConditionValue: self.Reimbursement.BPCode() }];
                        var templine = self.Reimbursement.ReimbursementLines();
                        if (templine.length > 0) {
                            for (var item in templine) {
                                if (Common.Utilities.isEmpty(templine[item].BaseEntry()) || templine[item].UIStatus() === "Delete") {
                                    continue;
                                }
                                var len_conditions = conds.length;
                                conds[len_conditions - 1].Relationship = "AND";
                                conds.push({ FieldName: "DocEntry", Operation: "NOT_EQUAL", ConditionValue: templine[item].BaseEntry() });
                            }
                        }

                        var args = {
                            url: "api/ReceiptPaymentRequest/GetOpenSalesOrder",
                            isSingle: false,
                            title: "未付款的销售订单数据",
                            searchField: "销售订单",
                            primaryKey: "DocEntry",
                            init: {
                                fields: [
                                    { name: "DocEntry", description: "订单号", width: 80 },
                                    { name: "Subject", description: "项目主题", width: 120 },
                                    { name: "CustomerId", description: "客户编码", width: 80 },
                                    { name: "CustomerName", description: "客户名称", width: 80 },
                                    { name: "OpenDocTotal", description: "未清金额", width: 80 },
                                    { name: "DocTotal", description: "含税总计", width: 80 },
                                    { name: "StartDate", description: "开始日期", width: 80 },
                                    { name: "EndDate", description: "完成日期", width: 80 },
                                ]
                            },
                            model: function (JSObject) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.DocEntry = ko.observable(JSObject.DocEntry);
                                myself.Subject = ko.observable(JSObject.Subject);
                                myself.CustomerId = ko.observable(JSObject.CustomerId);
                                myself.CustomerName = ko.observable(JSObject.CustomerName);
                                myself.StartDate = ko.observable(JSObject.StartDate);
                                myself.EndDate = ko.observable(JSObject.EndDate);
                                myself.DocTotal = ko.observable(JSObject.DocTotal);
                                myself.OpenDocTotal = ko.observable(JSObject.OpenDocTotal);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds,
                            },
                            //选择数据
                            selectedCallBack: function (selectedData) {
                                for (var i in selectedData) {
                                    var line = selectedData[i];
                                    self.ReimbursementLineGridView.addRow({
                                        DocEntry: line.DocEntry,
                                        LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                        VisOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                        BaseType: "SalesOrder",
                                        BaseEntry: line.DocEntry,
                                        Total: line.OpenDocTotal,
                                        TempBalance: line.OpenDocTotal,
                                        Remarks: null,
                                        UIStatus: "New",
                                        LineStatus: "Open"
                                    });
                                }
                            },
                            //未选择数据
                            noSelectedValueCallBack: function () {

                            }
                        }
                        Common.ChooseFormList.show(app, args);

                        //thisSelf.closing();
                    }

                    //未清的合同数据
                    var openContactListEvent = function () {
                        var thisSelf = this;
                        var args = {
                            url: "api/Reimbursement/GetOpenContract",
                            isSingle: false,
                            title: "按合同查询未付款的数据",
                            searchField: "合同号",
                            primaryKey: "ContractId",
                            init: {
                                fields: [
                                    { name: "ContractId", description: "销售订单", width: 80 },
                                    { name: "ContractName", description: "项目主题", width: 120 },
                                    { name: "CustomerId", description: "客户编码", width: 80 },
                                    { name: "CustomerName", description: "客户名称", width: 80 },
                                    { name: "DocTotal", description: "含税总计", width: 80 },
                                    { name: "OpenDocTotal", description: "未清金额", width: 80 },

                                ]
                            },
                            model: function (JSObject) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.ContractId = ko.observable(JSObject.ContractId);
                                myself.ContractName = ko.observable(JSObject.ContractName);
                                myself.CustomerId = ko.observable(JSObject.CustomerId);
                                myself.CustomerName = ko.observable(JSObject.CustomerName);
                                myself.DocTotal = ko.observable(JSObject.DocTotal);
                                myself.OpenDocTotal = ko.observable(JSObject.OpenDocTotal);

                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "CustomerId", Operation: "EQUAL", ConditionValue: self.Reimbursement.BPCode(), Relationship: "AND" },
                                    { FieldName: "OpenDocTotal", Operation: "GRATER_THAN", ConditionValue: "0" },
                                ],
                            },
                            //选择数据
                            selectedCallBack: function (selectedData) {
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                    { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                    { FieldName: "isContract", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "OpenDocTotal", Operation: "NOT_EQUAL", ConditionValue: "0", Relationship: "AND" },
                                    { FieldName: "isExternal", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                    { FieldName: "CustomerId", Operation: "EQUAL", ConditionValue: self.ReceiptPaymentRequest.BPCode(), Relationship: "AND" },

                                        ],
                                    },
                                };
                                var ContractId = [];
                                for (var i in selectedData) {
                                    var line = selectedData[i];
                                    //debugger;
                                    if ((selectedData.length - 1) == 0) {
                                        criteria.Parameter.Conditions.push({FieldName: "ContractId", Operation: "EQUAL", ConditionValue: line.ContractId });
                                    }
                                    else if (i == 0) {
                                        criteria.Parameter.Conditions.push({ BracketOpenNum: 1, FieldName: "ContractId", Operation: "EQUAL", ConditionValue: line.ContractId, Relationship: "OR" });
                                    }
                                    else if ((selectedData.length - 1) == i) {

                                        criteria.Parameter.Conditions.push({ BracketCloseNum: 1, FieldName: "ContractId", Operation: "EQUAL", ConditionValue: line.ContractId });
                                    }
                                    else {
                                        criteria.Parameter.Conditions.push({ BracketCloseNum: 1, FieldName: "ContractId", Operation: "EQUAL", ConditionValue: line.ContractId, Relationship: "OR" });
                                    }
                                }

                                //debugger;
                                Common.Utilities.ajaxWithData("api/Reimbursement/GetSalesOrders", criteria, "", function (result, response) {
                                    //debugger;
                                    self.Reimbursement.ReimbursementLines([]);
                                    var list = result.data;
                                    for (var i in list) {
                                        self.ReimbursementLineGridView.addRow({
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                            VisOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                            BaseType: "Contract",
                                            BaseEntry: list[i].DocEntry,
                                            Total: list[i].OpenDocTotal,
                                            Remarks: null,
                                            UIStatus: "New",
                                        });
                                    }
                                }, function (error) { app.message(error); });
                            },
                            //未选择数据
                            noSelectedValueCallBack: function () {

                            }
                        }
                        Common.ChooseFormList.show(app, args);
                        //thisSelf.closing();
                    }

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            //判断首先要选择客户才可以添加行
                            if (Common.Utilities.isEmpty(self.Reimbursement.BPCode())) {
                                app.message("请先选择客户信息");
                                return;
                            }
                            //debugger;
                            var lines = self.Reimbursement.ReimbursementLines();
                            if (lines.length > 0) {
                                var type = lines[0].BaseType();
                                if (type === "Contract") {
                                    openContactListEvent();
                                    return;
                                }
                                if (type === "SalesOrder") {
                                    openSalesOrderListEvent();
                                    return;
                                }
                            }

                            var htmlContent = Common.Utilities.getHtmlString("Views/Reimbursement/ChooseButton.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var args = {
                                init: {
                                    title: "请选择未清数据的类型",
                                    htmlContent: htmlContent,
                                },
                                bindEventHandle: {
                                    //销售订单
                                    SalesOrderEvent: function () { var thisSelf = this; openSalesOrderListEvent(); thisSelf.closing(); },
                                    //合同
                                    ContactEvent: function () { var thisSelf = this; openContactListEvent(); thisSelf.closing(); },
                                    cancel: function () {
                                        var thisSelf = this;
                                        self.closing();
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

                //删除行-业务单据
                self.deleteLineEvent = function () {
                    try {
                        self.ReimbursementLineGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }

                //复制到收款
                self.CopytoReimbursementEvent = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Reimbursement",
                            BusinessObjectType: require("ReimbursementViewModel"),
                            html: "Views/Reimbursement/Reimbursement.html",
                            Method: "Base",//New , Search , Base
                            Models: null,
                            baseObject: self.Reimbursement,
                            callback: function (docEntry) {
                                options.Method = "Search";
                                options.baseObject.DocEntry = docEntry;
                                self.initialize();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }


                //上传附件操作
                {
                    ////上传图片
                    //self.uploadButtonClickEvent = function (uploadOptions) {
                    //    try {
                    //        if (self.isSave()) {
                    //            app.message("请先保存单据，再上传图片");
                    //            return false;
                    //        }
                    //        return true;
                    //    } catch (e) {
                    //        app.message(e);
                    //    }
                    //}

                    //上传图片
                    self.uploadComplated = function (fileObject) {
                        try {
                            var path = "";
                            $.ajax({
                                url: "api/Reimbursement/PaymentAttachmentPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });
                            var filePath = path + "/" + fileObject[0].newFileName;
                            self.Reimbursement.Attachment(filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    ////上传完成后自动保存
                    //self.saveOrder = function () {
                    //    try {
                    //        self.saveEvent();
                    //    } catch (e) {
                    //        app.message(e);
                    //    }
                    //}

                    //删除附件
                    self.deleteAttachmentEvent = function () {
                        try {
                            var attachment = self.Reimbursement.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/Reimbursement/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            self.Reimbursement.Attachment(null);
                            self.saveEvent(null, null, function () {
                                Common.Utilities.ajax("api/Upload/deleteFile", JSON.stringify(path + "\\" + attachment));
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //下载图片
                    self.downloadAttachmentEvent = function () {
                        try {
                            var attachment = self.Reimbursement.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/Reimbursement/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            Common.Utilities.myXhr({
                                url: "api/download/file",
                                type: 'POST',
                                data: JSON.stringify(path + "\\" + attachment),
                                dataType: "json",
                                contentType: "application/json",
                                async: true,
                                done: function (result) {
                                    app.loading(false);
                                    var fileName = "NewMediaAttachment." + attachment.split('.')[1];
                                    Common.Utilities.saveFile(result, fileName);
                                },
                                fail: function (error) {
                                    app.loading(false);
                                    app.message(error);
                                }
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //显示图片
                    self.showAttaEvent = function (args) {
                        try {

                            var img = $(args).attr("id");
                            $("body #" + img).zoomify();

                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            objType: self.Reimbursement.ObjectType(),
                            FieldValue: self.Reimbursement.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
            {
                ////////////客户//////////////////////////////////////////////////////////
                {
                    //获取客户
                    self.selectedBPCodeEvent = function (conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsCustomer", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Customer/GetCustomers",
                                isSingle: true,
                                title: "请选择客户",
                                searchField: "名称",
                                primaryKey: "BPCode",
                                init: {
                                    fields: [
                                        { name: "CustomerId", description: "编码", width: 80 },
                                        { name: "CustomerName", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (Customer) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CustomerId = ko.observable(Customer.CustomerId);
                                    myself.CustomerName = ko.observable(Customer.CustomerName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Reimbursement.BPCode(selectedData.CustomerId);
                                    self.Reimbursement.BPName(selectedData.CustomerName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Reimbursement.BPCode(null);
                                        self.Reimbursement.BPName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //客户值发生改变时触发
                    self.changeBPCodeEvent = function (value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CustomerId", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取客户
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Customer/GetCustomers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.Reimbursement.BPCode(response.data[0].CustomerId);
                                    self.Reimbursement.BPName(response.data[0].CustomerName);
                                } else {
                                    self.selectedBPCodeEvent(conditions)
                                }
                            } else {
                                self.Reimbursement.BPCode(null);
                                self.Reimbursement.BPName(null);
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
        return ReimbursementViewModel;
    });