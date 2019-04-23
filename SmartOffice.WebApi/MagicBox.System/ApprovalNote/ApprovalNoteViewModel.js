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
                                templateId: self.ApprovalNote.Template(),
                                businessType:self.ApprovalNote.businessType(),
                                businessOrderNo: self.ApprovalNote.BusinessOrderNo()
                            };
                            var result = Common.Utilities.ajaxAsync("api/ApprovalTemplate/GetApprovalStage", request);

                            ko.mapping.fromJS(result, {}, self.approvalStage);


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
                            app.message("保存成功！");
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
                    //判断审批意见不能为空！
                    if (Common.Utilities.isEmpty(self.ApprovalNote.ApprovalComments())) {
                        app.message("审批意见不能为空！！");
                        return;
                    }
                    self.ApprovalNote.ApproveStatus("Approved");
                    saveEvent();
                    //self.closing();

                } catch (e) {
                    app.message(e);
                }
            };

            //拒绝事件
            self.rejectedEvent = function () {
                try {
                    //判断审批意见不能为空！
                    if (Common.Utilities.isEmpty(self.ApprovalNote.ApprovalComments())) {
                        app.message("审批意见不能为空！！");
                        return;
                    }
                    self.ApprovalNote.ApproveStatus("Rejected");
                    saveEvent();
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
                        Method: "Search",
                        BusinessObjectName: businessObjectName,
                        BusinessObjectType: requirejs(businessObjectType),
                        html: busienssObjectHtml,// "MagicBox.System/ApprovalNote/ApprovalNote.html",
                        Models: null,
                        baseObject: bo
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return ApprovalNoteViewModel;
    });