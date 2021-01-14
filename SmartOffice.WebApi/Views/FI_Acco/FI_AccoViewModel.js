require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_AccoModel: "Views/Models/FI_AccoModel",
    }
});
define(['Enumerator', 'FI_AccoModel'],
    function (Enumerator, FI_AccoModel) {
        var FI_AccoViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "FI_AccoInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new FI_AccoModel();
            //收款核销
            self.FI_Acco = new myModel.FI_Acco({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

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
                                    CreateNewObject(myModel.FI_Acco, "", self.FI_Acco);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "Code", Operation: "EQUAL", ConditionValue: options.baseObject.Code(), Relationship: "AND" },
                                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: options.baseObject.InvCompanyId(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/FI_Acco/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.FI_Acco, response.data[0], self.FI_Acco);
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
                        if (flagData() === true) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.FI_AccoClose(args);
                        }
                    });
                }
                else {
                    app.FI_AccoClose(args);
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
                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
            };

            //事件处理
            {
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.FI_Acco, "", self.FI_Acco);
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
                                self.FI_Acco.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.FI_Acco.Code())) {
                            app.message("请输入编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.FI_Acco.Name())) {
                            app.message("请输入名称");
                            return false;
                        }
                        Common.Utilities.ajax("api/FI_Acco/Save", ko.toJSON(self.FI_Acco),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.FI_Acco, response.data, self.FI_Acco);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.FI_Acco(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    self.closing();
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

            }

            /////////////合作伙伴/////////////////////////////////////////////////////////
            {
                //合作伙伴
                self.selectBusinessNameEvent = function (obj, conditions) {
                    try {
                        var conds = [
                            //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/BusinessPartner/GetRecords",
                            isSingle: true,
                            title: "合作伙伴",
                            searchField: "合作伙伴",
                            primaryKey: "Name",
                            init: {
                                fields: [
                                    { name: "BPCode", description: "合作伙伴编码", width: 80 },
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
        };
        return FI_AccoViewModel;
    });