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
        myModel.User = function (entity) {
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

            //用户ID
            self.UserId = ko.observable(entity.UserId);
            self.UserId.subscribe(function (oldValue) {
                //todo
            }, self.UserId, "beforeChange");
            self.UserId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.UserId);

            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function (oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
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
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //用户编码
            self.UserCode = ko.observable(entity.UserCode);
            self.UserCode.subscribe(function (oldValue) {
                //todo
            }, self.UserCode, "beforeChange");
            self.UserCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.UserCode);

            //用户名
            self.UserName = ko.observable(entity.UserName);
            self.UserName.subscribe(function (oldValue) {
                //todo
            }, self.UserName, "beforeChange");
            self.UserName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.UserName);

            //密码
            self.Password = ko.observable(entity.Password);
            self.Password.subscribe(function (oldValue) {
                //todo
            }, self.Password, "beforeChange");
            self.Password.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.Password);

            //组织机构
            self.OrganizationCode = ko.observable(entity.OrganizationCode);
            self.OrganizationCode.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationCode, "beforeChange");
            self.OrganizationCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationCode);

            //组织机构
            self.OrganizationName = ko.observable(entity.OrganizationName);
            self.OrganizationName.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationName, "beforeChange");
            self.OrganizationName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationName);

            //组织机构
            self.BranchCode = ko.observable(entity.BranchCode);
            self.BranchCode.subscribe(function (oldValue) {
                //todo
            }, self.BranchCode, "beforeChange");
            self.BranchCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.BranchCode);

            //组织机构
            self.BranchName = ko.observable(entity.BranchName);
            self.BranchName.subscribe(function (oldValue) {
                //todo
            }, self.BranchName, "beforeChange");
            self.BranchName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.BranchName);

            //超级用户
            self.SuperUser = ko.observable(entity.SuperUser);
            self.SuperUser.subscribe(function (oldValue) {
                //todo
            }, self.SuperUser, "beforeChange");
            self.SuperUser.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.SuperUser);

            //人事行政
            self.isHr = ko.observable(entity.isHr);
            self.isHr.subscribe(function (oldValue) {
                //todo
            }, self.isHr, "beforeChange");
            self.isHr.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.isHr);

            //媒介
            self.isMedia = ko.observable(entity.isMedia);
            self.isMedia.subscribe(function (oldValue) {
                //todo
            }, self.isMedia, "beforeChange");
            self.isMedia.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.isMedia);

            //经纪
            self.isOrder = ko.observable(entity.isOrder);
            self.isOrder.subscribe(function (oldValue) {
                //todo
            }, self.isOrder, "beforeChange");
            self.isOrder.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.isOrder);

            //法务
            self.isLegal = ko.observable(entity.isLegal);
            self.isLegal.subscribe(function (oldValue) {
                //todo
            }, self.isLegal, "beforeChange");
            self.isLegal.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.isLegal);

            //财务
            self.isFinance = ko.observable(entity.isFinance);
            self.isFinance.subscribe(function (oldValue) {
                //todo
            }, self.isFinance, "beforeChange");
            self.isFinance.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.isFinance);

            //项目
            self.isProject = ko.observable(entity.isProject);
            self.isProject.subscribe(function (oldValue) {
                //todo
            }, self.isProject, "beforeChange");
            self.isProject.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.isProject);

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

            //微信OpenID
            self.WechatOpenID = ko.observable(entity.WechatOpenID);
            self.WechatOpenID.subscribe(function (oldValue) {
                //todo
            }, self.WechatOpenID, "beforeChange");
            self.WechatOpenID.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.WechatOpenID);
            /***************************************************************************/

            /***************************************************************************/
        };

    }
    return entityModel;
});
