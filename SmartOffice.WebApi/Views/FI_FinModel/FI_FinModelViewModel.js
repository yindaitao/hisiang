require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_FinModelModel: "Views/Models/FI_FinModelModel",

    },
});
define(['Enumerator', 'FI_FinModelModel', 'ContractViewModel'],
    function (Enumerator, FI_FinModelModel, ContractViewModel) {
        var FI_FinModelViewModel = function (app, options) {
            var self = this;
            console.log(1)
            //对象名称
            self.myName = "FI_FinModelInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new FI_FinModelModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(true);

            //财务类型
            self.FI_FinModel = new myModel.FI_FinModel({});

            //列表
            self.FI_FinModel_PostingGridView = new MagicBox.GridView();


            //合同列表绑定ko
            self.ContractList = ko.observableArray([]);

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
                                    CreateNewObject(myModel.FI_FinModel, "", self.FI_FinModel);

                                    flagData(true);
                                }
                                break;
                            case "Copy"://复制来的
                                {
                                    Common.Utilities.InitNewObject(myModel.FI_FinModel, ko.toJS(options.baseObject), self.FI_FinModel);
                                    self.FI_FinModel.CompanyId(app.user.company());
                                    self.FI_FinModel.UIStatus("New");
                                    for (var i = 0; i < self.FI_FinModel.FI_FinModel_Postings().length; i++) {
                                        self.FI_FinModel.FI_FinModel_Postings()[i].UIStatus("New");
                                    }
                                    self.getNewCodeEvent();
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
                                            ],
                                            ChildCriterias: [{
                                                Sorts: [//子表排序
                                                    {
                                                        FieldName: "VisOrder", type: "Ascending"
                                                    }
                                                ],
                                                BusinessObjectSearchType: "Filter",
                                                BusinessObjectTypeName: "V_FI_FinModel_Posting",
                                                Conditions: [

                                                ],
                                            }]

                                        }
                                    };
                                    Common.Utilities.ajax("api/V_FI_FinModel/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.FI_FinModel, response.data[0], self.FI_FinModel);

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
                        self.FI_FinModel_PostingGridView.initializer({
                            objectName: "FI_FinModel_PostingGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.FI_FinModel_Posting,
                            models: self.FI_FinModel.FI_FinModel_Postings,
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.FI_FinModel_PostingGridView.loading();
                            if (flagData() === true && State === false) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }
                    //监听
                    //行数据计算
                    //ko.computed(function () {
                    //    self.FI_FinModel.FI_FinModel_Postings().forEach(function (line) {
                    //        if (line.UIStatus() !== "Delete") {

                    //            //金额
                    //            line.AmountView.subscribe(function (newValue) {

                    //                if (isCalculateRunning) {
                    //                    isCalculateRunning = false;
                    //                    if (isNaN(newValue)) {
                    //                        newValue = 0;
                    //                    }
                    //                    line.Amount = line.AmountView
                    //                    console.log("line AmountView");

                    //                    isCalculateRunning = true;
                    //                }

                    //            }, line.AmountView);
                    //        }
                    //    });
                    //});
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
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.FI_FinModelClose(args);
                        }
                    });
                }
                else {
                    app.FI_FinModelClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.JeExtType("GeneralJE");
                bindUIModel.JeType("JZPZ");
                bindUIModel.JeTypeName("记账凭证");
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
                                self.FI_FinModel.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.FI_FinModel.TempName())) {
                            app.message("请输入模板名称");
                            return false;
                        }
                        var line = self.FI_FinModel.FI_FinModel_Postings();
                        for (var i = 0; i < line.length; i++) {
                            if (line[i].ActCodeForm() === 'KM_CXKM()' && Common.Utilities.isEmpty(self.FI_FinModel.ActCode()) && self.FI_FinModel.BaseType() === 'Borrow') {
                                app.message("如果有往来科目，必须选择表头的科目");
                                return false;
                            }
                            //如果科目代码不是函数公式f(x),验证金额公式必填
                            if (line[i].ActCode() != 'f(x)' && Common.Utilities.isEmpty(line[i].AmountView())) {
                                app.message("第" + line[i].VisibleOrder()+"金额不允许为空，请先选择金额公式！");
                                return false;
                            }
                        }
                        //报销单必须先择应付科目
                        if (self.FI_FinModel.BaseType() === 'Reimbursement' || self.FI_FinModel.BaseType() === 'BusinessTravel') {
                            var YFFlag = false;
                            for (var i = 0; i < line.length; i++) {
                                if (line[i].ActCodeForm() === 'KM_YFKM()') {
                                    YFFlag = true;
                                }
                            }
                            if (!YFFlag) {
                                app.message("报销单科目公式必须有【应付科目KM_YFKM()】");
                                return;
                            }
                        }
                        
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.FI_FinModel.FI_FinModel_Postings().push(line);
                        });
                        
                        
                        

                        Common.Utilities.ajax("api/FI_FinModel/Save", ko.toJSON(self.FI_FinModel),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    DeleteDataList = [];
                                    Common.Utilities.InitNewObject(myModel.FI_FinModel, response.data, self.FI_FinModel);
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.FI_FinModel(response.data));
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.FI_FinModel, "", self.FI_FinModel);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开订单详情模块
                self.copyEvent = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Copy",
                            BusinessObjectName: "FI_FinModel",
                            BusinessObjectType: FI_FinModelViewModel,
                            html: "Views/FI_FinModel/FI_FinModel.html",
                            Models: options.Models,
                            baseObject: self.FI_FinModel,
                            callback: function () {
                                options.callback();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.FI_FinModel_PostingGridView.addRow({
                                DocEntry: self.FI_FinModel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };
                    //插入行
                    self.insertLineEvent = function () {
                        try {
                            var line = self.FI_FinModel_PostingGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            var rowIndex = self.FI_FinModel_PostingGridView.selectedRowIndex;
                            for (var i = rowIndex + 1; i < parameters.models.length; i++) {
                                newLines.push(ko.toJS(parameters.models[i]));
                                parameters.models[i].UIStatus("Delete");
                            }
                            newData.LineNum = Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList));//新行号
                            parameters.models.splice(rowIndex, 0, newRow);

                            //var rowIndex = self.FI_FinModel_PostingGridView.selectedRowIndex;
                            ////先把以下的行都删了在插入一遍
                            //var oldLines = [];
                            //    //新添加的行可以直接删除，不需要传到后台
                            //var lineLength = self.FI_FinModel.FI_FinModel_Postings().length;
                            //var i = self.FI_FinModel_PostingGridView.selectedRowIndex;
                            //while (true) {
                            //    //没有行了 跳出
                            //    if (Common.Utilities.isEmpty(self.FI_FinModel.FI_FinModel_Postings()[i])) {
                            //        break;
                            //    }
                            //    //存一下原有的行
                            //    oldLines.push(ko.toJS(self.FI_FinModel.FI_FinModel_Postings()[i]));
                            //    if (self.FI_FinModel.FI_FinModel_Postings()[i].UIStatus() !== "New") {
                            //        self.FI_FinModel.FI_FinModel_Postings()[i].UIStatus("Delete");
                            //        DeleteDataList.push(self.FI_FinModel.FI_FinModel_Postings()[i]);
                            //        self.FI_FinModel.UIStatus("Modify");
                            //    }
                            //    self.isSave(true);
                            //    self.FI_FinModel_PostingGridView.deleteRow();
                            //}



                            self.FI_FinModel_PostingGridView.insertRow({
                                DocEntry: self.FI_FinModel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                                UIStatus: "New"
                            }, rowIndex);

                            //for (var ol in oldLines) {
                            //    ol.LineNum = Common.Utilities.GetNextLineNum(self.FI_FinModel.FI_FinModel_Postings().concat(DeleteDataList)),
                            //    self.FI_FinModel_PostingGridView.addRow(ol);
                            //}
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.FI_FinModel_PostingGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.FI_FinModel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.FI_FinModel_PostingGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //获取一个新编码
                self.getNewCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/FI_FinModel/GetMaxDocEntry", null);
                        self.FI_FinModel.DocEntry(newCcde);
                        self.FI_FinModel.DocNum(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }
            //键盘输入

            {

            }
            //焦点事件
            {
                //科目公式按钮是否可用
                self.ActFromEdit = ko.observable(false);
                self.AmountFromEdit = ko.observable(false);
                self.PrjFromEdit = ko.observable(false);
                self.CustomFromEdit = ko.observable(false);
                self.VendorFromEdit = ko.observable(false);
                self.OldValue = ko.observable();//金额是否变化
                self.NewValue = ko.observable();

                self.FromFocus = function (objName, line) {
                    try {
                        self.ActFromEdit(false);
                        self.AmountFromEdit(false);
                        self.PrjFromEdit(false);
                        self.CustomFromEdit(false);
                        self.VendorFromEdit(false);
                        self[objName](true);
                        if (objName === 'AmountFromEdit') {//手动输入金额时看看值是否变化
                            self.OldValue(line.AmountView());
                        }
                        console.log(self.CustomFromEdit())
                    } catch (e) {
                        app.message(e);
                    }
                }
                self.FromFocusOut = function (objName) {
                    try {
                        self.ActFromEdit(false);
                        self.AmountFromEdit(false);
                        self.PrjFromEdit(false);
                        self.CustomFromEdit(false);
                        self.VendorFromEdit(false);

                    } catch (e) {
                        app.message(e);
                    }
                }
                //金额
                self.AmountViewBlur = function (data, e) {

                    if (data.AmountView() !== self.OldValue()) {//值有变化时
                        data.AmountForm(data.AmountView());
                        data.Amount('f(x)');
                    }
                    if (Common.Utilities.isEmpty(data.AmountView())) {
                        data.AmountForm("");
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
                            if (Common.Utilities.isEmpty(self.FI_FinModel.BaseType())) {
                                app.message('请先选择原单据类型');
                                return;
                            }
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BusinessObject", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "AND" },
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

                /////////////财务类型///////////////////////////////////////////////////////
                {
                    //单据日期字段
                    self.selectJeTypeEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/FI_JeType/GetRecords",
                                isSingle: true,
                                title: "凭证类型",
                                searchField: "字段名称",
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
                                    obj.JeType(selectedData.Code);
                                    obj.JeTypeName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PostingBy(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeJeTypeEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.JeType(null);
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
                            var response = Common.Utilities.ajaxAsync("api/FI_JeType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.JeType(response.data[0].Code);
                                    obj.JeTypeName(response.data[0].Name);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.JeType(null);
                                obj.JeTypeName(null);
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
                /////////////摘要///////////////////////////////////////////////////////
                {
                    //摘要
                    self.selectAbstractEvent = function (obj, conditions) {
                        try {
                            if (Common.Utilities.isEmpty(self.FI_FinModel.BaseType())) {
                                app.message('请先选择原单据类型');
                                return;
                            }
                            var conds = [
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Pb', Relationship: "AND" },
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/FI_PostingFD/GetRecords",
                                isSingle: false,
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
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {

                                        obj.AbstractView((Common.Utilities.isEmpty(obj.AbstractForm()) ? '' : obj.AbstractForm() + ',') + selectedData.FxCode);
                                        obj.AbstractForm((Common.Utilities.isEmpty(obj.AbstractForm()) ? '' : obj.AbstractForm() + ',') + selectedData.FxCode);
                                        obj.Abstract('f(x)');
                                    });
                                    
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.AbstractView(null);
                                        obj.AbstractForm(null);
                                        obj.Abstract(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeAbstractEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.AbstractView(null);
                                obj.AbstractForm(null);
                                obj.Abstract(null);
                                return;
                            }
                            obj.AbstractView(value);
                            obj.AbstractForm(value);
                            obj.Abstract('f(x)');
                        }
                        catch (e) {
                            app.message(e);
                        }
                    }
                }
                /////////////附件数///////////////////////////////////////////////////////
                {
                    //附件数
                    self.selectJeBillsEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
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
                                    obj.JeBillsView(selectedData.FxCode);
                                    obj.JeBillsForm(selectedData.FxCode);
                                    obj.JeBills('f(x)');
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.JeBillsView(null);
                                        obj.JeBillsForm(null);
                                        obj.JeBills(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeJeBillsEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.JeBillsView(null);
                                obj.JeBillsForm(null);
                                obj.JeBills(null);
                                return;
                            }
                            obj.JeBillsView(value);
                            obj.JeBillsForm(null);
                            obj.JeBills(value);
                        }
                        catch (e) {
                            app.message(e);
                        }
                    }
                }

                /////////////科目///////////////////////////////////////////////////////
                {
                    //科目
                    self.selectActCodeEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.FI_FinModel.InvCompanyId(), Relationship: "OR", BracketOpenNum: 1 },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketCloseNum: 1 },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/V_FI_Acco/GetRecords",
                                isSingle: true,
                                title: "科目",
                                searchField: "名称",
                                primaryKey: "Name",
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
                                    myself.ActFullName = ko.observable(entity.FullName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.ActCode(selectedData.Code);
                                    obj.ActName(selectedData.Name);
                                    obj.ActFullName(selectedData.ActFullName);
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    obj.ActCode(null);
                                    //    obj.ActName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeActCodeEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ActCode(null);
                                obj.ActName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.FI_FinModel.InvCompanyId(), Relationship: "OR", BracketOpenNum: 1 },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketCloseNum: 1 },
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
                                    obj.ActCode(response.data[0].Code);
                                    obj.ActName(response.data[0].Name);
                                    obj.ActFullName(response.data[0].ActFullName);
                                } else {
                                    self.selectActCodeEvent(obj, conditions);
                                }
                            } else {
                                obj.ActCode(null);
                                obj.ActName(null);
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
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                    Conditions: conditions,
                                },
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






                /////////////////行/////////////////
                {

                    /////////////行 摘要///////////////////////////////////////////////////////
                    {
                        //摘要
                        self.selectLineAbstractEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Pb', Relationship: "AND" },
                                    { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" }
                                    //{ FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Pb', Relationship: "OR", BracketOpenNum: 1 },
                                    //{ FieldName: "FxType", Operation: "EQUAL", ConditionValue: self.BaseType(), Relationship: "AND", BracketCloseNum: 1 },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: false,
                                    title: "过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 110 },
                                            { name: "FxName", description: "函数名称", width: 110 },
                                            { name: "FxDesc", description: "逻辑说明", width: 350 },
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
                                    selectedCallBack: function (selectedDatas) {
                                        selectedDatas.forEach(function (selectedData) {
                                            line.AbstractView((Common.Utilities.isEmpty(line.AbstractForm()) ? '' : line.AbstractForm() + ',') + selectedData.FxCode);
                                            line.AbstractForm((Common.Utilities.isEmpty(line.AbstractForm()) ? '' : line.AbstractForm() + ',') + selectedData.FxCode);//用于后台函数调用
                                            line.LineRef1((Common.Utilities.isEmpty(line.LineRef1()) ? '' : line.LineRef1() + ',') + selectedData.FxName);//用于前台展示
                                            line.Abstract('f(x)');
                                        });
                                    },
                                    noSelectedValueCallBack: function () {
                                        //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        //    line.AbstractView(null);
                                        //    line.AbstractForm(null);
                                        //    olinebj.Abstract(null);
                                        //}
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
                                line.AbstractForm(value);
                                line.Abstract('f(x)');
                            }
                            catch (e) {
                                app.message(e);
                            }
                        }
                    }
                    /////////////行 科目///////////////////////////////////////////////////////
                    {
                        //科目
                        self.selectLineActEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.FI_FinModel.InvCompanyId(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: 0, Relationship: "AND", BracketCloseNum: 1 },

                                ];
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
                                        myself.ActFullName = ko.observable(entity.FullName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.ActCode(selectedData.Code);
                                        line.ActName(selectedData.Name);
                                        line.ActFullName(selectedData.ActFullName);
                                        line.ActView(selectedData.ActFullName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.ActCode(null);
                                            line.ActName(null);
                                            line.ActView(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //值改变时触发
                        self.changeLineActEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.ActCode(null);
                                    line.ActName(null);
                                    line.ActView(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.FI_FinModel.InvCompanyId(), Relationship: "AND" },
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
                                        line.ActCode(response.data[0].Code);
                                        line.ActName(response.data[0].Name);
                                        line.ActFullName(response.data[0].ActFullName);
                                        line.ActView(response.data[0].ActFullName);
                                    } else {
                                        self.selectLineActEvent(line, conditions);
                                    }
                                } else {
                                    line.ActCode(null);
                                    line.ActName(null);
                                    line.ActFullName(null);
                                    line.ActView(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }

                        //科目公式
                        self.selectActFromEvent = function () {
                            try {
                                var line = self.FI_FinModel_PostingGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message('请选择行！');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Ac', Relationship: "AND" },//科目
                                ];
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: true,
                                    title: "过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 110 },
                                            { name: "FxName", description: "函数名称", width: 110 },
                                            { name: "FxDesc", description: "逻辑说明", width: 350 },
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
                                        line.ActView(selectedData.FxCode);
                                        line.ActCodeForm(selectedData.FxCode);
                                        line.ActCode('f(x)');
                                    },
                                    noSelectedValueCallBack: function () {
                                        line.ActView(null);
                                        line.ActCodeForm(null);
                                        line.ActCode(null);
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //结算方式
                        self.selectLineSettTypeEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.FI_FinModel.InvCompanyId(), Relationship: "AND"},

                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/AccountingCompany/GetPaymentList",
                                    isSingle: true,
                                    title: "科目",
                                    searchField: "代码",
                                    primaryKey: "Code",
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
                                        line.SettType(selectedData.PaymentTypeCode);
                                        line.SettTypeName(selectedData.PaymentTypeName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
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
                        self.changeLineSettTypeEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.SettType(null);
                                    line.SettTypeName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "ACCode", Operation: "EQUAL", ConditionValue: self.FI_FinModel.InvCompanyId(), Relationship: "AND" },

                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetPaymentList", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.SettType(response.data[0].PaymentTypeCode);
                                        line.SettTypeName(response.data[0].PaymentTypeName);
                                    } else {
                                        self.selectLineSettTypeEvent(line, conditions);
                                    }
                                } else {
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
                        }

                    }
                    /////////////行 金额///////////////////////////////////////////////////////
                    {

                        //金额公式
                        self.selectAmountFromEvent = function () {
                            try {
                                var line = self.FI_FinModel_PostingGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message('请选择行！');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Am', Relationship: "AND" },//金额

                                ];
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: true,
                                    title: "金额过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 110 },
                                            { name: "FxName", description: "函数名称", width: 110 },
                                            { name: "FxDesc", description: "逻辑说明", width: 350 },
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
                                        line.AmountView(selectedData.FxCode);
                                        line.AmountForm(selectedData.FxCode);
                                        line.Amount('f(x)');
                                    },
                                    noSelectedValueCallBack: function () {
                                        //line.AmountView(null);
                                        //line.AmountForm(null);
                                        //line.Amount(null);
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }
                    ///////////行 辅助项 ///////////////////
                    {
                        self.selectPrjFromEvent = function () {
                            try {
                                var line = self.FI_FinModel_PostingGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message('请选择行！');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Pj', Relationship: "AND" },//辅助项
                                ];
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: true,
                                    title: "辅助项过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 110 },
                                            { name: "FxName", description: "函数名称", width: 110 },
                                            { name: "FxDesc", description: "逻辑说明", width: 350 },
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
                                        line.PrjView(selectedData.FxCode);
                                        line.PrjCodeFrom(selectedData.FxCode);
                                        line.PrjCode('f(x)');
                                    },
                                    noSelectedValueCallBack: function () {
                                        line.PrjView(null);
                                        line.PrjCodeFrom(null);
                                        line.PrjCode(null);
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }
                    /////////////行 客户/////////////////////////////////////////////////////////
                    {
                        //客户
                        self.selectCustomEvent = function (line, conditions) {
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
                                    title: "客户",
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
                                        line.Custom(selectedData.BPCode);
                                        line.CustomName(selectedData.BPName);
                                        line.CustomView(selectedData.BPName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.Custom(null);
                                            line.CustomName(null);
                                            line.CustomView(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeCustomEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.Custom(null);
                                    line.CustomName(null);
                                    line.CustomView(null);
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
                                        line.Custom(response.data[0].BPCode);
                                        line.CustomName(response.data[0].BPName);
                                        line.CustomView(response.data[0].BPName);

                                    } else {
                                        self.selectCustomEvent(line, conditions);
                                    }
                                } else {
                                    line.Custom(null);
                                    line.CustomName(null);
                                    line.CustomView(null);
                                    line.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }

                        //客户公式
                        self.selectCustomFromEvent = function () {
                            try {
                                var line = self.FI_FinModel_PostingGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message('请选择行！');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Ct', Relationship: "AND" },//客户
                                ];
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: true,
                                    title: "客户过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 110 },
                                            { name: "FxName", description: "函数名称", width: 110 },
                                            { name: "FxDesc", description: "逻辑说明", width: 350 },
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
                                        line.CustomView(selectedData.FxCode);
                                        line.CustomFrom(selectedData.FxCode);
                                        line.Custom('f(x)');
                                    },
                                    noSelectedValueCallBack: function () {
                                        line.CustomView(null);
                                        line.CustomFrom(null);
                                        line.Custom(null);
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }

                    /////////////行 供应商/////////////////////////////////////////////////////////
                    {
                        //供应商
                        self.selectVendorEvent = function (line, conditions) {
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
                                    title: "客户",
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
                                        line.Vendor(selectedData.BPCode);
                                        line.VendorName(selectedData.BPName);
                                        line.VendorView(selectedData.BPName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.Vendor(null);
                                            line.VendorName(null);
                                            line.VendorView(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeVendorEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.Vendor(null);
                                    line.VendorName(null);
                                    line.VendorView(null);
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
                                        line.Vendor(response.data[0].BPCode);
                                        line.VendorName(response.data[0].BPName);
                                        line.VendorView(response.data[0].BPName);
                                    } else {
                                        self.selectVendorEvent(line, conditions);
                                    }
                                } else {
                                    line.Vendor(null);
                                    line.VendorName(null);
                                    line.VendorView(null);
                                    line.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }

                        //供应商公式
                        self.selectVendorFromEvent = function () {
                            try {
                                var line = self.FI_FinModel_PostingGridView.selectedRow;
                                if (Common.Utilities.isEmpty(line)) {
                                    app.message('请选择行！');
                                    return;
                                }
                                var conds = [
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: self.FI_FinModel.BaseType(), Relationship: "OR", BracketOpenNum: 1 },
                                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AllObject', Relationship: "AND", BracketCloseNum: 1 },
                                    { FieldName: "FxType", Operation: "EQUAL", ConditionValue: 'Vd', Relationship: "AND" },//供应商
                                ];
                                var args = {
                                    url: "api/FI_PostingFD/GetRecords",
                                    isSingle: true,
                                    title: "供应商过账函数",
                                    searchField: "函数名称",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "FxCode", description: "函数标识", width: 110 },
                                            { name: "FxName", description: "函数名称", width: 110 },
                                            { name: "FxDesc", description: "逻辑说明", width: 350 },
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
                                        line.VendorView(selectedData.FxCode);
                                        line.VendorFrom(selectedData.FxCode);
                                        line.Vendor('f(x)');
                                    },
                                    noSelectedValueCallBack: function () {
                                        line.VendorView(null);
                                        line.VendorFrom(null);
                                        line.Vendor(null);
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }
                }
            }

        };
        return FI_FinModelViewModel;
    });