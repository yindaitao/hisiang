require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ChanceModel: "Views/Models/ChanceModel",
        CaseViewModel: "Views/Case/CaseViewModel"
    }
});
define(['Enumerator', 'ChanceModel', 'CaseViewModel'],
    function (Enumerator, ChanceModel, CaseViewModel) {
        var ChanceViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ChanceInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ChanceModel();
            //收款核销
            self.Chance = new myModel.Chance({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Chance, "", self.Chance);
                                    flagData(true);
                                }
                                break;
                            case "Customer"://Customer创建订单
                                {
                                    CreateNewObject(myModel.Chance, "", self.Chance);
                                    self.Chance.BaseType(options.baseObject.basetype);
                                    self.Chance.BaseEntry(options.baseObject.bpc);
                                    flagData(true);
                                }
                                break;
                            case "CustomerSeach":
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry, Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Chance/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Chance, response.data[0], self.Chance);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        flagData(false);
                                        app.message(error);
                                    });
                                }
                                break;
                            default:// "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }
                    }


                    //gridView 加载数据状态
                    ko.computed(function () {
                        //var State = self.ChanceLineGridView.loading();
                        if (flagData() === true) {// && State === false) {
                            if ((self.Chance.ChanceStatus() !== "ToBeConfirmed")
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    //{
                    //    //行数据计算
                    //    ko.computed(function () {
                    //        console.log("line computed");

                    //        self.ChancePaymentTerms([]);

                    //        if (self.Chance.UIStatus() !== "Original") {
                    //            self.Chance.SumAmount(0);
                    //            self.Chance.ChancePaymentTerms().forEach(function (line) {
                    //                console.log("line computed salesOrderLine");
                    //                if (line.UIStatus() !== "Delete") {
                    //                    self.ChancePaymentTerms.push(line);
                    //                    self.Chance.SumAmount(Common.Convert.ToDouble(self.Chance.SumAmount()).Digits2() + Common.Convert.ToDouble(line.Amount()).Digits2());
                    //                }
                    //            });
                    //        }
                    //    });

                    //}







                }
                catch (e) {
                    app.message(e);
                }
            };

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();

                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/Chance/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Chance, response.data[0], self.Chance);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ChanceClose(args);
                        }
                    });
                }
                else {
                    app.ChanceClose(args);
                }
            };


            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Chance"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Chance.Canceled("Yes");
                                self.Chance.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        console.log("save");
                        Common.Utilities.ajax("api/Chance/Save", ko.toJSON(self.Chance),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    dataloading(response.data.DocEntry);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        //options.Models.splice(0, 0, new myModel.Chance(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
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

                //有效事件
                self.toValidEvent = function () {
                    self.Chance.ChanceStatus("Valid");
                    self.saveEvent();
                }

                //无效事件
                self.toInvalidEvent = function () {
                    self.Chance.ChanceStatus("Invalid");
                    self.saveEvent();
                }

                //线索转商机
                self.toCaseEvent = function () {
                    try {
                        var baseObject = { docentry: self.Chance.DocEntry(), basetype: self.Chance.BaseType(), baseEntry: self.Chance.BaseEntry() };
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Case",
                            BusinessObjectType: CaseViewModel,
                            html: "Views/Case/Case.html",
                            Method: "Chance",//New And Search
                            //Models: self.CaseList,
                            baseObject: baseObject,
                            callback: function () {
                                //self.ContactListGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);

                    } catch (e) {
                        app.message(e);
                    }

                }


                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Chance.Approve("Yes");
                        self.Chance.ApproveStatus("Pending");
                        self.Chance.ApproveComments(parseInt(self.Chance.ApproveComments()) + 1);
                        self.Chance.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Chance, "", self.Chance);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //上传文件
                self.uploadComplatedEvent = function (obj, files) {
                    try {
                        console.log(files);
                        obj.FilePath(files[0].filePath);
                        obj.Attachment(files[0].rawFileName);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Chance.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Chance.DocEntry()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.Chance.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/Chance/GetRecords", self.Chance.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };
            }

            //漏斗
            {


                /////////////客户来源/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectSourceEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Source/GetRecords",
                                isSingle: true,
                                title: "行业",
                                searchField: "名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
                                        { name: "Name", description: "名称", width: 250 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.SourceCode(selectedData.Code);
                                    obj.SourceName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SourceCode(null);
                                        obj.SourceName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeSourceEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SourceCode(null);
                                obj.SourceName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Source/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.SourceCode(response.data[0].Code);
                                    obj.SourceName(response.data[0].Name);
                                } else {
                                    self.selectSourceEvent(obj, conditions);
                                }
                            } else {
                                obj.SourceCode(null);
                                obj.SourceName(null);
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


                /////////////负责人/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectEmployeeChanceEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "客服",
                                searchField: "客服",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserCode", description: "编码", width: 100 },
                                        { name: "UserName", description: "名称", width: 250 }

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
                                    obj.DirectorId(selectedData.UserId);
                                    obj.DirectorName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.DirectorId(null);
                                        obj.DirectorName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeEmployeeChanceEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.DirectorId(null);
                                obj.DirectorName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.DirectorId(response.data[0].UserId);
                                    obj.DirectorName(response.data[0].UserName);
                                } else {
                                    self.selectEmployeeChanceEvent(obj, conditions);
                                }
                            } else {
                                obj.DirectorId(null);
                                obj.DirectorName(null);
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
        return ChanceViewModel;
    });