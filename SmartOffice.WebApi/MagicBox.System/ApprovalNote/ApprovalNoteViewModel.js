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

            //临时审批人
            self.TempApproverList = ko.observableArray();

            //抄送人
            self.TempCarbonCopyList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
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

                            var result = Common.Utilities.ajaxAsync("api/ApprovalNote/GetApproveStageFlow", self.ApprovalNote.DocEntry());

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
                    modelId: self.modelId
                };
                app.ApprovalNoteClose(args);
            };
            /*==============================================================================*/

            //保存
            var saveEvent = function (approveStatus) {
                try {
                    app.loading(true);
                    self.ApprovalNote.ApproveStatus(approveStatus);
                    if (approveStatus === "Approved") {
                        if (self.TempApproverList().length > 0) {
                            for (var i in self.TempApproverList()) {
                                var approver = self.TempApproverList()[i];
                                self.ApprovalNote.TempApproverList(self.ApprovalNote.TempApproverList() + approver.UserId + ",");
                            }
                        }
                        if (self.TempCarbonCopyList().length > 0) {
                            for (var i in self.TempCarbonCopyList()) {
                                var approver = self.TempCarbonCopyList()[i];
                                self.ApprovalNote.TempCarbonCopyList(self.ApprovalNote.TempCarbonCopyList() + approver.UserId + ",");
                            }
                        }
                    }
                    Common.Utilities.ajax("/api/ApprovalNote/Save", ko.toJSON(self.ApprovalNote), function (response) {
                        if (response.RecordCount >= 1) {
                            if (options.Models !== null && options.Models !== undefined && options.Models !== "") {
                                options.Models.remove(options.baseObject);
                            }
                            toastr.success('保存成功!');
                            app.loading(false);
                        }
                        else {
                            self.ApprovalNote.ApproveStatus("Pending");
                            app.message(response.data);
                        }
                    }, function (e) {
                        self.ApprovalNote.ApproveStatus("Pending");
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
                                saveEvent("Approved");
                            }
                        } else {
                            toastr.error("单据验证异常");
                        }
                    }, function () {
                        toastr.warning("单据验证异常");
                    });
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
                                saveEvent("Rejected");
                            }
                        } else {
                            toastr.error("单据验证异常");
                        }
                    }, function () {
                        toastr.warning("单据验证异常");
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //打开原始单据
            self.openSourceOrderEvent = function () {
                try {
                    console.log("看下怎么回事儿");
                    console.log(self.ApprovalNote);
                    var businessOrderNo = self.ApprovalNote.BusinessOrderNo();
                    var businessObjectName = self.ApprovalNote.BusinessObjectName();
                    var businessObjectType = self.ApprovalNote.BusinessObjectType();
                    var busienssObjectHtml = self.ApprovalNote.BusienssObjectHtml();
                    var businessObjectKey = self.ApprovalNote.BusinessOrderKey();
                    if (Common.Utilities.isEmpty(businessObjectName)) return;
                    app.loading(true);
                    var bo = {};
                    console.log("-------------");
                    console.log(businessOrderNo);
                    bo[businessObjectKey] = function () { return businessOrderNo; };
                    console.log(bo);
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
            };


            var selectUser = function (list) {
                var conds = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                ];
                var args = {
                    url: "api/User/GetUsers",
                    isSingle: true,
                    title: "用户",
                    searchField: "用户名称",
                    primaryKey: "UserName",
                    init: {
                        fields: [
                            { name: "UserName", description: "用户名称", width: 250 }
                        ]
                    },
                    model: function (entity) {
                        var myself = this;
                        myself.Choosed = ko.observable(false);
                        myself.UserId = ko.observable(entity.UserId);
                        myself.UserCode = ko.observable(entity.UserCode);
                        myself.UserName = ko.observable(entity.UserName);
                    },
                    searchCriteria: {
                        LoadChildren: "NoLoad",
                        Conditions: conds
                    },
                    selectedCallBack: function (selectedData) {
                        list.push({ UserId: selectedData.UserId, UserName: selectedData.UserName });
                    }
                };
                Common.ChooseFormList.show(app, args);
            }

            //选择审批人事件
            self.selectApproverEvent = function () {
                try {
                    selectUser(self.TempApproverList);
                } catch (e) {
                    app.message(e);
                }
            }

            self.deleteApproverEvent = function (obj) {
                try {
                    self.TempApproverList.remove(obj);
                } catch (e) {
                    app.message(e);
                }
            }

            //选择抄送人事件
            self.selectCarbonCopyEvent = function () {
                try {
                    selectUser(self.TempCarbonCopyList);
                } catch (e) {
                    app.message(e);
                }
            }

            self.deleteCarboncopyEvent = function (obj) {
                try {
                    self.TempCarbonCopyList.remove(obj);
                } catch (e) {
                    app.message(e);
                }
            }

            //审批人及意见
            self.showApproveComments = function (obj) {
                try {
                    console.log(obj);
                    app.loading(true);
                    var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/ApprovalProcess/ApprovalComment.html");

                    var args = {
                        init: {
                            title: "审批意见",
                            data: {
                                Approver: obj.UserName,
                                AppDatetime: obj.AppDatetime,
                                AppComments: obj.AppComments
                            },
                            htmlContent: htmlContent
                        },
                        bindEventHandle: {

                        }
                    };

                    Common.message.ShowCustomer(app, args);
                } catch (e) {
                    app.message(e);
                }
            }
        };
        return ApprovalNoteViewModel;
    });