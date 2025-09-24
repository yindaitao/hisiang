require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DepreclationModel: "Views/Models/DepreclationModel",
        DepreclationViewModel: "Views/Depreclation/DepreclationViewModel"
    }
});
define(['Enumerator', 'DepreclationModel'],
    function (Enumerator, DepreclationModel) {
        var DepreclationViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "DepreclationInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new DepreclationModel();

            //列表
            self.DepreclationGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.Depreclation = new myModel.Depreclation({});

            //绑定对象到UI
            self.DepreclationList = ko.observableArray();

            //当前月份
            self.currentYearMonth = ko.observable();

            //折旧总额
            self.DepreciationTotalAmount = ko.observable(0);

            //有需要保存的数据
            self.isSave = ko.observable(false);

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.DepreclationGridView.initializer({
                        objectName: "DepreclationGridView",
                        tableId: self.modelId + "-gridview",

                        model: myModel.Depreclation,
                        models: self.DepreclationList
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.DepreclationGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true); 
                    });

                    self.isSave = ko.computed(function () {
                        var result = ko.observable(false);
                        ko.utils.arrayForEach(self.DepreclationList(), function (line, index) {
                            if (line.Status() === true || line.UIStatus() !== "Original") {
                                if (line.Choosed() === "Yes") {
                                    result(true);
                                }
                            }
                        });
                        return result();
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //事件
            {

                self.AllSelectedCheckbox = ko.observable("No");
                self.selectedList = ko.observableArray();

                //全选操作
                self.allSelectedEvent = function (obj, element, context) {
                    try {
                        if (self.AllSelectedCheckbox() === "Yes") {
                            for (var i in self.DepreclationList()) {
                                var line = self.DepreclationList()[i];
                                if (line.Choosed() !== "Yes") {
                                    line.Choosed("Yes");
                                    self.selectedList.push(line);
                                }
                            }
                        } else {
                            for (var i in self.selectedList()) {
                                var line = self.selectedList()[i];
                                line.Choosed("No");
                            }
                            self.selectedList([]);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //行选择操作
                self.selectedEvent = function (line, element, context) {
                    try {
                        if (line.Choosed() === "Yes") {
                            self.selectedList.push(line);
                        } else {
                            for (var i in self.selectedList()) {
                                var arg = self.selectedList()[i];
                                if (arg === line) {
                                    self.selectedList.remove(arg);
                                }
                            };
                        }
                        console.log("选择了" + self.selectedList().length);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //日期变化时
                self.dataChangedEvent = function (value) {
                    try {

                        if (Common.Utilities.isEmpty(self.Depreclation.AssetTypeCode())) {
                            app.message("请先选择资产类别");
                            return false;
                        }
                        //gridView 加载数据
                        self.DepreclationGridView.dataLoading({
                            url: "api/View_Depreclation/GetRecords",
                            model: myModel.Depreclation,
                            models: self.DepreclationList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "DepreclationDate", Operation: "EQUAL", ConditionValue: value.substr(0, 7), Relationship: "AND" },
                                    { FieldName: "AssetTypeCode", Operation: "EQUAL", ConditionValue: self.Depreclation.AssetTypeCode(), Relationship: "AND" },
                                    { FieldName: "LineStatus", Operation: "EQUAL", ConditionValue:"N"  }
                                ]
                            },
                        });

                    } catch (e) {
                        app.message(e);
                    }
                }

                self.IsDelete = ko.observable(false);

                //保存
                self.saveEvent = function () {
                    try {
                        app.loading(true);
                        
                        if (self.IsDelete() === false) {
                            var isReturn = false;
                            ko.utils.arrayForEach(self.selectedList(), function (item, index) {
                                if (item.LineStatus() === "Y") {
                                    toastr.warning("第" + (index + 1) + "行，已经折旧过的固定资产不允许2次折旧");
                                    isReturn = true;
                                }
                                if (item.InvCompanyId() !== self.selectedList()[0].InvCompanyId()) {
                                    toastr.warning("折旧记账公司必须是同一个");
                                    isReturn = true;
                                }
                                if (item.AssetTypeCode() !== self.selectedList()[0].AssetTypeCode()) {
                                    toastr.warning("折旧资产类别必须是同一个资产类别");
                                    isReturn = true;
                                }
                                if (Common.Utilities.isEmpty(item.AssetTypeCode())) {
                                    toastr.warning("资产编码为 '" + item.ItemCode() + "' 的固定资产没有维护资产类别，不允许折旧，请财务老师先录入资产类别");
                                    isReturn = true;
                                }
                                if (Common.Utilities.isEmpty(item.CostTypeCode())) {
                                    toastr.warning("请先去固定资产里维护对应的费用类型！");
                                    isReturn = true;
                                }
                            });
                            if (isReturn) {
                                app.loading(false);
                                return false;
                            }
                        }
                        app.message("折旧运行之后不能恢复，确认是否开始折旧？", "YesNo", function (result) {
                            if (result) {
                                Common.Utilities.ajax("api/Depreclation/Save", ko.toJSON(self.selectedList()), function (response) {
                                    self.DepreclationGridView.refresh();
                                    app.loading(false);
                                    toastr.success('保存成功!');
                                    self.selectedList([]);
                                    self.IsDelete(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //查找事件
                self.searchEvent = function (columnName, fieldValue) {
                    try {
                        var conds = [];
                        self.Conditions = [];
                   
                        if (!Common.Utilities.isEmpty(fieldValue)) {
                            if (Common.Utilities.isEmpty(columnName.Code)) {
                                app.message("请选择查询依据的字段名称");
                                return;
                            }

                            conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" },
                                { FieldName: "LineStatus", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                            );

                        }
                        if (!Common.Utilities.isEmpty(self.currentYearMonth())) {
                            conds.push({ FieldName: "DepreclationDate", Operation: "EQUAL", ConditionValue: self.currentYearMonth().substr(0, 7), Relationship: "AND" });
                        } else {
                            app.message("请选择折旧月份");
                            return;
                        }
                        if (!Common.Utilities.isEmpty(self.Depreclation.AssetTypeCode())) {
                            conds.push({ FieldName: "AssetTypeCode", Operation: "EQUAL", ConditionValue: self.Depreclation.AssetTypeCode(), Relationship: "AND" });
                        } else {
                            app.message("请选择资产类别");
                            return;
                        }
                        ko.utils.arrayForEach(conds, function (item, index) {
                            self.Conditions.push(item);
                        });

                        //gridView 加载数据
                        self.DepreclationGridView.dataLoading({
                            url: "api/View_Depreclation/GetRecords",
                            model: myModel.Depreclation,
                            models: self.DepreclationList,
                            async: false,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: conds,
                                //Sorts: [
                                //    { FieldName: "AssetCode", type: "Descending" }
                                //]
                            }
                        });

                     
                     
                    } catch (e) {
                        app.message(e);
                    }
                };

                 //计算折旧总额
                ko.computed(function () {
                    self.DepreciationTotalAmount(0);
                    ko.utils.arrayForEach(self.DepreclationList(), function (line, index) {
                        self.DepreciationTotalAmount((self.DepreciationTotalAmount() + Common.Convert.ToDouble(line.DepreciationAmount())).Digits2());
                    });
                });

                //advancedSearchEvent
                self.advancedSearchEvent = function (cons) {
                    try {
                        cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                        //gridView 加载数据
                        self.DepreclationGridView.dataLoading({
                            url: "api/Depreclation/GetRecords",
                            model: myModel.Depreclation,
                            models: self.DepreclationList,
                            data: {

                                LoadChildren: "NoLoad",
                                Conditions: cons,
                                //Sorts: [
                                //    { FieldName: "AssetCode", type: "Descending" }
                                //]
                            },
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

            }


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("有未保存数据，是否要关闭此窗体？", "YesNo", function (result) {
                        if (result) {
                            app.DepreclationClose(args);
                        }
                    });
                }
                else {
                    app.DepreclationClose(args);
                }
            };

        };
        return DepreclationViewModel;
    });