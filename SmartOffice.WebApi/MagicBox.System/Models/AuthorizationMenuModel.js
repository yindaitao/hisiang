/**************************************************************
    MagicBox自动生成
    "User" - 用户
***************************************************************/
require.config({
    //版本号
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {

    },
});
define([], function () {

    var entityModel = function () {

        //数据model
        var myModel = this;

        //Model状态
        myModel.Status = ko.observable(false);


        //用户
        myModel.Menu = function (entity) {
            var self = this;

            //对象
            self.ObjectName = ko.observable(entity.ObjectName);
            self.ObjectName.subscribe(function (oldValue) {
                //todo
            }, self.ObjectName, "beforeChange");
            self.ObjectName.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.ObjectName);

            //显示顺序
            self.visOrder = ko.observable(entity.visOrder);
            self.visOrder.subscribe(function (oldValue) {
                //todo
            }, self.visOrder, "beforeChange");
            self.visOrder.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.visOrder);

            //编码
            self.Code = ko.observable(entity.Code);
            self.Code.subscribe(function (oldValue) {
                //todo
            }, self.Code, "beforeChange");
            self.Code.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Code);

            //名称
            self.Name = ko.observable(entity.Name);
            self.Name.subscribe(function (oldValue) {
                //todo
            }, self.Name, "beforeChange");
            self.Name.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Name);

            //上级编码
            self.parent = ko.observable(entity.parent);
            self.parent.subscribe(function (oldValue) {
                //todo
            }, self.parent, "beforeChange");
            self.parent.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.parent);

            //菜单类型
            self.menuType = ko.observable(entity.menuType);
            self.menuType.subscribe(function (oldValue) {
                //todo
            }, self.menuType, "beforeChange");
            self.menuType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.menuType);

            //菜单数据类型
            self.menuDataType = ko.observable(entity.menuDataType);
            self.menuDataType.subscribe(function (oldValue) {
                //todo
            }, self.menuDataType, "beforeChange");
            self.menuDataType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.menuDataType);

            //菜单数据类型
            self.menuDataCode = ko.observable(entity.menuDataCode);
            self.menuDataCode.subscribe(function (oldValue) {
                //todo
            }, self.menuDataCode, "beforeChange");
            self.menuDataCode.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.menuDataCode);



            //用户ID
            self.UserId = ko.observable(entity.UserId);
            self.UserId.subscribe(function (oldValue) {
                //todo
            }, self.UserId, "beforeChange");
            self.UserId.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.UserId);

            //权限类型
            self.AuthorizationType = ko.observable(entity.AuthorizationType);
            self.AuthorizationType.subscribe(function (oldValue) {
                //todo
            }, self.AuthorizationType, "beforeChange");
            self.AuthorizationType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.AuthorizationType);

            //编码
            self.AuthorizationCode = ko.observable(entity.AuthorizationCode);
            self.AuthorizationCode.subscribe(function (oldValue) {
                //todo
            }, self.AuthorizationCode, "beforeChange");
            self.AuthorizationCode.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.AuthorizationCode);

            //是否可见
            self.isVisible = ko.observable(entity.isVisible);
            self.isVisible.subscribe(function (oldValue) {
                //todo
            }, self.isVisible, "beforeChange");
            self.isVisible.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isVisible);

            //添加
            self.isNew = ko.observable(entity.isNew);
            self.isNew.subscribe(function (oldValue) {
                //todo
            }, self.isNew, "beforeChange");
            self.isNew.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isNew);

            //删除
            self.isDelete = ko.observable(entity.isDelete);
            self.isDelete.subscribe(function (oldValue) {
                //todo
            }, self.isDelete, "beforeChange");
            self.isDelete.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isDelete);

            //修改
            self.isModify = ko.observable(entity.isModify);
            self.isModify.subscribe(function (oldValue) {
                //todo
            }, self.isModify, "beforeChange");
            self.isModify.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isModify);

            //查找
            self.isSearch = ko.observable(entity.isSearch);
            self.isSearch.subscribe(function (oldValue) {
                //todo
            }, self.isSearch, "beforeChange");
            self.isSearch.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isSearch);

            //打印
            self.isPrint = ko.observable(entity.isPrint);
            self.isPrint.subscribe(function (oldValue) {
                //todo
            }, self.isPrint, "beforeChange");
            self.isPrint.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isPrint);

            //导出
            self.isExport = ko.observable(entity.isExport);
            self.isExport.subscribe(function (oldValue) {
                //todo
            }, self.isExport, "beforeChange");
            self.isExport.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isExport);

            //导入
            self.isImport = ko.observable(entity.isImport);
            self.isImport.subscribe(function (oldValue) {
                //todo
            }, self.isImport, "beforeChange");
            self.isImport.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.isImport);

            //导入
            self.parentObject = ko.observable(entity.parentObject);
            self.parentObject.subscribe(function (oldValue) {
                //todo
            }, self.parentObject, "beforeChange");
            self.parentObject.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.parentObject);

            //导入
            self.partSelected = ko.observable(entity.partSelected);
            self.partSelected.subscribe(function (oldValue) {
                //todo
            }, self.partSelected, "beforeChange");
            self.partSelected.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.partSelected);


            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original")
                    myModel.Status(false);
            }, self.UIStatus);

            /***************************************************************************/

            //组织结构-子对象 - 集合
            self.ChildItems = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ChildItems, myModel.Menu));
            self.ChildItems.subscribe(function (oldValue) {
                //todo
            }, self.ChildItems, "beforeChange");
            self.ChildItems.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.ChildItems);

            /***************************************************************************/
        };
    }
    return entityModel;
});
