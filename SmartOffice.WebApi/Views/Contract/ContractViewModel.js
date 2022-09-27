require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ContractModel: "Views/Models/ContractModel"
    }
});
define(['Enumerator', 'ContractModel'],
    function (Enumerator, ContractModel) {
        var ContractViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ContractInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ContractModel();
            //收款核销
            self.Contract = new myModel.Contract({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(true);

            //列表
            self.ContractLineGridView = new MagicBox.GridView();


            var flagData = ko.observable(false);

            //子表集合
            self.ContractPaymentTerms = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.ContractLineGridView.initializer({
                            objectName: "ContractLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ContractPaymentTerm,
                            models: self.Contract.ContractPaymentTerms,
                        });
                    }

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Contract, "", self.Contract);
                                    flagData(true);
                                }
                                break;
                            case "BusinessPartner"://businesspartner创建订单
                                {
                                    CreateNewObject(myModel.Contract, "", self.Contract);
                                    self.Contract.BaseType(options.baseObject.basetype);
                                    self.Contract.BPName(options.baseObject.bpn);
                                    self.Contract.BaseEntry(options.baseObject.bpc);
                                    self.Contract.ShortName(options.baseObject.bpsn);
                                    
                                    flagData(true);
                                }
                                break;
                            case "Customer"://Customer创建订单
                                {
                                    CreateNewObject(myModel.Contract, "", self.Contract);
                                    self.Contract.BaseType(options.baseObject.basetype);
                                    self.Contract.CustName(options.baseObject.bpn);
                                    self.Contract.BaseEntry(options.baseObject.bpc);
                                    self.Contract.CustShortName(options.baseObject.bpsn);

                                    flagData(true);
                                }
                                break;
                            case "CustomerSeach":
                                {
                                    console.log(options.baseObject);
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry, Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Contract/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Contract, response.data[0], self.Contract);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        flagData(false);
                                        app.message(error);
                                    });
                                }
                                break;
                            case "BusinessSeach":
                                {
                                    console.log(options.baseObject);
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry, Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Contract/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Contract, response.data[0], self.Contract);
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
                        var State = self.ContractLineGridView.loading();
                        if (flagData() === true && State === false) {

                            app.loading(false);
                            if (self.Contract.UIStatus() !== "New") {
                                self.OrderDisable(false);
                            } else {
                                self.OrderDisable(true);
                            }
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

                    //        self.ContractPaymentTerms([]);

                    //        if (self.Contract.UIStatus() !== "Original") {
                    //            self.Contract.SumAmount(0);
                    //            self.Contract.ContractPaymentTerms().forEach(function (line) {
                    //                console.log("line computed salesOrderLine");
                    //                if (line.UIStatus() !== "Delete") {
                    //                    self.ContractPaymentTerms.push(line);
                    //                    self.Contract.SumAmount(Common.Convert.ToDouble(self.Contract.SumAmount()).Digits2() + Common.Convert.ToDouble(line.Amount()).Digits2());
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
                Common.Utilities.ajax("api/Contract/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Contract, response.data[0], self.Contract);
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
                            app.ContractClose(args);
                        }
                    });
                }
                else {
                    app.ContractClose(args);
                }
            };


            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Contract"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.ChargeUserId(app.user.userId());
                bindUIModel.ChargeUserName(app.user.userName());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Contract.Canceled("Yes");
                                self.Contract.UIStatus("Modify");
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

                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.Contract.ContractPaymentTerms().push(line);
                        });
                        Common.Utilities.ajax("api/Contract/Save", ko.toJSON(self.Contract),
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
                                        //options.Models.splice(0, 0, new myModel.Contract(response.data));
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

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Contract.Approve("Yes");
                        self.Contract.ApproveStatus("Pending");
                        self.Contract.ApproveComments(parseInt(self.Contract.ApproveComments()) + 1);
                        self.Contract.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Contract, "", self.Contract);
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

                //已收到消息
                self.RcvedMsgEvent = function () {
                    try {
                        self.Contract.IsRcvMsg('Yes');
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                        return;
                    }
                };

                //继续接收消息
                self.RcvMsgEvent = function () {
                    try {
                        self.Contract.IsRcvMsg('No');
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                        return;
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.ContractLineGridView.addRow({
                                DocEntry: self.Contract.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Contract.ContractPaymentTerms().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Contract.ContractPaymentTerms().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.ContractLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Contract.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ContractLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }

                }


                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Contract.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Contract.DocEntry()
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
                            approveNoteEntry: self.Contract.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/Contract/GetRecords", self.Contract.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };
            }

            //漏斗
            {

                ///////////收款公司/////////////////////////////////////////////////////////
                {
                    //收款公司
                    self.selectBusinessPartnerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "业务伙伴",
                                searchField: "公司名称",
                                primaryKey: "BPName",
                                init: {
                                    fields: [
                                        { name: "BPCode", description: "公司编码", width: 80 },
                                        { name: "ShortName", description: "公司简称", width: 120 },
                                        { name: "BPName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BPCode = ko.observable(entity.BPCode);
                                    myself.BPName = ko.observable(entity.BPName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BaseEntry(selectedData.BPCode);
                                    obj.ShortName(selectedData.ShortName);
                                    obj.BPName(selectedData.BPName);
                                    obj.BaseType("BusinessPartner");

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.BaseEntry(null);
                                        obj.ShortName(null);
                                        obj.BPName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBusinessPartnerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.BaseEntry(null);
                                obj.ShortName(null);
                                obj.BPName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ShortName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BaseEntry(response.data[0].BPCode);
                                    obj.ShortName(response.data[0].ShortName);
                                    obj.BPName(response.data[0].BPName);
                                } else {
                                    self.selectBusinessPartnerEvent(obj, conditions);
                                }
                            } else {
                                obj.BaseEntry(null);
                                obj.ShortName(null);
                                obj.BPName(null);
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
                /////////////发票类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectedVatEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions > 0) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Vat/GetRecords",
                                isSingle: true,
                                title: "发票类型",
                                searchField: "名称",
                                primaryKey: "VatName",
                                init: {
                                    fields: [
                                        { name: "Name", description: "名称", width: 150 },
                                        { name: "Rate", description: "税率", width: 80 },
                                        { name: "Code", description: "代码", width: 60 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.Rate = ko.observable(entity.Rate);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.VatCode(selectedData.Code);
                                    line.VatName(selectedData.Name);
                                    line.VatRate(selectedData.Rate);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.VatCode(null);
                                        line.VatName(null);
                                        line.VatRate(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeVatEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.VatCode(null);
                                line.VatName(null);
                                line.VatRate(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value },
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
                                if (response.RecordCount === 1) {
                                    line.VatCode(response.data[0].Code);
                                    line.VatName(response.data[0].Name);
                                    line.VatRate(response.data[0].Rate);
                                } else {
                                    self.selectedVatEvent(line, conditions);
                                }
                            } else {
                                line.VatCode(null);
                                line.VatName(null);
                                line.VatRate(null);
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

                //////////////////////////////////////////////////////////////////////
                {
                    //获取用户
                    self.selectChargeUserEvent = function (obj, conditions) {
                        try {
                            var conds = [{
                                "FieldName": "UserId",
                                "Operation": "GRATER_THAN",
                                "ConditionValue": 1,
                                "Relationship": "AND"
                            },
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择用户",
                                searchField: "名称",
                                primaryKey: "UserId",
                                init: {
                                    fields: [
                                        { name: "UserName", description: "用户名称", width: 250 },
                                        { name: "OrganizationName", description: "组织机构", width: 250 },
                                        { name: "UserId", description: "用户编码", width: 80 },
                                    ]
                                },
                                model: function (User) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(User.UserId);
                                    myself.UserName = ko.observable(User.UserName);
                                    myself.OrganizationName = ko.observable(User.OrganizationName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Contract.ChargeUserId(selectedData.UserId);
                                    self.Contract.ChargeUserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        //self.Contract.ChargeUserId(null);
                                        //self.Contract.ChargeUserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //用户发生变化后触发
                    self.changeChargeUserEvent = function (obj, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                {
                                    "FieldName": "UserId",
                                    "Operation": "GRATER_THAN",
                                    "ConditionValue": 1,
                                    "Relationship": "AND"
                                },
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //条件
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

                                    self.Contract.ChargeUserId(selectedData.UserId);
                                    self.Contract.ChargeUserName(selectedData.UserName);

                                } else {
                                    self.selectChargeUserEvent(null, conditions)
                                }
                            } else {
                                self.Contract.ChargeUserId(null);
                                self.Contract.ChargeUserName(null);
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
            //////////////////////////////////////////////////////////////////////
            }

        };
        return ContractViewModel;
    });