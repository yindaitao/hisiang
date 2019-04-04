require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        ReimbursementRequestListViewModel: "Views/ReimbursementRequest/ReimbursementRequestListViewModel",
    }
});
define([
    'ReimbursementRequestListViewModel'
], function (
    ReimbursementRequestListViewModel
) {
        return new function () {
            var self = this;

            self.register = function (app, modelId, ModelCode) {
                switch (ModelCode) {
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