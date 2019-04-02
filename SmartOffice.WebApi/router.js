require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        ReimbursementListViewModel: "Views/Reimbursement/ReimbursementListViewModel",
    }
});
define([
    'ReimbursementListViewModel'
], function (
    ReimbursementListViewModel
) {
        return new function () {
            var self = this;

            self.register = function (app, modelId, ModelCode) {
                switch (ModelCode) {
                    case "ReimbursementList":
                        //应收核销申请
                        app.register({
                            modelId: modelId,
                            modelType: ModelCode,
                            htmlURL: "Views/Reimbursement/ReimbursementList.html",
                            factory: ReimbursementListViewModel,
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