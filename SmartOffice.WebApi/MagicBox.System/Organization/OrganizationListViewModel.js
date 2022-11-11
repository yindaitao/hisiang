require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        OrganizationModel: "MagicBox.System/Models/OrganizationModel",
        OrganizationViewModel: "MagicBox.System/Organization/OrganizationViewModel",
    },
});
define(['Enumerator', 'OrganizationModel', 'OrganizationViewModel'],
    function (Enumerator, OrganizationModel, OrganizationViewModel) {
        var OrganizationListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "OrganizationListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myOrganizationModel = new OrganizationModel();

            //列表
            self.OrganizationListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.OrganizationList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.OrganizationListGridView.initializer({
                        objectName: "OrganizationListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.OrganizationListGridView.loading();
                        app.loading(State);
                    });

                    //gridView 加载数据
                    self.OrganizationListGridView.dataLoading({
                        url: "api/Organization/GetOrganizations",
                        model: myOrganizationModel.Organization,
                        models: self.OrganizationList,
                        data: {
                            LoadChildren: "NoLoad",
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //通用查询条件
            self.Conditions = [];

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.OrganizationListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Organization",
                        BusinessObjectType: OrganizationViewModel,
                        html: "MagicBox.System/Organization/Organization.html",
                        Models: self.OrganizationList,
                        baseObject: value,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Organization",
                        BusinessObjectType: OrganizationViewModel,
                        html: "MagicBox.System/Organization/Organization.html",
                        Method: "New",//New And Search
                        Models: self.OrganizationList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var Organization = self.OrganizationListGridView.selectedRow;
                    Organization.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Organization/Save", ko.toJSON(Organization), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.OrganizationListGridView.dataLoading({
                                url: "api/Organization/GetOrganizations",
                                model: myOrganizationModel.Organization,
                                models: self.OrganizationList,
                                data: {
                                    LoadChildren: "NoLoad",
                                    Conditions: self.Conditions,
                                },
                            });
                        }
                        else {
                            throw response.data;
                        }
                    }, function (e) {
                        app.message(e);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.OrganizationListGridView.dataLoading({
                        url: "api/Organization/GetOrganizations",
                        model: myOrganizationModel.Organization,
                        models: self.OrganizationList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.OrganizationListGridView.dataLoading({
                        url: "api/Organization/GetOrganizations",
                        model: myOrganizationModel.Organization,
                        models: self.OrganizationList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.OrganizationList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //组织构架树形图
            self.TreeView = function () {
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

            //导入成功事件            
            self.ImportSuccessEvent = function (file, value) {
                if (file.RecordCount > 0) {
                    toastr.success("导入成功");

                    //gridView 加载数据
                    self.OrganizationListGridView.dataLoading({
                        url: "api/Organization/GetOrganizations",
                        model: myOrganizationModel.Organization,
                        models: self.OrganizationList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ]
                        },
                    });

                } else {
                    toastr.error(file.data);
                }
            };

        }
        return OrganizationListViewModel;
    });