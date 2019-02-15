/**************************************************************
    MagicBox自动生成
    "Initialize" - 初始化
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

        //初始化
        myModel.Initialize = function (entity) {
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

            //公司名称
            self.CompanyName = ko.observable(entity.CompanyName);
            self.CompanyName.subscribe(function (oldValue) {
                //todo
            }, self.CompanyName, "beforeChange");
            self.CompanyName.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.CompanyName);

            //系统货币
            self.Currency = ko.observable(entity.Currency);
            self.Currency.subscribe(function (oldValue) {
                //todo
            }, self.Currency, "beforeChange");
            self.Currency.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.Currency);

            //数量小数位数
            self.QuantitySize = ko.observable(entity.QuantitySize);
            self.QuantitySize.subscribe(function (oldValue) {
                //todo
            }, self.QuantitySize, "beforeChange");
            self.QuantitySize.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.QuantitySize);

            //价格小数位数
            self.PriceSize = ko.observable(entity.PriceSize);
            self.PriceSize.subscribe(function (oldValue) {
                //todo
            }, self.PriceSize, "beforeChange");
            self.PriceSize.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.PriceSize);

            //金额小数位数
            self.BalanceSize = ko.observable(entity.BalanceSize);
            self.BalanceSize.subscribe(function (oldValue) {
                //todo
            }, self.BalanceSize, "beforeChange");
            self.BalanceSize.subscribe(function (newValue) {
                if (self.UIStatus() === "Original"){
                    self.UIStatus("Modify");
                myModel.Status(true);}
            }, self.BalanceSize);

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
