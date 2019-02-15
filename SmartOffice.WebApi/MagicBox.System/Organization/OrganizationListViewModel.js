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
                            Conditions: [{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }]
                        },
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

            self.showParentOrganization = function (value) { }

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

        }
        return OrganizationListViewModel;
    });