/**************************************************************
    MagicBox自动生成
    "Organization" - 组织架构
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

        //组织架构
        myModel.Organization = function (entity) {
            var self = this;

            self.Status = ko.observable(false);

            //可选项
            self.Choosed = ko.observable(false);
            self.Choosed.subscribe(function (oldValue) {
                //todo
            }, self.Choosed, "beforeChange");
            self.Choosed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Choosed);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //可用
            self.Activated = ko.observable(entity.Activated);
            self.Activated.subscribe(function (oldValue) {
                //todo
            }, self.Activated, "beforeChange");
            self.Activated.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Activated);

            //创建人Id
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function (oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.CreatorId);

            //创建人
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Creator);

            //创建时间
            self.CreateDate = ko.observable(entity.CreateDate);
            self.CreateDate.subscribe(function (oldValue) {
                //todo
            }, self.CreateDate, "beforeChange");
            self.CreateDate.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.CreateDate);

            //更新人Id
            self.UpdatorId = ko.observable(entity.UpdatorId);
            self.UpdatorId.subscribe(function (oldValue) {
                //todo
            }, self.UpdatorId, "beforeChange");
            self.UpdatorId.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.UpdatorId);

            //更新人
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Updator);

            //更新时间
            self.UpdateDate = ko.observable(entity.UpdateDate);
            self.UpdateDate.subscribe(function (oldValue) {
                //todo
            }, self.UpdateDate, "beforeChange");
            self.UpdateDate.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.UpdateDate);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Version);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function (oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //显示顺序
            self.VisOrder = ko.observable(entity.VisOrder);
            self.VisOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisOrder, "beforeChange");
            self.VisOrder.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.VisOrder);

            //编码
            self.Code = ko.observable(entity.Code);
            self.Code.subscribe(function (oldValue) {
                //todo
            }, self.Code, "beforeChange");
            self.Code.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Code);

            //名称
            self.Name = ko.observable(entity.Name);
            self.Name.subscribe(function (oldValue) {
                //todo
            }, self.Name, "beforeChange");
            self.Name.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Name);

            //上级编码
            self.ParentCode = ko.observable(entity.ParentCode);
            self.ParentCode.subscribe(function (oldValue) {
                //todo
            }, self.ParentCode, "beforeChange");
            self.ParentCode.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.ParentCode);

            //上级编码
            self.ParentName = ko.observable(entity.ParentName);
            self.ParentName.subscribe(function (oldValue) {
                //todo
            }, self.ParentName, "beforeChange");
            self.ParentName.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.ParentName);

            //类型
            self.OrganizationType = ko.observable(entity.OrganizationType);
            self.OrganizationType.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationType, "beforeChange");
            self.OrganizationType.subscribe(function (newValue) {
                if (self.hasOwnProperty("UIStatus")) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationType);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original") {
                    myModel.Status(false);
                }
                else {
                    myModel.Status(true);
                }
            }, self.UIStatus);

            /***************************************************************************/

            /***************************************************************************/
        };

    }
    return entityModel;
});
