require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ApprovalTemplateModel: "MagicBox.System/Models/ApprovalTemplateModel",
    },
});
define(['Enumerator', 'ApprovalTemplateModel'],
    function (Enumerator, ApprovalTemplateModel) {
        var ApprovalTemplateViewModel = function (app, options) {
            var self = this;
            //记录参数options.Method对象
            self.isEdit = options.Method;

            //对象名称
            self.myName = "ApprovalTemplateInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ApprovalTemplateModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //组织框架
            self.ApprovalTemplate = new myModel.ApprovalTemplate({});

            //审批模板-创建者列表
            self.ApprovalTemplateOriginatorGridView = new MagicBox.GridView();

            //审批模板-阶段列表
            self.ApprovalTemplateStageGridView = new MagicBox.GridView();

            //子表集合-创建者
            self.ApprovalTemplateOriginators = ko.observableArray();

            //子表集合-阶段
            self.ApprovalTemplateStages = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    if (options.Method === "Search") {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                //LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "Code", Operation: "EQUAL", ConditionValue: options.baseObject.Code() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/ApprovalTemplate/GetApprovalTemplates", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.ApprovalTemplate, response.data[0], self.ApprovalTemplate);
                            }
                            app.loading(false);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.ApprovalTemplate, "", self.ApprovalTemplate);
                        app.loading(false);
                    }

                    //gridView 初始化-创建者
                    self.ApprovalTemplateOriginatorGridView.initializer({
                        objectName: "ApprovalTemplateOriginatorGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myModel.ApprovalTemplateOriginator,
                        models: self.ApprovalTemplate.ApprovalTemplateOriginators,
                    });

                    //gridView 初始化-阶段
                    self.ApprovalTemplateStageGridView.initializer({
                        objectName: "ApprovalTemplateStageGridView",
                        tableId: self.modelId + "-gridviews",
                        isNavigator: false,
                        model: myModel.ApprovalTemplateStage,
                        models: self.ApprovalTemplate.ApprovalTemplateStages,
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        self.ApprovalTemplateOriginators([]);
                        self.ApprovalTemplate.ApprovalTemplateOriginators().forEach(function (line) {
                            if (line.UIStatus() !== "Delete") {
                                self.ApprovalTemplateOriginators.push(line);
                            }
                        });

                        var State = self.ApprovalTemplateOriginatorGridView.loading();
                        var States = self.ApprovalTemplateStageGridView.loading();
                        if (State === false || States === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //监控子表集合-创建者
                    ko.computed(function () {
                        self.ApprovalTemplateOriginators([]);
                        self.ApprovalTemplate.ApprovalTemplateOriginators().forEach(function (line) {
                            if (line.UIStatus() !== "Delete")
                                self.ApprovalTemplateOriginators.push(line);
                        });
                    });

                    //监控子表集合-阶段
                    ko.computed(function () {
                        self.ApprovalTemplateStages([]);
                        self.ApprovalTemplate.ApprovalTemplateStages().forEach(function (line) {
                            if (line.UIStatus() !== "Delete")
                                self.ApprovalTemplateStages.push(line);
                        });
                    });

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
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ApprovalTemplateClose(args);
                        }
                    });
                }
                else {
                    app.ApprovalTemplateClose(args);
                }
            };
            /*==============================================================================*/


            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                //直接给Code赋值，因为如果Code是空，到后端接口会报错
                var date = (new Date()).format("yyyy-MM-dd-HH-mm-ss-fff");
                date = date.replace(/-/g, "");
                bindUIModel.Code(date);
                bindUIModel.UIStatus("New");
                bindUIModel.Activated("Yes");
                bindUIModel.DocType("Interal");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            }

            //新建
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.ApprovalTemplate, "", self.ApprovalTemplate);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除组织架构
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {

                            self.ApprovalTemplate.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/ApprovalTemplate/Save", ko.toJSON(self.ApprovalTemplate), function (response) {
                                if (response.RecordCount >= 1) {
                                    toastr.success('操作成功!'); app.loading(false);
                                    options.Models.remove(options.baseObject);
                                    myModel.Status(false);
                                    self.closing();
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                throw e;
                            });
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //保存
            self.saveEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("/api/ApprovalTemplate/Save", ko.toJSON(self.ApprovalTemplate), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.ApprovalTemplate, response.data, self.ApprovalTemplate);
                            if (options.Method === "Search") {
                                Common.Utilities.InitNewObject(myModel.ApprovalTemplate, response.data, options.baseObject);
                            }
                            else {
                                options.Models.push(new myModel.ApprovalTemplate(response.data));
                                // self.newEvent();
                                if (options.callback) {
                                    options.callback();
                                }
                            }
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
            }

            //复制功能
            //复制
            self.copyEvent = function () {
                try {
                    self.ApprovalTemplate.UIStatus("New");
                    //直接给Code赋值，因为如果Code是空，到后端接口会报错
                    var date = (new Date()).format("yyyy-MM-dd-HH-mm-ss-fff");
                    date = date.replace(/-/g, "");
                    self.ApprovalTemplate.Code(date);
                    self.ApprovalTemplate.CreatorId(app.user.userId());
                    self.ApprovalTemplate.Creator(app.user.userName());
                    self.ApprovalTemplate.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                    //如果不清除这三个字段，复制出来的单据会获取到被复制的单据的修改时间，修改人
                    self.ApprovalTemplate.Updator("");
                    self.ApprovalTemplate.UpdatorId("");
                    self.ApprovalTemplate.UpdateDate("");

                    self.ApprovalTemplate.CompanyId(app.user.company());
                    self.ApprovalTemplate.CompanyName(app.user.companyname());

                    for (var i = 0; i < self.ApprovalTemplate.ApprovalTemplateOriginators().length; i++) {
                        var line = self.ApprovalTemplate.ApprovalTemplateOriginators()[i];
                        line.UIStatus("New");
                    }
                    for (var i = 0; i < self.ApprovalTemplate.ApprovalTemplateStages().length; i++) {
                        var line = self.ApprovalTemplate.ApprovalTemplateStages()[i];
                        line.UIStatus("New");
                    }

                } catch (e) {
                    app.message(e);
                }
            }

            //创建人
            //添加行
            //发起人查询时由user更换为employee
            self.newLine = function () {
                try {

                    var conds = [
                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND"},
                        { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                        { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" }
                    ];
                    var args = {
                        url: "api/Employee/GetRecords",
                        //isSingle: true,
                        title: "请选择流程发起人",
                        searchField: "名称",
                        primaryKey: "CreatorId",
                        init: {
                            fields: [
                                { name: "EmployeeName", description: "用户名称", width: 150 },
                                { name: "OrganizationName", description: "组织机构", width: 250 },
                                { name: "UserId", description: "用户编码", width: 80 },
                            ]
                        },
                        model: function (User) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.EmployeeName = ko.observable(User.EmployeeName);
                            myself.OrganizationName = ko.observable(User.OrganizationName);
                            myself.UserId = ko.observable(User.UserId);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                        selectedCallBack: function (selectedDatas) {
                            for (var i in selectedDatas) {
                                var selectedData = selectedDatas[i];

                                var lineNum = Common.Utilities.GetNextLineNum(self.ApprovalTemplate.ApprovalTemplateOriginators());

                                self.ApprovalTemplateOriginatorGridView.addRow({
                                    Code: self.ApprovalTemplate.Code(),
                                    LineNum: lineNum,
                                    VisOrder: lineNum,
                                    Activated: "可用",
                                    CreatorId: app.user.userId(),
                                    Creator: app.user.userName(),
                                    CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                    UpdateDate: null,
                                    Remarks: null,
                                    UIStatus: "New",
                                    UserId: selectedData.UserId,
                                    UserName: selectedData.EmployeeName,
                                    OrganizationName: selectedData.OrganizationName
                                }, false);
                            }
                        },
                        noSelectedValueCallBack: function () {

                        }
                    }
                    Common.ChooseFormList.show(app, args);

                } catch (e) {
                    app.message(e);
                }

            }

            //删除行
            self.newDelete = function () {
                try {
                    //选中行
                    var line = self.ApprovalTemplateOriginatorGridView.selectedRow;
                    if (line.UIStatus() === "New") {

                        self.ApprovalTemplate.ApprovalTemplateOriginators.remove(line);
                    } else {
                        line.UIStatus("Delete");
                    }
                } catch (e) {
                    app.message(e);
                }
            }

            //审批阶段
            //添加行
            self.StagesNew = function () {
                try {
                    var lineNum = Common.Utilities.GetNextLineNum(self.ApprovalTemplate.ApprovalTemplateStages());
                    self.ApprovalTemplateStageGridView.addRow({
                        Code: self.ApprovalTemplate.Code(),
                        LineNum: lineNum,
                        UIStatus: "New",
                        VisOrder: lineNum,
                        Activated: "可用",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        UpdateDate: null,
                        Remarks: null,
                        StageCode: null,
                        StageName: null,
                    }, false);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除行
            self.StagesDelete = function () {
                try {
                    var line = self.ApprovalTemplateStageGridView.selectedRow;
                    if (line.UIStatus() === "New") {

                        self.ApprovalTemplate.ApprovalTemplateStages.remove(line);
                    } else {
                        line.UIStatus("Delete");
                    }
                    //self.ApprovalTemplateStageGridView.deleteRow();
                } catch (e) {
                    app.message(e);
                }
            }


            //上传文件
            self.uploadComplatedEvent = function (line, fileObject) {
                try {
                    line.ExternalDll(fileObject[0].filePath);
                    line.ExternalFileName(fileObject[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            }

            //////////////////////////////////////////////////////////////////////
            {
                //获取审批模板-阶段
                self.selectedApprovalStageEvent = function (line, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", },
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/ApprovalStage/GetApprovalStages",
                            isSingle: true,
                            title: "请选择审批阶段",
                            searchField: "审批阶段名称",
                            primaryKey: "Code",
                            init: {
                                fields: [
                                    { name: "Code", description: "审批阶段编码", width: 80 },
                                    { name: "Name", description: "审批阶段名称", width: 250 },
                                    { name: "Remarks", description: "备注", width: 300 }
                                ]
                            },
                            model: function (ApprovalStage) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.Code = ko.observable(ApprovalStage.Code);
                                myself.Name = ko.observable(ApprovalStage.Name);
                                myself.Remarks = ko.observable(ApprovalStage.Remarks);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                line.StageCode(selectedData.Code);
                                line.StageName(selectedData.Name);
                                line.Remarks(selectedData.Remarks);
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    line.StageCode(null);
                                    line.StageName(null);
                                    line.Remarks(null);
                                }
                            }
                        }
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批阶段值发生变化后触发
                self.changeApprovalStageEvent = function (line, value) {
                    try {
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                        ];
                        //条件
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/ApprovalStage/GetApprovalStages", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                line.StageCode(response.data[0].Code);
                                line.StageName(response.data[0].Name);
                                line.Remarks(response.data[0].Name);
                            } else {
                                self.selectedApprovalStageEvent(line, conditions)
                            }
                        } else {
                            line.StageCode(null);
                            line.StageName(null);
                            line.Remarks(null);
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
                //获取业务对象
                self.selectedBusinessTypeEvent = function (conditions) {
                    try {
                        var conds = [
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/BusinessObject/GetApproveObjects",
                            isSingle: options.Method !== "New" ? true : false,
                            title: "请选择业务对象",
                            searchField: "名称",
                            primaryKey: "ObjectCode",
                            init: {
                                fields: [
                                    { name: "ObjectCode", description: "编码", width: 150 },
                                    { name: "ObjectName", description: "名称", width: 250 },
                                ]
                            },
                            model: function (BusinessObject) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.ObjectCode = ko.observable(BusinessObject.ObjectCode);
                                myself.ObjectName = ko.observable(BusinessObject.ObjectName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                if (self.isEdit === "New") {
                                    var _BusinessType = "", _BusinessTypeName = "";
                                    ko.utils.arrayForEach(selectedData, function (el, index) {
                                        _BusinessType += el.ObjectCode + ",";
                                        _BusinessTypeName += el.ObjectName + ",";
                                    });
                                    if (Common.Utilities.isEmpty(_BusinessType)) {
                                        return false;
                                    }
                                    _BusinessType = _BusinessType.substr(0, _BusinessType.length - 1);
                                    _BusinessTypeName = _BusinessTypeName.substr(0, _BusinessTypeName.length - 1);
                                    self.ApprovalTemplate.BusinessType(_BusinessType);
                                    self.ApprovalTemplate.BusinessTypeName(_BusinessTypeName);
                                } else {
                                    self.ApprovalTemplate.BusinessType(selectedData.ObjectCode);
                                    self.ApprovalTemplate.BusinessTypeName(selectedData.ObjectName);
                                }

                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {
                                    //当触发的事件不是值变化触发时，就不需要清楚数据
                                    self.ApprovalTemplate.BusinessType(null);
                                    self.ApprovalTemplate.BusinessTypeName(null);
                                }
                            }
                        }
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //业务对象的改变后触发
                self.changeBusinessTypeEvent = function (value) {
                    try {
                        app.loading(true);
                        var conditions = [
                            //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            //{ FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value },
                        ];
                        //获取业务对象
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var businesspartner = Common.Utilities.ajaxAsync("api/BusinessObject/GetApproveObjects", app.user.ObjectCode);
                        if (businesspartner.RecordCount >= 1) {
                            if (businesspartner.RecordCount === 1) {
                                self.ApprovalTemplate.BusinessType(businesspartner.data[0].ObjectCode);
                                self.ApprovalTemplate.BusinessTypeName(businesspartner.data[0].ObjectName);
                            } else {
                                self.selectedBusinessTypeEvent(conditions)
                            }
                        } else {
                            self.ApprovalTemplate.BusinessType(null);
                            self.ApprovalTemplate.BusinessTypeName(null);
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

        }
        return ApprovalTemplateViewModel;
    });