/**************************************************************
    MagicBox自动生成
    "Menu" - 菜单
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

        //菜单
        myModel.Menu = function (entity) {
            var self = this;


            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.ObjectType);

            //可用
            self.Activated = ko.observable(entity.Activated);
            self.Activated.subscribe(function (oldValue) {
                //todo
            }, self.Activated, "beforeChange");
            self.Activated.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Activated);

            //创建人
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function (oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.CreatorId);

            //创建人
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Creator);

            //创建时间
            self.CreateDate = ko.observable(entity.CreateDate);
            self.CreateDate.subscribe(function (oldValue) {
                //todo
            }, self.CreateDate, "beforeChange");
            self.CreateDate.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.CreateDate);

            //更新人
            self.UpdatorId = ko.observable(entity.UpdatorId);
            self.UpdatorId.subscribe(function (oldValue) {
                //todo
            }, self.UpdatorId, "beforeChange");
            self.UpdatorId.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.UpdatorId);

            //更新人
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Updator);

            //更新时间
            self.UpdateDate = ko.observable(entity.UpdateDate);
            self.UpdateDate.subscribe(function (oldValue) {
                //todo
            }, self.UpdateDate, "beforeChange");
            self.UpdateDate.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.UpdateDate);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Version);

            //公司编码
            self.CompanyId = ko.observable(entity.CompanyId);
            self.CompanyId.subscribe(function (oldValue) {
                //todo
            }, self.CompanyId, "beforeChange");
            self.CompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyId);

            //公司名称
            self.CompanyName = ko.observable(entity.CompanyName);
            self.CompanyName.subscribe(function (oldValue) {
                //todo
            }, self.CompanyName, "beforeChange");
            self.CompanyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyName);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Remarks);

            //显示顺序
            self.VisOrder = ko.observable(entity.VisOrder);
            self.VisOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisOrder, "beforeChange");
            self.VisOrder.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.VisOrder);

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
            self.Parent = ko.observable(entity.Parent);
            self.Parent.subscribe(function (oldValue) {
                //todo
            }, self.Parent, "beforeChange");
            self.Parent.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Parent);

            //菜单类型
            self.MenuType = ko.observable(entity.MenuType);
            self.MenuType.subscribe(function (oldValue) {
                //todo
            }, self.MenuType, "beforeChange");
            self.MenuType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.MenuType);

            //菜单数据类型
            self.MenuDataType = ko.observable(entity.MenuDataType);
            self.MenuDataType.subscribe(function (oldValue) {
                //todo
            }, self.MenuDataType, "beforeChange");
            self.MenuDataType.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.MenuDataType);

            //菜单数据
            self.MenuDataCode = ko.observable(entity.MenuDataCode);
            self.MenuDataCode.subscribe(function (oldValue) {
                //todo
            }, self.MenuDataCode, "beforeChange");
            self.MenuDataCode.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.MenuDataCode);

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

            /***************************************************************************/
        };
    }
    return entityModel;
});
