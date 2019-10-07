require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RepaymentRequestModel: "Views/Models/RepaymentRequestModel",
    },
});
define(['Enumerator', 'RepaymentRequestModel'],
    function (Enumerator, RepaymentRequestModel) {
        var RepaymentRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "RepaymentRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new RepaymentRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.RepaymentRequest = new myModel.RepaymentRequest({});

            //子表集合
            self.RepaymentRequestLines = ko.observableArray();

            //列表
            self.RepaymentRequestLineGridView = new MagicBox.GridView();

            //标记审批阶段可以修改数据
            self.canEditData = ko.observable(false);
            self.ApproveFlag = ko.observable(false);
            if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                self.isSave(true);
                self.canEditData(true);
                self.OrderDisable(false);
                self.ApproveFlag(options.ApproveFlag);
            }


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
                                    CreateNewObject(myModel.RepaymentRequest, "", self.RepaymentRequest);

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
                                    Common.Utilities.ajax("api/RepaymentRequest/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.RepaymentRequest, response.data[0], self.RepaymentRequest);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            case "SearchNew"://根据单据号加载
                                {
                                    var _criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/RepaymentRequest/GetRecords", JSON.stringify(_criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.RepaymentRequest, response.data[0], self.RepaymentRequest);
                                            self.RepaymentRequest.Approve("No");
                                            self.RepaymentRequest.ApproveStatus(null);
                                            self.RepaymentRequest.Canceled("No");
                                            self.RepaymentRequest.Closed("No");
                                            self.RepaymentRequest.DocStatus("Open");
                                            self.RepaymentRequest._IsApproving("No");
                                            self.RepaymentRequest.FinalState("Waitting");
                                            self.RepaymentRequest.UIStatus("New");
                                            self.RepaymentRequest.ApprovalCount(parseInt(self.RepaymentRequest.ApprovalCount()) + 1);
                                            self.RepaymentRequest.OriginalDocEntry(self.RepaymentRequest.DocEntry());
                                            self.RepaymentRequest.DocEntry(Common.Utilities.GetMaxDocEntry("RepaymentRequest"));
                                            self.RepaymentRequest.DocNum(self.RepaymentRequest.DocEntry());

                                            ko.utils.arrayForEach(self.RepaymentRequest.RepaymentRequestLines(), function (item, index) {
                                                item.DocEntry(self.RepaymentRequest.DocEntry());
                                                item.UIStatus("New");
                                            });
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
                        self.RepaymentRequestLineGridView.initializer({
                            objectName: "RepaymentRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.RepaymentRequestLine,
                            models: self.RepaymentRequest.RepaymentRequestLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.RepaymentRequestLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.RepaymentRequest.Canceled() === "Yes"//单据已取消
                                    || self.RepaymentRequest.DocStatus() === "Close"//单据已关闭
                                    || (self.RepaymentRequest.DocStatus() === "Open"
                                        && self.RepaymentRequest.Approve() === "Yes"
                                        && self.RepaymentRequest.ApproveStatus() !== "Rejected")
                                    || (self.RepaymentRequest.UIStatus() !== "New"
                                        && self.RepaymentRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                    || self.ApproveFlag()) {
                                    self.OrderDisable(true);  //
                                    if (self.canEditData() && !self.ApproveFlag()) {
                                        self.OrderDisable(false);
                                    }

                                } else {
                                    self.OrderDisable(false);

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
                    {
                        //行数据计算
                        ko.computed(function () {
                            console.log("line computed");

                            self.RepaymentRequestLines([]);
                            self.RepaymentRequest.Amount(0);
                            self.RepaymentRequest.RepaymentRequestLines().forEach(function (line) {
                                console.log("line computed salesOrderLine");
                                if (line.UIStatus() !== "Delete") {
                                    self.RepaymentRequestLines.push(line);
                                    self.RepaymentRequest.Amount(Common.Convert.ToDouble(self.RepaymentRequest.Amount()).Digits2() + Common.Convert.ToDouble(line.Amount()).Digits2());
                                }
                            });

                        });

                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.RepaymentRequestClose(args);
                        }
                    });
                }
                else {
                    app.RepaymentRequestClose(args);
                }
            }

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("RepaymentRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
                bindUIModel.InvCompanyId(app.user.company());
                bindUIModel.InvCompanyName(app.user.companyname());
            };

            //事件处理
            {

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.RepaymentRequest.Canceled("Yes");
                                self.RepaymentRequest.UIStatus("Modify");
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
                        if (Common.Utilities.isEmpty(self.RepaymentRequest.RePayType())) {
                            app.message("请选择还款方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.RepaymentRequest.InvCompanyId())) {
                            app.message("请选择所属公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.RepaymentRequest.Amount()) || self.RepaymentRequest.Amount() === 0) {
                            app.message("还款金额不能为空！");
                            return false;
                        }
                        //if (!Common.Utilities.isEmpty(self.RepaymentRequest.Amount()) && self.RepaymentRequest.Amount() >= 0) {
                        //    if (self.RepaymentRequest.Amount() !== self.sum.amountJK()) {
                        //        app.message("还款金额必须与添加行的还款合计相同！");
                        //        return false;
                        //    }
                        //}
                        if (self.RepaymentRequest.RepaymentRequestLines().length <= 0) {
                            app.message("请添加要核销的借款信息");
                            return false;
                        }
                        //删除重组
                        ko.utils.arrayForEach(DeleteDataList, function (item, index) {
                            self.RepaymentRequest.RepaymentRequestLines().push(item);
                        });

                        self.RepaymentRequest.Amount(self.sum.amountJK());
                        var submitUrl = "api/RepaymentRequest/Add";
                        if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                            submitUrl = "api/RepaymentRequest/ManagerAdd";
                        }
                        Common.Utilities.ajax(submitUrl, ko.toJSON(self.RepaymentRequest),

                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.RepaymentRequest, response.data, self.RepaymentRequest);
                                    //self.RepaymentRequest.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.RepaymentRequest(response.data));
                                        self.isSave(false);
                                    }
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
                        self.OrderDisable(false);
                        self.RepaymentRequest.Approve("Yes");
                        self.RepaymentRequest.UIStatus("Modify");
                        self.RepaymentRequest.ApproveStatus("Pending");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.RepaymentRequest, "", self.RepaymentRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {

                            var conds = [];
                            var args = {
                                url: "api/Borrow/GetOpenBorrowList",
                                isSingle: false,
                                title: "未清的借款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "借款单号", width: 100 },
                                        { name: "CreateDate", description: "借款日期", width: 80 },
                                        { name: "Amount", description: "借款金额", width: 100 },
                                        { name: "OpenAmount", description: "未还金额", width: 100 },
                                        { name: "Remarks", description: "借款用途", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjType = ko.observable(entity.ObjType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.CreateDate = ko.observable(entity.CreateDate);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        self.RepaymentRequestLineGridView.addRow({
                                            DocEntry: self.RepaymentRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.RepaymentRequest.RepaymentRequestLines().concat(DeleteDataList)),
                                            VisOrder: Common.Utilities.GetNextLineNum(self.RepaymentRequest.RepaymentRequestLines().concat(DeleteDataList)),
                                            BaseType: selectedData.ObjType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            Amount: selectedData.OpenAmount,
                                            BorrowDate: selectedData.CreateDate,
                                            BorrowReason: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false, {
                                                AmountChanged: function (newValue) {
                                                    console.log(newValue);
                                                }
                                            });
                                    });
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
                    }


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.RepaymentRequestLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.RepaymentRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.RepaymentRequestLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var request = {
                            businessType: self.RepaymentRequest.ObjectType(),
                            businessOrderNo: self.RepaymentRequest.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(request);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.RepaymentRequest.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\
            {

                /////////////所属公司/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectCompanyEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var cons = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" }
                            ];

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: cons,
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "所属公司",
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
                                        obj.InvCompanyId(line.code());
                                        obj.InvCompanyName(line.name());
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

                    //清理选择部门
                    self.changeCompanyEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvCompanyId(null);
                            obj.InvCompanyName(null);
                            return;
                        }
                    }
                }

                /////////////部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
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
                                        obj.InvOrganizationCode(line.code());
                                        obj.InvOrganizationName(line.name());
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

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                    }
                }

                /////////////选择借款单/////////////////////////////////////////////////////////
                {
                    ////选择借款单
                    //self.selectBorrowRequestEvent = function (line, conditions) {
                    //    try {

                    //        var conds = [];
                    //        //ko.utils.arrayForEach(res.data, function (item, index) {
                    //        //    conds.push({ FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: item.DocEntry, Relationship: "OR" });
                    //        //});
                    //        var args = {
                    //            url: "api/Borrow/GetOpenBorrowList",
                    //            isSingle: true,
                    //            title: "未清的借款单",
                    //            searchField: "名称",
                    //            primaryKey: "DocEntry",
                    //            init: {
                    //                fields: [
                    //                    { name: "DocEntry", description: "借款单号", width: 100 },
                    //                    { name: "CreateDate", description: "借款日期", width: 80 },
                    //                    { name: "Amount", description: "借款金额", width: 100 },
                    //                    { name: "OpenAmount", description: "未还金额", width: 100 },
                    //                    { name: "Remarks", description: "借款用途", width: 100 },
                    //                ]
                    //            },
                    //            model: function (entity) {
                    //                var myself = this;
                    //                myself.Choosed = ko.observable(false);
                    //                myself.DocEntry = ko.observable(entity.DocEntry);
                    //                myself.CreateDate = ko.observable(entity.CreateDate);
                    //                myself.Amount = ko.observable(entity.Amount);
                    //                myself.OpenAmount = ko.observable(entity.OpenAmount);
                    //                myself.Remarks = ko.observable(entity.Remarks);
                    //            },
                    //            searchCriteria: {
                    //                LoadChildren: "NoLoad",
                    //                Conditions: conds
                    //            },
                    //            selectedCallBack: function (selectedData) {

                    //                line.BorrowDate(selectedData.BorrowDate);
                    //                line.BorrowRequestDocEntry(selectedData.DocEntry);
                    //                line.BorrowReason(selectedData.BorrowReason);
                    //                line.TotalAmount(selectedData.Amount);
                    //                line.RepaymentAmount(selectedData.CloseAmount);
                    //                line.LastAmount(selectedData.OpenAmount);
                    //            },
                    //            noSelectedValueCallBack: function () {
                    //                //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                    //                //    line.InvCompanyId(null);
                    //                //    line.InvCompanyName(null);
                    //                //}
                    //            }
                    //        };
                    //        Common.ChooseFormList.show(app, args);

                    //    } catch (e) {
                    //        app.message(e);
                    //    }
                    //};

                    ////执行人的值改变时触发
                    //self.changeBorrowRequestEvent = function (line, value) {
                    //    try {
                    //        app.loading(true);
                    //        var conds = [
                    //            { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                    //            { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },
                    //            { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    //            { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                    //            { FieldName: "FinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
                    //            { FieldName: "isBack", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                    //            { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                    //        ];
                    //        //获取执行人
                    //        var criteria = {
                    //            type: "Search",
                    //            Parameter: {
                    //                LoadChildren: "NoLoad",
                    //                Conditions: conditions,
                    //            },
                    //        };
                    //        var response = Common.Utilities.ajaxAsync("api/BorrowRequest/GetRecords", criteria);
                    //        if (response.RecordCount >= 1) {
                    //            if (response.RecordCount === 1) {
                    //                line.BorrowDate(selectedData.BorrowDate);
                    //                line.BorrowRequestDocEntry(selectedData.BorrowRequestDocEntry);
                    //                line.BorrowReason(selectedData.BorrowReason);
                    //                line.TotalAmount(selectedData.TotalAmount);
                    //                //self.sum.amountJK();
                    //                self.sum.amountJK(0);
                    //            } else {
                    //                self.selectBorrowRequestEvent(line, conditions)
                    //            }
                    //        } else {
                    //            line.BorrowDate(null);
                    //            line.BorrowRequestDocEntry(null);
                    //            line.BorrowReason(null);
                    //            line.TotalAmount(null);
                    //            //self.sum.amountJK();
                    //            self.sum.amountJK(0);
                    //            app.message("您输入的值不存在，请重新输入");
                    //        }
                    //    }
                    //    catch (e) {
                    //        app.message(e);
                    //    } finally {
                    //        app.loading(false);
                    //    }
                    //}
                }
            }

        };
        return RepaymentRequestViewModel;
    });