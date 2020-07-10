require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        HolidayTypeModel: "Views/Models/HolidayTypeModel"
    }
});
define(['Enumerator', 'HolidayTypeModel'],
    function (Enumerator, HolidayTypeModel) {
        var HolidayTypeViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "HolidayTypeInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new HolidayTypeModel();
            //收款核销
            self.HolidayType = new myModel.HolidayType({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            self.HolidayTypeLinesGridView = new MagicBox.GridView();

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);

                    //gridView 初始化
                    self.HolidayTypeLinesGridView.initializer({
                        objectName: "HolidayTypeLinesGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myModel.HolidayTypeLine,
                        models: self.HolidayType.HolidayTypeLines
                    });

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.HolidayType, "", self.HolidayType);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }
                    }
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.HolidayTypeLinesGridView.loading();
                        if (flagData() === true && State === false) {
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

            var dataloading = function (value) {
                var code = value ? value : options.baseObject.Code();
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "Code", Operation: "EQUAL", ConditionValue: code, Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/HolidayType/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.HolidayType, response.data[0], self.HolidayType);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.HolidayTypeClose(args);
                        }
                    });
                }
                else {
                    app.HolidayTypeClose(args);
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
                bindUIModel.Activated("Yes");
                bindUIModel.IsPeriodEndClear("Yes");
                bindUIModel.IsLimitMinCompanyAge("No");
                bindUIModel.MinCompanyAgeUnit("Month");
                bindUIModel.IsEnableMinLimit("No");
                bindUIModel.MinQtyUnit("Month");
                bindUIModel.IsEnableMaxLimit("No");
                bindUIModel.MaxQtyUnit("Month");
                bindUIModel.isSalary("No");
                bindUIModel.IsUploadFiles("No");
                bindUIModel.IsConversion("No");
            };

            //事件处理
            {

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            if (Common.Utilities.isEmpty(self.HolidayType.Code())) {
                                app.message("请输入一个编码");
                                return false;
                            }
                            var lineNum = Common.Utilities.GetNextLineNum(self.HolidayType.HolidayTypeLines().concat(DeleteDataList));
                            var obj = {
                                Code: self.HolidayType.Code(),
                                LineNum: lineNum,
                                VisibleOrder: lineNum,
                                UIStatus: "New"
                            };
                            self.HolidayTypeLinesGridView.addRow(obj);
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.HolidayTypeLinesGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.HolidayType.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.HolidayTypeLinesGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.HolidayType, "", self.HolidayType);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.HolidayType.UIStatus("Delete");
                                Common.Utilities.ajax("api/HolidayType/Save", ko.toJSON(self.HolidayType),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.HolidayType, response.data, self.HolidayType);
                                            self.isSave(false);
                                            self.closing();
                                            toastr.success('删除成功!');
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
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        if (Common.Utilities.isEmpty(self.HolidayType.Code())) {
                            toastr.warning("请输入单据号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.HolidayType.Name())) {
                            toastr.warning("请输入请假类型名称");
                            return false;
                        }
                        if (self.HolidayType.IsLimitMinCompanyAge() === 'Yes' && Common.Utilities.isEmpty(self.HolidayType.MinCompanyAge())) {
                            toastr.warning("请输入最低司龄");
                            return false;
                        }
                        if (self.HolidayType.IsEnableMinLimit() === 'Yes' && Common.Utilities.isEmpty(self.HolidayType.MinQty())) {
                            toastr.warning("请输入最小请假时长");
                            return false;
                        }
                        if (self.HolidayType.IsEnableMaxLimit() === 'Yes' && Common.Utilities.isEmpty(self.HolidayType.MaxQty())) {
                            toastr.warning("请输入最大请假时长");
                            return false;
                        }
                        if (self.HolidayType.isSalary() === 'Yes' && self.HolidayType.isLevel() === 'No' && Common.Utilities.isEmpty(self.HolidayType.Qty())) {
                            toastr.warning("请输入带薪天数");
                            return false;
                        }
                        if (self.HolidayType.IsPeriodEndClear() === 'No' && Common.Utilities.isEmpty(self.HolidayType.ExtendsTo())) {
                            toastr.warning("请输入延期至日期,格式:03-31(代表次年3月31号之前)");
                            return false;
                        }
                        if (self.HolidayType.IsPeriodEndClear() === 'No' && Common.Utilities.isEmpty(self.HolidayType.LastDoDate())) {
                            toastr.warning("请输入延期申请结束日期,格式:12-31(代表本年度12月31号之前操作有效)");
                            return false;
                        }
                        app.loading(true);
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.HolidayType.HolidayTypeLines().push(line);
                        });

                        Common.Utilities.ajax("api/HolidayType/Save", ko.toJSON(self.HolidayType),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    dataloading(response.data.Code);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.HolidayType(response.data));
                                        self.isSave(false);
                                    }

                                    toastr.success('保存成功!');
                                    app.loading(false);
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

            //漏斗
            {
                ///////////////////////////////获取（Role）///////////////////////////////////////
                {
                    //获取请假类型
                    self.selectRole = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Role/GetRecords",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(branch.Code);
                                    myself.Name = ko.observable(branch.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.RoleId(selectedData.Code);
                                    line.RoleName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        line.RoleId(null);
                                        line.RoleName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeRole = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.RoleId(null);
                                line.RoleName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Code", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Role/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.RoleId(response.data[0].Code);
                                    line.RoleName(response.data[0].Name);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                line.RoleId(null);
                                line.RoleName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

            }

        };
        return HolidayTypeViewModel;
    });