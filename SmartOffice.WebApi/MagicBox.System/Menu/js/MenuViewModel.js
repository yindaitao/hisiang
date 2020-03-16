require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        MenuModel: "MagicBox.System/Models/MenuModel"
    }
});
define(['Enumerator', 'MenuModel', '/components/MagicBox/tree/js/tree.js'],
    function (Enumerator, MenuModel) {
        return function MenuViewModel(app, options) {
            var self = this;
            self.myName = "MenuInfo";
            self.modelId = options.modelId;

            //Model
            var myModel = new MenuModel();
            var myDisplayMenuModel = new MenuModel();

            //已选中标志
            self.isAdd = ko.observable(false);

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否可以删除
            self.isDelete = ko.observable(false);

            //菜单
            self.dataModel = ko.observableArray();

            //加载数据
            var dataLoading = function () {
                app.loading(true);
                $.ajax("/api/Menu/GetAllMenu", {
                    type: "post"
                }).done(function (data) {
                    var newData = [{
                        visOrder: 0,
                        Code: "-1",
                        Name: "系统菜单",
                        remarks: "",
                        parent: "",
                        menuType: "System",
                        UIStatus: "Original",
                        children: []
                    }];
                    newData[0].children = data;
                    //debugger;//, myDisplayMenuModel.Menu
                    var list = ko.mapping.fromJS(newData);//Common.Utilities.arrayModelmapping(newData, myDisplayMenuModel.Menu);
                    self.dataModel(list);
                    app.loading(false);
                }).fail(function (error) {
                    app.message(error);
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    var handlingMothed = function (result) {
                        if (result) {
                            app.MenuClose(args);
                        }
                    };
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", handlingMothed)
                }
                else {
                    app.MenuClose(args);
                }
            };

            //初始化
            self.initialize = function () {
                try {
                    MagicBox.Tree.initializer("#" + self.modelId + "-Menutree");
                    dataLoading();
                    //给菜单绑定单击事件
                    $("#" + self.modelId + "-Menutree").delegate(".nodeClick", "click", function () {
                        var treeNode = ko.contextFor(this);
                        selectedItem(treeNode.$parent, treeNode.$data);
                    });
                }
                catch (e) {
                    app.message(e);
                }
            };

            //编辑者
            self.editor = new myModel.Menu("");

            //生成部门编码
            var GetMenuCode = function (parentCode) {
                var beginstr = parentCode == "-1" ? "BM" : parentCode;
                var random = Common.Utilities.random();
                var sNum = beginstr + "-" + random;
                return sNum;
            };

            //保存
            self.SaveNode = function () {
                try {
                    app.loading(true);
                    $.ajax({
                        url: "/api/Menu/Save",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: ko.toJSON(self.editor)
                    }).done(function (response) {
                        if (response.RecordCount >= 1) {
                            currentItem.UIStatus("Original");
                            self.isDelete(false);
                            self.isAdd(false);
                            myModel.Status(false);
                            toastr.success('保存成功!');app.loading(false);
                        }
                        else {
                            app.message(response.data);
                        }
                    }).fail(function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //删除节点
            self.DeleteNode = function () {
                try {
                    if (currentItem.UIStatus() === "New") {
                        children.remove(currentItem);
                        self.isDelete(false);
                        myModel.Status(false);
                    }
                    else {
                        self.editor.UIStatus("Delete");
                        $.ajax({
                            url: "/api/Menu/Save",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json",
                            data: ko.toJSON(self.editor)
                        }).done(function (response) {
                            if (response.RecordCount >= 1) {
                                children.remove(currentItem);
                                self.isDelete(false);
                                myModel.Status(false);
                                toastr.success('保存成功!');app.loading(false);
                            }
                            else {
                                app.message(response.data);
                            }
                        }).fail(function (error) {
                            app.message(error);
                        });
                    }
                } catch (e) {
                    app.message(e);
                }
            };

            //添加节点
            self.AddNode = function () {
                try {
                    //释放监听
                    if (changeName !== null)
                        changeName.dispose();


                    var obj = {
                        VisOrder: parent.ChildItems().length + 1,
                        Code: GetMenuCode(parent.Code()),
                        Name: "",
                        Remarks: "",
                        Parent: parent.Code(),
                        MenuType: "User",
                        MenuDataType: "Collection",
                        MenuDataCode: null,
                        UIStatus: "New",
                    };

                    currentItem = null;
                    newObject(obj);

                    var newObj = new myDisplayMenuModel.Menu(obj);
                    currentItem = newObj;
                    children.push(newObj);

                    self.isAdd(false);
                    self.isDelete(true);

                    //监听
                    changeName = ko.computed(function () {
                        if (currentItem != null)
                            currentItem.Name(self.editor.Name());
                    });

                }
                catch (e) {
                    app.message(e);
                }
            };

            //上移
            self.up = function () {
                try {
                    if (self.editor.visOrder() > 0) {
                        self.editor.visOrder(self.editor.visOrder() - 1);
                        self.editor.UIStatus("Modify");
                        self.isSave(true);
                        self.SaveNode();
                    }
                    else {
                        app.message("\"" + self.editor.name() + "\" 已是第一个了，不需要再上移了。");
                    }

                } catch (e) {
                    app.message(e);
                }
            };

            //下移
            self.down = function () {
                try {
                    if (parentArray().length !== self.editor.visOrder()) {
                        self.editor.visOrder(self.editor.visOrder() + 1);
                        self.editor.UIStatus("Modify");
                        self.isSave(true);

                        self.SaveNode();
                    }
                    else {
                        app.message("\"" + self.editor.name() + "\" 已是最后一个了，不需要再下移了。");
                    }
                } catch (e) {
                    app.message(e);
                }
            };


            var changeName = null;
            var parentLengthComputed = null;

            //节点数量
            self.nodeLength = ko.observable();

            //父节点名称
            self.parentName = ko.observable();

            var parent = null
            var currentItem = null;
            var children = null;


            //选中项目
            var selectedItem = function (parentItem, item) {
                try {
                    //释放监听
                    if (changeName !== null)
                        changeName.dispose();

                    /*-------------------------------------------------------*/
                    if (parentItem.modelId === undefined) {
                        self.parentName(parentItem.Name());
                        parent = parentItem;
                        parentLengthComputed = ko.computed(function () {
                            self.nodeLength(parentItem.ChildItems().length);
                        });
                    }
                    else {
                        self.nodeLength(0);
                        self.parentName(null);
                    }
                    if (item.Code() === "-1")
                        children = item.ChildItems;
                    else
                        children = parentItem.ChildItems;
                    /*-------------------------------------------------------*/
                    currentItem = item;

                    getMenuObject(ko.toJS(item));

                    //监听
                    changeName = ko.computed(function () {
                        if (currentItem != null)
                            currentItem.Name(self.editor.Name());
                    });

                    self.isAdd(true);
                    if (item.menuType() === "User") {
                        self.isDelete(true);
                    }
                    else
                        self.isDelete(false);
                    if (item.UIStatus() === "New")
                        myModel.Status(true);
                    else
                        myModel.Status(false);

                } catch (e) {
                    app.message(e);
                }
            };

            //对象转换成当前编辑项
            var getMenuObject = function (obj) {
                var newObj = {
                    ChildItems: obj.ChildItems,
                    Code: obj.Code,
                    menuDataCode: obj.menuDataCode,
                    menuDataType: obj.menuDataType,
                    menuType: obj.menuType,
                    Name: obj.Name,
                    ObjectName: obj.ObjectName,
                    parent: obj.parent,
                    UIStatus: obj.UIStatus,
                    visOrder: obj.visOrder
                };
                $.ajax({
                    url: "/api/Menu/GetMenus",
                    async: false,//同步加载html
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json",
                    data: JSON.stringify(obj.Code)
                }).done(function (response) {
                    if (response.RecordCount > 0) {
                        newObj = response.data[0];
                    }
                }).fail(function (error) {
                    app.message(error);
                });
                newObject(newObj);
            };

            //对象转换成当前编辑项
            var newObject = function (obj) {
                InitNewObject(myModel.Menu, obj, self.editor);
            };

            //漏斗事件
            {
                //选择组织机构
                {
                    //选择组织机构
                    self.selectOrganizationEvent = function () {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var parentId = null;
                            if (app.user.userType() === "Manager" || app.user.userType() === "OPManager" || app.user.userType() === "OPUser") {
                                parentId = self.User.CompanyId();
                            } else {
                                parentId = app.user.company();
                            }
                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTreeByParentId", parentId);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        console.log(line);
                                        self.User.OrganizationCode(line.code());
                                        self.User.OrganizationName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //部门变化时
                    self.changeOrganizationEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.OrganizationCode(null);
                                obj.OrganizationName(null);
                                return;
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //选择公司
                {
                    //选择组织机构
                    self.selectCompanyEvent = function () {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var cons = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" }
                            ];
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: cons,
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        console.log(line);
                                        self.User.CompanyId(line.code());
                                        self.User.CompanyName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //公司变化时
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CompanyCode(null);
                                obj.CompanyName(null);
                                return;
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                /////////////注册公司/////////////////////////////////////////////////////////
                {
                    //注册公司
                    self.selectCompanyForPayEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Company/GetCompanyList",
                                isSingle: true,
                                title: "菜单",
                                searchField: "名称",
                                primaryKey: "CompanyName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "公司简称", width: 120 },
                                        { name: "CompanyName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CompanyId = ko.observable(entity.CompanyId);
                                    myself.CompanyName = ko.observable(entity.CompanyName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.Parent(selectedData.CompanyId);
                                    //obj.CompanyName(selectedData.CompanyName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.Parent(null);
                                        //obj.CompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyForPayEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.Parent(null);
                                //obj.CompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.Parent(response.data[0].CompanyId);
                                    //obj.CompanyName(response.data[0].CompanyName);
                                } else {
                                    self.selectCompanyForPayEvent(obj, conditions);
                                }
                            } else {
                                obj.Parent(null);
                                //obj.CompanyName(null);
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

        };
    });