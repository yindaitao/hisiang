/*
        options:
            url:加载数据的地址。
            type:请求类型；POST；GET；
            isSingle:是否是单选，默认是多选。
            factory:选择窗体返回事件。
            title:标题，默认是”列表“。
*/
define(function () {
    return function ChooseFormList(app, options) {
        var self = this;
        self.myName = "ChooseFormListInfo";

        //模块Id
        self.modelId = options.modelId;

        //窗体标题
        self.title = ko.observable(options.title ? options.title : "列表");

        //多选，还是单选
        self.isSingle = ko.observable(options.isSingle ? options.isSingle : false);

        //grid
        self.GridView = new MagicBox.GridView();

        //数据列表
        self.dataList = ko.observableArray();

        //检索字段
        self.searchFields = ko.observableArray();

        //
        self.currentSearchFieldName = ko.observable();
        self.currentFieldValue = ko.observable();

        //初始化
        self.initialize = function () {
            try {
                self.GridView.initializer({
                    objectName: "GridView",
                    tableId: self.modelId + "-ChooseFormList-gridview",
                });
                //加载数据
                self.GridView.dataLoading({
                    url: options.url,
                    //type: args.type,
                    model: options.model,
                    models: self.dataList,
                    data: options.searchCriteria,
                    //requestDataType: "SearchApproved",
                    //loadChildObject: args.loadChildObject,
                });

                ko.computed(function () {
                    var State = self.GridView.loading();
                    if (State === false && self.searchFields().length <= 0) {
                        self.searchFields([]);
                        for (var i in options.init.fields) {
                            var line = options.init.fields[i];
                            self.searchFields.push({ Code: line.name, Name: line.description });
                            if (line.name === options.searchField || line.description === options.searchField) {
                                self.currentSearchFieldName(line.name);
                            }
                        }
                    }
                    app.loading(State);
                });

            } catch (e) {
                app.message(e);
            }
        };

        //关闭
        self.closing = function (data, event) {
            //列表框没有选择值时回调
            if ((data === true && event === undefined) === false) {
                if (options.noSelectedValueCallBack) {
                    options.noSelectedValueCallBack();
                }
            }
            var argsClose = {
                modelId: self.modelId,
            };
            app.ChooseFormListClose(argsClose);
        };

        //已选中的行
        var selectedList = ko.observableArray();

        //表头上的选择状态
        self.selectedAll = ko.observable(false);

        //已择选的记录数
        self.selectedCounter = ko.computed(function () {
            var counter = selectedList().length;
            if (counter <= 0)
                self.selectedAll(false);
            return counter;
        });

        //移除已选择的行
        var removeSelectedLine = function (line) {
            for (var i = 0 in selectedList()) {
                var deleteline = selectedList()[i];
                if (deleteline === line) {
                    selectedList.remove(deleteline);
                    break;
                }
            }
        }

        //选择行事件
        self.selectedLineCheckboxChangedEvent = function (line) {
            try {
                if (line.Choosed()) {
                    if (self.isSingle() === true) {
                        for (var i in self.dataList()) {
                            var myline = self.dataList()[i];
                            if (myline !== line) {
                                if (myline.Choosed()) {
                                    myline.Choosed(false);
                                    removeSelectedLine(myline);
                                }
                            }
                        }
                    }
                    selectedList.push(line);
                }
                else {
                    removeSelectedLine(line);
                }
                return true;
            } catch (e) {
                app.message(e);
            }
        }

        //选择所有事件
        self.selectedAllEvent = function () {
            try {
                if (self.selectedAll()) {
                    for (var i1 in self.dataList()) {
                        var line1 = self.dataList()[i1];
                        if (line1.Choosed() === false) {
                            line1.Choosed(true);
                            selectedList.push(line1);
                        }
                    }
                }
                else {
                    for (var i2 in self.dataList()) {
                        var line2 = self.dataList()[i2];
                        if (line2.Choosed()) {
                            line2.Choosed(false);
                            removeSelectedLine(line2);
                        }
                    }
                }
                return true;
            } catch (e) {
                app.message(e);
            }
        }

        //
        var InitConditions = function (cons) {
            var conditions = [], con = {};
            for (var i = 0; i < cons.length; i++) {
                for (var p in cons[i]) {
                    con[p] = cons[i][p];
                }
                conditions.push(con);
                con = {};
            }
            var len_conditions = conditions.length;
            if (len_conditions === 1) {
                conditions[0].Relationship = "AND";
            }
            else if (len_conditions > 1) {
                conditions[len_conditions - 1].Relationship = "AND";
                if (conditions[0].BracketOpenNum > 0) {
                    conditions[0].BracketOpenNum++;
                }
                if (conditions[len_conditions - 1].BracketCloseNum > 0) {
                    conditions[len_conditions - 1].BracketCloseNum++;
                }
                if (conditions[0].BracketOpenNum === undefined || conditions[0].BracketOpenNum < 1) {
                    conditions[0].BracketOpenNum = 1;
                }
                if (conditions[len_conditions - 1].BracketCloseNum === undefined || conditions[len_conditions - 1].BracketCloseNum < 1) {
                    conditions[len_conditions - 1].BracketCloseNum = 1;
                }
            }
            return conditions;
        }

        var ConcatConditions = function (baseConditions, filterConditions) {
            var allCons = [];
            var len_filter = filterConditions.length;
            if (len_filter > 1) {
                filterConditions[0].Relationship = "AND";
                filterConditions[0].BracketOpenNum = 1;
                filterConditions[len_filter - 1].BracketCloseNum = 1;
            }
            allCons = baseConditions.concat(filterConditions);
            return allCons;
        }

        //检索事件
        self.searchEvent = function () {
            try {
                var childObject = options.loadChildObject;
                var chooseListCriteria = {
                    noChlidLoad: options.noChlidLoad,
                    Conditions: options.searchCriteria.Conditions || options.searchCriteria.conditions || [],
                    ChildCriterias: [{ BusinessObjectTypeName: options.loadChildName, Conditions: [] }]
                };
                var baseConditions = InitConditions(chooseListCriteria.Conditions);
                var filterConditions = [];
                var fieldName = "";
                if (Common.Utilities.isEmpty(childObject) === false) {
                    baseConditions = InitConditions(chooseListCriteria.ChildCriterias[0].Conditions);
                    if (!Common.Utilities.isEmpty(self.currentFieldValue()) === false) {
                        var ChildCondition = { FieldName: self.currentSearchFieldName(), Operation: "CONTAIN", ConditionValue: self.currentFieldValue() };
                        filterConditions.push(ChildCondition);
                    }
                    chooseListCriteria.ChildCriterias[0].Conditions = ConcatConditions(baseConditions, filterConditions);
                }
                else {
                    if (Common.Utilities.isEmpty(self.currentFieldValue()) === false) {
                        var searchCondition = { FieldName: self.currentSearchFieldName(), Operation: "CONTAIN", ConditionValue: self.currentFieldValue() }
                        filterConditions.push(searchCondition);
                    }
                    chooseListCriteria.Conditions = ConcatConditions(baseConditions, filterConditions);
                    if (options.uniteCondtion) {//联合查询
                        var conUnite = baseConditions[baseConditions.length - 1];
                        conUnite.FieldName = self.currentSearchFieldName();
                        conUnite.ConditionValue = self.currentFieldValue();
                        chooseListCriteria.Conditions = baseConditions;
                    }
                }


                //加载数据
                self.GridView.dataLoading({
                    url: options.url,
                    //type: args.type,
                    model: options.model,
                    models: self.dataList,
                    data: chooseListCriteria,
                    //requestDataType: "SearchApproved",
                    //loadChildObject: args.loadChildObject,
                });

            } catch (e) {
                app.message(e);
            }
        }

        //回车事件
        self.enterKey = function (data, e) {
            if (e.keyCode === 13) {
                self.searchEvent();
            }
            return true;
        }

        //返回已选中的行
        self.selectedLineEvent = function (line) {
            try {
                var obj = null;
                if (self.isSingle() === true) {
                    obj = ko.toJS(line);
                } else {
                    var arr = []
                    arr.push(line);
                    obj = ko.toJS(arr);
                }
                var isClose = options.selectedCallBack(obj);
                if (Common.Utilities.isEmpty(isClose) || isClose === true) {
                    self.closing(true);
                }
                
                
            } catch (e) {
                app.message(e);
            }
        }

        //返回已选中的数据
        self.Selected = function () {
            try {
                self.closing(true);
                var obj = null;
                if (self.isSingle() === true) {
                    obj = selectedList()[0];
                } else {
                    obj = selectedList();
                }
                var objJSON = ko.toJS(obj);
                options.selectedCallBack(objJSON);
            } catch (e) {
                app.message(e);
            }
        }
    }
});