require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DepleteModel: "Views/Models/DepleteModel",
        DepleteDetailsModel: "Views/Models/DepleteDetailsModel",
    },
});
define(['Enumerator', 'DepleteModel', 'DepleteDetailsModel'],
    function (Enumerator, DepleteModel, DepleteDetailsModel) {
        var DepleteViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "DepleteInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new DepleteModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Deplete = new myModel.Deplete({});

            //列表
            self.DepleteOriginatorsGridView = new MagicBox.GridView();



            //业务Model
            var myDetailModel = new DepleteDetailsModel();

            //消耗明细
            self.DepleteDetailsList = ko.observableArray();

            //消耗明细
            self.DepleteDetailsGridView = new MagicBox.GridView();


            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.DepleteOriginatorsGridView.initializer({
                        objectName: "DepleteOriginatorsGridView",
                        tableId: self.modelId + "-gridview",
                        model: myModel.DepleteOriginator,
                        models: self.Deplete.DepleteOriginators,
                        isNavigator: false
                    });
                    //gridView 初始化
                    self.DepleteDetailsGridView.initializer({
                        objectName: "DepleteDetailsGridView",
                        tableId: self.modelId + "-details-gridview",
                        model: myDetailModel.DepleteDetails,
                        models: self.DepleteDetailsList,
                        isNavigator: false
                    });

                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {

                                    CreateNewObject(myModel.Deplete, "", self.Deplete);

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
                                    Common.Utilities.ajax("api/Deplete/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Deplete, response.data[0], self.Deplete);

                                            //加载消耗明细
                                            self.DepleteDetailsGridView.dataLoading({
                                                url: "api/DepleteDetails/GetRecords",
                                                model: myDetailModel.DepleteDetails,
                                                models: self.DepleteDetailsList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                                        { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                        { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                                        { FieldName: "BaseEntry", Operation: "EQUAL", ConditionValue: self.Deplete.DocEntry(), Relationship: "AND" },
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

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.DepleteOriginatorsGridView.loading();
                        var State1 = self.DepleteDetailsGridView.loading();
                        if (flagData() === true && State === false && State1 === false) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    //单据状态
                    ko.computed(function () {
                        if (self.Deplete.UIStatus() === "New") {
                            self.OrderDisable(false);
                        } else {
                            self.OrderDisable(true);
                        }
                    });

                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.DepleteClose(args);
                        }
                    });
                }
                else {
                    app.DepleteClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Deplete"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.AdvanceType('Amount');
                bindUIModel.UsedLimit('Public');
                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
            };

            //事件处理
            {


                //打开订单详情模块
                self.showDetail = function (value) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "DepleteDetails",
                            BusinessObjectType: require('DepleteDetailsViewModel'),
                            html: "Views/DepleteDetails/DepleteDetails.html",
                            Models: self.DepleteDetailsList,
                            baseObject: value,
                            callback: function () {
                                self.DepleteDetailsListGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Deplete.Canceled("Yes");
                                self.Deplete.UIStatus("Modify");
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
                        if (self.Deplete.AdvanceType() === "Amount") {
                            if (Common.Utilities.isEmpty(self.Deplete.Amount())) {
                                app.message("请输入金额");
                                return false;
                            }
                        } else {
                            if (Common.Utilities.isEmpty(self.Deplete.Quantity())) {
                                app.message("请输入数量");
                                return false;
                            }
                        }
                        if (Common.Utilities.isEmpty(self.Deplete.CostTypeName())) {
                            app.message("请输选择费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Deplete.DocDate())) {
                            app.message("请输选择单据日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Deplete.InvCompanyName())) {
                            app.message("请输选择所属公司");
                            return false;
                        }
                        //if (Common.Utilities.isEmpty(self.Deplete.InvOrganizationName())) {
                        //    app.message("请输选择所属部门");
                        //    return false;
                        //}

                        Common.Utilities.ajax("api/Deplete/Save", ko.toJSON(self.Deplete),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Deplete, response.data, self.Deplete);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.Deplete, response.data, options.baseObject);
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {

                                        options.Models.splice(0, 0, new myModel.Deplete(response.data));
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
                        CreateNewObject(myModel.Deplete, "", self.Deplete);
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
                            objectType: self.Deplete.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Deplete.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.DepleteOriginatorsGridView.addRow({
                                DocEntry: self.Deplete.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Deplete.DepleteOriginators().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Deplete.DepleteOriginators().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.DepleteOriginatorsGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Deplete.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.DepleteOriginatorsGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //分摊明细选择组织机构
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
                                    ],
                                },
                            };

                            Common.Utilities.ajax("api/Organization/GetOrganizationTree", JSON.stringify(criteria), function (result) {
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

                                            Common.Utilities.ajax("api/User/GetUserListForOrganization", JSON.stringify(line.code()),
                                                function (res) {
                                                    if (res.RecordCount > 0) {

                                                        //自动添加行
                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                            self.DepleteOriginatorsGridView.addRow({
                                                                DocEntry: self.Deplete.DocEntry(),
                                                                LineNum: Common.Utilities.GetNextLineNum(self.Deplete.DepleteOriginators().concat(DeleteDataList)),
                                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Deplete.DepleteOriginators().concat(DeleteDataList)),
                                                                InvCompanyId: item.CompanyId,
                                                                InvCompanyName: item.CompanyName,
                                                                InvOrganizationCode: item.OrganizationCode,
                                                                InvOrganizationName: item.OrganizationName,
                                                                UserId: item.UserId,
                                                                UserName: item.UserName,
                                                                UIStatus: "New"
                                                            });
                                                        });
                                                    }

                                                },
                                                function (err) {
                                                    app.message(err);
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

                            }, function (error) {
                                app.message(error);
                            });

                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //excel导入功能
                    self.excelImportToGridViewEvent = function (files, gridViewId) {
                        try {
                            var file = files[0];
                            var reader = new FileReader();

                            reader.onload = function (e) {
                                try {
                                    var data = e.target.result;

                                    var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                        type: 'base64'
                                    });
                                    app.loading(true);
                                    //wb.SheetNames[0]是获取Sheets中第一个Sheet的名字
                                    //wb.Sheets[Sheet名]获取第一个Sheet的数据
                                    self.cn = 0;
                                    var dataList = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
                                    var recordCount = dataList.length;
                                    for (var i = 0; i < recordCount; i++) {
                                        var line = dataList[i];
                                        if (Common.Utilities.isEmpty(line["姓名"])) {
                                            app.message("EXCEL表中不存在【姓名】数据列，请检查");
                                            return;
                                        }

                                        var newLine = self.DepleteOriginatorsGridView.addRow({
                                            DocEntry: self.Deplete.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Deplete.DepleteOriginators().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Deplete.DepleteOriginators().concat(DeleteDataList)),
                                            UIStatus: "New"
                                        });

                                        var InvCompanyName = line["公司"];
                                        var InvOrganizationName = line["部门"];
                                        var UserName = line["姓名"];

                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ];
                                        if (Common.Utilities.isEmpty(InvCompanyName) === false) {
                                            conditions.push({ FieldName: "CompanyName", Operation: "CONTAIN", ConditionValue: InvCompanyName, Relationship: "AND" });
                                        }
                                        if (Common.Utilities.isEmpty(InvOrganizationName) === false) {
                                            conditions.push({ FieldName: "OrganizationName", Operation: "CONTAIN", ConditionValue: InvOrganizationName, Relationship: "AND" });
                                        }
                                        if (Common.Utilities.isEmpty(UserName) === false) {
                                            conditions.push({ FieldName: "UserName", Operation: "CONTAIN", ConditionValue: UserName, Relationship: "AND" });
                                        }
                                        //获取分支机构
                                        var criteria = {
                                            type: "Search",
                                            Parameter: {
                                                LoadChildren: "NoLoad",
                                                Conditions: conditions
                                            }
                                        };
                                        var requestData = {
                                            newLine: newLine,
                                            RecordCount: recordCount
                                        };
                                        Common.Utilities.ajaxWithData("api/User/GetUsers", criteria, requestData, function (response, requestData) {
                                            if (response.RecordCount >= 1) {
                                                requestData.newLine.InvCompanyId(response.data[0].CompanyId);
                                                requestData.newLine.InvCompanyName(response.data[0].CompanyName);
                                                requestData.newLine.InvOrganizationCode(response.data[0].OrganizationCode);
                                                requestData.newLine.InvOrganizationName(response.data[0].OrganizationName);
                                                requestData.newLine.UserId(response.data[0].UserId);
                                                requestData.newLine.UserName(response.data[0].UserName);
                                                self.cn++;
                                                if (requestData.RecordCount === self.cn) {
                                                    app.loading(false);
                                                }
                                            }
                                        }, function (e) {
                                            app.message(e);
                                        });
                                    }
                                }
                                catch (e) {
                                    app.message(e);
                                }
                            };

                            reader.onloadend = function (arg1) {
                                console.log(arg1);
                                app.loading(false);
                            }

                            reader.readAsArrayBuffer(file);

                        } catch (e) {
                            app.message(e);
                        }

                    }

                }

                //数量和金额的管理
                {
                    self.AdvanceAmount = ko.observable(true);
                    self.AdvanceQuantity = ko.observable(false);
                    //数量和金额的管理
                    self.AdvanceTypeClickEvent = function (obj, value, arg3, arg4, arg5, arg6, arg7) {
                        if (value === "Amount") {
                            self.AdvanceAmount(true);
                            self.AdvanceQuantity(false);
                            self.Deplete.AdvanceType('Amount');
                        } else {
                            self.Deplete.AdvanceType('Quantity');
                            self.AdvanceAmount(false);
                            self.AdvanceQuantity(true);
                        }
                    }
                }

                //使用范围
                {
                    self.UsedPublic = ko.observable(true);
                    self.UsedDepartment = ko.observable(false);
                    self.UsedUser = ko.observable(false);
                    self.UsedLimitClickEvent = function (obj, value, arg3, arg4, arg5, arg6, arg7) {
                        if (value === "Public") {
                            self.UsedPublic(true);
                            self.UsedDepartment(false);
                            self.UsedUser(false);
                            self.Deplete.UsedLimit('Public');
                        }
                        if (value === "Department") {
                            self.UsedPublic(false);
                            self.UsedDepartment(true);
                            self.UsedUser(false);
                            self.Deplete.UsedLimit('Department');
                        }
                        if (value === "User") {
                            self.UsedPublic(false);
                            self.UsedDepartment(false);
                            self.UsedUser(true);
                            self.Deplete.UsedLimit('User');
                        }
                    }
                }
            }

            //漏斗选择器
            {

                /////////////选择原始单据/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectBaseEntryEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "IsDepleteMangement", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OpenReimbursementAmount", Operation: "GRATER_THAN", ConditionValue: 0, Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Reimbursement/GetOpenReimbursementList",
                                isSingle: true,
                                title: "报销单",
                                searchField: "单据号",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "单据号", width: 80 },
                                        { name: "CostTypeName", description: "报销类型", width: 100 },
                                        { name: "ReimbursementAmount", description: "金额", width: 80 },
                                        { name: "OpenReimbursementAmount", description: "未清金额", width: 80 },
                                        { name: "DocDate", description: "报销日期", width: 100 },
                                        { name: "InvCompanyName", description: "所属公司", width: 100 },
                                        { name: "InvOrganizationName", description: "所属部门", width: 100 },
                                        { name: "Creator", description: "创建人", width: 100 },
                                        { name: "Remarks", description: "备注", width: 100 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.CostTypeCode = ko.observable(entity.CostTypeCode);
                                    myself.CostTypeName = ko.observable(entity.CostTypeName);
                                    myself.ReimbursementAmount = ko.observable(entity.ReimbursementAmount);
                                    myself.OpenReimbursementAmount = ko.observable(entity.OpenReimbursementAmount);
                                    myself.DocDate = ko.observable(entity.DocDate);
                                    myself.InvCompanyName = ko.observable(entity.InvCompanyName);
                                    myself.InvOrganizationName = ko.observable(entity.InvOrganizationName);
                                    myself.Creator = ko.observable(entity.Creator);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BaseType(selectedData.ObjectType);
                                    obj.BaseEntry(selectedData.DocEntry);
                                    obj.BaseDescription(selectedData.Remarks);
                                    obj.Amount(selectedData.OpenReimbursementAmount);
                                    obj.OpenAmount(obj.Amount());
                                    obj.CostTypeCode(selectedData.CostTypeCode);
                                    obj.CostTypeName(selectedData.CostTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.BaseType(null);
                                        obj.BaseEntry(null);
                                        obj.BaseDescription(null);
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.Amount(null);
                                        obj.OpenAmount(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBaseEntryEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.BaseType(null);
                                obj.BaseEntry(null);
                                obj.BaseDescription(null);
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.Amount(null);
                                obj.OpenAmount(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "IsDepleteMangement", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OpenReimbursementAmount", Operation: "GRATER_THAN", ConditionValue: 0, Relationship: "AND" },
                                { FieldName: "DocEntry", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Reimbursement/GetOpenReimbursementList", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BaseType(response.data[0].ObjectType);
                                    obj.BaseEntry(response.data[0].DocEntry);
                                    obj.BaseDescription(response.data[0].Remarks);
                                    obj.Amount(response.data[0].OpenReimbursementAmount);
                                    obj.OpenAmount(obj.Amount());
                                    obj.CostTypeName(response.data[0].CostTypeCode);
                                    obj.CostTypeName(response.data[0].CostTypeName);
                                } else {
                                    self.selectBaseEntryEvent(obj, conditions);
                                }
                            } else {
                                obj.BaseType(null);
                                obj.BaseEntry(null);
                                obj.BaseDescription(null);
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.Amount(null);
                                obj.OpenAmount(null);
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
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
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
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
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

                /////////////费用明细/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectReimbursementTypeNameEvent = function (obj, conditions) {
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
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "ReimbursementTypeCode", description: "费用编码", width: 80 },
                                        { name: "ReimbursementTypeName", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                    myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                    myself.DataType = ko.observable(entity.DataType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.ReimbursementTypeCode(selectedData.ReimbursementTypeCode);
                                    obj.ReimbursementTypeName(selectedData.ReimbursementTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ReimbursementTypeCode(null);
                                        obj.ReimbursementTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeReimbursementTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ReimbursementTypeCode(null);
                                obj.ReimbursementTypeName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value }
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
                                    obj.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                    obj.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                } else {
                                    self.selectReimbursementTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.ReimbursementTypeCode(null);
                                obj.ReimbursementTypeName(null);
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
                                        self.Deplete.InvOrganizationCode(line.code());
                                        self.Deplete.InvOrganizationName(line.name());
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

                //行
                {

                    /////////////分摊明细选择所属公司/////////////////////////////////////////////////////////
                    {
                        //选择部门
                        self.selectLineCompanyEvent = function (obj) {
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
                                            obj.InvCompanyId(line.code());
                                            obj.InvCompanyName(line.name());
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
                        self.changeLineCompanyEvent = function (obj, value) {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                        }
                    }

                    /////////////分摊明细选择所属部门/////////////////////////////////////////////////////////
                    {
                        //选择部门
                        self.selectLineDepartmentEvent = function (obj) {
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
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: obj.InvCompanyId() },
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
                        self.changeLineDepartmentEvent = function (obj, value) {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
                                return;
                            }
                        }
                    }

                    /////////////分摊选择人员/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectUserEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/User/GetUsers",
                                    isSingle: true,
                                    title: "选择分摊人员",
                                    searchField: "名称",
                                    primaryKey: "UserName",
                                    init: {
                                        fields: [
                                            { name: "UserName", description: "人员名称", width: 100 },
                                            { name: "OrganizationName", description: "部门名称", width: 100 },
                                            { name: "OrganizationCode", description: "部门编码", width: 100 },
                                            { name: "UserId", description: "人员编码", width: 80 },
                                            //{ name: "CompanyId", description: "公司编码", width: 100 },
                                            //{ name: "CompanyName", description: "公司名称", width: 100 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.UserId = ko.observable(entity.UserId);
                                        myself.UserName = ko.observable(entity.UserName);
                                        myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                        myself.OrganizationName = ko.observable(entity.OrganizationName);
                                        //myself.CompanyId = ko.observable(entity.CompanyId);
                                        //myself.CompanyName = ko.observable(entity.CompanyName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.UserId(selectedData.UserId);
                                        line.UserName(selectedData.UserName);
                                        line.InvOrganizationCode(selectedData.OrganizationCode);
                                        line.InvOrganizationName(selectedData.OrganizationName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.UserId(null);
                                            line.UserName(null);
                                            line.InvOrganizationCode(null);
                                            line.InvOrganizationName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeUserEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.UserId(null);
                                    line.UserName(null);
                                    line.InvOrganizationCode(null);
                                    line.InvOrganizationName(null);
                                    return;
                                }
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
                                    } else {
                                        self.selectUserEvent(line, conditions);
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
            }
        };

        return DepleteViewModel;
    });