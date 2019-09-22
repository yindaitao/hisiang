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

    //获取打印服务地址
    self.getPrintServiceURL = function () {
        var printServicesUrl = null;
        //获取打印服务的地址
        $.ajax({
            url: "api/ReportViewer/GetPrintServicesURL",
            async: false,
            type: "GET",
        }).done(function (url) {
            printServicesUrl = url;
        }).fail(function (error) {
            app.message(error);
        });
        return printServicesUrl;
    }

    //打开打印窗口 
    self.openPrintWindow = function (args) {
        var queryString = {
            "timelint": (new Date()).getTime(),
            "ReportId": args.reportId,
            "CurrentUserId": args.userId,
            "branchId": args.company,
            "Parameters": JSON.stringify(args.options)
        };
        queryString = Common.Utilities.Base64_Encode(JSON.stringify(queryString));
        window.open(args.printServiceUrl + "?" + queryString);
    }

    //获取JSON 
    self.getPrintForJSON = function (args) {
        var queryString = {
            "timelint": (new Date()).getTime(),
            "ReportId": args.reportId,
            "CurrentUserId": args.userId,
            "branchId": args.company,
            "Parameters": JSON.stringify(args.options)
        };
        queryString = Common.Utilities.Base64_Encode(JSON.stringify(queryString));
        var json = null;
        $.ajax({
            url: args.printServiceUrl + "?" + queryString,
            async: false,
            type: "GET",
        }).done(function (response) {
            json = response;
        }).fail(function (e) {
            throw e;
        });
        console.log(json);
        return json;
    }

    //打印
    self.print = function (args) {
        //获取打印服务的地址
        var url = self.getPrintServiceURL();
        url = url + "/FastReport/ShowReport";
        var criteria = {
            type: "Search",
            Parameter: {
                LoadChildren: "NoLoad",
                Conditions: [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: args.companyId, Relationship: "AND" },
                    { FieldName: "ReportType", Operation: "EQUAL", ConditionValue: "D", Relationship: "AND" },
                    { FieldName: "DocType", Operation: "EQUAL", ConditionValue: args.objectType },
                ],
            },
        };
        //获取当前订单的打印模板
        var result = Common.Utilities.ajaxAsync("api/PrintServices/GetPrintReport", criteria);
        if (result.RecordCount <= 0) {
            throw ("报表模板不存在，请联系管理员");
        }
        var reportId = result.data[0].ReportId;
        var options = {
            printServiceUrl: url,
            reportId: reportId,
            userId: args.userId,
            company: args.companyId,
            options: {
                'ReportId': reportId,
                'ReportParameters': args.reportPars
            }
        };
        Common.BusinessLogic.openPrintWindow(options);
    }

}