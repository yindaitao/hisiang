require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WeekPublicationModel: "View/Models/WeekPublicationModel",
    },
});
define(['Enumerator', 'WeekPublicationModel'],
    function (Enumerator, WeekPublicationModel) {
        var WeekPublicationViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "WeekPublicationInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new WeekPublicationModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //对象Model
            self.WeekPublication = new myModel.WeekPublication({});
            //列表【重点工作】
            self.WeekPublicationLineGridView = new MagicBox.GridView();
            //列表【日常工作】
            self.WeekPublicationLineGridView2 = new MagicBox.GridView();
            //列表【未完成】
            self.WeekPublicationLineGridView3 = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    var date = new Date(); //当前时间
                    var nowDay = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();  //yyyy-MM-dd
                    var day = date.getDay() || 7;
                    var mon = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1 - day);//周一
                    var monDay = mon.getFullYear() + '-' + (mon.getMonth() + 1) + '-' + mon.getDate();  //yyyy-MM-dd

                    //gridView 初始化
                    {
                        //gridView 初始化【重点工作】
                        self.WeekPublicationLineGridView.initializer({
                            objectName: "WeekPublicationLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.WeekPublicationLine,
                            models: self.WeekPublication.WeekPublicationLines,
                        });

                        //gridView2 初始化【日常工作】
                        self.WeekPublicationLineGridView2.initializer({
                            objectName: "WeekPublicationLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.WeekPublicationLine,
                            models: self.WeekPublication.WeekPublicationLines,
                        });

                        //gridView3 初始化【未完成】
                        self.WeekPublicationLineGridView3.initializer({
                            objectName: "WeekPublicationLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.WeekPublicationLine,
                            models: self.WeekPublication.WeekPublicationLines,
                        });

                    }
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.WeekPublication, "", self.WeekPublication);
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                {
                                                    FieldName: "SolverId", Operation: "EQUAL",
                                                    ConditionValue: app.user.userId(),
                                                    Relationship: "AND"
                                                },
                                                {
                                                    FieldName: "CreateDate", Operation: "GRATER_EQUAL",
                                                    ConditionValue: monDay + " 00:00:00",
                                                    Relationship: "AND"
                                                },
                                                {
                                                    FieldName: "CreateDate", Operation: "LESS_EQUAL",
                                                    ConditionValue: nowDay + " 23:59:59",
                                                    Relationship: "AND"
                                                },
                                            ],
                                        },
                                    };
                                    Common.Utilities.ajax("api/Question/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            for (var i in response.data) {
                                                if (response.data[i].Closed === 'Yes' && response.data[i].EmergencyRating === 1) {
                                                    self.WeekPublicationLineGridView.addRow({
                                                        DocEntry: self.WeekPublication.DocEntry(),
                                                        LineNum: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList)),
                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList)),
                                                        Closed: response.data[i].Closed,
                                                        ProjectName: response.data[i].ProjectName,
                                                        EmergencyRating: response.data[i].EmergencyRating,
                                                        QuestionType: response.data[i].QuestionType,
                                                        StartWorkDatetime: response.data[i].StartWorkDatetime,
                                                        Caption: response.data[i].Caption,
                                                        Description: response.data[i].Description,
                                                        SolverId: response.data[i].SolverId,
                                                        SolverName: response.data[i].SolverName,
                                                        SolverSureId: response.data[i].SolverSureId,
                                                        SolverSureName: response.data[i].SolverSureName,
                                                        SolveDatetime: response.data[i].SolveDatetime,
                                                        CompanyId: app.user.company(),
                                                        CompanyName: app.user.companyname(),
                                                        UIStatus: "New",
                                                        ObjectType: "WeekPublication"
                                                    });
                                                } else if (response.data[i].Closed === 'Yes' && response.data[i].EmergencyRating > 1) {
                                                    self.WeekPublicationLineGridView2.addRow({
                                                        DocEntry: self.WeekPublication.DocEntry(),
                                                        LineNum: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList2)),
                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList2)),
                                                        Closed: response.data[i].Closed,
                                                        ProjectName: response.data[i].ProjectName,
                                                        EmergencyRating: response.data[i].EmergencyRating,
                                                        QuestionType: response.data[i].QuestionType,
                                                        StartWorkDatetime: response.data[i].StartWorkDatetime,
                                                        Caption: response.data[i].Caption,
                                                        Description: response.data[i].Description,
                                                        SolverId: response.data[i].SolverId,
                                                        SolverName: response.data[i].SolverName,
                                                        SolverSureId: response.data[i].SolverSureId,
                                                        SolverSureName: response.data[i].SolverSureName,
                                                        SolveDatetime: response.data[i].SolveDatetime,
                                                        CompanyId: app.user.company(),
                                                        CompanyName: app.user.companyname(),
                                                        UIStatus: "New",
                                                        ObjectType: "WeekPublication"
                                                    });
                                                } else if (response.data[i].Closed === 'No') {
                                                    self.WeekPublicationLineGridView3.addRow({
                                                        DocEntry: self.WeekPublication.DocEntry(),
                                                        LineNum: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList3)),
                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList3)),
                                                        Closed: response.data[i].Closed,
                                                        ProjectName: response.data[i].ProjectName,
                                                        EmergencyRating: response.data[i].EmergencyRating,
                                                        QuestionType: response.data[i].QuestionType,
                                                        StartWorkDatetime: response.data[i].StartWorkDatetime,
                                                        Caption: response.data[i].Caption,
                                                        Description: response.data[i].Description,
                                                        SolverId: response.data[i].SolverId,
                                                        SolverName: response.data[i].SolverName,
                                                        SolverSureId: response.data[i].SolverSureId,
                                                        SolverSureName: response.data[i].SolverSureName,
                                                        SolveDatetime: response.data[i].SolveDatetime,
                                                        CompanyId: app.user.company(),
                                                        CompanyName: app.user.companyname(),
                                                        UIStatus: "New",
                                                        ObjectType: "WeekPublication"
                                                    });
                                                }
                                            }
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                {
                                                    FieldName: "DocEntry", Operation: "EQUAL"
                                                    //FieldName: "WeekPublicationId", Operation: "EQUAL"
                                                    ,
                                                    ConditionValue: options.baseObject.DocEntry(),
                                                    Relationship: "AND"
                                                },
                                            ],
                                        },
                                    };
                                    Common.Utilities.ajax("api/WeekPublication/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.WeekPublication, response.data[0], self.WeekPublication);

                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                        //加载数据状态
                        ko.computed(function () {
                            if (flagData() === true) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.WeekPublicationClose(args);
                        }
                    });
                }
                else {
                    app.WeekPublicationClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Closed("No");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

            }


            //添加
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.WeekPublication, "", self.WeekPublication);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.WeekPublication.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/WeekPublication/Save", ko.toJSON(self.WeekPublication), function (response) {
                                if (response.RecordCount >= 1) {
                                    toastr.success('操作成功!'); app.loading(false);
                                    options.Models.remove(options.baseObject);
                                    myModel.Status(false);
                                    self.closing();
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                throw e;
                            });
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //gridview()添加行删除行处理 --- 重点
            {
                //被删除行的集合
                var DeleteDataList = [];

                //添加行
                self.newLineEvent = function () {
                    try {
                        self.WeekPublicationLineGridView.addRow({
                            DocEntry: self.WeekPublication.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList)),
                            VisibleOrder: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList)),
                            Closed: "Yes",
                            ProjectName: "",
                            EmergencyRating: 1,
                            QuestionType: "",
                            StartWorkDatetime: "",
                            Caption: "",
                            Description: "",
                            SolverId: app.user.userId(),
                            SolverName: app.user.userName(),
                            SolverSureId: app.user.userId(),
                            SolverSureName: app.user.userName(),
                            SolveDatetime: "",
                            CompanyId: app.user.company(),
                            CompanyName: app.user.companyname(),
                            UIStatus: "New",
                            ObjectType: "WeekPublication"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行
                self.deleteLineEvent = function () {
                    try {
                        var line = self.WeekPublicationGridView.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList.push(line);
                            self.WeekPublication.UIStatus("Modify");
                        }
                        self.isSave(true);
                        self.WeekPublicationLineGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }
            }
            //gridview()添加行删除行处理 --- 日常
            {
                //被删除行的集合
                var DeleteDataList2 = [];

                //添加行
                self.newLineEvent2 = function () {
                    try {
                        self.WeekPublicationLineGridView2.addRow({
                            DocEntry: self.WeekPublication.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList2)),
                            VisibleOrder: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList2)),
                            Closed: "Yes",
                            ProjectName: "",
                            EmergencyRating: 2,
                            QuestionType: "",
                            StartWorkDatetime: "",
                            Caption: "",
                            Description: "",
                            SolverId: app.user.userId(),
                            SolverName: app.user.userName(),
                            SolverSureId: app.user.userId(),
                            SolverSureName: app.user.userName(),
                            SolveDatetime: "",
                            CompanyId: app.user.company(),
                            CompanyName: app.user.companyname(),
                            UIStatus: "New",
                            ObjectType: "WeekPublication"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行
                self.deleteLineEvent2 = function () {
                    try {
                        var line = self.WeekPublicationGridView2.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList2.push(line);
                            self.WeekPublication.UIStatus("Modify");
                        }
                        self.isSave(true);
                        self.WeekPublicationLineGridView2.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }
            }
            //gridview()添加行删除行处理 --- 未完成
            {
                //被删除行的集合
                var DeleteDataList3 = [];

                //添加行
                self.newLineEvent3 = function () {
                    try {
                        self.WeekPublicationLineGridView3.addRow({
                            DocEntry: self.WeekPublication.DocEntry(),
                            LineNum: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList3)),
                            VisibleOrder: Common.Utilities.GetNextLineNum(self.WeekPublication.WeekPublicationLines().concat(DeleteDataList3)),
                            Closed: "No",
                            ProjectName: "",
                            EmergencyRating: 1,
                            QuestionType: "",
                            StartWorkDatetime: "",
                            Caption: "",
                            Description: "",
                            SolverId: app.user.userId(),
                            SolverName: app.user.userName(),
                            SolverSureId: app.user.userId(),
                            SolverSureName: app.user.userName(),
                            SolveDatetime: "",
                            CompanyId: app.user.company(),
                            CompanyName: app.user.companyname(),
                            UIStatus: "New",
                            ObjectType: "WeekPublication"
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除行
                self.deleteLineEvent3 = function () {
                    try {
                        var line = self.WeekPublicationGridView3.selectedRow;
                        if (Common.Utilities.isEmpty(line)) {
                            app.message("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        if (line.UIStatus() !== "New") {
                            line.UIStatus("Delete");
                            DeleteDataList3.push(line);
                            self.WeekPublication.UIStatus("Modify");
                        }
                        self.isSave(true);
                        self.WeekPublicationLineGridView3.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }
            }


            self.saveEvent = function (myself, event, callback) {
                try {
                    app.loading(true);

                    Common.Utilities.ajax("api/WeekPublication/Save", ko.toJSON(self.WeekPublication),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {

                                Common.Utilities.InitNewObject(myModel.WeekPublication, response.data, self.WeekPublication);
                                if (options.Method === "Search") {
                                    app.loading(false);
                                    self.isSave(false);
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.WeekPublication(response.data));
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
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

            //打印事件
            self.printEvent = function () {
                try {
                    app.loading(true);
                    var options = {
                        userId: app.user.userId(),
                        companyId: app.user.company(),
                        objectType: self.WeekPublication.ObjectType(),
                        reportPars: [
                            {
                                'PlainData': '{DocEntry}',
                                'ParameterValue': self.WeekPublication.DocEntry(),
                            }
                        ]
                    };
                    Common.BusinessLogic.print(options);
                    app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            //漏斗
            {
                /////////////提出人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "用户编码",
                                searchField: "用户编码",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserCode", description: "用户编码", width: 80 },
                                        { name: "UserName", description: "用户名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.DiscovererId(selectedData.UserId);
                                    obj.DiscovererName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.DiscovererId(null);
                                        obj.DiscovererName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.DiscovererId(null);
                                obj.DiscovererName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.DiscovererId(response.data[0].UserId);
                                    obj.DiscovererName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.DiscovererId(null);
                                obj.DiscovererName(null);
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
                /////////////解决人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserEvent1 = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "用户编码",
                                searchField: "用户编码",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserCode", description: "用户编码", width: 80 },
                                        { name: "UserName", description: "用户名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.SolverId(selectedData.UserId);
                                    obj.SolverName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SolverId(null);
                                        obj.SolverName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent1 = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SolverId(null);
                                obj.SolverName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.SolverId(response.data[0].UserId);
                                    obj.SolverName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.SolverId(null);
                                obj.SolverName(null);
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
                /////////////确定人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserEvent2 = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "用户编码",
                                searchField: "用户名称",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserCode", description: "用户编码", width: 80 },
                                        { name: "UserName", description: "用户名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.SolverSureId(selectedData.UserId);
                                    obj.SolverSureName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SolverSureId(null);
                                        obj.SolverSureName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent2 = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SolverSureId(null);
                                obj.SolverSureName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.SolverSureId(response.data[0].UserId);
                                    obj.SolverSureName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.SolverSureId(null);
                                obj.SolverSureName(null);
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
        }
        return WeekPublicationViewModel;
    });