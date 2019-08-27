require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RepaymentRequestModel: "Views/Models/RepaymentRequestModel",
        //ImageShowFormViewModel: 'Views/RepaymentRequest/ImageShowFormViewModel'
    },
});
define(['Enumerator', 'RepaymentRequestModel', 'ChooseFormList', 'ImageListShow'],
    function (Enumerator, RepaymentRequestModel, ChooseFormList, ImageListShow) {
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
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.RepaymentRequest = new myModel.RepaymentRequest({});

            //列表
            self.RepaymentRequestLineGridView = new MagicBox.GridView();

            //标记审批阶段可以修改数据
            self.canEditData = ko.observable(false);
            self.ApproveFlag = ko.observable(false);
            if (!Common.Utilities.isEmpty(options.BaseFrom) && options.BaseFrom === "ApprovalNote") {
                self.isSave(true);
                self.canEditData(true);
                self.OrderEdit(false);
                self.ApproveFlag(options.ApproveFlag);
            }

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
                                    self.OrderEdit(true);  //
                                    if (self.canEditData() && !self.ApproveFlag()) {
                                        self.OrderEdit(false);
                                    }

                                } else {
                                    self.OrderEdit(false);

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
                    var isCalculateRunning = true;
                    {
                        //总计金额
                        ko.computed(function () {
                            self.sum.amount(0);//金额
                            self.sum.amountJK(0);
                            var _uiStatus = ""; var _status = "";
                            //冲销总金额合计
                            ko.utils.arrayForEach(self.RepaymentRequest.RepaymentRequestLines(), function (item, index) {
                                if (Common.Utilities.isEmpty(item.TotalAmount())) {
                                    item.RepaymentAmount(0);
                                    item._LastAmount(0);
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
                                }
                            });
                            //记录状态
                            if (options.Method === "New") {
                                self.RepaymentRequest.Amount(self.sum.amountJK());
                                self.RepaymentRequest.UIStatus(_uiStatus);
                                self.RepaymentRequest.Status(_status);
                            }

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
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("RepaymentRequest"));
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

                //被删除行的集合
                var DeleteDataList = [];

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
                        self.OrderEdit(false);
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

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.RepaymentRequestLineGridView.addRow({
                            DocEntry: self.RepaymentRequest.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.RepaymentRequest.RepaymentRequestLines().concat(DeleteDataList)),
                            VisOrder: Common.Utilities.GetNextLineNum(self.RepaymentRequest.RepaymentRequestLines().concat(DeleteDataList)),
                            UIStatus: "New",
                            LineStatus: "Open"
                        });
                        self.RepaymentRequest.UIStatus("Modify");

                    } catch (e) {
                        app.message(e);
                    }
                };


                //删除行
                self.deleteLineEvent = function () {
                    try {
                        var line = self.RepaymentRequest.RepaymentRequestLines()[self.RepaymentRequestLineGridView.selectedRowIndex];
                        line.UIStatus("Delete");
                        DeleteDataList.push(line);

                        self.RepaymentRequestLineGridView.deleteRow();
                        self.RepaymentRequest.UIStatus("Modify");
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
                        self.uploadComplatedEvent = function (line, fileObject) {
                            try {
                                var files = "";
                                if (Common.Utilities.isEmpty(line.Imgs()) === false) {
                                    files = line.Imgs();
                                }
                                line.Imgs(files + fileObject[0].filePath + "|");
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
                                if (Common.Utilities.isEmpty(self.RepaymentRequest.Imgs()) === false) {
                                    files = self.RepaymentRequest.Imgs();
                                }
                                self.RepaymentRequest.Imgs(files + fileObject[0].filePath + "|");
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //下载文件
                        self.downloadAttachmentEvent = function () {
                            try {
                                for (var i in self.RepaymentRequest.Imgs().split(";")) {
                                    var filePath = self.RepaymentRequest.Imgs().split(";")[i];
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
                            businessType: self.RepaymentRequest.ObjectType(),
                            businessOrderNo: self.RepaymentRequest.DocEntry()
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
                                        { FieldName: "DocType", Operation: "EQUAL", ConditionValue: self.RepaymentRequest.ObjectType() },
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
                                                'ParameterValue': self.RepaymentRequest.DocEntry(),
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
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "所属公司",
                                searchField: "名称",
                                primaryKey: "InvCompanyName",
                                init: {
                                    fields: [
                                        { name: "Name", description: "公司简称", width: 180 },
                                        { name: "BranchName", description: "公司名称", width: 270 },
                                        { name: "DocEntry", description: "公司编码", width: 80 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.BranchName = ko.observable(entity.BranchName);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.RepaymentRequest.InvCompanyId(selectedData.DocEntry);
                                    self.RepaymentRequest.InvCompanyName(selectedData.BranchName);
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
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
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
                            Common.Utilities.ajax("api/Borrow/CanRepaymentBorrow", {}, function (res) {
                                if (res.RecordCount >= 1) {
                                    var conds = [];
                                    ko.utils.arrayForEach(res.data, function (item, index) {
                                        conds.push({ FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: item.DocEntry, Relationship: "OR" });
                                    });
                                    var args = {
                                        url: "api/BorrowRequest/GetRecords",
                                        isSingle: true,
                                        title: "选择借款单",
                                        searchField: "名称",
                                        primaryKey: "BorrowRequestDocEntry",
                                        init: {
                                            fields: [
                                                { name: "BorrowDate", description: "借款日期", width: 80 },
                                                { name: "DocEntry", description: "借款单号", width: 100 },
                                                { name: "BorrowReason", description: "借款用途", width: 100 },
                                                { name: "Amount", description: "借款金额", width: 100 },
                                                { name: "CloseAmount", description: "已还金额", width: 100 },
                                                { name: "OpenAmount", description: "未还金额", width: 100 }
                                            ]
                                        },
                                        model: function (entity) {
                                            var myself = this;
                                            myself.Choosed = ko.observable(false);
                                            myself.BorrowDate = ko.observable(entity.CreateDate);
                                            myself.DocEntry = ko.observable(entity.DocEntry);
                                            myself.BorrowReason = ko.observable(entity.Remarks);
                                            myself.Amount = ko.observable(entity.Amount);
                                            myself.CloseAmount = ko.observable(entity.CloseAmount);
                                            myself.OpenAmount = ko.observable(entity.OpenAmount);
                                        },
                                        searchCriteria: {
                                            LoadChildren: "NoLoad",
                                            Conditions: conds
                                        },
                                        selectedCallBack: function (selectedData) {
                                            //验证是否已选
                                            var ReadySelect = false;
                                            ko.utils.arrayForEach(self.RepaymentRequest.RepaymentRequestLines(), function (item, index) {
                                                if (item.BorrowRequestDocEntry() === selectedData.DocEntry) {
                                                    ReadySelect = true;
                                                }
                                            });
                                            if (ReadySelect) {
                                                app.message("已选择该借款单据");
                                                return false;
                                            }
                                            line.BorrowDate(selectedData.BorrowDate);
                                            line.BorrowRequestDocEntry(selectedData.DocEntry);
                                            line.BorrowReason(selectedData.BorrowReason);
                                            line.TotalAmount(selectedData.Amount);
                                            //self.sum.amountJK();
                                            self.sum.amountJK(0);
                                            ko.utils.arrayForEach(self.RepaymentRequest.RepaymentRequestLines(), function (item, index) {
                                                self.sum.amountJK((parseFloat(item.Amount()) + parseFloat(self.sum.amountJK())).toFixed(2));
                                            });
                                            line.RepaymentAmount(selectedData.CloseAmount);
                                            line.LastAmount(selectedData.OpenAmount);
                                        },
                                        noSelectedValueCallBack: function () {
                                            //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            //    line.InvCompanyId(null);
                                            //    line.InvCompanyName(null);
                                            //}
                                        }
                                    };
                                    Common.ChooseFormList.show(app, args);
                                }
                                else { toastr.warning("当前没有可冲销借款<br/>或其他【报销冲销、还款申请】正在处理中...<br/>不允许重复冲销"); }
                            }, function (err) {
                                toastr.warning("查询数据异常:" + err.data);
                            });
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
                                { FieldName: "FinalState", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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
                                self.RepaymentRequest.InvOrganizationCode(line.code());
                                self.RepaymentRequest.InvOrganizationName(line.name());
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

            //失去焦点计算
            {
                self.BlurRepaymentAmount = function (line) {
                    if (parseFloat(line.Amount()).toString() === 'NaN') {
                        toastr.error("请输入正确的本次冲销金额");
                        line.Amount(0);
                        return true;
                    }
                    if (parseFloat(line.Amount()) > parseFloat(line.LastAmount())) {
                        toastr.error("冲销金额不得大于未清金额");
                        line.Amount(0);
                        return true;
                    }
                };
            }
        };
        return RepaymentRequestViewModel;
    });