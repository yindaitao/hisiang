require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementModel: "Views/Models/ReimbursementModel",
    },
});
define(['Enumerator', 'ReimbursementModel', 'ChooseFormList'],
    function (Enumerator, ReimbursementModel, ChooseFormList) {
        var ReimbursementViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ReimbursementInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ReimbursementModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Reimbursement = new myModel.Reimbursement({});

            //列表
            self.ReimbursementLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);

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
                                    Common.Utilities.ajax("api/Reimbursement/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.Reimbursement, response.data[0], self.Reimbursement);

                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.ReimbursementLineGridView.initializer({
                            objectName: "ReimbursementLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementLine,
                            models: self.Reimbursement.ReimbursementLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.ReimbursementLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.Reimbursement.Canceled() === "Yes"//单据已取消
                                    || self.Reimbursement.DocStatus() === "Close"//单据已关闭
                                    || (self.Reimbursement.DocStatus() === "Open"
                                        && self.Reimbursement.Approve() === "Yes"
                                        && self.Reimbursement.ApproveStatus() !== "Rejected")
                                    || (self.Reimbursement.UIStatus() !== "New"
                                        && self.Reimbursement.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) {
                                    self.OrderEdit(true);  //
                                } else {
                                    self.OrderEdit(false);
                                }
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    var isCalculateRunning = true;
                    {
                        //总计金额
                        ko.computed(function () {
                            self.sum.amount(0);//金额

                            for (var i in self.Reimbursement.ReimbursementLines()) {
                                var line = self.Reimbursement.ReimbursementLines()[i];
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                            }

                            //记录状态
                            var uiStatus = self.Reimbursement.UIStatus();
                            var status = self.Reimbursement.Status();

                            self.Reimbursement.Amount(self.sum.amount());

                            //回写状态
                            self.Reimbursement.UIStatus(uiStatus);
                            self.Reimbursement.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            self.sum = {
                //金额
                amount: ko.observable(0),
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ReimbursementClose(args);
                        }
                    });
                }
                else {
                    app.ReimbursementClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Reimbursement"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
            }

            //事件处理
            {
                //图片展示
                self.imgShowEvent = function (value) {
                    var args = {
                        url: value.Imgs(),
                        isSingle: true,
                        title: "图片展示",
                        searchField: "",
                        primaryKey: "ImageListShow",
                        init: {}
                    };
                    Common.ImageListShow.show(app, args);
                };
                //删除事件(作废处理)
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Reimbursement.Canceled("Yes");
                                self.Reimbursement.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };
                //完结事件(完结处理)
                self.finalEvent = function () {
                    try {
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Reimbursement.Canceled("No");
                                self.Reimbursement.Closed("Yes");
                                self.Reimbursement.DocStatus("Close");
                                self.Reimbursement.UIStatus("Modify");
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
                        Common.Utilities.ajax("api/Reimbursement/Save", ko.toJSON(self.Reimbursement),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    //Common.Utilities.InitNewObject(myModel.Reimbursement, response.data, self.Reimbursement);
                                    //if (options.Method === "Search") {
                                    //    Common.Utilities.InitNewObject(myModel.Reimbursement, response.data, options.baseObject);
                                    //}
                                    //else {
                                    //    options.Models.splice(0, 0, new myModel.Reimbursement(response.data));
                                    //    self.newEvent();
                                    //}
                                    app.message("保存成功！");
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
                        self.Reimbursement.Approve("Yes");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.ReimbursementLineGridView.addRow({
                            DocEntry: self.Reimbursement.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                            DocDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //删除行
                self.deleteLineEvent = function () {
                    try {
                        self.ReimbursementLineGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }


                //上传附件操作
                {

                    //上传图片
                    self.uploadComplated = function (fileObject) {
                        try {
                            var path = "";
                            $.ajax({
                                url: "api/Reimbursement/PaymentAttachmentPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });
                            var filePath = path + "/" + fileObject[0].newFileName;
                            self.Reimbursement.Attachment(filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //删除附件
                    self.deleteAttachmentEvent = function () {
                        try {
                            var attachment = self.Reimbursement.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/Reimbursement/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            self.Reimbursement.Attachment(null);
                            self.saveEvent(null, null, function () {
                                Common.Utilities.ajax("api/Upload/deleteFile", JSON.stringify(path + "\\" + attachment));
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //下载图片
                    self.downloadAttachmentEvent = function () {
                        try {
                            var attachment = self.Reimbursement.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/Reimbursement/physicalPath",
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
                    }

                    //显示图片
                    self.showAttaEvent = function (args) {
                        try {

                            var img = $(args).attr("id");
                            $("body #" + img).zoomify();

                        } catch (e) {
                            app.message(e);
                        }
                    }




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
                    }
                    //下载文件
                    self.downloadFileEvent = function (line) {
                        try {
                            let href = line.Attachment();
                            var a = document.createElement('a');
                            var event = new MouseEvent('click');

                            a.download = '附件名称';
                            a.href = href

                            a.dispatchEvent(event)


                        } catch (e) {
                            app.message(e);
                        }
                    }
                    //下载图片
                    self.downloadImgsEvent = function (line) {
                        try {
                            var attachment = self.DisbursePayment.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/DisbursePayment/physicalPath",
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
                    }
                    //上传文件
                    self.uploadComplatedEvent = function (line, fileObject) {
                        try {
                            line.Attachment(fileObject[0].VirtualDirectory);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                }


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var request = {
                            businessType: self.Reimbursement.ObjectType(),
                            businessOrderNo: self.Reimbursement.DocEntry()
                        };
                        console.log(request)
                        Common.BusinessLogic.approveFlow(request);
                    } catch (e) {
                        app.message(e);
                    }
                };
                //打印事件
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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.ReimbursementRequest.ObjectType() },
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
                                                'ParameterValue': self.ReimbursementRequest.DocEntry(),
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

                /////////////报销类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedReimbursementTypeNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/ReimbursementType/GetRecords",
                                isSingle: true,
                                title: "报销类型",
                                searchField: "名称",
                                primaryKey: "ReimbursementTypeName",
                                init: {
                                    fields: [
                                        { name: "ReimbursementTypeCode", description: "代码", width: 80 },
                                        { name: "ReimbursementTypeName", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                    myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.ReimbursementTypeCode(selectedData.ReimbursementTypeCode);
                                    line.ReimbursementTypeName(selectedData.ReimbursementTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.ReimbursementTypeCode(null);
                                        line.ReimbursementTypeName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //执行人的值改变时触发
                    self.changeReimbursementTypeNameEvent = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value },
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
                                if (response.RecordCount === 1) {
                                    line.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                    line.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                } else {
                                    self.selectedReimbursementTypeNameEvent(line, conditions)
                                }
                            } else {
                                line.ReimbursementTypeCode(null);
                                line.ReimbursementTypeName(null);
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
            {
                self.PayTypeSelectChange = function (e) {
                    if (self.Reimbursement.PayType() != undefined && self.Reimbursement.PayType() != "银行转账") {
                        self.Reimbursement.AcceptingUnit(self.Reimbursement.PayType());
                    }
                    else {
                        self.Reimbursement.AcceptingUnit("");
                        self.Reimbursement.AccountNumber("");
                    }
                };
            }
        };
        return ReimbursementViewModel;
    });