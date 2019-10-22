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

    /////////////所属公司/////////////////////////////////////////////////////////
    {
        //获取公司
        self.selectCompanyEvent = function (obj, conditions, arg1, arg2, arg3) {
            try {
                var conds = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                ];
                if (conditions) {
                    conds = conditions;
                }
                var args = {
                    url: "api/BusinessPartner/GetRecords",
                    isSingle: true,
                    title: "所属公司",
                    searchField: "公司简称",
                    primaryKey: "InvCompanyName",
                    init: {
                        fields: [
                            { name: "BPCode", description: "公司编码", width: 80 },
                            { name: "ShortName", description: "公司简称", width: 120 },
                            { name: "BPName", description: "公司名称", width: 250 }
                        ]
                    },
                    model: function (entity) {
                        var myself = this;
                        myself.Choosed = ko.observable(false);
                        myself.BPCode = ko.observable(entity.BPCode);
                        myself.BPName = ko.observable(entity.BPName);
                        myself.ShortName = ko.observable(entity.ShortName);
                    },
                    searchCriteria: {
                        LoadChildren: "NoLoad",
                        Conditions: conds
                    },
                    selectedCallBack: function (selectedData) {
                        obj.InvCompanyId(selectedData.BPCode);
                        obj.InvCompanyName(selectedData.BPName);
                    },
                    noSelectedValueCallBack: function () {
                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                            obj.InvCompanyId(null);
                            obj.InvCompanyName(null);
                        }
                    }
                };
                Common.ChooseFormList.show(app, args);
            } catch (e) {
                app.message(e);
            }
        };

        //执行人的值改变时触发
        self.changeCompanyEvent = function (obj, value, arg1, arg2, arg3) {
            try {
                if (Common.Utilities.isEmpty(value)) {
                    obj.InvCompanyId(null);
                    obj.InvCompanyName(null);
                    return;
                }
                app.loading(true);
                var conditions = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    { FieldName: "ShortName", Operation: "CONTAIN", ConditionValue: value }
                ];
                //获取执行人
                var criteria = {
                    type: "Search",
                    Parameter: {
                        LoadChildren: "NoLoad",
                        Conditions: conditions
                    }
                };
                var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                if (response.RecordCount >= 1) {
                    if (response.RecordCount === 1) {
                        obj.InvCompanyId(response.data[0].BPCode);
                        obj.InvCompanyName(response.data[0].BPName);
                    } else {
                        self.selectCompanyEvent(obj, conditions);
                    }
                } else {
                    obj.InvCompanyId(null);
                    obj.InvCompanyName(null);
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