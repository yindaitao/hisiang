require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel",
    },
});
define(['Enumerator', 'ReimbursementRequestModel', 'ChooseFormList'],
    function (Enumerator, ReimbursementRequestModel, ChooseFormList) {
        var ReimbursementRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ReimbursementRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ReimbursementRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.ReimbursementRequest = new myModel.ReimbursementRequest({});

            //列表
            self.ReimbursementRequestLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                    }

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.ReimbursementRequestLineGridView.initializer({
                            objectName: "ReimbursementRequestLineGridView",
                            tableId: self.modelId + "-line-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestLine,
                            models: self.ReimbursementRequest.ReimbursementRequestLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.ReimbursementRequestLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.ReimbursementRequest.Canceled() === "Yes"//单据已取消
                                    || self.ReimbursementRequest.DocStatus() === "Close"//单据已关闭
                                    || Common.Utilities.isEmpty(self.ReimbursementRequest.Attachment()) === false
                                    //已上传附件
                                    || (self.ReimbursementRequest.DocStatus() === "Open"
                                        && self.ReimbursementRequest.Approve() === "Yes"
                                        && self.ReimbursementRequest.ApproveStatus() !== "Rejected")
                                    || (self.ReimbursementRequest.UIStatus() !== "New"
                                        && self.ReimbursementRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) {
                                    self.OrderEdit(true);  //
                                } else {
                                    self.OrderEdit(false);
                                }
                                app.loading(false);
                            }
                            else
                                app.loading(true);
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

                            for (var i in self.ReimbursementRequest.ReimbursementRequestLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestLines()[i];
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.Total())).toFixed(2));
                                //self.sum.openAmount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.Total())).toFixed(2));
                            }

                            //记录状态
                            var uiStatus = self.ReimbursementRequest.UIStatus();
                            var status = self.ReimbursementRequest.Status();

                            self.ReimbursementRequest.Amount(self.sum.amount());
                            //self.ReimbursementRequest.OpenAmount(self.sum.amount());

                            //回写状态
                            self.ReimbursementRequest.UIStatus(uiStatus);
                            self.ReimbursementRequest.Status(status);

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
                            app.ReimbursementRequestClose(args);
                        }
                    });
                }
                else {
                    app.ReimbursementRequestClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ReimbursementRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }

            //事件处理
            {
                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.ReimbursementRequest.Canceled("Yes");
                                self.ReimbursementRequest.UIStatus("Modify");
                                save();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //被删除行的集合
                var DeleteDataList = [];

                //单据保存
                {
                    var save = function () {
                        app.loading(true);
                        Common.Utilities.ajax("/api/ReimbursementRequest/Save", ko.toJSON(self.ReimbursementRequest),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data, self.ReimbursementRequest);
                                    if (options.Method === "Search") {
                                        Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data, options.baseObject);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.ReimbursementRequest(response.data));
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
                    }

                    //保存事件
                    self.saveEvent = function (myself, event, callback) {
                        try {
                            var sd = self.ReimbursementRequest;
                            //判断客户
                            if (Common.Utilities.isEmpty(sd.BPCode())) {
                                app.message("客户不能为空！！");
                                return;

                            }
                            var lines = sd.ReimbursementRequestLines();
                            if (lines.length === 0) {
                                app.message("请添加业务单据！！");
                                return;
                            }
                            for (var item in lines) {
                                //判断填写金额  与单据未清金额
                                var temp1 = parseFloat(lines[item].TempBalance());
                                var temp2 = parseFloat(lines[item].Total());
                                if (temp2 > temp1) {
                                    app.message("业务单据填写的金额大于订单的未清金额，请重新填写！！");
                                    return;
                                }
                            }

                            //判断附件是否存在
                            if (Common.Utilities.isEmpty(sd.Attachment())) {
                                app.message("没有上传打款截图，是否继续", "YesNo", function (result) {
                                    if (result) {
                                        save();
                                    }
                                });
                            } else {
                                save();
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.ReimbursementRequest, "", self.ReimbursementRequest);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加未清数据
                {

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.ReimbursementRequestLineGridView.addRow({
                                DocEntry: line.DocEntry,
                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                BaseType: "SalesOrder",
                                BaseEntry: line.DocEntry,
                                Total: line.OpenDocTotal,
                                TempBalance: line.OpenDocTotal,
                                Remarks: null,
                                UIStatus: "New",
                                LineStatus: "Open"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //删除行-业务单据
                self.deleteLineEvent = function () {
                    try {
                        self.ReimbursementRequestLineGridView.deleteRow();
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
                                url: "api/ReimbursementRequest/PaymentAttachmentPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });
                            var filePath = path + "/" + fileObject[0].newFileName;
                            self.ReimbursementRequest.Attachment(filePath);
                        } catch (e) {
                            app.message(e);
                        }
                    }
                    

                    //删除附件
                    self.deleteAttachmentEvent = function () {
                        try {
                            var attachment = self.ReimbursementRequest.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/ReimbursementRequest/physicalPath",
                                async: false,
                                type: "GET",
                            }).done(function (response) {
                                path = response;
                            }).fail(function (e) {
                                throw e;
                            });

                            self.ReimbursementRequest.Attachment(null);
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
                            var attachment = self.ReimbursementRequest.Attachment();
                            attachment = attachment.split('/')[1];
                            var path = "";
                            $.ajax({
                                url: "api/ReimbursementRequest/physicalPath",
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
                }


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            objType: self.ReimbursementRequest.ObjectType(),
                            FieldValue: self.ReimbursementRequest.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
            {


            }

        }
        return ReimbursementRequestViewModel;
    });