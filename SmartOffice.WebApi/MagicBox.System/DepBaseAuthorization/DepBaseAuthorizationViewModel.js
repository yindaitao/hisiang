require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DepBaseAuthorizationModel: "MagicBox.System/Models/DepBaseAuthorizationModel"
    },
});
define(['Enumerator', 'DepBaseAuthorizationModel', '/components/MagicBox/tree/js/tree.js'],
    function (Enumerator, DepBaseAuthorizationModel) {
        var DepBaseAuthorizationViewModel = function (app, options) {
            var self = this;
            //记录参数options.Method对象
            self.isEdit = options.Method;

            //对象名称
            self.myName = "DepBaseAuthorizationInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new DepBaseAuthorizationModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            self.TreeView = new MagicBox.TreeSelect();

            self.TreeViewMenu = new MagicBox.TreeSelect();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    $('#' + self.modelId + 'Form .abc').width(700).height(500).split({ orientation: 'vertical', limit: 100, position: '30%' });
                    self.RefreshTreeView();
                    self.RefreshTreeViewMenu();
                    app.loading(false);
                }
                catch (e) {
                    app.message(e);
                }
            };

            self.RefreshTreeView = function () {
                app.loading(true);
                Common.Utilities.ajax("api/Organization/GetOrganizationTreeView", JSON.stringify(""), function (response) {
                    var reg = new RegExp("checked1", "g");
                    var newString = "checked";
                    var data = JSON.stringify(response).replace(reg, newString);
                    self.TreeView.initializer({
                        TreeId: self.modelId + "-ztreeselectOrg",
                        view: { selectedMulti: true },
                        check: { enable: true },
                        data: {
                            simpleData: { enable: true }
                        },
                        edit: { enable: false },
                        zNodes: JSON.parse(data),
                        callback: {
                            onClick: function (event, treeId, treeNode, clickFlag) {
                                self.TreeView.SetNodeSelected(treeNode, false, false);
                            }
                        }
                    });
                    self.TreeView.init();
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
            };

            self.RefreshTreeViewMenu = function () {
                app.loading(true);
                Common.Utilities.ajax("api/Menu/GetAllMenuTree", JSON.stringify(""), function (response) {
                    var reg = new RegExp("checked1", "g");
                    var newString = "checked";
                    var data = JSON.stringify(response).replace(reg, newString);
                    self.TreeViewMenu.initializer({
                        TreeId: self.modelId + "-ztreeselectMenu",
                        view: { selectedMulti: true },
                        check: { enable: true },
                        data: {
                            simpleData: { enable: true }
                        },
                        edit: { enable: false },
                        zNodes: JSON.parse(data),
                        callback: {
                            onClick: function (event, treeId, treeNode, clickFlag) {
                                self.TreeViewMenu.SetNodeSelected(treeNode, false, false);
                            }
                        }
                    });
                    self.TreeViewMenu.init();
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.DepBaseAuthorizationClose(args);
                        }
                    });
                }
                else {
                    app.DepBaseAuthorizationClose(args);
                }
            };
            /*==============================================================================*/


            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.Activated("Yes");
                bindUIModel.DocType("Interal");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };
        };
        return DepBaseAuthorizationViewModel;
    });