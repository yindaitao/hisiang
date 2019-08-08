require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RepaymentModel: "Views/Models/RepaymentModel",
        //ImageShowFormViewModel: 'Views/Repayment/ImageShowFormViewModel'
    },
});
define(['Enumerator', 'RepaymentModel', 'ChooseFormList', 'ImageListShow'],
    function (Enumerator, RepaymentModel, ChooseFormList, ImageListShow) {
        var RepaymentViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "RepaymentInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new RepaymentModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否有复核权限
            self.iscfo = ko.observable(false);
            if (app.user.isCFO() === "Yes" || app.user.userType() === "Manager") {
                self.iscfo(true);
            }

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);
            self.OrderEdit1 = ko.observable(false);

            //收款核销
            self.Repayment = new myModel.Repayment({});

            //列表
            self.RepaymentLineGridView = new MagicBox.GridView();

            //是否复核
            self.IsInspectAgainFlag = ko.observable(false);
            self.IsInspectAgainFlag.subscribe(function (val) {
                if (self.Repayment.IsInspectAgain() === "No" || self.Repayment.IsInspectAgain() === "N") {
                    if (val) {
                        app.message("确定复核?", "YesNo", function (result) {
                            if (result) {
                                self.DoInspectAgain();
                            }
                            else {
                                self.IsInspectAgainFlag(false);
                            }
                        });
                    }
                }
            });

            //请求基础数据
            {
                self.BaseDataDictionaryDetail = ko.observableArray([]);
                var criteriaDataBase = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "Code", Operation: "EQUAL", ConditionValue: "RepaymentPayType" }
                        ]
                    },
                    Sort: [
                        { FieldName: "SortCode", type: "Descending" }
                    ]
                };
                Common.Utilities.ajax("api/DataDictionaryDetail/GetRecordsByCategory", JSON.stringify(criteriaDataBase), function (response) {
                    if (response.RecordCount >= 1) {
                        self.BaseDataDictionaryDetail(response.data);
                        console.log(self.BaseDataDictionaryDetail());
                    }
                }, function (error) {
                    throw error;
                });
            };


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
                                    CreateNewObject(myModel.Repayment, "", self.Repayment);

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
                                    Common.Utilities.ajax("api/Repayment/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Repayment, response.data[0], self.Repayment);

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
                        self.RepaymentLineGridView.initializer({
                            objectName: "RepaymentLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.RepaymentLine,
                            models: self.Repayment.RepaymentLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.RepaymentLineGridView.loading();
                            if (flagData() === true && State === false) {
                                if (self.Repayment.Canceled() === "Yes"//单据已取消
                                    || self.Repayment.DocStatus() === "Close"//单据已关闭
                                    || (self.Repayment.DocStatus() === "Open"
                                        && self.Repayment.Approve() === "Yes"
                                        && self.Repayment.ApproveStatus() !== "Rejected")
                                    || (self.Repayment.UIStatus() !== "New"
                                        && self.Repayment.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) {
                                    self.OrderEdit(true);  //只读
                                } else {
                                    self.OrderEdit(false);

                                }
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                                self.OrderEdit(true);
                            }
                            if (self.Repayment.IsInspectAgain() === "Yes" || self.Repayment.IsInspectAgain() === "Y") {
                                self.IsInspectAgainFlag(true);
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
                            var _uiStatus = ""; var _status = "";
                            //冲销总金额合计
                            ko.utils.arrayForEach(self.Repayment.RepaymentLines(), function (item, index) {

                                if (parseFloat(item.RepaymentAmount()).toString() === 'NaN') {
                                    item.RepaymentAmount(0);
                                    item._LastAmount(0);//剩余金额
                                    _uiStatus = item.UIStatus(); _status = item.Status();
                                }
                                else {

                                    if (parseFloat(item.Amount()).toString() === 'NaN') {
                                        item.Amount(0);
                                        item._LastAmount(parseFloat(item.LastAmount()).toFixed(2));
                                    }
                                    else {
                                        self.sum.amountJK(parseFloat(parseFloat(item.Amount()) + parseFloat(self.sum.amountJK())).toFixed(2));//借款总金额
                                        item._LastAmount(parseFloat(parseFloat(item.LastAmount()) - parseFloat(item.Amount())).toFixed(2));//单条明细剩余
                                    }

                                    //self.sum.amountJK(parseFloat(item.RepaymentAmount()).toFixed(2));
                                    //self.Repayment.Amount(parseFloat(item.RepaymentAmount()).toFixed(2));//还款金额
                                    //item._LastAmount(parseFloat(parseFloat(item.TotalAmount()) - parseFloat(item.RepaymentAmount())).toFixed(2));
                                    //item.LastAmount(item._LastAmount());
                                    //if (self.Repayment.UIStatus() !== "Original") {
                                    //    //self.Repayment.Amount(self.sum.amountJK());//还款金额
                                    //    var LastAmount = parseFloat(parseFloat(item.TotalAmount()) - parseFloat(item.RepaymentAmount())).toFixed(2) === "NaN" ? 0 : parseFloat(parseFloat(item.TotalAmount()) - parseFloat(item.RepaymentAmount())).toFixed(2);
                                    //    item._LastAmount(LastAmount);
                                    //    item.LastAmount(item._LastAmount());
                                    //    _uiStatus = item.UIStatus(); _status = item.Status();
                                    //}
                                }
                                //if (parseFloat(item.LastAmount()).toString() !== 'NaN' && parseFloat(item.Amount()).toString() !== 'NaN') {
                                //    item._LastAmount(parseFloat(parseFloat(item.LastAmount()) - parseFloat(item.Amount())).toFixed(2));
                                //}

                            });
                            //记录状态
                            //var uiStatus = self.Repayment.UIStatus();
                            //var status = self.Repayment.Status();
                            //回写状态 更新的单据再次打开，保存状态为true，需修复
                            //if (self.Repayment.UIStatus() !== "Original") {
                            //    self.Repayment.UIStatus(_uiStatus);
                            //    self.Repayment.Status(_status);
                            //    self.isSave = myModel.Status;
                            //}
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
                amountJK: ko.observable(0),//借款总金额
            }
            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.RepaymentClose(args);
                        }
                    });
                }
                else {
                    app.RepaymentClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Repayment"));
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Repayment"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //图片展示
                self.imgShowEvent = function (value) {
                    var args = {
                        url: value.Imgs(),
                        isSingle: true,
                        title: "图片展示",
                        searchField: "",
                        primaryKey: "ImageListShow",
                        init: {}
                    };
                    Common.ImageListShow.show(app, args);
                };
                //完结事件(完结处理)
                self.finalEvent = function () {
                    if (Common.Utilities.isEmpty(self.Repayment.ImgName())) {
                        app.message("请上传票据");
                        return false;
                    }
                    try {
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {
                                //完结前验证
                                if (Common.Utilities.isEmpty(self.Repayment.VoucherNo())) {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                app.loading(true);
                                self.Repayment.Canceled("No");
                                self.Repayment.Closed("Yes");
                                self.Repayment.DocStatus("Close");
                                self.Repayment.ApproveStatus("Approved");
                                self.Repayment.FinalState("Finish");
                                self.Repayment.UIStatus("Modify");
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
                    self.Repayment.IsInspectAgain("Yes");
                    self.Repayment.InspectUserId(app.user.userId());
                    self.Repayment.InspectUserName(app.user.userName());
                    self.Repayment.UIStatus("Modify");
                    self.saveEvent();
                };

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Repayment.Canceled("Yes");
                                self.Repayment.ApproveStatus("Rejected");
                                self.Repayment.FinalState("Finish");
                                self.Repayment.UpdatorId(app.user.userId());
                                self.Repayment.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Repayment.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //被删除行的集合
                var DeleteDataList = [];

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        Common.Utilities.ajax("api/Repayment/Save", ko.toJSON(self.Repayment),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Repayment, response.data, self.Repayment);
                                    if (options.Method === "Search") {
                                        //Common.Utilities.InitNewObject(myModel.Repayment, response.data, options.baseObject);
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Repayment(response.data));
                                        self.newEvent();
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
                        self.OrderEdit(false);
                        self.Repayment.Approve("Yes");
                        self.saveEvent(null, null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Repayment, "", self.Repayment);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.RepaymentLineGridView.addRow({
                            DocEntry: self.Repayment.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.Repayment.RepaymentLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.Repayment.RepaymentLines().concat(DeleteDataList)),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        self.Repayment.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };


                //删除行
                self.deleteLineEvent = function () {
                    try {
                        self.RepaymentLineGridView.deleteRow();
                        self.Repayment.UIStatus("Modify");
                    } catch (e) {
                        app.message(e);
                    }
                };


                //上传附件操作
                {

                    {

                        //下载文件
                        self.downloadFileEvent = function (line) {
                            try {
                                for (var i in line.Imgs().split("|")) {
                                    var filePath = line.Imgs().split("|")[i];
                                    if (Common.Utilities.isEmpty(filePath)) { continue; }
                                    Common.Utilities.myXhr({
                                        url: "api/download/file",
                                        type: 'POST',
                                        data: JSON.stringify(filePath),
                                        dataType: "json",
                                        contentType: "application/json",
                                        async: true,
                                        fileName: "template" + i + "." + filePath.split('.')[1],
                                        done: function (result, fileName) {
                                            app.loading(false);
                                            Common.Utilities.saveFile(result, fileName);
                                        },
                                        fail: function (error) {
                                            app.loading(false);
                                            app.message(error);
                                        }
                                    });
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //下载文件另存为
                        self.downloadFileSaveAsEvent = function (line) {
                            try {
                                let href = line.Imgs();
                                var a = document.createElement('a');
                                var event = new MouseEvent('click');

                                a.download = '附件名称';
                                a.href = href

                                a.dispatchEvent(event)


                            } catch (e) {
                                app.message(e);
                            }
                        }


                        //上传文件
                        self.uploadComplatedEvent = function (fileObject) {
                            try {
                                var files = "";
                                if (Common.Utilities.isEmpty(self.Repayment.Imgs()) === false) {
                                    files = self.Repayment.Imgs();
                                }
                                self.Repayment.Imgs(files + fileObject[0].filePath);
                                self.Repayment.ImgName(files + fileObject[0].rawFileName);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                    }

                    //上传附件操作
                    {
                        //上传图片
                        self.uploadComplated = function (fileObject) {
                            try {
                                var files = "";
                                if (Common.Utilities.isEmpty(self.Repayment.Imgs()) === false) {
                                    files = self.Repayment.Imgs();
                                }
                                self.Repayment.Imgs(files + fileObject[0].filePath + "|");
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //下载文件
                        self.downloadAttachmentEvent = function () {
                            try {
                                for (var i in self.Repayment.Imgs().split(";")) {
                                    var filePath = self.Repayment.Imgs().split(";")[i];
                                    if (Common.Utilities.isEmpty(filePath)) { continue; }
                                    debugger
                                    Common.Utilities.myXhr({
                                        url: "api/download/file",
                                        type: 'POST',
                                        data: JSON.stringify(filePath),
                                        dataType: "json",
                                        contentType: "application/json",
                                        async: true,
                                        fileName: "template" + i + "." + filePath.split('.')[1],
                                        done: function (result, fileName) {
                                            app.loading(false);
                                            Common.Utilities.saveFile(result, fileName);
                                        },
                                        fail: function (error) {
                                            app.loading(false);
                                            app.message(error);
                                        }
                                    });
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        };


                        //显示图片
                        self.showAttaEvent = function (args) {
                            try {

                                var img = $(args).attr("id");
                                $("body #" + img).zoomify();

                            } catch (e) {
                                app.message(e);
                            }
                        };
                    }

                }


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var request = {
                            businessType: self.Repayment.ObjectType(),
                            businessOrderNo: self.Repayment.DocEntry()
                        };
                        Common.BusinessLogic.approveFlow(request);
                    } catch (e) {
                        app.message(e);
                    }
                }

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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.Repayment.ObjectType() },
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
                                                'ParameterValue': self.Repayment.DocEntry(),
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

            //-------------- 漏斗选择框 -----------------------------------------------------------------------------------------------------------\\

            {

                /////////////所属公司/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectOrganizationNameEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/BranchSetting/GetRecords",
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
                                    myself.InvCompanyId = ko.observable(entity.DocEntry);
                                    myself.InvCompanyName = ko.observable(entity.BranchName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Repayment.InvCompanyId(selectedData.InvCompanyId);
                                    self.Repayment.InvCompanyName(selectedData.InvCompanyName);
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
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BranchSetting/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.InvCompanyId(response.data[0].DocEntry);
                                    line.InvCompanyName(response.data[0].BranchName);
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

                /////////////选择借款单/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectBorrowRequestEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "isBack", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" }];

                            if (conditions.length > 0) {
                                conds = conditions;
                            }

                            var args = {
                                url: "api/BorrowRequest/GetRecords",
                                isSingle: true,
                                title: "选择借款单",
                                searchField: "名称",
                                primaryKey: "BorrowRequestDocEntry",
                                init: {
                                    fields: [
                                        { name: "BorrowDate", description: "借款日期", width: 80 },
                                        { name: "BorrowRequestDocEntry", description: "借款单号", width: 100 },
                                        { name: "BorrowReason", description: "借款用途", width: 100 },
                                        { name: "TotalAmount", description: "借款金额", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BorrowDate = ko.observable(entity.CreateDate);
                                    myself.BorrowRequestDocEntry = ko.observable(entity.DocEntry);
                                    myself.BorrowReason = ko.observable(entity.Remarks);
                                    myself.TotalAmount = ko.observable(entity.Amount);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    //验证是否已选
                                    var ReadySelect = false;
                                    ko.utils.arrayForEach(self.Repayment.RepaymentLines(), function (item, index) {
                                        if (item.BorrowRequestDocEntry() === selectedData.BorrowRequestDocEntry) {
                                            ReadySelect = true;
                                        }
                                    });
                                    if (ReadySelect) {
                                        app.message("已选择该借款单据");
                                        return false;
                                    }
                                    line.BorrowDate(selectedData.BorrowDate);
                                    line.BorrowRequestDocEntry(selectedData.BorrowRequestDocEntry);
                                    line.BorrowReason(selectedData.BorrowReason);
                                    line.TotalAmount(selectedData.TotalAmount);
                                    //self.sum.amountJK();
                                    self.sum.amountJK(0);
                                    ko.utils.arrayForEach(self.Repayment.RepaymentLines(), function (item, index) {
                                        self.sum.amountJK((parseFloat(item.TotalAmount()) + parseFloat(self.sum.amountJK())).toFixed(2));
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
                    };

                    //执行人的值改变时触发
                    self.changeBorrowRequestEvent = function (line, value) {
                        try {
                            app.loading(true);
                            var conds = [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" },
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "isBack", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BorrowRequest/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.BorrowDate(selectedData.BorrowDate);
                                    line.BorrowRequestDocEntry(selectedData.BorrowRequestDocEntry);
                                    line.BorrowReason(selectedData.BorrowReason);
                                    line.TotalAmount(selectedData.TotalAmount);
                                    //self.sum.amountJK();
                                    self.sum.amountJK(0);
                                } else {
                                    self.selectBorrowRequestEvent(line, conditions)
                                }
                            } else {
                                line.BorrowDate(null);
                                line.BorrowRequestDocEntry(null);
                                line.BorrowReason(null);
                                line.TotalAmount(null);
                                //self.sum.amountJK();
                                self.sum.amountJK(0);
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
                                self.Repayment.InvOrganizationCode(line.code());
                                self.Repayment.InvOrganizationName(line.name());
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
        return RepaymentViewModel;
    });