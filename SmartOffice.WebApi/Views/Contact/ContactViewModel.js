require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ContactModel: "Views/Models/ContactModel",
        EventViewModel: "Views/Event/EventViewModel",
    },
});
define(['Enumerator', 'ContactModel', 'EventViewModel'],
    function (Enumerator, ContactModel, EventViewModel) {
        var ContactViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ContactInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ContactModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Contact = new myModel.Contact({});

            //文本框绑定ko
            self.aaa = ko.observable("");

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Contact, "", self.Contact);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ContactCode", Operation: "EQUAL", ConditionValue: options.baseObject.ContactCode() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Contact/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Contact, response.data[0], self.Contact);
                                            //文本框初始化
                                            self.textInit();
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            case "Customer"://customer获得custcode，custname
                                {
                                    console.log(options.baseObject.cc);
                                    CreateNewObject(myModel.Contact, "", self.Contact);
                                    self.Contact.CustCode(options.baseObject.cc);
                                    self.Contact.CustName(options.baseObject.cn);
                                    flagData(true);

                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 加载数据状态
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
            //文本框初始化
            self.textInit = function () {
                try {
                    Common.Utilities.ajax("api/Contact/ContactEventRequest", ko.toJSON({ CompanyId: self.Contact.CompanyId(), UserId: self.Contact.ContactCode() }),

                        //执行成功
                        function (response1) {
                            if (response1.RecordCount < 1) { self.aaa("无数据"); }
                            if (response1.RecordCount >= 1) {
                                console.log(response1);
                                //Common.Utilities.InitNewObject(myModel.Customer, response.data, self.Customer);
                                let strContent = "";
                                ko.utils.arrayForEach(response1.data, function (item, index) {
                                    strContent = "[" + item.RecordDate + "]" + item.Content + strContent;
                                });
                                self.aaa(strContent);

                            }
                            else {
                                //app.message(response1.data);
                            }
                        },
                        //执行错误
                        function (e) {
                            app.message(e);
                        }
                    );


                } catch (e) {

                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ContactClose(args);
                        }
                    });
                }
                else {
                    app.ContactClose(args);
                }
            };
            /*==============================================================================*/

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

                bindUIModel.OwnerId(app.user.userId());
                bindUIModel.Owner(app.user.userName());
            };

            //事件处理
            {

                //窗体最大化按钮
                self.winformMaxEvent = function (element) {
                    try {
                        if ($(element).hasClass("max-max")) {
                            $("#" + self.modelId + " .content-frame").css("height", document.body.clientHeight - 220);
                        }
                        else {
                            $("#" + self.modelId + " .content-frame").css("height", 610);
                        }

                    } catch (e) {
                        app.messagee(e);
                    }
                }

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Contact.UIStatus("Delete");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                //self.saveEvent = function (myself, event, callback) {
                //    try {
                //        app.loading(true);
                //        if (Common.Utilities.isEmpty(self.Contact.ContactCode())) {
                //            app.message("请输入联系人编码");
                //            return false;
                //        }
                //        if (Common.Utilities.isEmpty(self.Contact.ContactName())) {
                //            app.message("请输入联系人名称");
                //            return false;
                //        }
                //        if (Common.Utilities.isEmpty(self.Contact.Phone1())) {
                //            app.message("请输入联系人电话");
                //            return false;
                //        }
                //        if (self.Contact.Phone1()) {
                //            var criteria = {
                //                type: "Search",
                //                Parameter: {
                //                    Conditions: [
                //                        { FieldName: "Phone1", Operation: "EQUAL", ConditionValue: self.Contact.Phone1(), Relationship: "AND" },
                //                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "OR" },
                //                        { FieldName: "Phone2", Operation: "EQUAL", ConditionValue: self.Contact.Phone1(), Relationship: "AND" },
                //                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                //                    ]
                //                }
                //            };
                //            Common.Utilities.ajax("api/Contact/GetRecords", JSON.stringify(criteria), function (response) {
                //                if (response.RecordCount >= 1) {
                //                    //有返回值
                //                    app.message("电话1已被使用");
                //                    return false;

                //                } else {
                //                    Common.Utilities.ajax("api/Contact/Save", ko.toJSON(self.Contact),
                //                        //执行成功
                //                        function (response) {
                //                            if (response.RecordCount >= 1) {
                //                                Common.Utilities.InitNewObject(myModel.Contact, response.data, self.Contact);
                //                                self.Contact.UIStatus("Modify");
                //                                if (options.Method === "Search") {
                //                                    self.isSave(false);
                //                                    app.loading(false);
                //                                }
                //                                else {
                //                                    options.Models.splice(0, 0, new myModel.Contact(response.data));
                //                                    self.isSave(false);
                //                                }
                //                                toastr.success('保存成功!');
                //                                app.loading(false);
                //                                if (options.callback) {
                //                                    options.callback();
                //                                }
                //                            }
                //                            else {
                //                                app.message(response.data);
                //                            }
                //                        },
                //                        //执行错误
                //                        function (e) {
                //                            app.message(e);
                //                        }
                //                    );
                //                }


                //            });
                //        }

                //    }
                //    catch (e) {
                //        app.message(e);
                //    }
                //};
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Contact.ContactCode())) {
                            app.message("请输入联系人编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Contact.ContactName())) {
                            app.message("请输入联系人名称");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Contact.Phone1())) {
                            app.message("请输入联系人电话");
                            return false;
                        }



                        Common.Utilities.ajax("api/Contact/Save", ko.toJSON(self.Contact),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Contact, response.data, self.Contact);
                                    self.Contact.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Contact(response.data));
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

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Contact, "", self.Contact);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件事件
                self.ContactNewCustomerEvent = function () {

                    try {
                        var event = "Contact";
                        var cc = self.Contact.ContactCode();
                        var cn = self.Contact.ContactName();
                        var obje = { cc: cc, cn: cn, event: event };
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Event",
                            BusinessObjectType: EventViewModel,
                            html: "Views/Event/Event.html",
                            Method: "Event",//New And Search
                            Models: self.EventList,
                            baseObject: obje,
                            callback: function () {
                                self.textInit();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //获取一个新编码
                self.getNewCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/Contact/GetNewCode", null);
                        self.Contact.ContactCode(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //漏斗事件
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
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

                /////////////客户来源/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectSourceNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Source/GetRecords",
                                isSingle: true,
                                title: "行业列表",
                                searchField: "行业列表",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 100 },
                                        { name: "Name", description: "名称", width: 250 }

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
                                    obj.SourceCode(selectedData.Code);
                                    obj.SourceName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SourceCode(null);
                                        obj.SourceName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeSourceNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SourceCode(null);
                                obj.SourceName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Source/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.SourceCode(response.data[0].Code);
                                    obj.SourceName(response.data[0].Name);
                                } else {
                                    self.selectSourceNameEvent(obj, conditions);
                                }
                            } else {
                                obj.SourceCode(null);
                                obj.SourceName(null);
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

                /////////////母公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCustNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Customer/GetRecords",
                                isSingle: true,
                                title: "客户列表",
                                searchField: "客户列表",
                                primaryKey: "CustName",
                                init: {
                                    fields: [
                                        { name: "CustCode", description: "编码", width: 100 },
                                        { name: "CustName", description: "名称", width: 250 }

                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CustCode = ko.observable(entity.CustCode);
                                    myself.CustName = ko.observable(entity.CustName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CustCode(selectedData.CustCode);
                                    obj.CustName(selectedData.CustName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CustCode(null);
                                        obj.CustName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCustNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CustCode(null);
                                obj.CustName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Customer/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CustCode(response.data[0].CustCode);
                                    obj.CustName(response.data[0].CustName);
                                } else {
                                    self.selectCustNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CustCode(null);
                                obj.CustName(null);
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
        return ContactViewModel;
    });