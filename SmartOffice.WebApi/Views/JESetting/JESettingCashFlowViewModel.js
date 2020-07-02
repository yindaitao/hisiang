require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        JESettingCashFlowModel: "Views/Models/JESettingCashFlowModel",
    },
});
define(['Enumerator', 'JESettingCashFlowModel'],
    function (Enumerator, JESettingCashFlowModel) {
        var JESettingCashFlowListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "JESettingCashFlowListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myJESettingCashFlowModel = new JESettingCashFlowModel();

            //列表
            self.JESettingCashFlowGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.JESettingCashFlowList = ko.observableArray();

            self.AcctCode = options.baseObject.AcctCode;
            self.AcctName = options.baseObject.AcctName;

            //通用查询条件
            self.Conditions = [
                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: options.baseObject.ObjectType(), Relationship: "AND" },
                { FieldName: "BaseJECode", Operation: "EQUAL", ConditionValue: options.baseObject.JECode(), Relationship: "AND" },
                { FieldName: "BaseLineNum", Operation: "EQUAL", ConditionValue: options.baseObject.LineNum(), Relationship: "AND" }
            ];

            ////有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.JESettingCashFlowGridView.initializer({
                        isNavigator: false,
                        objectName: "JESettingCashFlowGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.JESettingCashFlowGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.JESettingCashFlowGridView.dataLoading({
                        url: "api/JESettingCashFlow/GetRecords",
                        model: myJESettingCashFlowModel.JESettingCashFlow,
                        models: self.JESettingCashFlowList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.JESettingCashFlowGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.JESettingCashFlowList(), function (index, data) {
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.ExpendTypeGridView.deleteRow();
                                    } else {
                                        data.UIStatus("Delete");
                                        data.Activated("No");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/JESettingCashFlow/Save", ko.toJSON(cacheArr), function (response) {
                                    self.JESettingCashFlowGridView.refresh();
                                    toastr.success('删除成功!');
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } else {
                        app.message("未选中行");
                    }
                } catch (e) {
                    app.message(e);
                }

            }

            //选择行
            self.isSelected = ko.computed(function () {
                return self.JESettingCashFlowGridView.isSelected();
            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.JESettingCashFlowList()) {
                    var line = self.JESettingCashFlowList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var list = self.JESettingCashFlowList();
                    for (var item in list) {
                        if (Common.Utilities.isEmpty(list[item].CashItem()) || Common.Utilities.isEmpty(list[item].CashConten())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.JESettingCashFlowList()) {
                        var line = self.JESettingCashFlowList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/JESettingCashFlow/Save", ko.toJSON(handleDataList), function (response) {

                        self.JESettingCashFlowGridView.refresh();

                        app.loading(false);
                        toastr.success('保存成功!');
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    self.JESettingCashFlowGridView.addRow({
                        Activated: "Yes",
                        BaseType: options.baseObject.ObjectType(),
                        BaseJECode: options.baseObject.JECode(),
                        BaseLineNum: options.baseObject.LineNum(),
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        CompanyId: app.user.company(),
                        UIStatus: "New",
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                if (self.isSave()) {

                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {

                            app.JESettingCashFlowClose(args);
                        }
                    });
                }
                else {
                    app.JESettingCashFlowClose(args);
                }
            }


            /////////////选择人员/////////////////////////////////////////////////////////
            {
                //获取执行人
                self.selectCityNameEvent = function (line, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/City/GetRecords",
                            isSingle: true,
                            title: "选择城市",
                            searchField: "城市名称",
                            primaryKey: "Code",
                            init: {
                                fields: [
                                    { name: "Code", description: "城市编码", width: 80 },
                                    { name: "Name", description: "城市名称", width: 100 }
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.Code = ko.observable(entity.Code);
                                myself.Name = ko.observable(entity.Name);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                line.CityCode(selectedData.Code);
                                line.CityName(selectedData.Name);
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    line.CityCode(null);
                                    line.CityName(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行人的值改变时触发
                self.changeCityNameEvent = function (line, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            line.CityCode(null);
                            line.CityName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/City/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                line.CityCode(response.data[0].Code);
                                line.CityName(response.data[0].Name);
                            } else {
                                self.selectCityNameEvent(line, conditions);
                            }
                        } else {
                            line.CityCode(null);
                            line.CityName(null);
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

            /////////////科目///////////////////////////////////////////////////////
            {
                //科目
                self.selectCashItemEvent = function (line, conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },                            
                            { FieldName: "PrjClass", Operation: "EQUAL", ConditionValue: "CashFlow", Relationship: "AND" },                            
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/FI_PrjItem/GetRecords",
                            isSingle: true,
                            title: "科目",
                            searchField: "名称",
                            primaryKey: "Name",
                            init: {
                                fields: [
                                    { name: "Code", description: "代码", width: 80 },
                                    { name: "Name", description: "名称", width: 250 },
                                ]
                            },
                            model: function (entity) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.Code = ko.observable(entity.Code);
                                myself.Name = ko.observable(entity.Name);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                line.CashItem(selectedData.Code);
                                line.CashConten(selectedData.Name);
                                //if (line.isCashFlow() === 'Yes') {
                                //    self.showCashFlowEvent(line);
                                //}

                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    line.CashItem(null);
                                    line.CashConten(null);
                                }
                            }
                        };
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //值改变时触发
                self.changeActCodeEvent = function (line, value) {
                    try {
                        if (Common.Utilities.isEmpty(value)) {
                            line.CashItem(null);
                            line.CashConten(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/BusinessObjectDateField/GetRecords", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                line.CashItem(response.data[0].Code);
                                line.CashConten(response.data[0].Name);
                            } else {
                                self.selectActCodeEvent(obj, conditions);
                            }
                        } else {
                            line.CashItem(null);
                            line.CashConten(null);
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
        return JESettingCashFlowListViewModel;
    });