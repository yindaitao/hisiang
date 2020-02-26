/**************************************************************
    MagicBox自动生成
    "Customer" - 业务伙伴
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

        //客户开票信息表
        myModel.CustomerInvoice = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //客户编码
            self.CustCode = ko.observable(entity.CustCode);
            self.CustCode.subscribe(function (oldValue) {
                //todo
            }, self.CustCode, "beforeChange");
            self.CustCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustCode);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineNum);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VisibleOrder);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //公司名称
            self.Name = ko.observable(entity.Name);
            self.Name.subscribe(function (oldValue) {
                //todo
            }, self.Name, "beforeChange");
            self.Name.subscribe(function (newValue) {
                console.log(self.UIStatus());
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Name);

            //纳税人识别号
            self.UniqueCode = ko.observable(entity.UniqueCode);
            self.UniqueCode.subscribe(function (oldValue) {
                //todo
            }, self.UniqueCode, "beforeChange");
            self.UniqueCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UniqueCode);

            //地址
            self.Address = ko.observable(entity.Address);
            self.Address.subscribe(function (oldValue) {
                //todo
            }, self.Address, "beforeChange");
            self.Address.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Address);

            //电话
            self.Tel = ko.observable(entity.Tel);
            self.Tel.subscribe(function (oldValue) {
                //todo
            }, self.Tel, "beforeChange");
            self.Tel.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Tel);

            //开户行
            self.Bank = ko.observable(entity.Bank);
            self.Bank.subscribe(function (oldValue) {
                //todo
            }, self.Bank, "beforeChange");
            self.Bank.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Bank);

            //银行账号
            self.Account = ko.observable(entity.Account);
            self.Account.subscribe(function (oldValue) {
                //todo
            }, self.Account, "beforeChange");
            self.Account.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Account);

            //UI状态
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

            /***************************************************************************/

            /***************************************************************************/
        };

        //客户收货人表
        myModel.CustomerConsignee = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //客户编码
            self.CustCode = ko.observable(entity.CustCode);
            self.CustCode.subscribe(function (oldValue) {
                //todo
            }, self.CustCode, "beforeChange");
            self.CustCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustCode);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineNum);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VisibleOrder);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //收货人
            self.Name = ko.observable(entity.Name);
            self.Name.subscribe(function (oldValue) {
                //todo
            }, self.Name, "beforeChange");
            self.Name.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Name);

            //电话
            self.Tel = ko.observable(entity.Tel);
            self.Tel.subscribe(function (oldValue) {
                //todo
            }, self.Tel, "beforeChange");
            self.Tel.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Tel);

            //地址
            self.Address = ko.observable(entity.Address);
            self.Address.subscribe(function (oldValue) {
                //todo
            }, self.Address, "beforeChange");
            self.Address.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Address);

            //UI状态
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

            /***************************************************************************/

            /***************************************************************************/
        };

        //业务伙伴-属性
        myModel.CustomerProperty = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //客户编码
            self.CustCode = ko.observable(entity.CustCode);
            self.CustCode.subscribe(function (oldValue) {
                //todo
            }, self.CustCode, "beforeChange");
            self.CustCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustCode);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function (oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineNum);

            //顺序号
            self.VisibleOrder = ko.observable(entity.VisibleOrder);
            self.VisibleOrder.subscribe(function (oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VisibleOrder);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function (oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //编码
            self.PropertyCode = ko.observable(entity.PropertyCode);
            self.PropertyCode.subscribe(function (oldValue) {
                //todo
            }, self.PropertyCode, "beforeChange");
            self.PropertyCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PropertyCode);

            //名称
            self.PropertyName = ko.observable(entity.PropertyName);
            self.PropertyName.subscribe(function (oldValue) {
                //todo
            }, self.PropertyName, "beforeChange");
            self.PropertyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PropertyName);

            //UI状态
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

            /***************************************************************************/

            /***************************************************************************/
        };


        //客户
        myModel.Customer = function (entity) {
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


            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreatorId);

            //创建人名称
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdatorId);

            //更新人名称
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function (oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Version);

            //付费的客户公司Id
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

            //付费的客户公司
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //已使用
            self.Used = ko.observable(entity.Used);
            self.Used.subscribe(function (oldValue) {
                //todo
            }, self.Used, "beforeChange");
            self.Used.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Used);

            //负责人/负责团队
            self.OwnerId = ko.observable(entity.OwnerId);
            self.OwnerId.subscribe(function (oldValue) {
                //todo
            }, self.OwnerId, "beforeChange");
            self.OwnerId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OwnerId);

            //负责人/负责团队名称
            self.Owner = ko.observable(entity.Owner);
            self.Owner.subscribe(function (oldValue) {
                //todo
            }, self.Owner, "beforeChange");
            self.Owner.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Owner);

            //指派时间
            self.AssignDate = ko.observable(entity.AssignDate);
            self.AssignDate.subscribe(function (oldValue) {
                //todo
            }, self.AssignDate, "beforeChange");
            self.AssignDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AssignDate);

            //客服/客服团队
            self.ServiceId = ko.observable(entity.ServiceId);
            self.ServiceId.subscribe(function (oldValue) {
                //todo
            }, self.ServiceId, "beforeChange");
            self.ServiceId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ServiceId);

            //客服/客服团队名称
            self.Service = ko.observable(entity.Service);
            self.Service.subscribe(function (oldValue) {
                //todo
            }, self.Service, "beforeChange");
            self.Service.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Service);

            //客户编码
            self.CustCode = ko.observable(entity.CustCode);
            self.CustCode.subscribe(function (oldValue) {
                //todo
            }, self.CustCode, "beforeChange");
            self.CustCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustCode);

            //客户名称
            self.CustName = ko.observable(entity.CustName);
            self.CustName.subscribe(function (oldValue) {
                //todo
            }, self.CustName, "beforeChange");
            self.CustName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustName);

            //英文名称
            self.ForgenName = ko.observable(entity.ForgenName);
            self.ForgenName.subscribe(function (oldValue) {
                //todo
            }, self.ForgenName, "beforeChange");
            self.ForgenName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ForgenName);

            //客户简码
            self.ShortName = ko.observable(entity.ShortName);
            self.ShortName.subscribe(function (oldValue) {
                //todo
            }, self.ShortName, "beforeChange");
            self.ShortName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ShortName);

            //公司名称核对
            self.isCheckName = ko.observable(entity.isCheckName);
            self.isCheckName.subscribe(function (oldValue) {
                //todo
            }, self.isCheckName, "beforeChange");
            self.isCheckName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isCheckName);

            //公司类型
            self.CustomerType = ko.observable(entity.CustomerType);
            self.CustomerType.subscribe(function (oldValue) {
                //todo
            }, self.CustomerType, "beforeChange");
            self.CustomerType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustomerType);

            //公司类型说明
            self.CustomerTypeRemark = ko.observable(entity.CustomerTypeRemark);
            self.CustomerTypeRemark.subscribe(function (oldValue) {
                //todo
            }, self.CustomerTypeRemark, "beforeChange");
            self.CustomerTypeRemark.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustomerTypeRemark);

            //母公司编码
            self.GroupCode = ko.observable(entity.GroupCode);
            self.GroupCode.subscribe(function (oldValue) {
                //todo
            }, self.GroupCode, "beforeChange");
            self.GroupCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.GroupCode);

            //母公司名称
            self.GroupName = ko.observable(entity.GroupName);
            self.GroupName.subscribe(function (oldValue) {
                //todo
            }, self.GroupName, "beforeChange");
            self.GroupName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.GroupName);

            //母公司所在国家编码
            self.GroupCountryCode = ko.observable(entity.GroupCountryCode);
            self.GroupCountryCode.subscribe(function (oldValue) {
                //todo
            }, self.GroupCountryCode, "beforeChange");
            self.GroupCountryCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.GroupCountryCode);

            //母公司所在国家名称
            self.GroupCountryName = ko.observable(entity.GroupCountryName);
            self.GroupCountryName.subscribe(function (oldValue) {
                //todo
            }, self.GroupCountryName, "beforeChange");
            self.GroupCountryName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.GroupCountryName);

            //是否上市
            self.isMarket = ko.observable(entity.isMarket);
            self.isMarket.subscribe(function (oldValue) {
                //todo
            }, self.isMarket, "beforeChange");
            self.isMarket.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.isMarket);

            //上市地点
            self.MarketCity = ko.observable(entity.MarketCity);
            self.MarketCity.subscribe(function (oldValue) {
                //todo
            }, self.MarketCity, "beforeChange");
            self.MarketCity.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.MarketCity);

            //上市板块
            self.MarketType = ko.observable(entity.MarketType);
            self.MarketType.subscribe(function (oldValue) {
                //todo
            }, self.MarketType, "beforeChange");
            self.MarketType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.MarketType);

            //地区编码
            self.AreaCode = ko.observable(entity.AreaCode);
            self.AreaCode.subscribe(function (oldValue) {
                //todo
            }, self.AreaCode, "beforeChange");
            self.AreaCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AreaCode);

            //地区名称
            self.AreaName = ko.observable(entity.AreaName);
            self.AreaName.subscribe(function (oldValue) {
                //todo
            }, self.AreaName, "beforeChange");
            self.AreaName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AreaName);

            //国家编码
            self.CountryCode = ko.observable(entity.CountryCode);
            self.CountryCode.subscribe(function (oldValue) {
                //todo
            }, self.CountryCode, "beforeChange");
            self.CountryCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CountryCode);

            //国家名称
            self.CountryName = ko.observable(entity.CountryName);
            self.CountryName.subscribe(function (oldValue) {
                //todo
            }, self.CountryName, "beforeChange");
            self.CountryName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CountryName);

            //省编码
            self.ProvinceCode = ko.observable(entity.ProvinceCode);
            self.ProvinceCode.subscribe(function (oldValue) {
                //todo
            }, self.ProvinceCode, "beforeChange");
            self.ProvinceCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ProvinceCode);

            //省名称
            self.ProvinceName = ko.observable(entity.ProvinceName);
            self.ProvinceName.subscribe(function (oldValue) {
                //todo
            }, self.ProvinceName, "beforeChange");
            self.ProvinceName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ProvinceName);

            //市编码
            self.CityCode = ko.observable(entity.CityCode);
            self.CityCode.subscribe(function (oldValue) {
                //todo
            }, self.CityCode, "beforeChange");
            self.CityCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CityCode);

            //市名称
            self.CityName = ko.observable(entity.CityName);
            self.CityName.subscribe(function (oldValue) {
                //todo
            }, self.CityName, "beforeChange");
            self.CityName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CityName);

            //县编码
            self.CountyCode = ko.observable(entity.CountyCode);
            self.CountyCode.subscribe(function (oldValue) {
                //todo
            }, self.CountyCode, "beforeChange");
            self.CountyCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CountyCode);

            //县名称
            self.CountyName = ko.observable(entity.CountyName);
            self.CountyName.subscribe(function (oldValue) {
                //todo
            }, self.CountyName, "beforeChange");
            self.CountyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CountyName);

            //所属行业
            self.IndustryCode = ko.observable(entity.IndustryCode);
            self.IndustryCode.subscribe(function (oldValue) {
                //todo
            }, self.IndustryCode, "beforeChange");
            self.IndustryCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IndustryCode);

            //所属行业
            self.IndustryName = ko.observable(entity.IndustryName);
            self.IndustryName.subscribe(function (oldValue) {
                //todo
            }, self.IndustryName, "beforeChange");
            self.IndustryName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IndustryName);

            //行业说明
            self.IndustryRemark = ko.observable(entity.IndustryRemark);
            self.IndustryRemark.subscribe(function (oldValue) {
                //todo
            }, self.IndustryRemark, "beforeChange");
            self.IndustryRemark.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IndustryRemark);

            //客户来源
            self.SourceCode = ko.observable(entity.SourceCode);
            self.SourceCode.subscribe(function (oldValue) {
                //todo
            }, self.SourceCode, "beforeChange");
            self.SourceCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.SourceCode);

            //客户来源
            self.SourceName = ko.observable(entity.SourceName);
            self.SourceName.subscribe(function (oldValue) {
                //todo
            }, self.SourceName, "beforeChange");
            self.SourceName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.SourceName);

            //客户等级
            self.Level = ko.observable(entity.Level);
            self.Level.subscribe(function (oldValue) {
                //todo
            }, self.Level, "beforeChange");
            self.Level.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Level);

            //客户阶段
            self.Milestone = ko.observable(entity.Milestone);
            self.Milestone.subscribe(function (oldValue) {
                //todo
            }, self.Milestone, "beforeChange");
            self.Milestone.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Milestone);

            //公司成立时间
            self.RegDate = ko.observable(entity.RegDate);
            self.RegDate.subscribe(function (oldValue) {
                //todo
            }, self.RegDate, "beforeChange");
            self.RegDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.RegDate);

            //法人
            self.Corporation = ko.observable(entity.Corporation);
            self.Corporation.subscribe(function (oldValue) {
                //todo
            }, self.Corporation, "beforeChange");
            self.Corporation.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Corporation);

            //公司统一信用代码
            self.UniqueCode = ko.observable(entity.UniqueCode);
            self.UniqueCode.subscribe(function (oldValue) {
                //todo
            }, self.UniqueCode, "beforeChange");
            self.UniqueCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UniqueCode);

            //注册资金
            self.Capital = ko.observable(entity.Capital);
            self.Capital.subscribe(function (oldValue) {
                //todo
            }, self.Capital, "beforeChange");
            self.Capital.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Capital);

            //公司经营范围
            self.BusinessScope = ko.observable(entity.BusinessScope);
            self.BusinessScope.subscribe(function (oldValue) {
                //todo
            }, self.BusinessScope, "beforeChange");
            self.BusinessScope.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BusinessScope);

            //注册地址
            self.RegAddress = ko.observable(entity.RegAddress);
            self.RegAddress.subscribe(function (oldValue) {
                //todo
            }, self.RegAddress, "beforeChange");
            self.RegAddress.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.RegAddress);

            //公司简介
            self.Introduction = ko.observable(entity.Introduction);
            self.Introduction.subscribe(function (oldValue) {
                //todo
            }, self.Introduction, "beforeChange");
            self.Introduction.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Introduction);

            //公司电话
            self.Tel = ko.observable(entity.Tel);
            self.Tel.subscribe(function (oldValue) {
                //todo
            }, self.Tel, "beforeChange");
            self.Tel.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Tel);

            //办公地址
            self.OfficeAddress = ko.observable(entity.OfficeAddress);
            self.OfficeAddress.subscribe(function (oldValue) {
                //todo
            }, self.OfficeAddress, "beforeChange");
            self.OfficeAddress.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OfficeAddress);

            //电子邮件
            self.Email = ko.observable(entity.Email);
            self.Email.subscribe(function (oldValue) {
                //todo
            }, self.Email, "beforeChange");
            self.Email.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Email);

            //网站
            self.SiteWeb = ko.observable(entity.SiteWeb);
            self.SiteWeb.subscribe(function (oldValue) {
                //todo
            }, self.SiteWeb, "beforeChange");
            self.SiteWeb.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.SiteWeb);

            //人员规模
            self.CompanyScale = ko.observable(entity.CompanyScale);
            self.CompanyScale.subscribe(function (oldValue) {
                //todo
            }, self.CompanyScale, "beforeChange");
            self.CompanyScale.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyScale);

            //营业收入（万元）
            self.Revenue = ko.observable(entity.Revenue);
            self.Revenue.subscribe(function (oldValue) {
                //todo
            }, self.Revenue, "beforeChange");
            self.Revenue.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Revenue);

            //默认收货人
            self.Consignee = ko.observable(entity.Consignee);
            self.Consignee.subscribe(function (oldValue) {
                //todo
            }, self.Consignee, "beforeChange");
            self.Consignee.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Consignee);

            //UI状态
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

            /***************************************************************************/

            //客户开票信息表 - 集合
            self.CustomerInvoices = ko.observableArray(Common.Utilities.arrayModelmapping(entity.CustomerInvoices, myModel.CustomerInvoice));
            self.CustomerInvoices.subscribe(function (oldValue) {
                //todo
            }, self.CustomerInvoices, "beforeChange");
            self.CustomerInvoices.subscribe(function (newValue) {
                for (var i in newValue) {
                    var line = newValue[i];
                    if (line.Status() === true || line.UIStatus() !== "Original") {
                        if (self.UIStatus() !== undefined) {
                            if (self.UIStatus() === "Original") {
                                self.UIStatus("Modify");
                                self.Status(true);
                                myModel.Status(true);
                            }
                        }
                    }
                }
            }, self.CustomerInvoices);

            //客户收货人表 - 集合
            self.CustomerConsignees = ko.observableArray(Common.Utilities.arrayModelmapping(entity.CustomerConsignees, myModel.CustomerConsignee));
            self.CustomerConsignees.subscribe(function (oldValue) {
                //todo
            }, self.CustomerConsignees, "beforeChange");
            self.CustomerConsignees.subscribe(function (newValue) {
                for (var i in newValue) {
                    var line = newValue[i];
                    if (line.Status() === true || line.UIStatus() !== "Original") {
                        if (self.UIStatus() !== undefined) {
                            if (self.UIStatus() === "Original") {
                                self.UIStatus("Modify");
                                self.Status(true);
                                myModel.Status(true);
                            }
                        }
                    }
                }
            }, self.CustomerConsignees);

            //业务伙伴-属性 - 集合
            self.CustomerProperties = ko.observableArray(Common.Utilities.arrayModelmapping(entity.CustomerProperties, myModel.CustomerProperty));
            self.CustomerProperties.subscribe(function (oldValue) {
                //todo
            }, self.CustomerProperties, "beforeChange");
            self.CustomerProperties.subscribe(function (newValue) {
                for (var i in newValue) {
                    var line = newValue[i];
                    if (line.Status() === true || line.UIStatus() !== "Original") {
                        if (self.UIStatus() !== undefined) {
                            if (self.UIStatus() === "Original") {
                                self.UIStatus("Modify");
                                self.Status(true);
                                myModel.Status(true);
                            }
                        }
                    }
                }
            }, self.CustomerProperties);

            /***************************************************************************/
        };

    }
    return entityModel;
});
