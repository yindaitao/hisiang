require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ApprovalNoteModel: "MagicBox.System/Models/ApprovalNoteModel",
        ApprovalNoteViewModel: "MagicBox.System/ApprovalNote/ApprovalNoteViewModel",
    },
});
define(['Enumerator', 'ApprovalNoteModel', 'ApprovalNoteViewModel'],
    function (Enumerator, ApprovalNoteModel, ApprovalNoteViewModel) {
        var ApprovalNoteListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ApprovalNoteListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myApprovalNoteModel = new ApprovalNoteModel();

            //列表
            self.ApprovalNoteListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ApprovalNoteList = ko.observableArray();

            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //debugger;
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.ApprovalNoteListGridView.initializer({
                        objectName: "ApprovalNoteListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ApprovalNoteListGridView.loading();
                        app.loading(State);
                    });

                    var cons = [
                        { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                        { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                        { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" },
                        { FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "P" }
                    ];

                    self.Conditions = cons;

                    //gridView 加载数据
                    gridViewLoadData(cons);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.ApprovalNoteListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ApprovalNote",
                        BusinessObjectType: ApprovalNoteViewModel,
                        html: "MagicBox.System/ApprovalNote/ApprovalNote.html",
                        Models: self.ApprovalNoteList,
                        baseObject: value,
                    };

                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ApprovalNoteList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件(复选框)
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = null;
                    var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    for (var i = 0; i < ths.length; i++) {
                        var th = ths[i];
                        var name = $(th).select(".cell-nowrap").text();
                        if (name === columnName) {
                            var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                            fieldName = bindvalue.split(',')[0].split(':')[1];
                            break;
                        }
                    }
                    var cons = [];
                    cons.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue });

                    gridViewLoadData(cons);

                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件(组件)
            self.serachEvent4Components = function (columnName, fieldValue) {
                var conds = [];
                if (!Common.Utilities.isEmpty(fieldValue)) {
                    if (Common.Utilities.isEmpty(columnName.Code)) {
                        app.message("请选择查询依据的字段名称");
                        return;
                    }
                    conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                }
                var lastCon = [];
                ko.utils.arrayForEach(self.Conditions, function (item, index) {
                    if (index === parseInt(self.Conditions.length - 1)) {
                        item.Relationship = "AND";
                    }
                    lastCon.push(item);
                });
                ko.utils.arrayForEach(conds, function (item, index) {
                    lastCon.push(item);
                });
                self.ApprovalNoteListGridView.dataLoading({
                    url: "api/ApprovalNote/GetApprovalNotes",
                    model: myApprovalNoteModel.ApprovalNote,
                    models: self.ApprovalNoteList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: lastCon,
                        Sorts: [
                            { FieldName: "DocEntry", type: "Descending" }
                        ]
                    }
                });
            };

            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    var lastCon = [];
                    ko.utils.arrayForEach(self.Conditions, function (item, index) {
                        if (index === parseInt(self.Conditions.length - 1)) {
                            item.Relationship = "AND";
                        }
                        lastCon.push(item);
                    });
                    ko.utils.arrayForEach(cons, function (item, index) {
                        lastCon.push(item);
                    });
                    self.ApprovalNoteListGridView.dataLoading({
                        url: "api/ApprovalNote/GetApprovalNotes",
                        model: myApprovalNoteModel.ApprovalNote,
                        models: self.ApprovalNoteList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: lastCon,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e.message);
                }
            }

            //选择状态
            ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

            self.PendingCheckbox = ko.observable("Yes");
            self.ApprovedCheckbox = ko.observable("No");
            self.RejectedCheckbox = ko.observable("No");

            //选择审批状态
            self.selectApproveStatusEvent = function (arg1, arg2) {
                try {
                    var cons = [];
                    if (self.PendingCheckbox() === "Yes") {
                        if (cons.length > 0) {
                            cons[cons.length - 1]["Relationship"] = "OR";
                        }
                        cons.push({ FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "P" });
                    }
                    if (self.ApprovedCheckbox() === "Yes") {
                        if (cons.length > 0) {
                            cons[cons.length - 1]["Relationship"] = "OR";
                        }
                        cons.push({ FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "A" });
                    }
                    if (self.RejectedCheckbox() === "Yes") {
                        if (cons.length > 0) {
                            cons[cons.length - 1]["Relationship"] = "OR";
                        }
                        cons.push({ FieldName: "ApproveStatus", Operation: "EQUAL", ConditionValue: "R" });
                    }
                    if (cons.length > 0) {
                        cons[0]["BracketOpenNum"] = 1;
                        cons[cons.length - 1]["BracketCloseNum"] = 1;
                    }
                    if (cons.length > 0) {
                        cons[cons.length - 1]["Relationship"] = "AND";
                    }
                    cons.push({ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N" });
                    gridViewLoadData(cons);

                } catch (e) {
                    app.message(e);
                }
            }

            ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

            self.checkOrderNo = function (data) {
                if (data.BusinessOrderNo().indexOf('GQ') > -1 || data.BusinessOrderNo().indexOf('GPY') > -1 || data.BusinessOrderNo().indexOf('GBP') > -1
                    || data.BusinessOrderNo().indexOf('GEMLOG') > -1 || data.BusinessOrderNo().indexOf('GS') > -1 ||
                    (data.BusinessType() === "FRP-BusinessOrderSea" && data.BusinessOrderNo().indexOf('G') > -1)) {
                    return data.BusinessTypeName().replace("FRP", "LRP");
                } else {
                    return data.BusinessTypeName();
                }
            }

            var gridViewLoadData = function (cons) {
                //记录下条件
                self.Conditions = cons;
                //gridView 加载数据
                self.ApprovalNoteListGridView.dataLoading({
                    url: "api/ApprovalNote/GetApprovalNotes",
                    model: myApprovalNoteModel.ApprovalNote,
                    models: self.ApprovalNoteList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: cons,
                        Sorts: [
                            { FieldName: "DocEntry", type: "Descending" }
                        ]
                    },
                });
            }
        }
        return ApprovalNoteListViewModel;
    });