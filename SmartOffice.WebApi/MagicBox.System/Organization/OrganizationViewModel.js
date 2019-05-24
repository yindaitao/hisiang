require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        OrganizationModel: "MagicBox.System/Models/OrganizationModel",
    },
});
define(['Enumerator', 'OrganizationModel'],
    function (Enumerator, OrganizationModel) {
        var OrganizationViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "OrganizationInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new OrganizationModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //组织框架
            self.Organization = new myModel.Organization({});

            //ViewModel初始化
            self.initialize = function () {
                try {
                    if (options.Method !== "New") {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "Code", Operation: "EQUAL", ConditionValue: options.baseObject.Code() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/Organization/GetOrganizations", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Organization, response.data[0], self.Organization);
                            }
                            app.loading(false);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.Organization, "", self.Organization);
                        app.loading(false);
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.OrganizationClose(args);
                        }
                    });
                }
                else {
                    app.OrganizationClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                //bindUIModel.ParentId("top");
                //var criteria = {
                //    type: "Search",
                //    Parameter: {
                //        LoadChildren: "NoLoad",
                //        Conditions: [
                //            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                //            { FieldName: "Code", Operation: "EQUAL", ConditionValue: "top" },
                //        ],
                //    },
                //};
                //var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                //bindUIModel.ParentName(result.data[0].Name);
                //bindUIModel.ParentId(result.data[0].Code);
                //bindUIModel.Code("top-");
                bindUIModel.UIStatus("New");
                bindUIModel.CompanyId("seajet");
                bindUIModel.Activated("Yes");
                bindUIModel.OrganizationType("Branch");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }

            //新建
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.Organization, "", self.Organization);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除组织架构
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.Organization.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/Organization/Save", ko.toJSON(self.Organization), function (response) {
                                if (response.RecordCount >= 1) {
                                    toastr.success('操作成功!');app.loading(false);
                                    options.Models.remove(options.baseObject);
                                    myModel.Status(false);
                                    self.closing();
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                throw e;
                            });
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            var save = function () {
                app.loading(true);
                Common.Utilities.ajax("/api/Organization/Save", ko.toJSON(self.Organization), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Organization, response.data, self.Organization);
                        if (options.Method === "Search") {
                            Common.Utilities.InitNewObject(myModel.Organization, response.data, options.baseObject);
                        }
                        else {
                            options.Models.push(new myModel.Organization(response.data));
                            self.newEvent();
                        }
                        toastr.success('保存成功!');app.loading(false);
                    }
                    else {
                        throw response.data;
                    }
                }, function (e) {
                    app.message(e);
                });
            }

            //保存
            self.saveEvent = function () {
                try {
                    if (Common.Utilities.isEmpty(self.Organization.ParentId())) {
                        app.message("是否要创建顶级公司？", "YesNo", function (result) {
                            if (result) {
                                self.Organization.ParentId("-1");
                                save();
                            } else {
                                return;
                            }
                        });
                    } else {
                        save();
                    }

                } catch (e) {
                    app.message(e);
                }
            }

            //选择上级
            self.OrganizationParentEvent = function () {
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
                                self.Organization.ParentId(line.code());
                                self.Organization.ParentName(line.name());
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

            //选择公司
            {
                //选择公司
                self.selectCompanyEvent = function (conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                        ];
                        if (conditions) {
                            conds = conditions;
                        }

                        var args = {
                            url: "api/Company/GetCompanyList",
                            isSingle: true,
                            title: "请选择部门",
                            searchField: "公司编码",
                            primaryKey: "CompanyId",
                            init: {
                                fields: [
                                    { name: "CompanyId", description: "编码", width: 80 },
                                    { name: "ShortName", description: "简称", width: 100 },
                                    { name: "CompanyName", description: "名称", width: 250 },
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.CompanyId = ko.observable(entity.CompanyId);
                                myself.ShortName = ko.observable(entity.ShortName);
                                myself.CompanyName = ko.observable(entity.CompanyName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                self.Organization.CompanyId(selectedData.CompanyId);
                                self.Organization.CompanyName(selectedData.CompanyName);
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    self.Organization.CompanyId(null);
                                    self.Organization.CompanyName(null);
                                }
                            }
                        }
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //值改变时触发
                self.changeCompanyEvent = function (line, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            self.Organization.CompanyId(null);
                            self.Organization.CompanyName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "ShortName", Operation: "CONTAIN", ConditionValue: value },
                        ];
                        //获取分支机构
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
                                self.Organization.CompanyId(response.data[0].CompanyId);
                                self.Organization.CompanyName(response.data[0].CompanyName);
                            } else {
                                self.selectCompanyEvent(line, conditions)
                            }
                        } else {
                            self.Organization.CompanyId(null);
                            self.Organization.CompanyName(null);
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
        return OrganizationViewModel;
    });