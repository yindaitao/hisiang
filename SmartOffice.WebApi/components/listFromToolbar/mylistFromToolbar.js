define();
var myListFromToolbarViewModel = function (params) {
    var self = this;
    console.log("重新进来");
    self.modelId = params.element;

    self.modelKey = ko.observable(params.element + "-datesearch");

    //加载枚举
    $.getScript('/Common/Enumerator.js').done(function (succ) { }).fail(function (err) { });

    self.TableType = ko.observable("MagicBoxGrid");

    if (!Common.Utilities.isEmpty(params.TableType) && params.TableType === 'jqGrid') { self.TableType("jqGrid"); }

    //setTimeout(function () {
    //}, 5000);

    self.Init = function () {
        $('#' + self.modelKey()).lrdate({
            dfdata: [
                { name: '今天', begin: function () { return top.mbox.getDate('yyyy-MM-dd 00:00:00') }, end: function () { return top.mbox.getDate('yyyy-MM-dd 23:59:59') } },
                { name: '近7天', begin: function () { return top.mbox.getDate('yyyy-MM-dd 00:00:00', 'd', -6) }, end: function () { return top.mbox.getDate('yyyy-MM-dd 23:59:59') } },
                { name: '近1个月', begin: function () { return top.mbox.getDate('yyyy-MM-dd 00:00:00', 'm', -1) }, end: function () { return top.mbox.getDate('yyyy-MM-dd 23:59:59') } },
                { name: '近3个月', begin: function () { return top.mbox.getDate('yyyy-MM-dd 00:00:00', 'm', -3) }, end: function () { return top.mbox.getDate('yyyy-MM-dd 23:59:59') } }
            ],
            // 月
            mShow: false,
            premShow: false,
            // 季度
            jShow: false,
            prejShow: false,
            // 年
            ysShow: false,
            yxShow: false,
            preyShow: false,
            yShow: false,
            // 默认
            dfvalue: '1',
            selectfn: function (begin, end) {
                params.seTimeSearchEvent(self.currentSearchField(), begin, end);
            }
        });
    };

    //窗体ID
    self.FormUuid = ko.observable(self.modelId.split('-')[0]);

    self.isNewButton = ko.observable(params.newEvent);
    self.isSpareButton1 = ko.observable(params.mySpareEvent1);
    self.isSpareButton2 = ko.observable(params.mySpareEvent2);
    self.isSpareButton3 = ko.observable(params.mySpareEvent3);
    self.myisSave = params.isSave;
    self.isSaveButton = ko.observable(params.isSave);//params.isSaveVisable === true ? true : false;

    //下拉绑定枚举
    self.DropDownOptions = ko.observable([]);



    //添加按钮
    self.myNewEvent = function () {
        return params.newEvent();
    };
    self.mySpareEvent1 = function () {
        return params.mySpareEvent1();
    };
    self.mySpareEvent2 = function () {
        return params.mySpareEvent2();
    };
    self.mySpareEvent3 = function () {
        return params.mySpareEvent3();
    };

    self.isResetWidth = ko.observable(false);
    //是否重新调整宽度
    if (params.resetWidth) {
        self.isResetWidth(true);
    }

    //保存
    self.mysaveEvent = params.saveEvent;

    //字段描述
    self.myBindNewTitle = Common.Utilities.isEmpty(params.newTitle) === false ? params.newTitle : "添加";

    //备用按钮描述
    self.myBindSpareTitle1 = Common.Utilities.isEmpty(params.myBindSpareTitle1) === false ? params.myBindSpareTitle1 : "备用1";
    self.myBindSpareTitle2 = Common.Utilities.isEmpty(params.myBindSpareTitle2) === false ? params.myBindSpareTitle2 : "备用2";
    self.myBindSpareTitle3 = Common.Utilities.isEmpty(params.myBindSpareTitle3) === false ? params.myBindSpareTitle3 : "备用3";

    self.isDeleteButton = ko.observable(params.deleteEvent);

    //删除
    self.myDeleteEvent = function () {
        return params.deleteEvent();
    }
    self.myBindDeleteTitle = Common.Utilities.isEmpty(params.deleteTitle) === false ? params.deleteTitle : "删除";

    {
        self.isPrintButton = ko.observable(params.printEvent);

        //打印
        self.myPrintEvent = function () {
            return params.printEvent();
        }
        self.myBindPrintTitle = Common.Utilities.isEmpty(params.printTitle) === false ? params.printTitle : "打印";

        self.enablePrintButton = params.enablePrint;
    }
    {
        self.isExportButton = ko.observable(params.exportEvent);

        //导出
        self.myExportEvent = function () {

            var fields = self.TableType() === "jqGrid" ? getGridViewFields4JqGrid() : getGridViewFields();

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

    //作废重审
    {
        self.isApprovalAgain = ko.observable(params.approvalAgainEvent);
        //事件
        self.myApprovalAgainEvent = function () {
            return params.approvalAgainEvent();
        };
        self.myApprovalAgainTitle = Common.Utilities.isEmpty(params.approvalAgainTitle) === false ? params.approvalAgainTitle : "作废重审";
    }

    //枚举类型查询
    {
        //标记显示文本框还是下拉框
        self.DropOrInput = ko.observable("Input");
        self.FieldNameChange = function (option) {
            var selectIndex = $('#' + 'selectBox' + params.element.split('-')[0]).get(0).selectedIndex;
            var thisFormfields = self.TableType() === "jqGrid" ? getGridViewFields4JqGrid() : getGridViewFields();
            if (selectIndex === 0) {
                self.currentFieldValue("");
                self.DropOrInput("Input");
                return false;
            }
            //枚举选项
            if (thisFormfields[selectIndex].emType === "Yes") {
                self.DropOrInput("Drop");
                self.DropDownOptions(Enumerator[thisFormfields[selectIndex].emName]());
            }
            else {
                self.currentFieldValue("");
                self.DropOrInput("Input");
            }
            //时间区间查询
            if (thisFormfields[selectIndex].IsSEDatetime === "Yes") {
                self.IsStartEndDateTime(true);
                self.Init();
            } else {
                self.IsStartEndDateTime(false);
            }
        };
        self.emSelectedValue = ko.observable();
        //枚举选项改变时触发
        self.emSelectChange = function (arg1, arg2, arg3, arg4) {
            if (Common.Utilities.isEmpty(self.emSelectedValue())) {
                return params.searchEvent(self.currentSearchField(), self.emSelectedValue());
            }
            else {
                var _value = self.emSelectedValue();
                return params.searchEvent(self.currentSearchField(), _value);
            }
        };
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
            if (self.DropOrInput() === "Drop") {
                self.currentFieldValue(self.emSelectedValue());
            }
            return params.searchEvent(self.currentSearchField(), self.currentFieldValue());
        }
    }

    //时间区间查询
    {
        self.IsStartEndDateTime = ko.observable(false);

    }

    //高级查询
    {
        self.isAdvancedSearchButton = ko.observable(params.advancedSearchEvent);

        //获取表格中的字段
        var getGridViewFields = function () {

            var tds = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr:first > th");
            var fields = [];
            var name;
            for (var i = 0; i < tds.length; i++) {
                var _field = { Code: "", Name: "", emType: "", emName: "", IsSEDatetime: "" };
                var name = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ") > div").attr("data-field");
                var emtype = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ") > div").attr("data-emtype");
                var emname = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ") > div").attr("data-emname");
                var isqjtime = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ") > div").attr("data-flag");
                var description = $("#" + params.element.split('-')[0] + "Form").find(".MagicBox-GridView").find("thead > tr > th:eq(" + i + ")").text().trim();
                if (description === "#" || description === '') continue;

                if (emtype === undefined || emtype === '' || emtype === null) { emtype = "No"; }
                if (emname === undefined || emname === '' || emname === null) { emname = ""; }
                //fields.push({ Code: name, Name: description, emType: emtype, emName: emname,IsSEDatetime:'No' });
                _field.Code = name;
                _field.Name = description;
                _field.emType = emtype;
                _field.emName = emname;

                if (isqjtime === undefined || isqjtime === '' || isqjtime === null) {
                    _field.IsSEDatetime = "No";
                }
                if (isqjtime === "Yes") {
                    _field.IsSEDatetime = "Yes";
                }
                fields.push(_field);
            }
            return fields;
        }

        var getGridViewFields4JqGrid = function () {
            console.log("也能行");
            var tds = $("#gbox_" + params.element.split('-')[0] + "-jgridTableBody").find("th.ui-th-column,th.ui-th-ltr");//.find(".ui-jqgrid-hdiv").find(".ui-jqgrid-hbox").find(".ui-jqgrid-htable")
            var fields = [];
            ko.utils.arrayForEach(tds, function (item, index) {
                if (!Common.Utilities.isEmpty($(item).attr('data-source'))) {
                    fields.push(JSON.parse($(item).attr('data-source')));
                }
            });
            console.log("走到这里");
            console.log(fields);
            return fields;
        };
        
        var myfields = self.TableType() === "jqGrid" ? getGridViewFields4JqGrid() : getGridViewFields();
        self.searchFields(myfields);

        //高级查询
        self.myAdvancedSearchEvent = function () {

            var htmlContent = Common.Utilities.getHtmlString("components/listFromToolbar/advancedSearch.html");
            //使用正则全部匹配
            var reg = new RegExp("HtmlStringTemplate", "g");
            var newString = self.modelId;
            htmlContent = htmlContent.replace(reg, newString);

            var fields = self.TableType() === "jqGrid" ? getGridViewFields4JqGrid() : getGridViewFields();

            var args = {
                init: {
                    title: "高级查询",
                    width: '800px',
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
                            { Code: "NOT_EQUAL", Name: "不等于" },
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
                        for (var i = 0; i < this.data.fields.length; i++) {
                            if (i == 0) {
                                continue;
                            }
                            var thisFieldOptions = [];
                            if (fields[i].emType === "Yes") {
                                thisFieldOptions = Enumerator[fields[i].emName]();
                                if (thisFieldOptions[0].Code !== "") {
                                    thisFieldOptions.splice(0, 0, { Code: "", Name: "" });
                                }
                            }
                            if (fields[i].Code === 'ApproveStatus') {
                                continue;//屏蔽审批状态，其中有计算字段值
                            }
                            thisSelf.conditions.push(
                                {
                                    BracketOpenNum: ko.observable(),
                                    Choosed: ko.observable(false),
                                    FieldName: ko.observable(fields[i].Code),
                                    FieldTitle: ko.observable(fields[i].Name),
                                    FieldIsDropDown: ko.observable(fields[i].emType),
                                    FieldDropDownOptions: ko.observable(fields[i].emName),
                                    DropOptions: ko.observable(thisFieldOptions),
                                    FieldSelectValue: ko.observable(""),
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
                        //验证有没有选择关系
                        var isNull = false;
                        ko.utils.arrayForEach(thisSelf.conditions(), function (item, index) {
                            if (item.Choosed()) {
                                if (Common.Utilities.isEmpty(item.Relationship())) {
                                    toastr.error(item.FieldTitle() + "请选择关系");
                                    isNull = true;
                                    return false;
                                }
                            }
                        });
                        if (isNull) {
                            return false;
                        }
                        var cons = [];
                        //拼查询条件
                        var _arrSpprovalStatus = [];
                        for (var i = 0; i < thisSelf.conditions().length; i++) {
                            //if (Common.Utilities.isEmpty(thisSelf.conditions()[i].ConditionValue()) === false) {//有值的再拼接
                            //    //cons = Common.Utilities.ConnectConditions(cons, ko.toJS(thisSelf.conditions()[i]));
                            //    cons.push(thisSelf.conditions()[i]);
                            //}
                            if (thisSelf.conditions()[i].Choosed()) {
                                //thisSelf.conditions()[i]
                                cons.push({
                                    FieldName: thisSelf.conditions()[i].FieldName(),
                                    Operation: thisSelf.conditions()[i].Operation(),
                                    ConditionValue: thisSelf.conditions()[i].FieldIsDropDown() === "Yes" ? thisSelf.conditions()[i].FieldSelectValue() : thisSelf.conditions()[i].ConditionValue(),
                                    Relationship: thisSelf.conditions()[i].Relationship()
                                });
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
                    },
                    CloseFormEvent: function () {
                        var thisSelf = this;
                        thisSelf.closing();
                    },
                    SelectChangeEvent: function () {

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
};


