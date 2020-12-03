require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        JESettingModel: "Views/Models/JESettingModel",
        JESettingCashFlowViewModel: "Views/JESetting/JESettingCashFlowViewModel"
    }
});
define(['Enumerator', 'JESettingModel', 'JESettingCashFlowViewModel'],
    function (Enumerator, JESettingModel, JESettingCashFlowViewModel) {
        var JESettingViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "JESettingInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new JESettingModel();
            //收款核销
            self.JESetting = new myModel.JESetting({});

            self.JESettingList = ko.observableArray();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //列表
            self.JESettingLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.JESetting, "", self.JESetting);
                                    if (options.baseObject !== null) {
                                        self.JESetting.InvCompanyId(options.baseObject.ACCode());
                                        self.JESetting.InvCompanyName(options.baseObject.ACName());
                                    }
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "JECode", Operation: "EQUAL", ConditionValue: options.baseObject.JECode(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/JESetting/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.JESetting, response.data[0], self.JESetting);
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
                        self.JESettingLineGridView.initializer({
                            objectName: "JESettingLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.JESettingLine,
                            models: self.JESetting.JESettingLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.JESettingLineGridView.loading();
                            if (flagData() === true && State === false) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });

                        
                    }

                    //TODO
                    //监控子表集合
                    {
                        //判断
                        ko.computed(function () {
                            self.JESetting.JESettingLines().forEach(function (line) {
                                console.log(" line computed JESettingLines");
                                if (line.UIStatus() !== "Delete") {
                                    line.JEType.subscribe(function (newValue) {
                                        self.watch(line);
                                    }, self.JEType);
                                    line.Percentage.subscribe(function (newValue) {
                                        self.watch(line);
                                    }, self.Percentage);
                                    line.ReimbursementTypeCode.subscribe(function (newValue) {
                                        self.watch(line);
                                    }, self.ReimbursementTypeCode);
                                }
                            });
                        });
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };
            //判断同费用名称是否有不同记账类型；判断同费用名称按比例是否超过一百
            self.watch = function(line){
                if (line.JEType() === "Proportion") {
                    //当前费用名称 不能有其他类型
                    for (var i = 0; i < self.JESetting.JESettingLines().length; i++) {
                        var item = self.JESetting.JESettingLines()[i];
                        if (item.ReimbursementTypeCode() === line.ReimbursementTypeCode()
                            && item.JEType() !== "Proportion"
                        ) {
                            app.message("此费用名称已存在销售或管理，不能设置按比例，行号:" + (i + 1));
                            return;
                        }
                    }
                    //比例总和不得超过100
                    //当前费用名称 不能有其他类型
                    var PTotal = 0;
                    for (var i = 0; i < self.JESetting.JESettingLines().length; i++) {
                        var item = self.JESetting.JESettingLines()[i];
                        if (item.ReimbursementTypeCode() === line.ReimbursementTypeCode()
                            && item.JEType() === "Proportion"
                        ) {
                            PTotal = Number(PTotal) + Number(item.Percentage());
                            if (PTotal > 100) {
                                app.message("比例总和超过一百");
                                return;
                            }
                        }
                    }
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.JESettingClose(args);
                        }
                    });
                }
                else {
                    app.JESettingClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.JESetting, "", self.JESetting);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.JESetting.UIStatus("Delete");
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
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.JESetting.JESettingLines().push(line);
                        });
                        if (Common.Utilities.isEmpty(self.JESetting.JECode())) {
                            app.message("请输入编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.JESetting.JEName())) {
                            app.message("请输入名称");
                            return false;
                        }
                        //self.JESettingLineList = ko.observableArray();
                        //筛选所有“按比例”的行
                        //for (var i in self.JESetting.JESettingLines()) {
                        //    var obj = self.JESetting.JESettingLines()[i];
                        //    if (obj.JEType() === 'Proportion') {
                        //        self.JESettingLineList.push(self.JESetting.JESettingLines()[i]);
                        //    }
                        //}
                        //循环然后对比有没有重复
                        //for (var y in self.JESettingLineList()) {
                        //    var line = self.JESettingLineList()[y];
                        //    for (var x in self.JESettingLineList()) {
                        //        var item = self.JESettingLineList()[x];
                        //        if (line.ReimbursementTypeName() === item.ReimbursementTypeName() && line.LineNum() !== item.LineNum()) {
                        //            app.message("请注意：同一个费用名称重复添加，重复列," + line.LineNum() + "和" + item.LineNum());
                        //            return false;
                        //        }
                        //    }
                        //}
                        Common.Utilities.ajax("api/JESetting/Save", ko.toJSON(self.JESetting),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    DeleteDataList = [];
                                    Common.Utilities.InitNewObject(myModel.JESetting, response.data, self.JESetting);

                                    if (options.callback) {
                                        options.callback();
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

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.JESettingLineGridView.addRow({
                                JECode: self.JESetting.JECode(),
                                LineNum: Common.Utilities.GetNextLineNum(self.JESetting.JESettingLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.JESetting.JESettingLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.JESettingLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.JESetting.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.JESettingLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //打开现金流模块
                self.showCashFlowEvent = function (line) {
                    try {
                        if (self.isSave() === true) {
                            app.message("请保存凭证配置，再操作现金流");
                            return;
                        }

                        app.loading(true);
                        var args = {
                            app: app,
                            modelForm: true,
                            Method: "Search",
                            BusinessObjectName: "JESettingCashFlow",
                            BusinessObjectType: JESettingCashFlowViewModel,
                            html: "Views/JESetting/JESettingCashFlow.html",
                            Models: null,
                            baseObject: line
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //漏斗事件
            {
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

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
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
                                    obj.CostTypeType(selectedData.Type);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.CostTypeType(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCostTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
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
                                    obj.CostTypeType(response.data[0].Type);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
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

                /////////////报销类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedReimbursementTypeNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                        { name: "ReimbursementTypeCode", description: "代码", width: 70 },
                                        { name: "ReimbursementTypeName", description: "名称", width: 140 }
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
                            if (Common.Utilities.isEmpty(value)) {
                                line.ReimbursementTypeCode(null);
                                line.ReimbursementTypeName(null);
                                return;
                            }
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
                                    self.selectedReimbursementTypeNameEvent(line, conditions);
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
                /////////////科目///////////////////////////////////////////////////////
                {
                    //科目
                    self.selectActCodeEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.JESetting.InvCompanyId(), Relationship: "AND", },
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
                                    myself.Name = ko.observable(entity.FullName);
                                    myself.ActProj = ko.observable(entity.ActProj);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.AcctCode(selectedData.Code);
                                    line.AcctName(selectedData.Name);
                                    line.isCashFlow(selectedData.ActProj);
                                    //if (line.isCashFlow() === 'Yes') {
                                    //    self.showCashFlowEvent(line);
                                    //}

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.AcctCode(null);
                                        line.AcctName(null);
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
                                line.AcctCode(null);
                                line.AcctName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.JESetting.InvCompanyId(), Relationship: "AND", },
                                { FieldName: "Code", Operation: "EQUAL", ConditionValue: value, Relationship: "OR", BracketOpenNum: 1 },
                                { FieldName: "Name", Operation: "EQUAL", ConditionValue: value, Relationship: "AND", BracketCloseNum: 1 }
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
                                    line.AcctCode(response.data[0].Code);
                                    line.AcctName(response.data[0].FullName);
                                } else {
                                    self.selectActCodeEvent(line, conditions);
                                }
                            } else {
                                line.AcctCode(null);
                                line.AcctName(null);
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
        return JESettingViewModel;
    });