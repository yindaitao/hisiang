require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        HolidayDelayModel: "Views/Models/HolidayDelayModel",
        DataAuthorizationModel: "MagicBox.System/Models/DataAuthorizationModel"
    }
});
define(['Enumerator', 'HolidayDelayModel', 'DataAuthorizationModel'],
    function (Enumerator, HolidayDelayModel, DataAuthorizationModel) {
        var HolidayDelayViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "HolidayDelayInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new HolidayDelayModel();
            //收款核销
            self.HolidayDelay = new myModel.HolidayDelay({});

            //数据权限
            var myDataAuthor = new DataAuthorizationModel();

            //数据权限对象
            self.DataAuthorization = new myDataAuthor.DataAuthorization({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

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
                                    CreateNewObject(myModel.HolidayDelay, "", self.HolidayDelay);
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
                                    Common.Utilities.ajax("api/HolidayDelay/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.HolidayDelay, response.data[0], self.HolidayDelay);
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
                                //    (self.HolidayDelay.Canceled() === "No" && self.HolidayDelay.Closed() === "No"
                                //    && ((self.HolidayDelay.Approve() === "Yes"
                                //        && self.HolidayDelay.ApproveStatus() === "Rejected")
                                //    || self.HolidayDelay.Approve()==="No"
                                //    || self.HolidayDelay.UIStatus() === "New")//进入审核并且示被拒绝
                                //)
                                ((self.HolidayDelay.Canceled() === "Yes"//单据已取消
                                    || self.HolidayDelay.DocStatus() === "Close"//单据已关闭
                                    || (self.HolidayDelay.DocStatus() === "Open" && self.HolidayDelay.Approve() === "Yes" && self.HolidayDelay.ApproveStatus() !== 'Rejected')
                                    || (self.HolidayDelay.UIStatus() !== "New" && self.HolidayDelay.UIStatus() === "Orignal")//进入审核并且示被拒绝
                                ) && options.baseFrom !== "approveNote"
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
                    {
                        //获取为休完的年假
                        ko.computed(function () {
                            console.log(options.Method);
                            console.log(self.HolidayDelay.Approve());
                            console.log(self.HolidayDelay.UIStatus());
                            if ((self.HolidayDelay.ISHRCancel() === "Yes" || self.HolidayDelay.Canceled() === "Yes") && self.HolidayDelay.UIStatus() === "Modify") {
                                return;
                            }
                            if (options.Method === 'New' || (self.HolidayDelay.Approve() === 'No' && self.HolidayDelay.UIStatus() === 'Orignal')) {
                                if (!Common.Utilities.isEmpty(self.HolidayDelay.Days())) {
                                    var entity = {
                                        HolidayType: "01",
                                        UserId: app.user.userId()
                                    }
                                    Common.Utilities.ajax("api/HolidayType/GetRestDays", ko.toJSON(entity), function (res) {
                                        if (res.RecordCount > 0) {
                                            if (self.HolidayDelay.Days() > res.data.restDays) {
                                                app.message("您的可延期年假只剩" + res.data.restDays + "天");
                                                self.HolidayDelay.Days(0);
                                                return false;
                                            }
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });
                                }
                            }
                        });
                    }

                }
                catch (e) {
                    app.message(e);
                }
            };

            /*HR作废*/
            {
                self.ValidateDataAuthorization = function () {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "HolidayDelay", Relationship: "AND" },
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
                    self.HolidayDelay.ISHRCancel("Yes");
                    self.cancelEvent();
                };
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.HolidayDelayClose(args);
                        }
                    });
                }
                else {
                    app.HolidayDelayClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("HolidayDelay"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                //bindUIModel.OrganizationCode(app.user.organization());
                //bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                var StopYear = (new Date()).getFullYear() + parseInt(1) + "-03-31";
                bindUIModel.StopDate(StopYear);

                //年假剩余天数
                //var criteria = {
                //    type: "Search",
                //    Parameter: {
                //        Conditions: [
                //            { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                //            { FieldName: "Year", Operation: "EQUAL", ConditionValue: new Date().format('yyyy'), Relationship: "AND" },
                //            { FieldName: "HolidayType", Operation: "EQUAL", ConditionValue: '01', Relationship: "AND" }
                //        ]
                //    }
                //};
                //Common.Utilities.ajax("api/RemainSalaryHolidayLog/GetRecordsList", JSON.stringify(criteria), function (response) {
                //    if (response.RecordCount >= 1) {
                //        bindUIModel.Days(response.data[0].RemainNum);
                //    }
                //}, function (error) {
                //    throw error;
                //});
                var entity = {
                    HolidayType: "01",
                    UserId: app.user.userId()
                }
                Common.Utilities.ajax("api/HolidayType/GetRestDays", ko.toJSON(entity), function (res) {
                    if (res.RecordCount > 0) {
                        bindUIModel.Days(res.data.restDays);
                    }
                }, function (error) {
                    app.message(error);
                });
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.HolidayDelay.Canceled("Yes");
                                self.HolidayDelay.UIStatus("Modify");
                                self.saveEvent();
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
                        if (self.HolidayDelay.Days() <= 0) {
                            app.message("天数不能小于0");
                            return false;
                        }
                        //if (Common.Utilities.isEmpty(self.HolidayDelay.BeginDate())) {
                        //    app.message("请选择开始日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.HolidayDelay.EndDate())) {
                        //    app.message("请输选择结束日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.HolidayDelay.Cause())) {
                        //    app.message("请输入请假事由");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.HolidayDelay.CompanyName())) {
                        //    app.message("请输选择所属公司");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.HolidayDelay.OrganizationName())) {
                        //    app.message("请输选择所属部门");
                        //    return false;
                        //}
                        Common.Utilities.ajax("api/HolidayDelay/Save", ko.toJSON(self.HolidayDelay),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.HolidayDelay, response.data, self.HolidayDelay);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.HolidayDelay(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    self.closing();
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
                        self.HolidayDelay.Approve("Yes");
                        self.HolidayDelay.ApproveStatus("Pending");
                        self.HolidayDelay.ApproveComments(parseInt(self.HolidayDelay.ApproveComments()) + 1);
                        self.HolidayDelay.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.HolidayDelay, "", self.HolidayDelay);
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
                            objectType: self.HolidayDelay.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.HolidayDelay.DocEntry()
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
                /////////////请假类型/////////////////////////////////////////////////////////
                {
                    //获取请假类型
                    self.selectHolidayType = function (conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/HolidayType/GetRecords",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 200 },
                                        //{ name: "Remarks", description: "类型描述", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(branch.Code);
                                    myself.Name = ko.observable(branch.Name);
                                    //myself.Remarks = ko.observable(branch.Remarks);
                                    myself.Type = ko.observable(branch.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.HolidayDelay.HolidayType(selectedData.Code);
                                    self.HolidayDelay.HolidayTypeName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.HolidayDelay.HolidayType(null);
                                        self.HolidayDelay.HolidayTypeName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeHolidayType = function (value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "Remarks", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Project/GetProjects", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.HolidayDelay.HolidayType(response.data[0].Code);
                                    self.HolidayDelay.HolidayTypeName(response.data[0].Name);
                                } else {
                                    self.SelectProjectEvent(conditions);
                                }
                            } else {
                                self.HolidayDelay.HolidayType(null);
                                self.HolidayDelay.HolidayTypeName(null);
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

            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.HolidayDelay.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    Common.BusinessLogic.ApproveComments("api/HolidayDelay/GetRecords", self.HolidayDelay.DocEntry());
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return HolidayDelayViewModel;
    });