require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CompanyModel: "MagicBox.System/Models/CompanyModel",
        CompanyViewModel: "MagicBox.System/Company/CompanyViewModel",
    },
});
define(['Enumerator', 'CompanyModel', 'CompanyViewModel'],
    function (Enumerator, CompanyModel, CompanyViewModel) {
        var CompanyListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "CompanyListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myCompanyModel = new CompanyModel();

            //列表
            self.CompanyListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.CompanyList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.CompanyListGridView.initializer({
                        objectName: "CompanyListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 100,
                    });

                    //gridView 加载数据
                    self.CompanyListGridView.dataLoading({
                        url: "api/Company/GetCompanyList",
                        model: myCompanyModel.Company,
                        models: self.CompanyList,
                        data: {
                            LoadChildren: "NoLoad",
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.CompanyListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.CompanyListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Company",
                        BusinessObjectType: CompanyViewModel,
                        html: "Views/Company/Company.html",
                        baseObject: value,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 CompanyId
                    var CompanyId = self.CompanyListGridView.selectedRow.CompanyId();
                    //根据选中行的 CompanyId 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: CompanyId },
                            ],
                        },
                    };

                    Common.Utilities.ajax("/api/Company/GetCompanys", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var Company = response.data[0];

                            Company.Activated = "No";

                            Common.Utilities.ajax("/api/Company/Save", ko.toJSON(Company), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.CompanyListGridView.dataLoading({
                                        url: "api/Company/GetCompanyList",
                                        model: myCompanyModel.Company,
                                        models: self.CompanyList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [
                                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                            ]
                                        },
                                    });
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                app.message(e);
                            });
                        }
                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Company",
                        BusinessObjectType: CompanyViewModel,
                        html: "Views/Company/Company.html",
                        Method: "New",//New And Search
                        Models: self.CompanyList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                } finally {
                    app.loading(false);
                }
            }
            //搜索
            self.searchEvent = function (columnName, fieldValue) {
                try {

                    var fieldName = null;
                    var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    for (var i = 0; i < ths.length; i++) {
                        var th = ths[i];
                        var name = $(th).select(".cell-nowrap").text()
                        if (name === columnName) {
                            var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                            fieldName = bindvalue.split(',')[0].split(':')[1];
                            break;
                        }
                    }

                    var con = [{ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue }];
                    if (!!!fieldValue) { con = null; }

                    //gridView 加载数据
                    self.CompanyListGridView.dataLoading({
                        url: "/api/Company/GetCompanyList",
                        model: myCompanyModel.Company,
                        models: self.CompanyList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: con,
                        },
                    });

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return CompanyListViewModel;
    });