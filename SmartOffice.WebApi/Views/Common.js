define();
var Common = Common || {};
Common.BusinessLogic = new function () {
    var self = this;

    //审批
    self.approveFlow = function (criteria) {
        app.loading(true);
        var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ApprovalProcess/ApprovalProcess.html");

        Common.Utilities.ajax("api/ApprovalTemplate/GetApprovalStage", JSON.stringify(criteria), function (response) {
            var approvalStage = ko.mapping.fromJS(response);

            var args = {
                init: {
                    title: "审批过程",
                    data: {
                        approvalStage: approvalStage
                    },
                    htmlContent: htmlContent
                },
                bindEventHandle: {

                }
            };

            Common.message.ShowCustomer(app, args);
        }, function (error) {
            app.message(error);
        });
    }

}