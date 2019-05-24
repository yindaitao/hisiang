require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExpendRequestModel: "Views/Models/ExpendRequestModel",
    },
});
define(['Enumerator', 'ExpendRequestModel', 'ChooseFormList'],
    function (Enumerator, ExpendRequestModel, ChooseFormList) {
        var ExpendRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ExpendRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ExpendRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.ExpendRequest = new myModel.ExpendRequest({});

            //列表
            self.ExpendRequestLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {

                                    CreateNewObject(myModel.ExpendRequest, "", self.ExpendRequest);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };

                                    Common.Utilities.ajax("api/ExpendRequest/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.ExpendRequest, response.data[0], self.ExpendRequest);
                                            console.log(self.ExpendRequest.PayType());
                                            //可用不可用状态控制
                                            if (self.ExpendRequest.Canceled() === "Yes"//单据已取消
                                                || self.ExpendRequest.DocStatus() === "Close"//单据已关闭
                                                || (self.ExpendRequest.DocStatus() === "Open"
                                                    && self.ExpendRequest.Approve() === "Yes"
                                                    && self.ExpendRequest.ApproveStatus() !== "Rejected")
                                                || (self.ExpendRequest.UIStatus() !== "New"
                                                    && self.ExpendRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                            ) {
                                                self.OrderEdit(true);  //
                                            } else {
                                                self.OrderEdit(false);
                                            }
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //金额
                amount: ko.observable(0)
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ExpendRequestClose(args);
                        }
                    });
                }
                else {
                    app.ExpendRequestClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ExpendRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());


            };

            //事件处理
            {
                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.ExpendRequest.Canceled("Yes");
                                self.ExpendRequest.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //被删除行的集合
                var DeleteDataList = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.ExpendRequest.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExpendRequest.ExpendTypeCode())) {
                            app.message("请选择支出类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExpendRequest.PayType())) {
                            app.message("请选择支付方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExpendRequest.AccountNumber())) {
                            app.message("请输入收款账号(银行卡号)");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.ExpendRequest.InvCompanyId())) {
                            app.message("请选择所属公司");
                            return false;
                        }
                        if (self.ExpendRequest.PayType() === "银行转账") {
                            if (Common.Utilities.isEmpty(self.ExpendRequest.AcceptingUnit())) {
                                app.message("请输入受理银行");
                                return false;
                            }
                        }
                        console.log(self.ExpendRequest);
                        Common.Utilities.ajax("api/ExpendRequest/Save", ko.toJSON(self.ExpendRequest),
                        
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.ExpendRequest, response.data, self.ExpendRequest);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.ExpendRequest, response.data, options.baseObject);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.ExpendRequest(response.data));
                                        self.isSave(false);
                                        //self.newEvent();
                                    }

                                    //监控是否可编辑
                                    self.OrderEdit(false);
                                    if (self.ExpendRequest.Approve() === "Yes") {
                                        self.OrderEdit(true);
                                    }
                                    if (self.ExpendRequest.Canceled() === "Yes") {
                                        self.OrderEdit(true);
                                    }
                                    if (self.ExpendRequest.ApproveStatus() === "Pending" || self.ExpendRequest.ApproveStatus() === "Approved") {
                                        self.OrderEdit(true);
                                    }
                                    if (self.ExpendRequest.Closed() === "Yes" && self.ExpendRequest.DocStatus() === "Close") {
                                        self.OrderEdit(true);
                                    }
                                    if (self.ExpendRequest.FinalState() === "Finish") {
                                        self.OrderEdit(true);
                                    }
                                    toastr.success('保存成功!');app.loading(false);
                                }
                                else {
                                    app.message(response.data);
                                }
                            },
                            //执行错误
                            function (e) {
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderEdit(false);
                        self.ExpendRequest.Approve("Yes");
                        self.ExpendRequest.UIStatus("Modify");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.ExpendRequest, "", self.ExpendRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.ExpendRequestLineGridView.addRow({
                            DocEntry: self.ExpendRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.ExpendRequest.ExpendRequestLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.ExpendRequest.ExpendRequestLines().concat(DeleteDataList)),
                            DocDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行
                self.deleteLineEvent = function () {
                    try {
                        self.ExpendRequestLineGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                };


                //上传附件操作
                {

                    //上传图片
                    self.uploadComplated = function (fileObject) {
                        try {
                            var path = "";
                            $.ajax({
                                url: "api/ExpendRequest/PaymentAttachmentPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });
                            var filePath = path + "/" + fileObject[0].newFileName;
                            self.ExpendRequest.Attachment(filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除附件
                    self.deleteAttachmentEvent = function () {
                        try {
                            var attachment = self.ExpendRequest.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/ExpendRequest/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            self.ExpendRequest.Attachment(null);
                            self.saveEvent(null, null, function () {
                                Common.Utilities.ajax("api/Upload/deleteFile", JSON.stringify(path + "\\" + attachment));
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //下载图片
                    self.downloadAttachmentEvent = function () {
                        try {
                            var attachment = self.ExpendRequest.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/ExpendRequest/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            Common.Utilities.myXhr({
                                url: "api/download/file",
                                type: 'POST',
                                data: JSON.stringify(path + "\\" + attachment),
                                dataType: "json",
                                contentType: "application/json",
                                async: true,
                                done: function (result) {
                                    app.loading(false);
                                    var fileName = "NewMediaAttachment." + attachment.split('.')[1];
                                    Common.Utilities.saveFile(result, fileName);
                                },
                                fail: function (error) {
                                    app.loading(false);
                                    app.message(error);
                                }
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //显示图片
                    self.showAttaEvent = function (args) {
                        try {

                            var img = $(args).attr("id");
                            $("body #" + img).zoomify();

                        } catch (e) {
                            app.message(e);
                        }
                    };
                    //下载文件
                    self.downloadFileEvent = function (line) {
                        try {
                            Common.Utilities.myXhr({
                                url: "api/download/file",
                                type: 'POST',
                                data: JSON.stringify(line.Attachment()),
                                dataType: "json",
                                contentType: "application/json",
                                async: true,
                                done: function (result) {
                                    app.loading(false);
                                    var fileName = line.Name() + "-template." + line.Attachment().split('.')[1];
                                    Common.Utilities.saveFile(result, fileName);
                                },
                                fail: function (error) {
                                    app.loading(false);
                                    app.message(error);
                                }
                            });

                        } catch (e) {
                            app.message(e);
                        }
                    };
                    //下载文件
                    self.downloadFileEvent = function (line) {
                        try {
                            let href = line.Attachment();
                            var a = document.createElement('a');
                            var event = new MouseEvent('click');

                            a.download = '附件名称';
                            a.href = href;

                            a.dispatchEvent(event);
                        } catch (e) {
                            app.message(e);
                        }
                    };
                    //下载图片
                    self.downloadImgsEvent = function (line) {
                        try {
                            var attachment = self.DisbursePaymentRequest.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/DisbursePaymentRequest/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            Common.Utilities.myXhr({
                                url: "api/download/file",
                                type: 'POST',
                                data: JSON.stringify(path + "\\" + attachment),
                                dataType: "json",
                                contentType: "application/json",
                                async: true,
                                done: function (result) {
                                    app.loading(false);
                                    var fileName = "NewMediaAttachment." + attachment.split('.')[1];
                                    Common.Utilities.saveFile(result, fileName);
                                },
                                fail: function (error) {
                                    app.loading(false);
                                    app.message(error);
                                }
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };
                    //上传文件
                    self.uploadComplatedEvent = function (line, fileObject) {
                        try {
                            line.Attachment(fileObject[0].VirtualDirectory);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                }


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            objType: self.ExpendRequest.ObjectType(),
                            FieldValue: self.ExpendRequest.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        //获取打印服务的地址
                        $.ajax({
                            url: "api/ReportViewer/GetPrintServicesURL",
                            async: false,
                            type: "GET",
                        }).done(function (url) {
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                                        { FieldName: "ReportType", Operation: "EQUAL", ConditionValue: "D", Relationship: "AND" },
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.ExpendRequest.ObjectType() },
                                    ],
                                },
                            };
                            //获取当前订单的打印模板

                            Common.Utilities.ajax("api/PrintServices/GetPrintReport", JSON.stringify(criteria), function (result) {
                                if (result.RecordCount <= 0) {
                                    app.message("报表模板不存在，请联系管理员");
                                    return;
                                }
                                var reportId = result.data[0].ReportId;
                                var queryString = {
                                    "timelint": (new Date()).getTime(),
                                    "ReportId": reportId,
                                    "CurrentUserId": app.user.userId(),
                                    "branchId": app.user.company(),
                                    "Parameters": JSON.stringify({
                                        'ReportId': reportId,
                                        'ReportParameters': [
                                            {
                                                'PlainData': '{DocEntry}',
                                                'ParameterValue': self.ExpendRequest.DocEntry(),
                                            }
                                        ]
                                    })
                                };
                                queryString = Common.Utilities.Base64_Encode(JSON.stringify(queryString));
                                app.loading(false);
                                window.open(url + "?" + queryString);
                            }, function (error) {
                                app.message(error);
                            })
                        }).fail(function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };
            }

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
            {

                /////////////支出类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedExpendTypeNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DataType", Operation: "EQUAL", ConditionValue: "S", Relationship: "AND" }
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/ExpendType/GetRecords",
                                isSingle: true,
                                title: "支出类型",
                                searchField: "名称",
                                primaryKey: "ExpendTypeName",
                                init: {
                                    fields: [
                                        { name: "ExpendTypeCode", description: "代码", width: 80 },
                                        { name: "ExpendTypeName", description: "名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ExpendTypeCode = ko.observable(entity.ExpendTypeCode);
                                    myself.ExpendTypeName = ko.observable(entity.ExpendTypeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.ExpendRequest.ExpendTypeCode(selectedData.ExpendTypeCode);
                                    self.ExpendRequest.ExpendTypeName(selectedData.ExpendTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {
                                    //    //当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.ExpendTypeCode(null);
                                    //    line.ExpendTypeName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeExpendTypeNameEvent = function () {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ExpendTypeName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/ExpendRequest/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.ExpendTypeCode(response.data[0].ExpendTypeCode);
                                    line.ExpendTypeName(response.data[0].ExpendTypeName);
                                } else {
                                    self.selectedExpendTypeNameEvent(line, conditions);
                                }
                            } else {
                                line.ExpendTypeCode(null);
                                line.ExpendTypeName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }
            }
            {
                self.PayTypeSelectChange = function (e) {
                    if (self.ExpendRequest.PayType() != undefined && self.ExpendRequest.PayType() != "银行转账") {
                        self.ExpendRequest.AcceptingUnit(self.ExpendRequest.PayType());
                    }
                    else {
                        self.ExpendRequest.AcceptingUnit("");
                        self.ExpendRequest.AccountNumber("");
                    }
                };
            }
            {

                /////////////所属公司/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectOrganizationNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/Organization/GetOrganizations",
                                isSingle: true,
                                title: "所属公司",
                                searchField: "名称",
                                primaryKey: "InvCompanyName",
                                init: {
                                    fields: [
                                        { name: "InvCompanyId", description: "公司编号", width: 80 },
                                        { name: "InvCompanyName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.InvCompanyId = ko.observable(entity.Code);
                                    myself.InvCompanyName = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.ExpendRequest.InvCompanyId(selectedData.InvCompanyId);
                                    self.ExpendRequest.InvCompanyName(selectedData.InvCompanyName);
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {
                                    //    //当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.ExpendTypeCode(null);
                                    //    line.ExpendTypeName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeOrganizationNameEvent = function () {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.InvCompanyId(response.data[0].InvCompanyId);
                                    line.InvCompanyName(response.data[0].InvCompanyName);
                                } else {
                                    self.selectOrganizationNameEvent(line, conditions);
                                }
                            } else {
                                line.InvCompanyId(null);
                                line.InvCompanyName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }
            }

        };
        return ExpendRequestViewModel;
    });