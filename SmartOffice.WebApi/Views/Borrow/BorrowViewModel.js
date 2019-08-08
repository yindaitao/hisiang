

require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BorrowModel: "Views/Models/BorrowModel",
        RepaymentBorrowDetailLineModel: "Views/Models/RepaymentBorrowDetailLineModel"
    },
});
define(['Enumerator', 'BorrowModel', 'RepaymentBorrowDetailLineModel', 'ChooseFormList'],
    function (Enumerator, BorrowModel, RepaymentBorrowDetailLineModel, ChooseFormList) {
        var BorrowViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BorrowInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BorrowModel();

            //业务冲销明细Model
            var myDetailModel = new RepaymentBorrowDetailLineModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否有复核权限
            self.iscfo = ko.observable(false);
            if (app.user.isCFO() === "Yes" || app.user.userType() === "Manager") {
                self.iscfo(true);
            }

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Borrow = new myModel.Borrow({});

            //列表
            self.RepaymentBorrowDetailLineGridView = new MagicBox.GridView();

            //冲销明细
            self.RepaymentBorrowDetailLines = ko.observableArray();

            //是否复核
            self.IsInspectAgainFlag = ko.observable(false);
            self.IsInspectAgainFlag.subscribe(function (val) {
                if (self.Borrow.IsInspectAgain() === "No" || self.Borrow.IsInspectAgain() === "N") {
                    if (val) {
                        app.message("确定复核?", "YesNo", function (result) {
                            if (result) {
                                //app.BusinesstravelClose(args);
                                self.DoInspectAgain();
                            }
                            else {
                                self.IsInspectAgainFlag(false);
                            }
                        });
                    }
                }
            });



            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.RepaymentBorrowDetailLineGridView.initializer({
                        objectName: "RepaymentBorrowDetailLineGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myDetailModel.RepaymentBorrowDetailLine,
                        models: self.RepaymentBorrowDetailLines,
                    });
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
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Borrow/GetRecords", JSON.stringify(criteria), function (response) {


                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Borrow, response.data[0], self.Borrow);


                                            //可用不可用状态控制
                                            if (self.Borrow.Canceled() === "Yes"//单据已取消
                                                || self.Borrow.DocStatus() === "Close"//单据已关闭
                                                || (self.Borrow.DocStatus() === "Open"
                                                    && self.Borrow.Approve() === "Yes"
                                                    && self.Borrow.ApproveStatus() !== "Rejected")
                                                || (self.Borrow.UIStatus() !== "New"
                                                    && self.Borrow.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                            ) {
                                                //self.OrderEdit(true);  //
                                            } else {
                                                self.OrderEdit(false);
                                            }

                                            
                                            //表格加载数据
                                            self.RepaymentBorrowDetailLineGridView.dataLoading({
                                                url: "api/Borrow/GetRepmentDetailRecords",
                                                model: myDetailModel.RepaymentBorrowDetailLine,
                                                models: self.RepaymentBorrowDetailLines,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: self.Borrow.BaseEntry(), Relationship: "AND" },
                                                        { FieldName: "BFinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                },
                                            });


                                            self.OrderEdit(true);
                                            if (self.Borrow.IsInspectAgain() === "Yes" || self.Borrow.IsInspectAgain() === "Y") {
                                                self.IsInspectAgainFlag(true);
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

                    //未清金额
                    var isCalculateRunning = true;
                    {
                        //总计金额
                        ko.computed(function () {
                            self.sum.amount(0);//总冲销金额

                            //for (var i in self.RepaymentBorrowDetailLines()) {
                            //    var line = self.Borrow.RepaymentBorrowDetailLines()[i];

                            //    self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(line.ARepaymentAmount())).toFixed(2));

                            //}

                            ko.utils.arrayForEach(self.RepaymentBorrowDetailLines(), function (item, index) {
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.ARepaymentAmount())).toFixed(2));
                            });


                            self.isSave = myModel.Status;
                        });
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
                //diffamount: ko.observable(0)
            };

            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId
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
                //bindUIModel.OpenAmount(Common.Convert.ToDouble(Borrow.Amount()) - Common.Convert.ToDouble(Borrow.CloseAmount()));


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
                                self.Borrow.Canceled("Yes");
                                self.Borrow.ApproveStatus("Rejected");
                                self.Borrow.FinalState("Finish");
                                self.Borrow.UpdatorId(app.user.userId());
                                self.Borrow.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Borrow.UIStatus("Modify");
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
                        //app.message("确认要完结此数据？", "YesNo", function (result) {
                        //    if (result) {
                        //        app.loading(true);
                        //        self.Borrow.Canceled("No");
                        //        self.Borrow.Closed("Yes");
                        //        self.Borrow.DocStatus("Close");
                        //        self.Borrow.UIStatus("Modify");
                        //        self.saveEvent();
                        //    }
                        //});
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {
                                //完结前验证
                                if (Common.Utilities.isEmpty(self.Borrow.VoucherNo())) {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                app.loading(true);
                                self.Borrow.Canceled("No");
                                self.Borrow.Closed("Yes");
                                self.Borrow.DocStatus("Close");
                                self.Borrow.ApproveStatus("Approved");
                                self.Borrow.FinalState("Finish");
                                self.Borrow.UIStatus("Modify");
                                self.Borrow.UpdatorId(app.user.userId());
                                self.Borrow.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复核处理
                self.DoInspectAgain = function () {
                    app.loading(true);
                    self.Borrow.IsInspectAgain("Yes");
                    self.Borrow.InspectUserId(app.user.userId());
                    self.Borrow.InspectUserName(app.user.userName());
                    self.Borrow.UIStatus("Modify");
                    self.saveEvent();
                };

                //被删除行的集合
                var DeleteDataList = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Borrow.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.PayType())) {
                            app.message("请选择支付方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.CostTypeName())) {
                            app.message("请输选择费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.BackDate())) {
                            app.message("请输选择还款日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.InvCompanyName())) {
                            app.message("请输选择所属公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.InvOrganizationName())) {
                            app.message("请输选择所属部门");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.CostTypeName())) {
                            app.message("请输选择费用类型");
                            return false;
                        }

                        self.Borrow.DocNum(self.Borrow.DocEntry());
                        self.Borrow.OpenAmount(self.Borrow.Amount());
                        Common.Utilities.ajax("api/Borrow/Save", ko.toJSON(self.Borrow),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Borrow, response.data, self.Borrow);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.Borrow, response.data, options.baseObject);
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                        self.isSave(false);
                                        //self.newEvent();
                                    }
                                    //监控是否可编辑
                                    //self.OrderEdit(false);
                                    //if (self.Borrow.Approve() === "Yes") {
                                    //    self.OrderEdit(true);
                                    //}
                                    //if (self.Borrow.Canceled() === "Yes") {
                                    //    self.OrderEdit(true);
                                    //}
                                    //if (self.Borrow.ApproveStatus() === "Pending" || self.Borrow.ApproveStatus() === "Approved") {
                                    //    self.OrderEdit(true);
                                    //}
                                    //if (self.Borrow.Closed() === "Yes" && self.Borrow.DocStatus() === "Close") {
                                    //    self.OrderEdit(true);
                                    //}
                                    //if (self.Borrow.FinalState() === "Finish") {
                                    //    self.OrderEdit(true);
                                    //}
                                    toastr.success('保存成功!'); app.loading(false);
                                    if (options.callback) {
                                        options.callback();
                                    }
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
                        self.Borrow.Approve("Yes");
                        self.Borrow.UIStatus("Modify");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {

                        CreateNewObject(myModel.Borrow, "", self.Borrow);
                    } catch (e) {
                        app.message(e);
                    }
                };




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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.Borrow.ObjectType() },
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
                                                'ParameterValue': self.Borrow.DocEntry(),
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
                                        { name: "InvCompanyId", description: "公司编码", width: 80 },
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
                                    self.Borrow.InvCompanyId(selectedData.InvCompanyId);
                                    self.Borrow.InvCompanyName(selectedData.InvCompanyName);
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.InvCompanyId(null);
                                    //    line.InvCompanyName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeOrganizationNameEvent = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.InvCompanyId(response.data[0].InvCompanyId);
                                    line.InvCompanyName(response.data[0].InvCompanyName);
                                } else {
                                    self.selectOrganizationNameEvent(line, conditions)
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
                    }
                }
            }

            {

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectCostTypeNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/CostType/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "名称",
                                primaryKey: "CostTypeName",
                                init: {
                                    fields: [
                                        { name: "CostTypeCode", description: "费用编码", width: 80 },
                                        { name: "CostTypeName", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CostTypeCode = ko.observable(entity.CostTypeCode);
                                    myself.CostTypeName = ko.observable(entity.CostTypeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Borrow.CostTypeCode(selectedData.CostTypeCode);
                                    self.Borrow.CostTypeName(selectedData.CostTypeName);
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.InvCompanyId(null);
                                    //    line.InvCompanyName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //执行人的值改变时触发
                    self.changeCostTypeNameEvent = function (line, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.CostTypeCode(response.data[0].CostTypeCode);
                                    line.CostTypeName(response.data[0].CostTypeName);
                                } else {
                                    self.selectCostTypeNameEvent(line, conditions)
                                }
                            } else {
                                line.CostTypeCode(null);
                                line.CostTypeName(null);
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
                //支付方式
                self.PayTypeSelectChange = function (e) {
                    if (self.Borrow.PayType() != undefined && self.Borrow.PayType() != "银行转账") {
                        self.Borrow.AcceptingUnit(self.Borrow.PayType());
                    }
                    else {
                        self.Borrow.AcceptingUnit("");
                        self.Borrow.AccountNumber("");
                    }
                };
            }
            //选择部门
            self.OrganizationParentEvent = function () {
                try {
                    app.loading(true);
                    var treeId = "#" + self.modelId + "-Organizationtree";
                    MagicBox.Tree.initializer(treeId);
                    var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");
                    var newString = self.modelId;
                    htmlContent = htmlContent.replace(reg, newString);

                    var criteria = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                            ],
                        },
                    };

                    var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                    var organizationUser = ko.mapping.fromJS(result);

                    var args = {
                        init: {
                            title: "组织机构",
                            data: {
                                organizationUser: organizationUser,
                            },
                            htmlContent: htmlContent
                        },
                        bindEventHandle: {
                            confirm: function () {
                                var thisSelf = this;
                                var element = $(treeId + ".tree .selectedItem");
                                var line = ko.dataFor(element[0]);
                                self.Borrow.InvOrganizationCode(line.code());
                                self.Borrow.InvOrganizationName(line.name());
                                thisSelf.closing();
                            },
                            cancel: function () {
                                var thisSelf = this;
                                thisSelf.closing();
                            }
                        }
                    };
                    Common.message.ShowCustomer(app, args);
                } catch (e) {
                    app.message(e);
                }
            }

        };

        return BorrowViewModel;
    });