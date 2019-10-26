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
                                    CreateNewObject(myModel.HolidayType, "", self.HolidayType);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/HolidayType/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.HolidayType, response.data[0], self.HolidayType);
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

                    //gridView 初始化
                    self.HolidayTypeLinesGridView.initializer({
                        objectName: "HolidayTypeLinesGridView",
                        tableId: self.modelId + "-Statement-gridview",
                        isNavigator: false,
                        model: myModel.HolidayType,
                        models: self.HolidayType.HolidayTypeLines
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
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("HolidayType"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //添加行-资金
            self.newStatementEvent = function () {
                try {
                    var lineNum = Common.Utilities.GetNextLineNum(self.HolidayType.HolidayTypeLines());
                    var obj = {
                        DocEntry: self.HolidayType.DocEntry(),
                        LineNum: lineNum,
                        VisOrder: lineNum,
                        LineStatus: null,
                        ObjType: self.HolidayType.ObjectType(),
                        Version: 1,
                        Remarks: null,
                        CompanySeniorty: null,
                        RoleId: null,
                        RoleName: null,
                        Value: null,
                        UIStatus: "New"
                    };
                    self.PreDisbursePaymentStatementGridView.addRow(obj);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return HolidayTypeViewModel;
    });