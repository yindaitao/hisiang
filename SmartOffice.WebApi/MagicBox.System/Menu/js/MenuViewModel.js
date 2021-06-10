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
            //已选中标志
            self.isAdd = ko.observable(false);

            //有需要保存的数据
            self.isSave = myModel.Status;

            //是否可以删除
            self.isDelete = ko.observable(false);

            //菜单
            self.dataModel = ko.observableArray();

            //列表
            self.TreeView = new MagicBox.TreeSelect();

            //编辑者
            self.editor = new myModel.Menu({});

            self.isPc = ko.observable(true);

            //存放选中节点
            self.SelectNode = ko.observable({});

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
                    self.RefreshTreeView("-1");
                }
                catch (e) {
                    app.message(e);
                }
            };

            self.RefreshTreeView = function (parentMenuId) {
                if (parentMenuId === "-1") {
                    self.isPc(true);
                } else {
                    self.isPc(false);
                }
                app.loading(true);
                Common.Utilities.ajax("api/Menu/GetAllMenuTree", JSON.stringify(parentMenuId), function (response) {
                    self.TreeView.initializer({
                        TreeId: self.modelId + "-ztreeselect",
                        view: { selectedMulti: false },
                        check: { enable: false },
                        data: {
                            simpleData: { enable: true }
                        },
                        edit: { enable: false },
                        zNodes: response,
                        callback: {
                            onClick: function (event, treeId, treeNode, clickFlag) {

                                var criteria = {
                                    type: options.Method,
                                    Parameter: {
                                        Conditions: [
                                            { FieldName: "Code", Operation: "EQUAL", ConditionValue: treeNode.id }
                                        ]
                                    }
                                };
                                Common.Utilities.ajax("api/Menu/GetRecord", JSON.stringify(criteria), function (response) {
                                    if (response.RecordCount >= 1) {
                                        Common.Utilities.InitNewObject(myModel.Menu, response.data[0], self.editor);
                                        self.editor.UIStatus("Modify");
                                        self.isSave(true);
                                        self.SelectNode({ Code: self.editor.Code(), Name: self.editor.Name() });
                                    }
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });

                            }
                        }
                    });
                    self.TreeView.init();
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
            };

            //保存
            self.SaveNode = function () {
                try {
                    if (self.editor.UIStatus() === "New") {
                        self.editor.Parent(self.SelectNode().Code);
                    }
                    if (self.editor.UIStatus() === "Modify" && self.editor.Code() !== self.SelectNode().Code) {
                        self.editor.Parent(self.SelectNode().Code);
                    }

                    app.loading(true);
                    $.ajax({
                        url: "/api/Menu/Save",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: ko.toJSON(self.editor)
                    }).done(function (response) {
                        if (response.RecordCount >= 1) {
                            myModel.Status(false);
                            toastr.success('保存成功!');
                            if (self.isPc()) {
                                self.RefreshTreeView("-1");
                            } else {
                                self.RefreshTreeView("-2");
                            }
                            app.loading(false);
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
                                toastr.success('保存成功!'); app.loading(false);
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
            self.AddMenu = function () {
                if (Common.Utilities.isEmpty(self.SelectNode().Code)) {
                    toastr.warning("请选择一项父级节点");
                    return false;
                }
                CreateNewObject(myModel.Menu, "", self.editor);
                self.editor.Activated("Yes");
                self.editor.MenuType("User");
                self.editor.MenuDataType("Object");
                self.isSave(true);
                app.loading(false);
            };

            //删除节点
            self.DeleteNode = function () {
                if (Common.Utilities.isEmpty(self.SelectNode().Code)) {
                    toastr.warning("请选择一项节点进行删除");
                    return false;
                }
                if (self.SelectNode().IsParent) {
                    toastr.warning("有子节点，请先删除子节点");
                    return false;
                }
                app.message("确认要删除此节点？", "YesNo", function (result) {
                    if (result) {
                        app.loading(true);
                        var criteria = {
                            type: options.Method,
                            Parameter: {
                                Conditions: [
                                    { FieldName: "Code", Operation: "EQUAL", ConditionValue: self.SelectNode().Code }
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/Menu/GetRecord", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Menu, response.data[0], self.editor);
                                self.editor.UIStatus("Modify");
                                self.editor.Activated("No");
                                self.editor.Parent(self.SelectNode().Code);
                                self.SaveNode();
                            }
                            app.loading(false);
                        }, function (error) {
                            app.loading(false);
                            app.message(error);
                        });
                    }
                });
            };

            //新对象
            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

        };
    });