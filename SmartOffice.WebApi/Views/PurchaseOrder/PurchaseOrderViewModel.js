require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PurchaseOrderModel: "Views/Models/PurchaseOrderModel"
    }
});
define(['Enumerator', 'PurchaseOrderModel'],
    function (Enumerator, PurchaseOrderModel) {
        var PurchaseOrderViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PurchaseOrderInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new PurchaseOrderModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //采购申请
            self.PurchaseOrder = new myModel.PurchaseOrder({});


            //列表【采购明细】
            self.PurchaseOrderLineGridView = new MagicBox.GridView();


            //合计计算
            self.sum = {
                
                //明细金额
                costAmountTotal: ko.observable(0),
                //不含税金额
                AmountBeforeVatTotal: ko.observable(0),
                //税额
                AmountVatTotal: ko.observable(0),
                //费用明细单据张数
                costQtyTotal: ko.observable(0),
            };

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/


                    //gridView 初始化【采购明细】
                    self.PurchaseOrderLineGridView.initializer({
                        objectName: "PurchaseOrderLineGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myModel.PurchaseOrderLine,
                        models: self.PurchaseOrder.PurchaseOrderLines,
                    });

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.PurchaseOrder, "", self.PurchaseOrder);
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
                        var State = self.PurchaseOrderLineGridView.loading();

                        if (flagData() === true && State === false) {
                            if ((self.PurchaseOrder.Canceled() === "Yes"//单据已取消
                                || self.PurchaseOrder.DocStatus() === "Close"//单据已关闭
                                || (self.PurchaseOrder.DocStatus() === "Open"
                                    && self.PurchaseOrder.Approve() === "Yes"
                                    && self.PurchaseOrder.ApproveStatus() !== 'Rejected')
                                || (self.PurchaseOrder.UIStatus() !== "New"
                                    && self.PurchaseOrder.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            }
                            //只要单据完结，都不可以修改
                            else if (self.PurchaseOrder.FinalState() === 'Finish') {
                                self.OrderDisable(true);
                            }
                            else {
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
                            self.sum.costQtyTotal(0);

                            //采购明细
                            for (var i in self.PurchaseOrder.PurchaseOrderLines()) {
                                var line = self.PurchaseOrder.PurchaseOrderLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    line.AmountTotal(Common.Convert.ToDouble((Common.Utilities.isEmpty(line.Amount()) === true ? 0 : line.Amount()) * line.Qty()).Digits2());
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line.AmountTotal())).Digits2());
                                    self.sum.costQtyTotal((self.sum.costQtyTotal() + Common.Convert.ToDouble(line.Qty())).Digits2());
                                    //如果税率和金额不为空，计算不含税金额和税额
                                    if (!Common.Utilities.isEmpty(line.Amount()) && !Common.Utilities.isEmpty(line.VatRate())) {
                                        line.AmountVat(Common.Convert.ToDouble((line.Amount() - line.Amount() / (1 + line.VatRate())) * line.Qty()).Digits2());
                                        line.AmountBeforeVat(Common.Convert.ToDouble((line.Amount() / (1 + line.VatRate())) * line.Qty()).Digits2());
                                    }
                                }
                            }

                            //记录状态
                            var uiStatus = self.PurchaseOrder.UIStatus();
                            var status = self.PurchaseOrder.Status();

                            self.PurchaseOrder.Amount(self.sum.costAmountTotal().Digits2());

                            //回写状态
                            self.PurchaseOrder.UIStatus(uiStatus);
                            self.PurchaseOrder.Status(status);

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
                Common.Utilities.ajax("api/PurchaseOrder/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.PurchaseOrder, response.data[0], self.PurchaseOrder);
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
                            app.PurchaseOrderClose(args);
                        }
                    });
                }
                else {
                    app.PurchaseOrderClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("PurchaseOrder"));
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
                                self.PurchaseOrder.Canceled("Yes");
                                self.PurchaseOrder.UIStatus("Modify");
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
                        var isNull = false;
                        app.loading(true);
                        //保存前验证
                        {
                            if (Common.Utilities.isEmpty(self.PurchaseOrder.InvCompanyId())) {
                                app.message("请选择记账公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PurchaseOrder.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }
                            if (self.PurchaseOrder.Amount() > 0 && Common.Utilities.isEmpty(self.PurchaseOrder.PayType())) {
                                app.message("请选择支付方式");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.PurchaseOrder.BPCode())) {
                                app.message("请选择收款公司");
                                return false;
                            }

                            if (self.PurchaseOrder.PurchaseOrderLines().length <= 0) {
                                app.message("请添加采购明细");
                                return false;
                            }
                            //验证明细内容-采购明细
                            {
                                var isNull = false;
                                $.each(self.PurchaseOrder.PurchaseOrderLines(), function (index, data) {
                                    
                                    if (Common.Utilities.isEmpty(data.ItemCode())) {
                                        app.message("采购明细,第" + (index + 1) + "行，请输入资产编码");
                                        isNull = true;
                                        return false;
                                    }
                                    if (Common.Utilities.isEmpty(data.ItemName())) {
                                        app.message("采购明细,第" + (index + 1) + "行，请输入资产名称");
                                        isNull = true;
                                        return false;
                                    }
                                    if (Common.Utilities.isEmpty(data.Amount())) {
                                        app.message("采购明细,第" + (index + 1) + "行，请输入含税金额");
                                        isNull = true;
                                        return false;
                                    }
                                });
                                if (isNull) {
                                    return false;
                                }
                            }
                        }
                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };


                //执行保存
                self.DoSave = function () {

                    DeleteDataList.forEach(function (line) {
                        self.PurchaseOrder.PurchaseOrderLines().push(line);
                    });

                    var saveUrl = "";
                    if (self.baseFrom() === "approveNote") {
                        saveUrl = "api/PurchaseOrder/ApproveingSave";
                    } else {
                        saveUrl = "api/PurchaseOrder/Save";
                    }
                    Common.Utilities.ajax(saveUrl, ko.toJSON(self.PurchaseOrder),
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
                                        options.Models.splice(0, 0, new myModel.PurchaseOrder(response.data));
                                    }
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                DeleteDataList = [];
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

                //保存发票信息
                self.InvoiceUploaderEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.PurchaseOrder.InvoiceNo()) === false) {
                            self.PurchaseOrder.IsWaitInvoice('No');

                            Common.Utilities.ajax("api/PurchaseOrder/SaveInvoice", ko.toJSON(self.PurchaseOrder),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        dataloading(response.data.DocEntry);
                                        if (options.Method === "Search") {
                                            if (options.callback) {
                                                options.callback();
                                            }
                                        }
                                        else {
                                            options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                            self.isSave(false);
                                        }
                                        toastr.success('保存成功!');
                                        DeleteDataList = [];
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
                    } catch (e) {
                        app.message(e);
                    }
                }

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.PurchaseOrder.Approve("Yes");
                        self.PurchaseOrder.ApproveStatus("Pending");
                        self.PurchaseOrder.ApprovalCount(Common.Convert.ToInt(self.PurchaseOrder.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.PurchaseOrder, "", self.PurchaseOrder);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //获取一个新编码
                self.getNewAssetCodeEvent = function (line) {
                    getNewAssetCode(line);
                }

                var getNewAssetCode = function (line) {
                    try {
                        var newCode = Common.Utilities.ajaxAsync("api/FixedAssets/GetAssetCode", null);
                        line.ItemCode(newCode);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //gridview(采购明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.PurchaseOrderLineGridView.addRow({
                                DocEntry: self.PurchaseOrder.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.PurchaseOrder.PurchaseOrderLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.PurchaseOrder.PurchaseOrderLines().concat(DeleteDataList)),
                                Currency: "CNY",
                                Qty: 1,
                                AmountTotal: 0,
                                UIStatus: "New",
                                ObjectType: "PurchaseOrder"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.PurchaseOrderLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.PurchaseOrder.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.PurchaseOrderLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                {
                    //水单上传文件
                    //self.uploadComplatedEvent = function (obj, fileObject) {
                    //    try {
                    //        console.log(fileObject);
                    //        obj.Attachments(fileObject.filePath);
                    //    } catch (e) {
                    //        app.message(e);
                    //    }
                    //}
                    //上传文件（支付水单）
                    self.uploadComplatedEvent = function (fileObject) {
                        try {
                            console.log(fileObject);
                            self.PurchaseOrder.Attachments(fileObject[0].filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //设置发票行的数据
                    var invoiceInfoSetValue = function (line, fileObject) {
                        line.Enclosure(fileObject.filePath);
                        line.EnclosureName(fileObject.rawFileName);
                    }


                    //上传文件
                    self.uploadInvoiceComplatedEvent = function (line, fileObject) {
                        try {
                            invoiceInfoSetValue(line, fileObject);
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //显示上传文件的二维码
                    self.showUploaderQRCodeEvent = function (line) {
                        try {

                            var htmlContent = Common.Utilities.getHtmlString("publicPage/qrcode.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");

                            var newString = Common.Utilities.guid();
                            htmlContent = htmlContent.replace(reg, newString);

                            var intvalue = -1;
                            var args = {
                                init: {
                                    htmlContent: htmlContent,
                                    data: {
                                        qrcodeId: newString
                                    },
                                    initialize: function (msgSelf) {
                                        var _self = msgSelf;

                                        //创建临时文件
                                        Common.Utilities.ajaxAsync("api/Invoice/CreateTempFile", newString.toString());
                                        var delary = 0;
                                        //检查用户在手机端有没有上传
                                        intvalue = setInterval(function () {
                                            try {
                                                delary += 500;
                                                if (delary / 1000 > (15 * 60)) {
                                                    clearInterval(intvalue);
                                                    _self.closing();
                                                }
                                                Common.Utilities.ajax("api/Invoice/GetTempFile", JSON.stringify(newString.toString()), function (response) {
                                                    if (response.RecordCount >= 1) {
                                                        clearInterval(intvalue);

                                                        invoiceInfoSetValue(line, response.data);

                                                        _self.closing();
                                                    }
                                                });
                                            }
                                            catch (e) {
                                                clearInterval(intvalue);
                                                _self.closing();
                                            }
                                        }, 500);

                                    }
                                },
                                bindEventHandle: {

                                    cancel: function () {
                                        var thisSelf = this;

                                        console.log("clearInterval");
                                        // 执行一些动作...
                                        clearInterval(intvalue);
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowNoTitle(app, args);

                            //console.log("qrcode");
                            var qrcode = new QRCode(document.getElementById(newString), {
                                text: location.origin + "/publicPage/uploader.html?code=" + newString + "&timestamp=" + new Date().getTime(),
                                width: 256,
                                height: 256,
                                colorDark: "#000000",
                                colorLight: "#ffffff",
                                correctLevel: QRCode.CorrectLevel.H
                            });
                            //console.log(qrcode);

                        } catch (e) {
                            app.message(e);
                        }
                        return false;
                    }

                }

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.PurchaseOrder.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/PurchaseOrder/GetRecords", self.PurchaseOrder.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复制
                self.copyEvent = function () {
                    try {
                        self.PurchaseOrder.UIStatus("New");
                        self.PurchaseOrder.DocEntry(Common.Utilities.GetMaxDocEntry("PurchaseOrder"));
                        self.PurchaseOrder.CreatorId(app.user.userId());
                        self.PurchaseOrder.Creator(app.user.userName());
                        self.PurchaseOrder.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.PurchaseOrder.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                        self.PurchaseOrder.CompanyId(app.user.company());
                        self.PurchaseOrder.CompanyName(app.user.companyname());
                        self.PurchaseOrder.OrganizationCode(app.user.organization());
                        self.PurchaseOrder.OrganizationName(app.user.organizationname());

                        self.PurchaseOrder.Canceled("No");
                        self.PurchaseOrder.DocStatus("Open");
                        self.PurchaseOrder.FinalState("Waitting");
                        self.PurchaseOrder.Approve(null);
                        self.PurchaseOrder.ApproveStatus(null);
                        self.PurchaseOrder.ApprovalCount(null);
                        self.PurchaseOrder.ApproveNoteEntry(null);

                        for (var i = 0; i < self.PurchaseOrder.PurchaseOrderLines().length; i++) {
                            var line = self.PurchaseOrder.PurchaseOrderLines()[i];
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


                /////////////合作伙伴/////////////////////////////////////////////////////////
                {
                    //合作伙伴
                    self.selectBusinessNameEvent = function (obj, conditions) {
                        try {
                            var conds = [

                            ];
                            //self.changePaymentInnerSettleEvent(conds);
                            //console.log(conds);


                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                        { FieldName: "PaymentInnerSettle", Operation: "EQUAL", ConditionValue: "Y" },
                                    ]
                                },

                            };
                            Common.Utilities.ajax("api/Initialize/GetInitialize", JSON.stringify(criteria), function (response) {
                                if (response.RecordCount >= 1) {
                                    conds = [
                                        //{ FieldName: "BPType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },

                                    ];
                                }
                                else {
                                    conds = [];
                                }
                                var args = {
                                    url: "api/BusinessPartner/GetRecords",
                                    isSingle: true,
                                    title: "合作伙伴",
                                    searchField: "合作伙伴",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "BPCode", description: "合作伙伴编码", width: 100 },
                                            { name: "BPName", description: "合作伙伴名称", width: 250 }
                                        ]
                                    },
                                    model: function (entity) {

                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.BPCode = ko.observable(entity.BPCode);
                                        myself.BPName = ko.observable(entity.BPName);

                                    },

                                    searchCriteria: {

                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {

                                        obj.BPCode(selectedData.BPCode);
                                        obj.BPName(selectedData.BPName);
                                        var cri = {
                                            type: "Search",
                                            Parameter: {
                                                RowsPerPage: 1,
                                                PageIndex: 1,
                                                Conditions: [
                                                    { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                                ],
                                            },
                                        };

                                        Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                            if (res.RecordCount >= 1) {
                                                obj.Bank(res.data[0].Bank);
                                                obj.AccountName(res.data[0].AccountName);
                                                obj.AccountCode(res.data[0].AccountCode);
                                                obj.Currency(res.data[0].Currency);
                                            } else {
                                                obj.Bank(null);
                                                obj.AccountName(null);
                                                obj.AccountCode(null);
                                                obj.Currency(null);
                                            }
                                        }, function (error) {
                                            app.message(error);
                                        });

                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据

                                            obj.BPCode(null);
                                            obj.BPName(null);

                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);




                            }, function (error) {
                                app.message(error);
                            });

                            //console.log(conds);


                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBusinessNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {

                                obj.BPCode(null);
                                obj.BPName(null);

                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {

                                    obj.BPCode(response.data[0].BPCode);
                                    obj.BPName(response.data[0].BPName);
                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                            ],
                                        },
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });

                                } else {
                                    self.selectBusinessNameEvent(obj, conditions);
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
                    };
                }

                /////////////合同/////////////////////////////////////////////////////////
                {
                    //合同
                    self.selectContractNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Contract/GetRecords",
                                isSingle: true,
                                title: "合同名称",
                                searchField: "合同",
                                primaryKey: "Name",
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
                            app.loading(true);
                            var conditions = [
                                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Contract/GetRecords", criteria);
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

                /////////////支付方式////////////////////////////////////////////////////
                {
                    //支付方式
                    self.selectPaymentNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.PurchaseOrder.InvCompanyId(), Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetPaymentList",
                                isSingle: true,
                                title: "支付方式",
                                searchField: "支付方式",
                                primaryKey: "PaymentName",
                                init: {
                                    fields: [
                                        { name: "PaymentCode", description: "支付方式编码", width: 110 },
                                        { name: "PaymentName", description: "支付方式名称", width: 110 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.PaymentCode = ko.observable(entity.PaymentCode);
                                    myself.PaymentName = ko.observable(entity.PaymentName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    console.log(obj);
                                    obj.PaymentCode(selectedData.PaymentCode);
                                    obj.PaymentName(selectedData.PaymentName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PaymentCode(null);
                                        obj.PaymentName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changePaymentNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PaymentCode(null);
                                obj.PaymentName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.PurchaseOrder.InvCompanyId(), Relationship: "AND" },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetPaymentList", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PaymentCode(response.data[0].PaymentCode);
                                    obj.PaymentName(response.data[0].PaymentName);
                                } else {
                                    self.selectContractNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PaymentCode(null);
                                obj.PaymentName(null);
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


                /////////////收款公司/////////////////////////////////////////////////////////
                {
                    //收款公司
                    self.selectBusinessPartnerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "收款公司",
                                searchField: "公司名称",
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

                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });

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
                                { FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BPCode(response.data[0].BPCode);
                                    obj.BPName(response.data[0].BPName);


                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" }
                                            ]
                                        }
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });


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
                    };
                }

                /////////////账户信息/////////////////////////////////////////////////////////
                {
                    //账户信息
                    self.selectAccountEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetBusinessPartnerAccounts",
                                isSingle: true,
                                title: "业务伙伴账户信息",
                                searchField: "开户名",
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
                                { FieldName: "AccountName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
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
                    };
                }


                //表格 - 漏斗
                {


                    /////////////发票类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedVatEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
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
                                            { name: "Name", description: "名称", width: 150 },
                                            { name: "Rate", description: "税率", width: 80 },
                                            { name: "Code", description: "代码", width: 60 }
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
                                var response = Common.Utilities.ajaxAsync("api/Vat/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.VatCode(response.data[0].Code);
                                        line.VatName(response.data[0].Name);
                                        line.VatRate(response.data[0].Rate);
                                        if (!Common.Utilities.isEmpty(line.Amount())) {
                                            line.AmountVat(Common.Convert.ToDouble(line.Amount() * line.VatRate()).Digits2());
                                            line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() * (1 - line.VatRate())).Digits2());
                                        }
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
                        };
                    }
                }

            }

        };
        return PurchaseOrderViewModel;
    });