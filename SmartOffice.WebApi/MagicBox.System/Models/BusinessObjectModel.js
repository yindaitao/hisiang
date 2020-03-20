/**************************************************************
MagicBox自动生成
"Role" - 排班管理
***************************************************************/
require.config({
    //版本号
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {

    }
});
define([], function () {
    var entityModel = function () {
        //数据model
        var myModel = this;

        //Model状态
        myModel.Status = ko.observable(false);


        //角色/职位
        myModel.BusinessObject = function (entity) {
            var self = this;

            self.Status = ko.observable(false);

            //复选框
            self.Choosed = ko.observable(entity.Choosed);
            self.Choosed.subscribe(function (oldValue) {
                //todo
            }, self.Choosed, "beforeChange");
            self.Choosed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Choosed);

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

            self.ObjectCode = ko.observable(entity.ObjectCode);
            self.ObjectCode.subscribe(function (oldValue) {
                //todo
            }, self.ObjectCode, "beforeChange");
            self.ObjectCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectCode);
            
            self.ObjectName = ko.observable(entity.ObjectName);
            self.ObjectName.subscribe(function (oldValue) {
                //todo
            }, self.ObjectName, "beforeChange");
            self.ObjectName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectName);
            
            self.AutoKey = ko.observable(entity.AutoKey);
            self.AutoKey.subscribe(function (oldValue) {
                //todo
            }, self.AutoKey, "beforeChange");
            self.AutoKey.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AutoKey);
            
            self.IsLog = ko.observable(entity.IsLog);
            self.IsLog.subscribe(function (oldValue) {
                //todo
            }, self.IsLog, "beforeChange");
            self.IsLog.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsLog);
            
            self.LogInst = ko.observable(entity.LogInst);
            self.LogInst.subscribe(function (oldValue) {
                //todo
            }, self.LogInst, "beforeChange");
            self.LogInst.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LogInst);
            
            self.IsApprove = ko.observable(entity.IsApprove);
            self.IsApprove.subscribe(function (oldValue) {
                //todo
            }, self.IsApprove, "beforeChange");
            self.IsApprove.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsApprove);

            self.IsExternal = ko.observable(entity.IsExternal);
            self.IsExternal.subscribe(function (oldValue) {
                //todo
            }, self.IsExternal, "beforeChange");
            self.IsExternal.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsExternal);
            
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original") {
                    self.Status(false);
                    myModel.Status(false);
                }
                else {
                    self.Status(true);
                    myModel.Status(true);
                }
            }, self.UIStatus);
        };
    };
    return entityModel;
});
