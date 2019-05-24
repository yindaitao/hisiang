require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExpendTypeModel: "Views/Models/ExpendTypeModel",
    },
});
define(['Enumerator', 'ExpendTypeModel', 'ChooseFormList'],
    function (Enumerator, ExpendTypeModel, ChooseFormList) {
        var ExpendTypeViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ExpendTypeInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ExpendTypeModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.ExpendType = new myModel.ExpendType({});

            //列表
            self.ExpendTypeLineGridView = new MagicBox.GridView();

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

                                    CreateNewObject(myModel.ExpendType, "", self.ExpendType);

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
                                    Common.Utilities.ajax("api/ExpendType/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.ExpendType, response.data[0], self.ExpendType);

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
                amount: ko.observable(0),
            }

            //关闭
            self.closing = function (data, event) {

                console.log(self.ExpendType);



                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ExpendTypeClose(args);
                        }
                    });
                }
                else {
                    app.ExpendTypeClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ExpendType"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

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
                                self.ExpendType.Canceled("Yes");
                                self.ExpendType.UIStatus("Modify");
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
                        console.log(self.ExpendType);
                        Common.Utilities.ajax("api/ExpendType/Save", ko.toJSON(self.ExpendType),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.ExpendType, response.data, self.ExpendType);
                                    if (options.Method === "Search") {
                                        Common.Utilities.InitNewObject(myModel.ExpendType, response.data, options.baseObject);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.ExpendType(response.data));
                                        self.newEvent();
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
                }

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.ExpendType.Approve("Yes");
                        self.ExpendType.UIStatus("Modify");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        console.log("")

                        CreateNewObject(myModel.ExpendType, "", self.ExpendType);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.ExpendTypeLineGridView.addRow({
                            DocEntry: self.ExpendType.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.ExpendType.ExpendTypeLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.ExpendType.ExpendTypeLines().concat(DeleteDataList)),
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
                        self.ExpendTypeLineGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }


                //上传附件操作
                //{

                //    //上传图片
                //    self.uploadComplated = function (fileObject) {
                //        try {
                //            var path = "";
                //            $.ajax({
                //                url: "api/ExpendType/PaymentAttachmentPath",
                //                async: false,
                //                type: "GET",
                //            }).done(function (response) {
                //                path = response;
                //            }).fail(function (e) {
                //                throw e;
                //            });
                //            var filePath = path + "/" + fileObject[0].newFileName;
                //            self.ExpendType.Attachment(filePath);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }


                //    //删除附件
                //    self.deleteAttachmentEvent = function () {
                //        try {
                //            var attachment = self.ExpendType.Attachment();
                //            attachment = attachment.split('/')[1];
                //            var path = "";
                //            $.ajax({
                //                url: "api/ExpendType/physicalPath",
                //                async: false,
                //                type: "GET",
                //            }).done(function (response) {
                //                path = response;
                //            }).fail(function (e) {
                //                throw e;
                //            });

                //            self.ExpendType.Attachment(null);
                //            self.saveEvent(null, null, function () {
                //                Common.Utilities.ajax("api/Upload/deleteFile", JSON.stringify(path + "\\" + attachment));
                //            });
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }

                //    //下载图片
                //    self.downloadAttachmentEvent = function () {
                //        try {
                //            var attachment = self.ExpendType.Attachment();
                //            attachment = attachment.split('/')[1];
                //            var path = "";
                //            $.ajax({
                //                url: "api/ExpendType/physicalPath",
                //                async: false,
                //                type: "GET",
                //            }).done(function (response) {
                //                path = response;
                //            }).fail(function (e) {
                //                throw e;
                //            });

                //            Common.Utilities.myXhr({
                //                url: "api/download/file",
                //                type: 'POST',
                //                data: JSON.stringify(path + "\\" + attachment),
                //                dataType: "json",
                //                contentType: "application/json",
                //                async: true,
                //                done: function (result) {
                //                    app.loading(false);
                //                    var fileName = "NewMediaAttachment." + attachment.split('.')[1];
                //                    Common.Utilities.saveFile(result, fileName);
                //                },
                //                fail: function (error) {
                //                    app.loading(false);
                //                    app.message(error);
                //                }
                //            });
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }

                //    //显示图片
                //    self.showAttaEvent = function (args) {
                //        try {

                //            var img = $(args).attr("id");
                //            $("body #" + img).zoomify();

                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }
                //    //下载文件
                //    self.downloadFileEvent = function (line) {
                //        try {
                //            Common.Utilities.myXhr({
                //                url: "api/download/file",
                //                type: 'POST',
                //                data: JSON.stringify(line.Attachment()),
                //                dataType: "json",
                //                contentType: "application/json",
                //                async: true,
                //                done: function (result) {
                //                    app.loading(false);
                //                    var fileName = line.Name() + "-template." + line.Attachment().split('.')[1];
                //                    Common.Utilities.saveFile(result, fileName);
                //                },
                //                fail: function (error) {
                //                    app.loading(false);
                //                    app.message(error);
                //                }
                //            });

                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }
                //    //下载文件
                //    self.downloadFileEvent = function (line) {
                //        try {
                //            let href = line.Attachment();
                //            var a = document.createElement('a');
                //            var event = new MouseEvent('click');

                //            a.download = '附件名称';
                //            a.href = href

                //            a.dispatchEvent(event)


                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }
                //    //下载图片
                //    self.downloadImgsEvent = function (line) {
                //        try {
                //            var attachment = self.DisbursePaymentType.Attachment();
                //            attachment = attachment.split('/')[1];
                //            var path = "";
                //            $.ajax({
                //                url: "api/DisbursePaymentType/physicalPath",
                //                async: false,
                //                type: "GET",
                //            }).done(function (response) {
                //                path = response;
                //            }).fail(function (e) {
                //                throw e;
                //            });

                //            Common.Utilities.myXhr({
                //                url: "api/download/file",
                //                type: 'POST',
                //                data: JSON.stringify(path + "\\" + attachment),
                //                dataType: "json",
                //                contentType: "application/json",
                //                async: true,
                //                done: function (result) {
                //                    app.loading(false);
                //                    var fileName = "NewMediaAttachment." + attachment.split('.')[1];
                //                    Common.Utilities.saveFile(result, fileName);
                //                },
                //                fail: function (error) {
                //                    app.loading(false);
                //                    app.message(error);
                //                }
                //            });
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }
                //    //上传文件
                //    self.uploadComplatedEvent = function (line, fileObject) {
                //        try {
                //            line.Attachment(fileObject[0].VirtualDirectory);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }

                //}


                //    //审批过程
                //    self.approveProcessEvent = function () {
                //        try {
                //            var criteria = {
                //                objType: self.ExpendType.ObjectType(),
                //                FieldValue: self.ExpendType.DocEntry()
                //            };
                //            Common.BusinessLogic.approveFlow(criteria);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }

                //}

                //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
                //{

                /////////////支出类型/////////////////////////////////////////////////////////
                //{
                //    //获取执行人
                //    self.selectedExpendTypeNameEvent = function (line, conditions) {
                //        try {
                //            var conds = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                //            ];
                //            //if (conditions) {
                //            //    conds = conditions;
                //            //}
                //            var args = {
                //                url: "api/ExpendType/GetRecords",
                //                isSingle: true,
                //                title: "支出类型",
                //                searchField: "名称",
                //                primaryKey: "ExpendTypeName",
                //                init: {
                //                    fields: [
                //                        { name: "ExpendTypeCode", description: "代码", width: 80 },
                //                        { name: "ExpendTypeName", description: "名称", width: 250 },
                //                    ]
                //                },
                //                model: function (entity) {
                //                    var myself = this;
                //                    myself.Choosed = ko.observable(false);
                //                    myself.ExpendTypeCode = ko.observable(entity.ExpendTypeCode);
                //                    myself.ExpendTypeName = ko.observable(entity.ExpendTypeName);
                //                },
                //                searchCriteria: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conds
                //                },
                //                selectedCallBack: function (selectedData) {
                //                    self.ExpendType.ExpendTypeCode(selectedData.ExpendTypeCode);
                //                    self.ExpendType.ExpendTypeName(selectedData.ExpendTypeName);
                //                },
                //                noSelectedValueCallBack: function () {
                //                    //if (conditions) {
                //                    //    //当触发的事件不是值变化触发时，就不需要清楚数据
                //                    //    line.ExpendTypeCode(null);
                //                    //    line.ExpendTypeName(null);
                //                    //}
                //                }
                //            }
                //            Common.ChooseFormList.show(app, args);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    }

                //    //执行人的值改变时触发
                //    self.changeExpendTypeNameEvent = function () {
                //        try {
                //            app.loading(true);
                //            var conditions = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                //                { FieldName: "ExpendTypeName", Operation: "CONTAIN", ConditionValue: value },
                //            ];
                //            var criteria = {
                //                type: "Search",
                //                Parameter: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conditions,
                //                },
                //            };
                //            var response = Common.Utilities.ajaxAsync("api/ExpendType/GetRecords", criteria);
                //            if (response.RecordCount >= 1) {
                //                if (response.RecordCount === 1) {
                //                    line.ExpendTypeCode(response.data[0].ExpendTypeCode);
                //                    line.ExpendTypeName(response.data[0].ExpendTypeName);
                //                } else {
                //                    self.selectedExpendTypeNameEvent(line, conditions)
                //                }
                //            } else {
                //                line.ExpendTypeCode(null);
                //                line.ExpendTypeName(null);
                //                app.message("您输入的值不存在，请重新输入");
                //            }
                //        }
                //        catch (e) {
                //            app.message(e);
                //        } finally {
                //            app.loading(false);
                //        }
                //    }
                //}


                //}

            }
            return ExpendTypeViewModel;
        } });