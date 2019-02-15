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
        myModel.RecursiveEntity = function (entity) {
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

            //用户Id
            self.UserId = ko.observable(entity.UserId);
            self.UserId.subscribe(function (oldValue) {
                //todo
            }, self.UserId, "beforeChange");
            self.UserId.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.UserId);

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
            self.ChildItems = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ChildItems, myModel.RecursiveEntity));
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
