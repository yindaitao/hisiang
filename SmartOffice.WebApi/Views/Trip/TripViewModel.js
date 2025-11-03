require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        TripModel: "Views/Models/TripModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel"
    }
});
define(['Enumerator', 'TripModel', 'DataAuthorizationModel'],
    function (Enumerator, TripModel, DataAuthorizationModel) {
        var TripViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "TripInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new TripModel();
            //收款核销
            self.Trip = new myModel.Trip({});

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            self.TripCompanionGridView = new MagicBox.GridView();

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
                                    CreateNewObject(myModel.Trip, "", self.Trip);
                                    flagData(true);
                                }
                                break;
                            default://根据单据号加载
                                {
                                    var criteria = {
                                        type: !Common.Utilities.isEmpty(options.Method) ? options.Method : "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Trip/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Trip, response.data[0], self.Trip);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                    self.ValidateDataAuthorization();
                                }
                                break;
                        }
                    }
                    //gridView 加载数据状态
                    ko.computed(function () {
                        if (flagData() === true) {
                            if
                                /*(self.Trip.UIStatus() === "New" ||
                                (self.Trip.Approve() === "Yes" && self.Trip.ApproveStatus() === "Rejected") ||
                                (self.Trip.Canceled() === "No" && self.Trip.Closed() === "No" && self.Trip.Approve() === "No") ||
                                (self.Trip.Canceled() === "Yes" && self.Trip.Closed() === "No" && self.Trip.Approve() === "No")
                            )*/
                                ((self.Trip.Canceled() === "Yes"//单据已取消
                                    || self.Trip.DocStatus() === "Close"//单据已关闭
                                    || (self.Trip.DocStatus() === "Open"
                                        && self.Trip.Approve() === "Yes"
                                        && self.Trip.ApproveStatus() !== 'Rejected')
                                    || (self.Trip.UIStatus() !== "New"
                                        && self.Trip.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    //计算时间差
                    {
                        self.CalcTimeLength = function () {
                            let TimeLength = new Date(self.Trip.EndDate()).valueOf() - new Date(self.Trip.BeginDate()).valueOf();
                            TimeLength = TimeLength + 1 * 24 * 60 * 60 * 1000;
                            self.Trip.TripHours(parseFloat(TimeLength / (24 * 3600 * 1000)).toFixed(1));
                        };
                    }
                    {
                        //计算时长
                        ko.computed(function () {
                            if ((self.Trip.ISHRCancel() === "Yes" || self.Trip.Canceled() === "Yes") && self.Trip.UIStatus() === "Modify") {
                                return;
                            }
                            if (!Common.Utilities.isEmpty(self.Trip.EndDate()) && !Common.Utilities.isEmpty(self.Trip.BeginDate()) && (self.Trip.UIStatus() === 'New' || self.Trip.UIStatus() === 'Modify')) {
                                self.CalcTimeLength();
                                var endTime = self.Trip.EndDate();
                                var startTime = self.Trip.BeginDate();
                                endTime = endTime + ' 00:00:00';
                                startTime = startTime + ' 00:00:00';
                                endTime = endTime.replace(/-/g, '/');
                                var time2 = new Date(endTime);
                                time2 = time2.getTime();
                                startTime = startTime.replace(/-/g, '/');
                                var time1 = new Date(startTime);
                                time1 = time1.getTime();
                                if (time1 > time2) {
                                    self.Trip.EndDate("");
                                    self.Trip.TripHours(0);
                                }
                                //var endTimeD = parseInt(endTime.slice(8, 10));
                                //var BeginTimeD = parseInt(startTime.slice(8, 10));
                                //self.Trip.TripHours(endTimeD - BeginTimeD);
                            }
                        });
                    }
                    self.TripCompanionGridView.initializer({
                        objectName: "TripCompanionGridView",
                        tableId: self.modelId + "-trip-Line-gridview",
                        isNavigator: false,
                        model: myModel.TripCompanion,
                        models: self.Trip.TripCompanions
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
                            app.TripClose(args);
                        }
                    });
                }
                else {
                    app.TripClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Trip"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            /*HR作废*/
            {
                self.ValidateDataAuthorization = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "Trip", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                            ]
                        }
                    };
                    Common.Utilities.ajax("api/DataAuthorization/GetDataAuthorizationList", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myDataAuthor.DataAuthorization, response.data[0], self.DataAuthorization);
                        }
                    }, function (error) {
                        throw error;
                    });
                };
                self.APIController = function (obj) {
                    self[obj()]();
                };
                self.HRCancel = function () {
                    self.Trip.ISHRCancel("Yes");
                    self.cancelEvent();
                };
            }

            //事件处理
            {

                //选择
                self.changeTripType = function () {
                    if (!Common.Utilities.isEmpty(self.Trip.TripType())) {
                        Common.Utilities.ajax("api/Trip/GetTripAllowance", ko.toJSON(self.Trip),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    if (!Common.Utilities.isEmpty(self.Trip.TripHours())) {
                                        self.Trip.Allowance(response.data * self.Trip.TripHours());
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
                }
                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            var lineNum = Common.Utilities.GetNextLineNum(self.Trip.TripCompanions().concat(DeleteDataList));
                            var obj = {
                                DocEntry: self.Trip.DocEntry(),
                                LineNum: lineNum,
                                VisibleOrder: lineNum,
                                UIStatus: "New"
                            };
                            self.TripCompanionGridView.addRow(obj);
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.TripCompanionGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Trip.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.TripCompanionGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Trip.Canceled("Yes");
                                self.Trip.UIStatus("Modify");
                                Common.Utilities.ajax("api/Trip/Save", ko.toJSON(self.Trip),
                                    //执行成功
                                    function (response) {
                                        app.loading(false);
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Trip, response.data, self.Trip);
                                            toastr.success('作废成功!');
                                            if (options.callback) {
                                                options.callback();
                                            }
                                            self.closing();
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
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Trip.BeginDate())) {
                            app.message("请选择出发时间");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Trip.EndDate())) {
                            app.message("请输选择到达时间");
                            return false;
                        }
                  
                        //出发日期不能晚于当前日期
                        if (new Date(self.Trip.BeginDate()).getDate() > new Date().getDate()) {
                            app.message("出发日期不能晚于当前日期！请提前做出差申请！");
                            return false;
                        }

                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.Trip.TripCompanions().push(line);
                        });
                        self.Trip.Canceled("No");
                        Common.Utilities.ajax("api/Trip/Save", ko.toJSON(self.Trip),
                            //执行成功
                            function (response) {

                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Trip, response.data, self.Trip);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Trip(response.data));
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

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Trip.Approve("Yes");
                        self.Trip.ApproveStatus("Pending");
                        self.Trip.ApproveComments(parseInt(self.Trip.ApproveComments()) + 1);
                        self.Trip.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Trip, "", self.Trip);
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
                            objectType: self.Trip.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Trip.DocEntry()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }

            //漏斗
            {
                /////////////同行人/////////////////////////////////////////////////////////
                {
                    //获取同行人
                    self.selectUserEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",//"api/User/GetUsers",
                                isSingle: true,
                                title: "选择同行人",
                                searchField: "名称",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeName", description: "人员名称", width: 100 },
                                        { name: "UserId", description: "人员编码", width: 80 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.EmployeeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.UserId(null);
                                        line.UserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.UserId(null);
                                line.UserName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取同行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);//"api/User/GetUsers",
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].EmployeeName);
                                    line.InvOrganizationCode(response.data[0].OrganizationCode);
                                    line.InvOrganizationName(response.data[0].OrganizationName);
                                } else {
                                    self.selectUserEvent(line, conditions);
                                }
                            } else {
                                line.UserId(null);
                                line.UserName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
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

            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.Trip.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    Common.BusinessLogic.ApproveComments("api/Trip/GetRecords", self.Trip.DocEntry());
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return TripViewModel;
    });