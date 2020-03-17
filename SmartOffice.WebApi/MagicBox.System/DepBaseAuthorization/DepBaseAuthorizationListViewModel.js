require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ApprovalTemplateModel: "MagicBox.System/Models/ApprovalTemplateModel",
        ApprovalTemplateViewModel: "MagicBox.System/ApprovalTemplate/ApprovalTemplateViewModel",
    },
});
define(['Enumerator', 'ApprovalTemplateModel', 'ApprovalTemplateViewModel'],
    function (Enumerator, ApprovalTemplateModel, ApprovalTemplateViewModel) {
        var ApprovalTemplateListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ApprovalTemplateListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myApprovalTemplateModel = new ApprovalTemplateModel();

            //列表
            self.ApprovalTemplateListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ApprovalTemplateList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.ApprovalTemplateListGridView.initializer({
                        objectName: "ApprovalTemplateListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ApprovalTemplateListGridView.loading();
                        app.loading(State);
                    });

                    //gridView 加载数据
                    self.ApprovalTemplateListGridView.dataLoading({
                        url: "api/ApprovalTemplate/GetApprovalTemplates",
                        model: myApprovalTemplateModel.ApprovalTemplate,
                        models: self.ApprovalTemplateList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
                            ],
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
                            ]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.ApprovalTemplateListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ApprovalTemplate",
                        BusinessObjectType: ApprovalTemplateViewModel,
                        html: "MagicBox.System/ApprovalTemplate/ApprovalTemplate.html",
                        Models: self.ApprovalTemplateList,
                        baseObject: value,
                        callback: function () {
                            self.ApprovalTemplateListGridView.refresh();
                }
                    };

                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 Code
                    var code = self.ApprovalTemplateListGridView.selectedRow.Code();
                    //根据选中行的 Code 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "Code", Operation: "EQUAL", ConditionValue: code },
                            ],
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
                            ]
                        },
                    };

                    Common.Utilities.ajax("/api/ApprovalTemplate/GetApprovalTemplates", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var ApprovalTemplate = response.data[0];

                            ApprovalTemplate.Activated = "No";
                            ApprovalTemplate.UIStatus="Modify";

                            Common.Utilities.ajax("/api/ApprovalTemplate/Save", ko.toJSON(ApprovalTemplate), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.ApprovalTemplateListGridView.dataLoading({
                                        url: "api/ApprovalTemplate/GetApprovalTemplates",
                                        model: myApprovalTemplateModel.ApprovalTemplate,
                                        models: self.ApprovalTemplateList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [
                                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                            ],
                                            Sorts: [
                                                { FieldName: "CreateDate", type: "Descending" }
                                            ]
                                        },
                                    });
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                app.message(e);
                            });
                        }
                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "ApprovalTemplate",
                        BusinessObjectType: ApprovalTemplateViewModel,
                        html: "MagicBox.System/ApprovalTemplate/ApprovalTemplate.html",
                        Method: "New",//New And Search
                        Models: self.ApprovalTemplateList,
                        baseObject: null,
                        callback: function () {
                            self.ApprovalTemplateListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }
            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        return;
                    }
                    var fieldName = columnName.Code;
                    //var fieldName = null;
                    //var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    //for (var i = 0; i < ths.length; i++) {
                    //    var th = ths[i];
                    //    var name = $(th).select(".cell-nowrap").text()
                    //    if (name === columnName) {
                    //        var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                    //        fieldName = bindvalue.split(',')[0].split(':')[1];
                    //        break;
                    //    }
                    //}

                    //gridView 加载数据
                    self.ApprovalTemplateListGridView.dataLoading({
                        url: "api/ApprovalTemplate/GetApprovalTemplates",
                        model: myApprovalTemplateModel.ApprovalTemplate,
                        models: self.ApprovalTemplateList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                               { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue }
                            ],
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
                            ]
                        },
                    });

                } catch (e) {
                    app.message(e);
                }
            }
        }
        return ApprovalTemplateListViewModel;
    });