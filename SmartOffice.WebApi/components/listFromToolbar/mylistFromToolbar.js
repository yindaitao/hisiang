define();
var myListFromToolbarViewModel = function (params) {
    var self = this;

    self.modelId = params.element;


    self.isNewButton = ko.observable(params.newEvent);
    self.myisSave = params.isSave;
    self.isSaveButton = ko.observable(params.isSave);//params.isSaveVisable === true ? true : false;

    //添加按钮
    self.myNewEvent = function () {
        return params.newEvent();
    };

    //保存
    self.mysaveEvent = params.saveEvent;

    //字段描述
    self.myBindNewTitle = Common.Utilities.isEmpty(params.newTitle) === false ? params.newTitle : "添加";

    self.isDeleteButton = ko.observable(params.deleteEvent);

    //删除
    self.myDeleteEvent = function () {
        return params.deleteEvent();
    }
    self.myBindDeleteTitle = Common.Utilities.isEmpty(params.deleteTitle) === false ? params.deleteTitle : "删除";
    self.isPrintButton = ko.observable(params.printEvent);

    //打印
    self.myPrintEvent = function () {
        return params.printEvent();
    }
    self.myBindPrintTitle = Common.Utilities.isEmpty(params.printTitle) === false ? params.printTitle : "打印";

    {
        self.isExportButton = ko.observable(params.exportEvent);

        //导出
        self.myExportEvent = function () {

            var fields = getGridViewFields();

            return params.exportEvent(fields);
        }
        self.myBindExportTitle = Common.Utilities.isEmpty(params.exportTitle) === false ? params.exportTitle : "导出";
    }

    //导入
    {
        self.isImportButton = ko.observable(params.importEvent);

        //导入
        self.myImportEvent = function () {
            return params.importEvent();
        }
        self.myBindImportTitle = Common.Utilities.isEmpty(params.importTitle) === false ? params.importTitle : "导入";
    }

    //查询
    {
        self.isSearchButton = ko.observable(params.searchEvent);


        //检索字段
        self.searchFields = ko.observableArray();

        //
        self.currentSearchField = ko.observable();
        self.currentFieldValue = ko.observable();
       

        //回车事件
        self.enterKey = function (data, e) {
            if (e.keyCode === 13) {
                self.mySearchEvent();
            }
            return true;
        }

        //检索
        self.mySearchEvent = function () {
            return params.searchEvent(self.currentSearchField(), self.currentFieldValue());
        }
    }

    //高级查询
    {
        self.isAdvancedSearchButton = ko.observable(params.advancedSearchEvent);

        //获取表格中的字段
        var getGridViewFields = function () {

            var tds = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr:first > th");
            var fields = [{ Code: "", Name: "" }];
            var name;
            for (var i = 0; i < tds.length; i++) {           
                var name = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq("+ i +") > div").attr("data-field");
                var description = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ")").text().trim();
                if (description === "#" || description === '') continue;
                fields.push({ Code: name, Name: description });
            }
            return fields;
        }

        var myfields = getGridViewFields();
        self.searchFields(myfields);

        //高级查询
        self.myAdvancedSearchEvent = function () {
            
            var htmlContent = Common.Utilities.getHtmlString("components/listFromToolbar/advancedSearch.html");
            //使用正则全部匹配
            var reg = new RegExp("HtmlStringTemplate", "g");
            var newString = self.modelId;
            htmlContent = htmlContent.replace(reg, newString);

            var fields = getGridViewFields();

            var args = {
                init: {
                    title: "高级查询",
                    width:'800px',
                    data: {
                        conditions: ko.observableArray(),
                        fields: fields,
                        emBracketOpenNum: ko.observableArray([
                            { Code: "", Name: "" },
                            { Code: "1", Name: "(" },
                            { Code: "2", Name: "((" },
                            { Code: "3", Name: "(((" },
                            { Code: "4", Name: "((((" },
                        ]),
                        emOperation: ko.observableArray([
                            { Code: "CONTAIN", Name: "包含" },
                            { Code: "EQUAL", Name: "等于" },
                            { Code: "GRATER_THAN", Name: "大于" },
                            { Code: "GRATER_EQUAL", Name: "大于等于" },
                            { Code: "LESS_THAN", Name: "小于" },
                            { Code: "LESS_EQUAL", Name: "小于等于" },
                        ]),
                        operation: ko.observable(),
                        emBracketCloseNum: ko.observableArray([
                            { Code: "", Name: "" },
                            { Code: "1", Name: ")" },
                            { Code: "2", Name: "))" },
                            { Code: "3", Name: ")))" },
                            { Code: "4", Name: "))))" },
                        ]),
                        emRelationship: ko.observableArray([
                            { Code: "", Name: "" },
                            { Code: "AND", Name: "并且" },
                            { Code: "OR", Name: "或者" }
                        ])
                    },
                    htmlContent: htmlContent,
                    initialize: function (thisSelf) {
                        console.log(1)
                        for (var i = 0; i < this.data.fields.length; i++) {
                            if (i == 0) {
                                continue;
                            }
                            thisSelf.conditions.push(
                                {
                                    BracketOpenNum: ko.observable(),
                                    FieldName: ko.observable(fields[i].Code),
                                    FieldTitle: ko.observable(fields[i].Name),
                                    Operation: ko.observable(),
                                    ConditionValue: ko.observable(),
                                    BracketCloseNum: ko.observable(),
                                    Relationship: ko.observable('AND')
                                }
                            );                            
                        }
                        
                    }
                },
                bindEventHandle: {
                    addEvent: function (parent, condition, index, condition) {
                        var thisSelf = this;
                        thisSelf.conditions.splice(index + 1, 0, {
                            BracketOpenNum: ko.observable(),
                            FieldName: ko.observable(),
                            Operation: ko.observable(),
                            ConditionValue: ko.observable(),
                            BracketCloseNum: ko.observable(),
                            Relationship: ko.observable()
                        });
                    },
                    deleteEvent: function (arg1, arg2) {
                        var thisSelf = this;
                        if (thisSelf.conditions().length > 1) {
                            thisSelf.conditions.remove(arg2);
                        }
                    },
                    searchEvent: function () {
                        var thisSelf = this;
                        //var cons = params.Conditions;//全局查询条件
                        //if (Common.Utilities.isEmpty(cons)) {
                        //    cons = [];
                        //}
                        var cons = [];
                        //拼查询条件
                        for (var i = 0; i < thisSelf.conditions().length; i++) {
                            if (Common.Utilities.isEmpty(thisSelf.conditions()[i].ConditionValue()) === false) {//有值的再拼接
                                //cons = Common.Utilities.ConnectConditions(cons, ko.toJS(thisSelf.conditions()[i]));
                                cons.push(thisSelf.conditions()[i]);
                            }
                        }
                        params.advancedSearchEvent(ko.toJS(cons));
                        thisSelf.closing();
                    },
                    resetEvent: function () {
                        var thisSelf = this;
                        for (var i = 0; i < thisSelf.conditions().length; i++) {
                            var condition = thisSelf.conditions()[i];
                            condition.BracketOpenNum(null);
                            condition.ConditionValue(null);
                            condition.BracketCloseNum(null);
                            condition.Relationship(null);
                        }
                    }
                }
            };
            Common.message.ShowCustomer(app, args);

        }

    }


    self.isGridSettingButton = ko.observable(params.gridSettingEvent);

    //表格设置
    self.myGridSettingEvent = function () {
        return params.gridSettingEvent();
    }

}