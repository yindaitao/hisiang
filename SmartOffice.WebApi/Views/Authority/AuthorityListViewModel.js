require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AuthorityModel: "Views/Models/AuthorityModel",
        AuthorityViewModel: "Views/Authority/AuthorityViewModel"
    }
});
define(['Enumerator', 'AuthorityModel', 'AuthorityViewModel'],
    function (Enumerator, AuthorityModel, AuthorityViewModel) {
        var AuthorityListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AuthorityListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAuthorityModel = new AuthorityModel();

            //列表
            self.AuthorityListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AuthorityList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];
            self.DocType = ko.observable();

            switch (options.baseObject.BaseType()) {
                case "PrjAuth":
                    self.DocType("Project");
                    self.Conditions.push({ FieldName: "DocType", Operation: "EQUAL", ConditionValue: "Project", Relationship: "AND" });
                    break;
                case "WorkReport":
                    self.DocType("WorkReport");
                    self.Conditions.push({ FieldName: "DocType", Operation: "EQUAL", ConditionValue: "WorkReport", Relationship: "AND" });
                    break;
                case "CRM":
                    self.DocType("CRM");
                    self.Conditions.push({ FieldName: "DocType", Operation: "EQUAL", ConditionValue: "CRM", Relationship: "AND" });
                    break;
            }

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.AuthorityListGridView.initializer({
                        objectName: "AuthorityListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AuthorityListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.AuthorityListGridView.dataLoading({
                        url: "api/Authority/GetRecords",
                        model: myAuthorityModel.Authority,
                        models: self.AuthorityList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "AuthCode", type: "Descending" }
                            ]
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Authority",
                        BusinessObjectType: AuthorityViewModel,
                        html: "Views/Authority/Authority.html",
                        Method: "New",//New And Search
                        Models: self.AuthorityList,
                        baseObject: self.DocType(),
                        callback: function () {
                            self.AuthorityListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var Authority = self.AuthorityListGridView.selectedRow;
                    Authority.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Authority/Save", ko.toJSON(Authority), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.AuthorityListGridView.dataLoading({
                                url: "api/Authority/GetRecords",
                                model: myAuthorityModel.Authority,
                                models: self.AuthorityList,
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

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.AuthorityListClose(args);
            };



            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.AuthorityListGridView.dataLoading({
                        url: "api/Authority/GetRecords",
                        model: myAuthorityModel.Authority,
                        models: self.AuthorityList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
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
                    self.AuthorityListGridView.dataLoading({
                        url: "api/Authority/GetRecords",
                        model: myAuthorityModel.Authority,
                        models: self.AuthorityList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.AuthorityList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Authority",
                        BusinessObjectType: AuthorityViewModel,
                        html: "Views/Authority/Authority.html",
                        Models: self.AuthorityList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return AuthorityListViewModel;
    });