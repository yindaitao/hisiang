define();
var Common = Common || {};
Common.BusinessLogic = new function () {
    var self = this;

    //获取发票税率
    var getVatRate = function (line, vatname, vatrate, type) {
        if (vatrate === "" || vatrate === "*") {
            vatrate = 0;
        } else {

            vatrate = parseFloat(vatrate.substr(0, vatrate.length - 1)) / 100;
        }
        var conditions = [
            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
            { FieldName: "InvoiceType", Operation: "EQUAL", ConditionValue: type, Relationship: "AND" },
            { FieldName: "Rate", Operation: "EQUAL", ConditionValue: vatrate, Relationship: "AND" },
            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: vatname },
        ];
        //获取执行人
        var criteria = {
            type: "Search",
            Parameter: {
                LoadChildren: "NoLoad",
                Conditions: conditions,
            },
        };
        var response = Common.Utilities.ajaxAsync("api/Vat/GetRecords", criteria);
        if (response.RecordCount >= 1) {
            line.VatCode(response.data[0].Code);
            line.VatName(response.data[0].Name);
            line.VatRate(response.data[0].Rate);
        }
    }

    //获取费用名称编码
    var getReimCode = function (line, ReimName) {
        var conditions = [
            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
            { FieldName: "ReimbursementTypeName", Operation: "EQUAL", ConditionValue: ReimName },
        ];
        //获取执行人
        var criteria = {
            type: "Search",
            Parameter: {
                LoadChildren: "NoLoad",
                Conditions: conditions,
            },
        };
        var response = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criteria);
        if (response.RecordCount >= 1) {
            line.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
            line.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
        } else {
            //发票识别出的费用名称在系统没有，不能清空原有的值
            //line.ReimbursementTypeCode(null);
            //line.ReimbursementTypeName(null);
        }
    }

    //设置发票行的数据
    var invoiceInfoSetValue = function (line, fileObject) {
        line.Imgs(fileObject.filePath);
        line.ImgName(fileObject.rawFileName);
        if (Common.Utilities.isEmpty(fileObject.invoiceResult) === false) {
            var invoice = JSON.parse(fileObject.invoiceResult);
            console.log(line.ObjectType()); 
            if (invoice.Invoice_Type === "增值税发票") {
                if (invoice.InvoiceType === "电子普通发票" || invoice.InvoiceType === "普通发票" || invoice.InvoiceType === "电子发票(普通发票)" || invoice.InvoiceType === "通行费电子普票" ) {
                    getVatRate(line, "增值税普通发票", invoice.InvoiceDetail[0].VatRate, "C");
                } else {
                    getVatRate(line, "增值税专用发票", invoice.InvoiceDetail[0].VatRate, "D");
                }
                line.Amount(invoice.Amount);
                line.AmountBeforeVat(invoice.Vat);
                line.AmountVat(invoice.AmountVat);
                line.InvoiceCode(invoice.InvoiceCode);
                line.InvoiceNo(invoice.InvoiceNo);
                line.InvoiceDate(invoice.InvoiceDate);
                if (line.ObjectType() == "ReimbursementRequest" || line.ObjectType() == "PaymentRequest") {
                    line.InvoiceTitle(invoice.VendorName);
                }
              
                //发票费用名称不为空，截取费用名称
                console.log(invoice.InvoiceDetail[0].Item);
                if (!Common.Utilities.isEmpty(invoice.InvoiceDetail[0].Item)) {
                    var item = invoice.InvoiceDetail[0].Item;
                    var reimName = item.substr(item.lastIndexOf("*") + 1);
                    console.log(reimName);
                    getReimCode(line, reimName);
                }
            }
            if (invoice.Invoice_Type === "火车票") {
                line.VatCode("28");
                line.VatName("增值税专用发票（9%)");
                line.VatRate(0.09);
                if (line.ObjectType() === "ReimbursementRequest") {
                    line.InvoiceNo(invoice.TicketNo);
                    line.InvoiceDate(invoice.Date);
                }
                if (line.ObjectType() === "BusinessTravelRequest") {
                    line.StartPlace(invoice.StartPlace);
                    line.ArrivePlace(invoice.EndPlace);
                    line.InvoiceNo(invoice.TicketNo);
                    line.InvoiceDate(invoice.Date);
                }
            }
            if (invoice.Invoice_Type === "定额发票") {
                line.VatCode("1");
                line.VatName("定额发票");
                line.VatRate(0);
                line.InvoiceCode(invoice.invoice_code);
                line.InvoiceNo(invoice.invoice_number);
                line.InvoiceDate(invoice.Date);
            }
            if (invoice.Invoice_Type === "出租车发票") {
                line.VatCode("1");
                line.VatName("定额发票");
                line.VatRate(0);
                line.InvoiceCode(invoice.InvoiceCode);
                line.InvoiceNo(invoice.InvoiceNum);
                line.InvoiceDate(invoice.Date);
            }
            if (invoice.Invoice_Type === "卷票") {
                line.VatCode("1");
                line.VatName("定额发票");
                line.VatRate(0);
                line.InvoiceCode(invoice.InvoiceCode);
                line.InvoiceNo(invoice.InvoiceNum);
                line.InvoiceDate(invoice.InvoiceDate);
            }
            if (invoice.Invoice_Type === "行程单") {
                if (line.ObjectType() === "ReimbursementRequest") {
                    line.InvoiceNo(invoice.ticket_number);
                    line.InvoiceDate(invoice.date);
                }
                if (line.ObjectType() === "BusinessTravelRequest") {
                    line.StartPlace(invoice.starting_station);
                    line.ArrivePlace(invoice.destination_station);
                    line.InvoiceNo(invoice.ticket_number);
                    line.InvoiceDate(invoice.date);
                }
            }

        }
    };


    //上传文件
    self.uploadComplatedEvent = function (line, fileObject) {
        try {
            console.log("上传文件   uploadComplatedEvent");
            console.log(line);
            console.log(fileObject);
            invoiceInfoSetValue(line, fileObject);
        } catch (e) {
            app.message(e);
        }
    };


    //显示上传文件的二维码
    self.showUploaderQRCodeEvent = function (line) {
        try {

            var htmlContent = Common.Utilities.getHtmlString("publicPage/qrcode.html");
            //使用正则全部匹配
            var reg = new RegExp("HtmlStringTemplate", "g");

            var newString = Common.Utilities.guid();
            htmlContent = htmlContent.replace(reg, newString);

            var intvalue = -1;
            var args = {
                init: {
                    htmlContent: htmlContent,
                    data: {
                        qrcodeId: newString
                    },
                    initialize: function (msgSelf) {
                        var _self = msgSelf;

                        //创建临时文件
                        Common.Utilities.ajaxAsync("api/Invoice/CreateTempFile", newString.toString());
                        var delary = 0;
                        //检查用户在手机端有没有上传
                        intvalue = setInterval(function () {
                            try {
                                delary += 500;
                                if (delary / 1000 > (15 * 60)) {
                                    clearInterval(intvalue);
                                    _self.closing();
                                }
                                var response = Common.Utilities.ajaxAsync("api/Invoice/GetTempFile", newString.toString());
                                if (response.RecordCount >= 1) {
                                    clearInterval(intvalue);

                                    invoiceInfoSetValue(line, response.data);

                                    _self.closing();
                                }
                            }
                            catch (e) {
                                clearInterval(intvalue);
                                _self.closing();
                            }
                        }, 500);

                    }
                },
                bindEventHandle: {

                    cancel: function () {
                        var thisSelf = this;

                        console.log("clearInterval");
                        // 执行一些动作...
                        clearInterval(intvalue);
                        thisSelf.closing();
                    }
                }
            };
            Common.message.ShowNoTitle(app, args);

            //console.log("qrcode");
            var qrcode = new QRCode(document.getElementById(newString), {
                text: location.origin + "/publicPage/uploader.html?code=" + newString + "&timestamp=" + new Date().getTime(),
                width: 256,
                height: 256,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
            //console.log(qrcode);

        } catch (e) {
            app.message(e);
        }
        return false;
    }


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

    //审批意见按钮
    self.ApproveComments = function (url, docEntry) {
        app.loading(true);
        var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ApprovalProcess/ApproveComments.html");
        console.log(url);
        var criteria = {
            type: "Search",
            Parameter: {
                Conditions: [
                    { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                ]
            }
        };
        Common.Utilities.ajax(url, JSON.stringify(criteria), function (response) {
            var ApproveComments = response.data[0].ApproveComments;
            if (ApproveComments === null || ApproveComments === undefined || ApproveComments === "") {
                app.message("暂无审批意见");
                return false;
            }
            var args = {
                init: {
                    title: "审批意见",
                    data: {
                        ApproveComments: ApproveComments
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

    //启动打印窗口
    var runPrint = function (reportId, url, args) {
        //var reportId = result.data[0].ReportId;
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
                ]
            }
        };
        //获取当前订单的打印模板
        var result = Common.Utilities.ajaxAsync("api/PrintServices/GetPrintReport", criteria);
        if (result.RecordCount <= 0) {
            throw ("报表模板不存在，请联系管理员");
        }
        if (result.RecordCount > 1) {
            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/PrintReport/ChoosePrintTemp.html");
            //使用正则全部匹配
            var reg = new RegExp("HtmlStringTemplate", "g");
            var newString = Common.Utilities.guid() + "-ChoosePrintTemplate";
            htmlContent = htmlContent.replace(reg, newString);

            var args_Print = {
                init: {
                    title: "请选择打印模板",
                    data: {
                        modelid: newString,
                        dataList: ko.observableArray(result.data),
                        messagegridview: new MagicBox.GridView()
                    },
                    htmlContent: htmlContent,
                    initialize: function () {
                        var sss = this;

                        //GridView初始化
                        sss.data.messagegridview.initializer({
                            objectName: "messagegridview",
                            tableId: sss.data.modelid + "-choosePrintTemplate-gridview",
                            isAuto: true,
                            displayCount: 15,
                            models: sss.data.dataList,
                        });


                        //sss.data.messagegridview.dataLoading(args);
                    }
                },
                bindEventHandle: {
                    closeEvent: function () {

                        var thisSelf = this;
                        //self.closing();
                        thisSelf.closing();

                    },
                    printEvent: function (line, thisself) {
                        var reportId = null;
                        if (line === null) {
                            if (Common.Utilities.isEmpty(thisself.messagegridview.selectedRow)) {
                                app.message("请选择要打印的模板，如果模板不存在，请联系管理员。");
                                return;
                            }
                            reportId = thisself.messagegridview.selectedRow.ReportId;
                        }
                        else {
                            reportId = line.ReportId;
                        }
                        runPrint(reportId, url, args);
                        thisself.closing();
                    }
                }
            };

            Common.message.ShowCustomer(app, args_Print);
        } else {
            runPrint(result.data[0].ReportId, url, args);
        }
    }

    /////////////记账公司/////////////////////////////////////////////////////////
    {
        //记账公司
        self.selectCompanyEvent = function (obj, conditions) {
            try {
                var conds = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                ];
                if (conditions) {
                    conds = conditions;
                }
                var args = {
                    url: "api/AccountingCompany/GetRecords",
                    isSingle: true,
                    title: "记账公司",
                    searchField: "记账公司名称",
                    primaryKey: "ACName",
                    init: {
                        fields: [
                            { name: "ShortName", description: "简称", width: 100 },
                            { name: "ACName", description: "记账公司名称", width: 250 },
                            { name: "FSType", description: "财务系统", width: 100 }
                        ]
                    },
                    model: function (entity) {
                        var myself = this;
                        myself.Choosed = ko.observable(false);
                        myself.ACCode = ko.observable(entity.ACCode);
                        myself.ACName = ko.observable(entity.ACName);
                        myself.ShortName = ko.observable(entity.ShortName);
                        myself.FSType = ko.observable(entity.FSType);
                    },
                    searchCriteria: {
                        LoadChildren: "NoLoad",
                        Conditions: conds
                    },
                    selectedCallBack: function (selectedData) {
                        obj.InvCompanyId(selectedData.ACCode);
                        obj.InvCompanyName(selectedData.ACName);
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

        //值改变时触发
        self.changeCompanyEvent = function (obj, value) {
            try {
                if (Common.Utilities.isEmpty(value)) {
                    obj.InvCompanyId(null);
                    obj.InvCompanyName(null);
                    return;
                }
                app.loading(true);
                var conditions = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                ];
                //获取执行人
                var criteria = {
                    type: "Search",
                    Parameter: {
                        LoadChildren: "NoLoad",
                        Conditions: conditions,
                    },
                };
                var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                if (response.RecordCount >= 1) {
                    if (response.RecordCount === 1) {
                        obj.InvCompanyId(response.data[0].ACCode);
                        obj.InvCompanyName(response.data[0].ACName);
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