require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WMTemplateModel: "Views/Models/WMTemplateModel"
    }
});
define(['Enumerator', 'WMTemplateModel'],
    function (Enumerator, WMTemplateModel) {
        var WMTemplateViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "WMTemplateInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new WMTemplateModel();
            //收款核销
            self.WMTemplate = new myModel.WMTemplate({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {
                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.WMTemplate, "", self.WMTemplate);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "template_id", Operation: "EQUAL", ConditionValue: options.baseObject.template_id(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/WMTemplate/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.WMTemplate, response.data[0], self.WMTemplate);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }
                    }
                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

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
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.WMTemplateClose(args);
                        }
                    });
                }
                else {
                    app.WMTemplateClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.WMTemplate, "", self.WMTemplate);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要刪除此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.WMTemplate.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.WMTemplate.template_id_short())) {
                            app.message("请输入模板简码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.WMTemplate.template_id())) {
                            app.message("请输入模板编号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.WMTemplate.title())) {
                            app.message("请输入标题");
                            return false;
                        }
                        Common.Utilities.ajax("api/WMTemplate/Save", ko.toJSON(self.WMTemplate),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.WMTemplate, response.data, self.WMTemplate);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.WMTemplate(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    self.closing();
                                    app.loading(false);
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

            }

        };
        return WMTemplateViewModel;
    });