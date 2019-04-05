require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        CompanyListViewModel: "Views/Company/CompanyListViewModel",
        ReimbursementRequestListViewModel: "Views/ReimbursementRequest/ReimbursementRequestListViewModel",
    }
});
define([
    'CompanyListViewModel',
    'ReimbursementRequestListViewModel'
], function (
    CompanyListViewModel,
    ReimbursementRequestListViewModel
) {
        return new function () {
            var self = this;

            self.register = function (app, modelId, ModelCode) {
                switch (ModelCode) {
                    case "CompanyList":
                        //客户
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Company/CompanyList.html",
                            factory: CompanyListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;

                    case "ReimbursementRequestList":
                        //应收核销申请
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/ReimbursementRequest/ReimbursementRequestList.html",
                            factory: ReimbursementRequestListViewModel,
                            initialize: function (mySelf) {
                                mySelf.initialize();
                            },
                        });
                        break;

                    default:
                        app.message("正在建设中……");
                        return;
                };
            };
        }
    }
);