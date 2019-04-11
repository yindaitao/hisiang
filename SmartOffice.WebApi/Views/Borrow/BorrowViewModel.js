require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BorrowModel: "Views/Models/BorrowModel",
    },
});
define(['Enumerator', 'BorrowModel', 'ChooseFormList'],
    function (Enumerator, BorrowModel, ChooseFormList) {
        var BorrowViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BorrowInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BorrowModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Borrow = new myModel.Borrow({});

            //列表
            self.BorrowLineGridView = new MagicBox.GridView();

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
                                    CreateNewObject(myModel.Borrow, "", self.Borrow);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() },
                                            ],
                                        },
                                    };
                                    Common.Utilities.ajax("api/Borrow/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.Borrow, response.data[0], self.Borrow);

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
                        self.BorrowLineGridView.initializer({
                            objectName: "BorrowLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.BorrowLine,
                            models: self.Borrow.BorrowLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.BorrowLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.Borrow.Canceled() === "Yes"//单据已取消
                                    || self.Borrow.DocStatus() === "Close"//单据已关闭
                                    || (self.Borrow.DocStatus() === "Open"
                                        && self.Borrow.Approve() === "Yes"
                                        && self.Borrow.ApproveStatus() !== "Rejected")
                                    || (self.Borrow.UIStatus() !== "New"
                                        && self.Borrow.UIStatus() === "Orignal")//进入审核并且示被拒绝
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

                            for (var i in self.Borrow.BorrowLines()) {
                                var line = self.Borrow.BorrowLines()[i];
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.Amount())).toFixed(2));
                            }

                            //记录状态
                            var uiStatus = self.Borrow.UIStatus();
                            var status = self.Borrow.Status();

                            self.Borrow.Amount(self.sum.amount());

                            //回写状态
                            self.Borrow.UIStatus(uiStatus);
                            self.Borrow.Status(status);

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
                            app.BorrowClose(args);
                        }
                    });
                }
                else {
                    app.BorrowClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Borrow"));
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
                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Borrow.Canceled("Yes");
                                self.Borrow.UIStatus("Modify");
                                save();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //被删除行的集合
                var DeleteDataList = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        Common.Utilities.ajax("api/Borrow/Add", ko.toJSON(self.Borrow),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Borrow, response.data, self.Borrow);
                                    if (options.Method === "Search") {
                                        Common.Utilities.InitNewObject(myModel.Borrow, response.data, options.baseObject);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                        self.newEvent();
                                    }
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
                }

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.Borrow.Approve("Yes");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Borrow, "", self.Borrow);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.BorrowLineGridView.addRow({
                            DocEntry: self.Borrow.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Borrow.BorrowLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Borrow.BorrowLines().concat(DeleteDataList)),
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
                        self.BorrowLineGridView.deleteRow();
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
                                url: "api/Borrow/PaymentAttachmentPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });
                            var filePath = path + "/" + fileObject[0].newFileName;
                            self.Borrow.Attachment(filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //删除附件
                    self.deleteAttachmentEvent = function () {
                        try {
                            var attachment = self.Borrow.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/Borrow/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            self.Borrow.Attachment(null);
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
                            var attachment = self.Borrow.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/Borrow/physicalPath",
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
                        var criteria = {
                            objType: self.Borrow.ObjectType(),
                            FieldValue: self.Borrow.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
            {

                /////////////报销类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedBorrowTypeNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BorrowType/GetRecords",
                                isSingle: true,
                                title: "报销类型",
                                searchField: "名称",
                                primaryKey: "BorrowTypeName",
                                init: {
                                    fields: [
                                        { name: "BorrowTypeCode", description: "代码", width: 80 },
                                        { name: "BorrowTypeName", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BorrowTypeCode = ko.observable(entity.BorrowTypeCode);
                                    myself.BorrowTypeName = ko.observable(entity.BorrowTypeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.BorrowTypeCode(selectedData.BorrowTypeCode);
                                    line.BorrowTypeName(selectedData.BorrowTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.BorrowTypeCode(null);
                                        line.BorrowTypeName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //执行人的值改变时触发
                    self.changeBorrowTypeNameEvent = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BorrowTypeName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BorrowType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.BorrowTypeCode(response.data[0].BorrowTypeCode);
                                    line.BorrowTypeName(response.data[0].BorrowTypeName);
                                } else {
                                    self.selectedBorrowTypeNameEvent(line, conditions)
                                }
                            } else {
                                line.BorrowTypeCode(null);
                                line.BorrowTypeName(null);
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

        }
        return BorrowViewModel;
    });