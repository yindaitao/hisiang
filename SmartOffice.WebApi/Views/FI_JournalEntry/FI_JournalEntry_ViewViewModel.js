require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_JournalEntryModel: "Views/Models/FI_JournalEntryModel",
        FI_JournalEntry_PrjViewModel: "Views/FI_JournalEntry/FI_JournalEntry_PrjViewModel",
    },
});
define(['Enumerator', 'FI_JournalEntryModel', 'ContractViewModel', 'FI_JournalEntry_PrjViewModel'],
    function (Enumerator, FI_JournalEntryModel, ContractViewModel, FI_JournalEntry_PrjViewModel) {
        var FI_JournalEntryViewModel = function (app, options) {
            var self = this;
            console.log(1)
            //对象名称
            self.myName = "FI_JournalEntry_ViewInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new FI_JournalEntryModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //财务凭证
            self.FI_JournalEntry = new myModel.FI_JournalEntry({});
            //凭证行选中时显示的辅助项
            self.Prjs = ko.observable('');
            //凭证行选中时显示的支付方式
            self.SettType = ko.observable('');
            self.SettTypeName = ko.observable('');
            //凭证行选中时显示的票号
            self.BillNum = ko.observable('');
            //凭证行选中时显示的票据日期
            self.BillDate = ko.observable('');
            //凭证行选中时显示的客户和供应商
            self.Custom = ko.observable('');
            self.CustomName = ko.observable('');
            self.Vendor = ko.observable('');
            self.VendorName = ko.observable('');
            self.CustomAble = ko.observable(false);
            self.VendorAble = ko.observable(false);
            //列表
            self.FI_JournalEntry_LineGridView = new MagicBox.GridView();

            //合计计算
            self.sum = {
                //借
                DebitTotal: ko.observable(0),
                //贷
                CreditTotal: ko.observable(0),

            }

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
                                    CreateNewObject(myModel.FI_JournalEntry, "", self.FI_JournalEntry);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseOrder.DocEntry() }
                                            ]
                                        }
                                    };
                                    var TempDocEntry = 0;//已记账的单据直接显示凭证
                                    if (!Common.Utilities.isEmpty(options.baseTemplate)) {
                                        TempDocEntry = options.baseTemplate.DocEntry;
                                        self.OrderEdit(true);
                                    }
                                    var para = {
                                        DocEntry: options.baseOrder.DocEntry(),
                                        TemplateDocEntry: TempDocEntry,
                                        ObjType: options.baseOrder.ObjectType()
                                    }
                                    Common.Utilities.ajax("api/FI_JournalEntry/CreateJournalEntry", JSON.stringify(para), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.FI_JournalEntry, response.data[0], self.FI_JournalEntry);

                                            if (Common.Utilities.isEmpty(self.FI_JournalEntry.Tallyer())) {
                                                self.FI_JournalEntry.Tallyer(app.user.userId());
                                                self.FI_JournalEntry.TallyerName(app.user.userName());
                                            } else {
                                                self.FI_JournalEntry.Tallyer(response.data[0].Tallyer);
                                                self.FI_JournalEntry.TallyerName(response.data[0].TallyerName);
                                            }
                                        }
                                        else {
                                            app.message(response.data);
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
                        self.FI_JournalEntry_LineGridView.initializer({
                            objectName: "FI_JournalEntry_LineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.FI_JournalEntry_Line,
                            models: self.FI_JournalEntry.FI_JournalEntry_Lines,
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.FI_JournalEntry_LineGridView.loading();
                            if (flagData() === true && State === false) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });

                        ko.computed(function () {

                        });

                        {
                            self.FI_JournalEntry.JeDate.subscribe(function (newValue) {
                                self.FI_JournalEntry.FI_JournalEntry_Lines().forEach(function (line) {
                                    if (line.UIStatus() !== "Delete" && line.IsPrj() === "No") {
                                        if (!Common.Utilities.isEmpty(newValue)) {
                                            line.BillDate(newValue);
                                        }
                                    }
                                });
                                //更新期间=当前凭证日期的月份
                                var date = new Date(newValue);
                                self.FI_JournalEntry.AcctPeriod(date.getMonth() + 1);
                            })
                        }
                    }
                    //监听
                    //行数据计算
                    ko.computed(function () {
                        self.sum.DebitTotal(0);
                        self.sum.CreditTotal(0);
                        self.FI_JournalEntry.FI_JournalEntry_Lines().forEach(function (line) {
                            if (line.UIStatus() !== "Delete") {
                                //借贷金额
                                self.sum.DebitTotal((Number(self.sum.DebitTotal()) + Common.Convert.ToDouble(line.Debit())).Digits2());
                                self.sum.CreditTotal((Number(self.sum.CreditTotal()) + Common.Convert.ToDouble(line.Credit())).Digits2());
                            }
                        });
                    });
                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/



            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                app.FI_JournalEntry_ViewClose(args);
                //if (self.isSave()) {
                //    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                //        if (result) {

                //        }
                //    });
                //}
                //else {
                //    app.FI_JournalEntryClose(args);
                //}
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
                self.getNewCodeEvent();
            };

            //事件处理
            {

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.FI_JournalEntry.UIStatus("Delete");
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
                        if (self.sum.DebitTotal() !== self.sum.CreditTotal()) {
                            app.message("借贷金额不相等");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.FI_JournalEntry.FI_JournalEntry_Lines().push(line);
                        });
                        app.loading(false);
                        var htmlContent = Common.Utilities.getHtmlString("Views/FI_JournalEntry/SalaryApprove.html");
                        //使用正则全部匹配
                        var reg = new RegExp("HtmlStringTemplate", "g");
                        var newString = self.modelId;
                        htmlContent = htmlContent.replace(reg, newString);

                        var args = {
                            modelId: self.modelId,
                        };
                        if (self.isSave()) {
                            //app.message("请再次确认凭证日期", "YesNo", function (result) {
                            //    if (result) {

                            //    }
                            //});
                            var thisSelf = this;
                            app.loading(true);
                            //验证明细内容  是否选择现金流
                            {
                                var isNull = true;
                                ko.utils.arrayForEach(self.FI_JournalEntry.FI_JournalEntry_Lines(), function (data, index) {
                                    if (data.IsPrj() === "Yes" && (data.ActFullName().indexOf("银行存款") >= 0 || data.ActFullName().indexOf("库存现金") >= 0)) {//是现金流行的  银行存款和库存现金
                                        if (data.FI_JournalEntry_Prjs().length <= 0) {//现金流项目为空
                                            isNull = false;
                                        }
                                    }
                                });
                                if (!isNull) {//未选择现金流
                                    app.message("未选择现金流，无法导入用友记账");
                                    return false;
                                }
                            }

                            Common.Utilities.ajax("api/FI_JournalEntry/Save", ko.toJSON(self.FI_JournalEntry),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount === 0) {//用友返回0代表成功，返回1代表报错
                                        //Common.Utilities.InitNewObject(myModel.FI_JournalEntry, response.data, self.FI_JournalEntry);
                                        self.FI_JournalEntry.UIStatus("Modify");
                                        TwoSave();
                                        if (options.Method === "Search") {
                                            self.isSave(false);
                                            app.loading(false);
                                        }
                                        else {
                                            options.Models.splice(0, 0, new myModel.FI_JournalEntry(response.data));
                                            self.isSave(false);
                                        }
                                     
                                        toastr.success('保存成功!');
                                        app.loading(false);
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
                        else {
                            app.FI_JournalEntry_ViewClose(args);
                        }

                    } catch (e) {
                        app.message(e);
                    }
                };
                var TwoSave = function () {
                    if (options.baseOrder.IsJE() !== "Yes" && options.baseOrder.InvCompanyId() === "31" && (options.baseOrder.ObjectType() === "Reimbursement" || options.baseOrder.ObjectType() === "Collection" ||
                        options.baseOrder.ObjectType() === "AdvanceReceive" || options.baseOrder.ObjectType() === "Cash")) {//没有记账的  记账公司是服务公司  报销单，收入收款单，预收款单，出纳
                        if (options.baseOrder.ObjectType() === "Cash") {//出纳需要找对应出纳完结的单据
                            if (options.baseOrder.CashLines()[0].BaseType() === "Reimbursement") {
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseOrder.CashLines()[0].BaseEntry() }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/Reimbursement/GetRecords", JSON.stringify(criteria), function (response) {
                                    if (response.RecordCount >= 1) {
                                        if (response.data[0].CostTypeCode === "JSFFY" || response.data[0].CostTypeCode === "JSFCB" || response.data[0].CostTypeCode === "JSFSR"
                                            || response.data[0].CostTypeCode === "GDZCTX2") {//费用类型是健身房费用，健身房成本，健身房收入，固定资产摊销二
                                            self.FI_JournalEntry.InvCompanyId("33");  //服务公司第二个
                                            self.FI_JournalEntry.UIStatus("New");
                                            Common.Utilities.ajax("api/FI_JournalEntry/Save", ko.toJSON(self.FI_JournalEntry),
                                                //执行成功
                                                function (response) {
                                                    if (response.RecordCount === 0) {//用友返回0代表成功，返回1代表报错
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
                                        }
                                    }
                                }, function (error) {
                                    app.message(error);
                                });

                            } else if (options.baseOrder.CashLines()[0].BaseType() === "PePrePayment") {
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseOrder.CashLines()[0].BaseEntry() }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/PePrePayment/GetRecords", JSON.stringify(criteria), function (response) {
                                    if (response.RecordCount >= 1) {
                                        if (response.data[0].CostTypeCode === "JSFFY" || response.data[0].CostTypeCode === "JSFCB" || response.data[0].CostTypeCode === "JSFSR"
                                            || response.data[0].CostTypeCode === "GDZCTX2") {//费用类型是健身房费用，健身房成本，健身房收入，固定资产摊销二
                                            self.FI_JournalEntry.InvCompanyId("33");  //服务公司第二个
                                            self.FI_JournalEntry.UIStatus("New");
                                            Common.Utilities.ajax("api/FI_JournalEntry/Save", ko.toJSON(self.FI_JournalEntry),
                                                //执行成功
                                                function (response) {
                                                    if (response.RecordCount === 0) {//用友返回0代表成功，返回1代表报错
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
                                        }
                                    }
                                }, function (error) {
                                    app.message(error);
                                });

                            }
                        } else {
                            if (options.baseOrder.CostTypeCode() === "JSFFY" || options.baseOrder.CostTypeCode() === "JSFCB" || options.baseOrder.CostTypeCode() === "JSFSR"
                                || options.baseOrder.CostTypeCode() === "GDZCTX2") {//费用类型是健身房费用，健身房成本，健身房收入，固定资产摊销二
                                self.FI_JournalEntry.InvCompanyId("33");
                                self.FI_JournalEntry.UIStatus("New");
                                //服务公司第二个
                                Common.Utilities.ajax("api/FI_JournalEntry/Save", ko.toJSON(self.FI_JournalEntry),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount === 0) {//用友返回0代表成功，返回1代表报错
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
                            }
                        }

                    }
                }
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.FI_JournalEntry, "", self.FI_JournalEntry);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.FI_JournalEntry_LineGridView.addRow({
                                DocEntry: self.FI_JournalEntry.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FI_JournalEntry.FI_JournalEntry_Lines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.FI_JournalEntry.FI_JournalEntry_Lines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.FI_JournalEntry_LineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.FI_JournalEntry.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.FI_JournalEntry_LineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }
                //显示辅助项
                self.showPrjEvent = function (line) {
                    try {
                        app.loading(true);
                        //var line = self.FI_JournalEntry_LineGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message('请选择行！');
                            return;
                        }
                        var args = {
                            app: app,
                            modelForm: true,
                            Method: "Search",
                            BusinessObjectName: "FI_JournalEntry_Prj",
                            BusinessObjectType: FI_JournalEntry_PrjViewModel,
                            html: "Views/FI_JournalEntry/FI_JournalEntry_Prj.html",
                            Models: line.FI_JournalEntry_Prjs,
                            baseObject: line,
                            baseOrder: self.FI_JournalEntry,
                            //UIStatus: self.JournalEntry.UIStatus
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }
                //行选中
                self.rowSelectEvent = function (line) {
                    //合并显示辅助项
                    self.Prjs('');
                    for (var i = 0; i < line.FI_JournalEntry_Prjs().length; i++) {
                        self.Prjs(self.Prjs() + ',' + line.FI_JournalEntry_Prjs()[i].PrjName());
                    }
                    //去掉逗号
                    self.Prjs(self.Prjs().substring(1, self.Prjs().length));
                    //结算方式
                    self.SettType(line.SettType());
                    self.SettTypeName(line.SettTypeName());
                    //票号
                    self.BillNum(line.BillNum());
                    //票据日期
                    var date = new Date(line.BillDate());
                    self.BillDate(date.format("yyyy-MM-dd"));
                    //供应商和客户
                    self.Custom(line.Custom());
                    self.CustomName(line.CustomName());
                    self.Vendor(line.Vendor());
                    self.VendorName(line.VendorName());
                    if (self.OrderEdit() === true) {
                        if (line.ActFeat() === "Client") {
                            self.CustomAble(true);
                            self.VendorAble(false);
                        } else if (line.ActFeat() === "Supplier") {
                            self.VendorAble(true);
                            self.CustomAble(false);

                        } else {
                            self.CustomAble(false);
                            self.VendorAble(false);
                        }
                    } else {
                        self.CustomAble(false);
                        self.VendorAble(false);
                    }
                }
                //设置票号
                self.setBillNum = function (data) {
                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                    line.BillNum(self.BillNum());
                }
                //设置票据日期
                self.setBillDate = function (data) {
                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                    line.BillDate(self.BillDate());
                }
            }
            //键盘输入
            //金额
            {
                self.AmountViewBlur = function (data, e) {
                    console.log(data.Credit())
                    if (data.Credit() === "") {
                        data.Credit(0);
                    }
                    if (data.Debit() === "") {
                        data.Debit(0);
                    }
                    return true;
                }
            }



            //漏斗事件
            {
                /////////////入账期依据字段///////////////////////////////////////////////////////
                {
                    //单据日期字段
                    self.selectDateFieldEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessObjectDateField/GetRecords",
                                isSingle: true,
                                title: "单据日期字段",
                                searchField: "字段名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "BusinessObjectName", description: "单据名称", width: 80 },
                                        { name: "Field", description: "字段", width: 80 },
                                        { name: "Name", description: "字段名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BusinessObjectName = ko.observable(entity.BusinessObjectName);
                                    myself.Field = ko.observable(entity.Field);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.PostingBy(selectedData.Field);
                                    obj.PostingByName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PostingBy(null);
                                        obj.PostingByName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeDateFieldEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PostingBy(null);
                                obj.PostingByName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Field", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessObjectDateField/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PostingBy(response.data[0].Field);
                                    obj.PostingByName(response.data[0].Field);
                                } else {
                                    self.selectDateFieldEvent(obj, conditions);
                                }
                            } else {
                                obj.PostingBy(null);
                                obj.PostingByName(null);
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






                /////////////////行/////////////////
                {

                    /////////////行 摘要///////////////////////////////////////////////////////
                    {
                        //摘要
                        self.selectLineAbstractEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_JournalEntry.BaseType(), Relationship: "AND" },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Pb', Relationship: "AND" },
                                    //{ FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Pb', Relationship: "OR", BracketOpenNum: 1 },
                                    //{ FieldName: "FxType", Operation: "EQUAL", ConditionValue: self.BaseType(), Relationship: "AND", BracketCloseNum: 1 },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: true,
                                    title: "过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 80 },
                                            { name: "FxName", description: "函数名称", width: 250 },
                                            { name: "FxDesc", description: "逻辑说明", width: 250 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.FxCode = ko.observable(entity.FxCode);
                                        myself.FxName = ko.observable(entity.FxName);
                                        myself.FxDesc = ko.observable(entity.FxDesc);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds,
                                        Sorts: [
                                            { FieldName: "OrderId", type: "Ascending" }
                                        ]
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.AbstractView(selectedData.FxCode);
                                        line.AbstractForm(selectedData.FxCode);
                                        line.Abstract('f(x)');

                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.AbstractView(null);
                                            line.AbstractForm(null);
                                            olinebj.Abstract(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeLineAbstractEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.AbstractView(null);
                                    line.AbstractForm(null);
                                    line.Abstract(null);
                                    return;
                                }
                                line.AbstractView(value);
                                line.AbstractForm(null);
                                line.Abstract(value);
                            }
                            catch (e) {
                                app.message(e);
                            }
                        }
                    }
                    /////////////科目///////////////////////////////////////////////////////
                    {
                        //科目
                        self.selectActCodeEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.FI_JournalEntry.InvCompanyId(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketCloseNum: 1 },
                                ];
                                if (line.ActCode_Father() === "-1") {//顶级科目
                                    conds.push({ FieldName: "Code", Operation: "CONTAIN_END", ConditionValue: line.ActCode_Init(), Relationship: "OR", BracketOpenNum: 1 });
                                    conds.push({ FieldName: "Code", Operation: "CONTAIN_END", ConditionValue: "不存在的值", Relationship: "OR", BracketCloseNum: 1 });//联合查询，最后一条要写成想要的判断符号和不存在的条件
                                }
                                else {
                                    conds.push({ FieldName: "Code", Operation: "CONTAIN_END", ConditionValue: line.ActCode_Father(), Relationship: "OR", BracketOpenNum: 1 });
                                    conds.push({ FieldName: "Code", Operation: "CONTAIN_END", ConditionValue: "不存在的值", Relationship: "OR", BracketCloseNum: 1 });
                                }
                                var conds_Link = { FieldName: "Code", Operation: "CONTAIN_END", ConditionValue: "ChooseFormList查询框输入的值，自动替换", Relationship: "OR" };

                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/V_FI_Acco/GetRecords",
                                    isSingle: true,
                                    title: "科目",
                                    searchField: "代码",
                                    primaryKey: "Code",
                                    init: {
                                        fields: [
                                            { name: "Code", description: "代码", width: 80 },
                                            { name: "Name", description: "名称", width: 250 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Code = ko.observable(entity.Code);
                                        myself.Name = ko.observable(entity.Name);
                                        myself.ActProj = ko.observable(entity.ActProj);
                                        myself.Final = ko.observable(entity.Final);
                                        myself.FullName = ko.observable(entity.FullName);
                                        myself.ActFeat = ko.observable(entity.ActFeat);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    defaultCondtion: conds_Link,
                                    uniteCondtion: true,
                                    selectedCallBack: function (selectedData) {
                                        if (selectedData.Final !== 'Yes') {
                                            app.message("请选择末级科目！");
                                            return false;
                                        }
                                        line.ActCode(selectedData.Code);
                                        line.ActName(selectedData.Name);
                                        line.ActFullName(selectedData.FullName);
                                        line.IsPrj(selectedData.ActProj);
                                        line.ActFeat(selectedData.ActFeat);
                                        if (selectedData.ActProj === 'Yes') {
                                            app.message("是否清空辅助项？", "YesNo", function (result) {
                                                if (result) {
                                                    line.FI_JournalEntry_Prjs([]);
                                                    self.showPrjEvent(line);
                                                }
                                                else {
                                                    self.showPrjEvent(line);
                                                }

                                            });
                                        }
                                        else {//不是辅助项核算直接清空
                                            line.FI_JournalEntry_Prjs([]);
                                        }
                                        //选择行事件
                                        self.rowSelectEvent(line);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.ActCode(null);
                                            line.ActName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeActCodeEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.ActCode(null);
                                    line.ActName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.FI_JournalEntry.InvCompanyId(), Relationship: "AND", },
                                    { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "Code", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND", BracketCloseNum: 1 },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/V_FI_Acco/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        if (response.data[0].Final !== 'Yes') {
                                            app.message("请选择末级科目！");
                                            return false;
                                        }
                                        line.ActCode(response.data[0].Code);
                                        line.ActName(response.data[0].Name);
                                        line.ActFullName(response.data[0].FullName);
                                        line.ActFeat(response.data[0].ActFeat);
                                    } else {
                                        self.selectActCodeEvent(line, conditions);
                                    }
                                    //选择行事件
                                    self.rowSelectEvent(line);
                                } else {
                                    line.ActCode(null);
                                    line.ActName(null);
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

                    /////////////支付方式////////////////////////////////////////////////////
                    {
                        //支付方式
                        self.selectPaymentTypeNameEvent = function (obj, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.FI_JournalEntry.InvCompanyId(), Relationship: "AND" },

                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/AccountingCompany/GetPaymentList",
                                    isSingle: true,
                                    title: "支付方式",
                                    searchField: "支付方式",
                                    primaryKey: "PaymentTypeName",
                                    init: {
                                        fields: [
                                            { name: "PaymentTypeCode", description: "支付方式编码", width: 110 },
                                            { name: "PaymentTypeName", description: "支付方式名称", width: 110 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.PaymentTypeCode = ko.observable(entity.PaymentTypeCode);
                                        myself.PaymentTypeName = ko.observable(entity.PaymentTypeName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        self.SettType(selectedData.PaymentTypeCode);
                                        self.SettTypeName(selectedData.PaymentTypeName);

                                        var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                        line.SettType(selectedData.PaymentTypeCode);
                                        line.SettTypeName(selectedData.PaymentTypeName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            self.SettType(null);
                                            self.SettTypeName(null);

                                            var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                            line.SettType(null);
                                            line.SettTypeName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changePaymentTypeNameEvent = function (obj, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    self.SettType(null);
                                    self.SettTypeName(null);

                                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                    line.SettType(null);
                                    line.SettTypeName(null);
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.Payment.InvCompanyId(), Relationship: "AND" },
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
                                        self.SettType(selectedData.PaymentTypeCode);
                                        self.SettTypeName(selectedData.PaymentTypeName);

                                        var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                        line.SettType(selectedData.PaymentTypeCode);
                                        line.SettTypeName(selectedData.PaymentTypeName);
                                    } else {
                                        self.selectPaymentTypeNameEvent(obj, conditions);
                                    }
                                } else {
                                    self.SettType(null);
                                    self.SettTypeName(null);

                                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                    line.SettType(null);
                                    line.SettTypeName(null);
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

                    /////////////客户////////////////////////////////////////////////////
                    {
                        //客户
                        self.selectCustomNameEvent = function (obj, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "isCustomer", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/BusinessPartner/GetRecords",
                                    isSingle: true,
                                    title: "客户",
                                    searchField: "客户",
                                    primaryKey: "CustName",
                                    init: {
                                        fields: [
                                            { name: "ShortName", description: "公司简称", width: 120 },
                                            { name: "BPCode", description: "公司编码", width: 80 },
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
                                        self.Custom(selectedData.BPCode);
                                        self.CustomName(selectedData.BPName);

                                        var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                        line.Custom(selectedData.BPCode);
                                        line.CustomName(selectedData.BPName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            self.Custom(null);
                                            self.CustomName(null);

                                            var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                            line.Custom(null);
                                            line.CustomName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeCustomNameEvent = function (obj, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    self.Custom(null);
                                    self.CustomName(null);

                                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                    line.Custom(null);
                                    //line.CustomName(null);
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "isCustomer", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                        self.Custom(selectedData.BPCode);
                                        self.CustomName(selectedData.BPName);

                                        var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                        line.Custom(selectedData.BPCode);
                                        line.CustomName(selectedData.BPName);
                                    } else {
                                        self.selectCustomNameEvent(obj, conditions);
                                    }
                                } else {
                                    self.Custom(null);
                                    self.CustomName(null);

                                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                    line.Custom(null);
                                    line.CustomName(null);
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

                    /////////////供应商////////////////////////////////////////////////////
                    {
                        //供应商
                        self.selectVendorNameEvent = function (obj, conditions) {
                            try {
                                var conds = [
                                    //{ FieldName: "BPType", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" },
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "isSupplier", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/BusinessPartner/GetRecords",
                                    isSingle: true,
                                    title: "供应商",
                                    searchField: "供应商",
                                    primaryKey: "BPName",
                                    init: {
                                        fields: [
                                            { name: "BPName", description: "供应商名称", width: 300 },
                                            { name: "BPCode", description: "供应商编码", width: 110 }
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
                                        self.Vendor(selectedData.BPCode);
                                        self.VendorName(selectedData.BPName);

                                        var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                        line.Vendor(selectedData.BPCode);
                                        line.VendorName(selectedData.BPName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            self.Vendor(null);
                                            self.VendorName(null);

                                            var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                            line.Vendor(null);
                                            line.VendorName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeVendorNameEvent = function (obj, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    self.Vendor(null);
                                    self.VendorName(null);

                                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                    line.Vendor(null);
                                    line.VendorName(null);
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "BPType", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" },
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "isSupplier", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                        self.Vendor(selectedData.BPCode);
                                        self.VendorName(selectedData.BPName);

                                        var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                        line.Vendor(selectedData.BPCode);
                                        line.VendorName(selectedData.BPName);
                                    } else {
                                        self.selectVendorNameEvent(obj, conditions);
                                    }
                                } else {
                                    self.Vendor(null);
                                    self.VendorName(null);

                                    var line = self.FI_JournalEntry_LineGridView.selectedRow;
                                    line.Vendor(null);
                                    line.VendorName(null);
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
        return FI_JournalEntryViewModel;
    });