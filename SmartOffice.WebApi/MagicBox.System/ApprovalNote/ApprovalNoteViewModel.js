require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ApprovalNoteModel: "MagicBox.System/Models/ApprovalNoteModel"
    },
});
define(['Enumerator', 'ApprovalNoteModel'],
    function (Enumerator, ApprovalNoteModel) {
        var ApprovalNoteViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ApprovalNoteInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ApprovalNoteModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //组织框架
            self.ApprovalNote = new myModel.ApprovalNote({});

            self.approvalStage = ko.observableArray();

            //标记是否已经审批过，传给原始单据Form,每个单据只要审批或者拒绝就不允许再修改
            self.IsAfterApprove = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //var $this = $("#" + self.modelId + "Form");
                    //var centerLeft = ($(document.body).width() - $this.width()) / 2;
                    //var centerTop = ($(window).height() - $this.height()) / 2;

                    //$("#" + self.modelId + "Form").css("top", centerTop + "px");
                    //$("#" + self.modelId + "Form").css("left", centerLeft + "px");

                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("/api/ApprovalNote/GetApprovalNotes", JSON.stringify(criteria), function (response) {

                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.ApprovalNote, response.data[0], self.ApprovalNote);
                            self.ApprovalNote.Approver(app.user.userId());
                            self.ApprovalNote.ApproverName(app.user.userName());

                            var request = {
                                approveNoteEntry: self.ApprovalNote.DocEntry()
                            };
                            var result = Common.Utilities.ajaxAsync("api/ApprovalTemplate/GetApprovalStage", request);

                            ko.mapping.fromJS(result, {}, self.approvalStage);

                            if (self.ApprovalNote.ApproveStatus() !== 'Pending') {
                                self.IsAfterApprove(true);
                            }
                        }
                        app.loading(false);
                    }, function (error) { throw error; });


                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                //if (self.isSave()) {
                //    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                //        if (result) {
                //            app.ApprovalNoteClose(args);
                //        }
                //    });
                //}
                //else {
                app.ApprovalNoteClose(args);
                //}
            };
            /*==============================================================================*/

            //保存
            var saveEvent = function () {
                try {
                    //debugger;
                    app.loading(true);
                    Common.Utilities.ajax("/api/ApprovalNote/Save", ko.toJSON(self.ApprovalNote), function (response) {
                        if (response.RecordCount >= 1) {
                            //Common.Utilities.InitNewObject(myModel.ApprovalNote, response.data, self.ApprovalNote);
                            //if (options.Method === "Search") {
                            //    //Common.Utilities.InitNewObject(myModel.ApprovalNote, response.data, options.baseObject);
                            //    for (var item in options.Models()) {
                            //        if (!!!options.Models()[item].BusinessOrderNo()) {
                            //            //options.Models.remove(options[item]);     
                            //            options.Models.splice(item,1)
                            //        }
                            //    }
                            //}
                            if (options.Models !== null && options.Models !== undefined && options.Models != "") {
                                options.Models.remove(options.baseObject);
                            }
                            //debugger;
                            toastr.success('保存成功!'); app.loading(false);
                        }
                        else {
                            throw response.data;
                        }
                    }, function (e) {
                        app.message(e);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //同意事件
            self.approvedEvent = function () {
                try {
                    //验证状态
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: self.ApprovalNote.DocEntry() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("/api/ApprovalNote/GetApprovalNotes", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            if (response.data[0].ApproveStatus !== 'Pending') {
                                Common.Utilities.InitNewObject(myModel.ApprovalNote, response.data, self.ApprovalNote);
                                toastr.warning("该审批已经处理完成");
                            }
                            else {
                                self.ApprovalNote.ApproveStatus("Approved");
                                saveEvent();
                            }
                        } else {
                            toastr.error("单据验证异常");
                        }
                    }, function () {
                        toastr.warning("单据验证异常");
                    });
                    //self.closing();

                } catch (e) {
                    app.message(e);
                }
            };

            //拒绝事件
            self.rejectedEvent = function () {
                try {
                    //验证状态
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: self.ApprovalNote.DocEntry() }
                            ]
                        }
                    };
                    Common.Utilities.ajax("/api/ApprovalNote/GetApprovalNotes", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            if (response.data[0].ApproveStatus !== 'Pending') {
                                Common.Utilities.InitNewObject(myModel.ApprovalNote, response.data, self.ApprovalNote);
                                toastr.warning("该审批已经处理完成");
                            }
                            else {
                                self.ApprovalNote.ApproveStatus("Rejected");
                                saveEvent();
                            }
                        } else {
                            toastr.error("单据验证异常");
                        }
                    }, function () {
                        toastr.warning("单据验证异常");
                    });
                    //self.closing();
                } catch (e) {
                    app.message(e);
                }
            };

            //打开原始单据
            self.openSourceOrderEvent = function () {
                try {
                    var businessOrderNo = self.ApprovalNote.BusinessOrderNo();
                    var businessObjectName = self.ApprovalNote.BusinessObjectName();
                    var businessObjectType = self.ApprovalNote.BusinessObjectType();
                    var busienssObjectHtml = self.ApprovalNote.BusienssObjectHtml();
                    var businessObjectKey = self.ApprovalNote.BusinessOrderKey();
                    if (Common.Utilities.isEmpty(businessObjectName)) return;
                    app.loading(true);
                    var bo = {};
                    bo[businessObjectKey] = function () { return businessOrderNo; };
                    var args = {
                        app: app,
                        Method: "SearchApproved",
                        BusinessObjectName: businessObjectName,
                        BusinessObjectType: requirejs(businessObjectType),
                        html: busienssObjectHtml,// "MagicBox.System/ApprovalNote/ApprovalNote.html",
                        Models: null,
                        baseObject: bo,
                        baseFrom: "approveNote"
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //上传附件
            self.uploadComplatedEvent = function (obj, files) {
                try {
                    obj.AttachmentPath(files[0].filePath);
                    obj.AttachmentName(files[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            }
        };
        return ApprovalNoteViewModel;
    });