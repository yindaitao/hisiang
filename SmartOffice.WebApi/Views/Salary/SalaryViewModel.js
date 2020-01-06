require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryStatusModel: "Views/Models/SalaryStatusModel",
        SalaryDetailViewModel: "Views/Salary/SalaryDetailViewModel"
    }
});
define(['Enumerator', 'SalaryStatusModel', 'SalaryDetailViewModel'],
    function (Enumerator, SalaryStatusModel, SalaryDetailViewModel) {
        var SalaryViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new SalaryStatusModel();

            //列表
            self.SalaryGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalaryStatus = new myModel.SalaryStatus({});

            //当前月份
            self.currentYearMonth = ko.observable();

            self.fields = ko.observableArray();

            self.results = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //有需要保存的数据
            self.isSave = true;

            //选择行
            self.selectedRowCount = ko.observable(-1);

            //薪酬方案列表
            self.solutionList = ko.observableArray();

            //选择选择的方案
            self.currentSolutionId = ko.observable();

            //选择的薪酬方案的类型
            self.currentSolutionType = ko.observable();

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.SalaryGridView.initializer({
                        objectName: "SalaryGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results
                    });

                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/SalarySolution/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            for (var i = 0; i < response.RecordCount; i++) {
                                var solution = response.data[i];
                                self.solutionList.push({ Code: solution.DocEntry, Name: solution.SolutionName, Type: solution.SalaryType });
                            }
                            self.currentSolutionId(response.data[0]);
                        }
                        flagData(true);
                    }, function (error) {
                        flagData(false);
                        app.message(error);
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalaryGridView.loading();
                        if (flagData() === true && State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });


                } catch (e) {
                    app.message(e);
                }
            };

            //按钮事件
            {
                //获取薪资状态表数据
                var getSalaryStatusData = function (value) {
                    var criteria = {
                        type: options.Method,
                        Parameter: {
                            Conditions: [
                                { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4), Relationship: "AND" },
                                { FieldName: "Month", Operation: "EQUAL", ConditionValue: value.substr(value.length - 2, 2), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/Salary/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.SalaryStatus, response.data[0], self.SalaryStatus);
                        } else {
                            self.SalaryStatus.Approve("No");
                            self.SalaryStatus.Canceled("No");
                        }
                        flagData(true);
                    }, function (error) {
                        flagData(false);
                        app.message(error);
                    });
                }

                //日期变化时
                self.dataChangedEvent = function (value) {
                    try {

                        //获取薪资状态表数据
                        getSalaryStatusData(value);

                        var obj = {
                            solution: self.currentSolutionId(),
                            date: value
                        };

                        //获取薪资明细
                        self.fields([]);
                        self.results([]);
                        //报表没有参数
                        var args = {
                            url: "api/Salary/GetSalaryDetail",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: JSON.stringify(obj)
                        };
                        self.SalaryGridView.dataLoading(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //选择薪酬方案
                self.selectSolutionChangedEvent = function (value) {
                    try {
                        ko.utils.arrayForEach(self.solutionList(), function (item, index) {
                            if (item.Code === self.currentSolutionId()) {
                                self.currentSolutionType(item.Type);
                            }
                        });
                        if (Common.Utilities.isEmpty(self.currentYearMonth()) === false) {
                            self.fields([]);
                            self.results([]);

                            var obj = {
                                solution: self.currentSolutionId(),
                                date: self.currentYearMonth()
                            };
                            //报表没有参数
                            var args = {
                                url: "api/Salary/SalaryCalculate",
                                type: "POST",
                                dataType: "json",
                                contentType: "application/json",
                                data: JSON.stringify(obj)
                            };
                            self.SalaryGridView.dataLoading(args);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //重新计算，刷新
                self.salaryCalculateEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.currentSolutionId())) {
                            app.message("请选择薪酬方案");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.currentYearMonth())) {
                            app.message("请选择计算薪资的月份");
                            return;
                        }
                        self.fields([]);
                        self.results([]);

                        var obj = {
                            solution: self.currentSolutionId(),
                            date: self.currentYearMonth()
                        };

                        //报表没有参数
                        var args = {
                            url: "api/Salary/SalaryCalculate",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: JSON.stringify(obj)
                        };
                        self.SalaryGridView.dataLoading(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //编辑某人工资数据
                self.editSomebodySalaryEvent = function myfunction() {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            modelForm: true,
                            BusinessObjectName: "SalaryDetail",
                            BusinessObjectType: SalaryDetailViewModel,
                            html: "Views/Salary/SalaryDetail.html",
                            Method: "Search",
                            Models: null,
                            baseObject: {
                                EmployeeId: function () {
                                    return self.results()[self.SalaryGridView.selectedRowIndex]["工号"];
                                },
                                Year: function () {
                                    return self.currentYearMonth().substr(0, 4);
                                },
                                Month: function () {
                                    return self.currentYearMonth().substr(self.currentYearMonth().length - 2, 2);
                                }
                            },
                            callback: function () {
                                self.SalaryGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //提交审核
                self.sbumitApproveEvent = function () {
                    try {
                        app.loading(true);

                        var obj = {
                            solution: self.currentSolutionId(),
                            date: self.currentYearMonth()
                        };

                        //获取提交内容的系统给出的提示内容
                        var result = Common.Utilities.ajaxAsync("api/Salary/GetSalaryApproveContent", obj);
                        if (result.RecordCount >= 1) {
                            self.SalaryStatus.Remarks(result.data);
                        }

                        var htmlContent = Common.Utilities.getHtmlString("Views/Salary/SalaryApprove.html");
                        //使用正则全部匹配
                        var reg = new RegExp("HtmlStringTemplate", "g");
                        var newString = self.modelId;
                        htmlContent = htmlContent.replace(reg, newString);

                        var args = {
                            init: {
                                title: "工资表审批",
                                data: {
                                    SalaryStatus: self.SalaryStatus,
                                },
                                htmlContent: htmlContent
                            },
                            bindEventHandle: {
                                confirm: function () {
                                    var thisSelf = this;

                                    Common.Utilities.ajax("api/Salary/Save", ko.toJSON(self.SalaryStatus),
                                        //执行成功
                                        function (response) {
                                            if (response.RecordCount >= 1) {

                                                //获取薪资状态表数据
                                                getSalaryStatusData(self.currentYearMonth());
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

                //审核进度
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.SalaryStatus.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //选择报销计数字段
            {
                self.selectFieldsEventA = function () { self.selectFieldsEvent("A", null); };
                self.selectFieldsEventP = function () { self.selectFieldsEvent("P", null); };
                self.selectFieldsEventC = function () { self.selectFieldsEvent("C", null); };
                self.selectFieldsEventO = function () { self.selectFieldsEvent("O", null); };
                self.selectFieldsEvent = function (obj, conditions) {
                    try {
                        var conds = [];
                        /*获取表格表头-开始*/
                        var tds = $("#" + self.modelId + "Form").find(".MagicBox-GridView").find("thead > tr:first > th");
                        for (var i = 0; i < tds.length; i++) {
                            var description = $("#" + self.modelId + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ")").text().trim();
                            if (description === "#" || description === '') continue;
                            conds.push({ FieldName: description });
                        }
                        /*获取表格表头-结束*/
                        var args = {
                            url: "api/Salary/GetTablesFields",
                            isSingle: true,
                            title: "请选择报销计数字段",
                            searchField: "FieldName",
                            primaryKey: "FieldName",
                            init: {
                                fields: [
                                    { name: "FieldName", description: "项目名称", width: 120 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.FieldName = ko.observable(entity.FieldName);
                            },
                            searchCriteria: conds,
                            selectedCallBack: function (selectedData) {
                                /*打开普通报销-开始*/
                                //打开原始单据
                                var AimArrData = []; var RemarksText = "";
                                self.results().forEach(function (item, index) {
                                    let newItem = {};
                                    ko.utils.arrayForEach([selectedData], function (_item, _index) {
                                        newItem[_item.FieldName] = item[_item.FieldName];
                                    });
                                    var AimTotal = 0;
                                    RemarksText = "";
                                    for (var _item in newItem) {
                                        AimTotal += parseFloat(newItem[_item]);
                                        RemarksText += _item + ',';
                                    }
                                    if (AimTotal > 0) {
                                        let _newItem = {};
                                        _newItem["工号"] = item["工号"];
                                        _newItem["员工"] = item["员工"];
                                        _newItem["部门"] = item["部门"];
                                        _newItem["部门名称"] = item["部门名称"];
                                        _newItem["Data"] = newItem;
                                        AimArrData.push(_newItem);
                                    }
                                });

                                if (AimArrData.length <= 0) {
                                    toastr.error("没有可分摊数据");
                                    return false;
                                }

                                //加载报销类型数据
                                var criCT = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                            //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" }
                                        ]
                                    }
                                };
                                if (obj === 'A') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" });
                                }
                                if (obj === 'P') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "P", Relationship: "AND" });
                                }
                                if (obj === 'C') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" });
                                }
                                if (obj === 'O') {
                                    criCT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" });
                                }
                                var responseCostType = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criCT);
                                if (responseCostType.RecordCount <= 0) {
                                    toastr.error("无可用报销类型");
                                    return false;
                                }
                                var CTCode = responseCostType.data[0].Code;
                                var CTName = responseCostType.data[0].Name;
                                //加载报销明细-费用类型
                                var criRT = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                                            //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" }
                                        ]
                                    }
                                };
                                if (obj === 'A') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "A", Relationship: "AND" });
                                }
                                if (obj === 'P') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "P", Relationship: "AND" });
                                }
                                if (obj === 'C') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" });
                                }
                                if (obj === 'O') {
                                    criRT.Parameter.Conditions.push({ FieldName: "DirectDataFromType", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" });
                                }
                                var responseReimbursementType = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criRT);
                                if (responseReimbursementType.RecordCount <= 0) {
                                    toastr.error("无可用费用类型");
                                    return false;
                                }
                                var RTCode = responseReimbursementType.data[0].ReimbursementTypeCode;
                                var RTName = responseReimbursementType.data[0].ReimbursementTypeName;
                                var Type = "Salary";
                                RemarksText = "【" + self.currentYearMonth() + "】" + RemarksText.toString().substr(0, RemarksText.length - 1) + "分摊报销";
                                try {
                                    app.loading(true);
                                    var args = {
                                        app: app,
                                        Method: "CreateNewRequest",
                                        BusinessObjectName: 'ReimbursementRequest',
                                        BusinessObjectType: requirejs('ReimbursementRequestViewModel'),
                                        html: 'Views/ReimbursementRequest/ReimbursementRequest.html',
                                        Models: null,
                                        baseObject: { Data: AimArrData, RemarksText: RemarksText, RqDate: self.currentYearMonth(), CTCode: CTCode, CTName: CTName, RTCode: RTCode, RTName: RTName, Type: Type },
                                        baseFrom: "SalaryList"
                                    };
                                    Common.Utilities.show(args);
                                } catch (e) {
                                    app.message(e);
                                }
                                /*打开普通报销-结束*/
                            },
                            noSelectedValueCallBack: function () {

                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalaryClose(args);
            };

        };
        return SalaryViewModel;
    });