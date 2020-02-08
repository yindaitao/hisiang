/**************************************************************
    MagicBox自动生成
    "Contact" - 联系人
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
		

		//联系人
		myModel.Contact = function (entity) {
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssignDate);
			
			//编码
			self.ContactCode = ko.observable(entity.ContactCode);
			self.ContactCode.subscribe(function (oldValue) {
				//todo
			}, self.ContactCode, "beforeChange");
			self.ContactCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ContactCode);
			
			//名称
			self.ContactName = ko.observable(entity.ContactName);
			self.ContactName.subscribe(function (oldValue) {
				//todo
			}, self.ContactName, "beforeChange");
			self.ContactName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ContactName);
			
			//英文名
			self.Foreign = ko.observable(entity.Foreign);
			self.Foreign.subscribe(function (oldValue) {
				//todo
			}, self.Foreign, "beforeChange");
			self.Foreign.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Foreign);
			
			//称谓
			self.ByName = ko.observable(entity.ByName);
			self.ByName.subscribe(function (oldValue) {
				//todo
			}, self.ByName, "beforeChange");
			self.ByName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ByName);
			
			//性别
			self.Sex = ko.observable(entity.Sex);
			self.Sex.subscribe(function (oldValue) {
				//todo
			}, self.Sex, "beforeChange");
			self.Sex.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Sex);
			
			//出生日期
			self.Birthday = ko.observable(entity.Birthday);
			self.Birthday.subscribe(function (oldValue) {
				//todo
			}, self.Birthday, "beforeChange");
			self.Birthday.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Birthday);
			
			//信息来源
			self.SourceCode = ko.observable(entity.SourceCode);
			self.SourceCode.subscribe(function (oldValue) {
				//todo
			}, self.SourceCode, "beforeChange");
			self.SourceCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SourceCode);
			
			//信息来源
			self.SourceName = ko.observable(entity.SourceName);
			self.SourceName.subscribe(function (oldValue) {
				//todo
			}, self.SourceName, "beforeChange");
			self.SourceName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SourceName);
			
			//客户编码
			self.CustCode = ko.observable(entity.CustCode);
			self.CustCode.subscribe(function (oldValue) {
				//todo
			}, self.CustCode, "beforeChange");
			self.CustCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CustName);
			
			//部门
			self.Department = ko.observable(entity.Department);
			self.Department.subscribe(function (oldValue) {
				//todo
			}, self.Department, "beforeChange");
			self.Department.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Department);
			
			//职位
			self.JobTitle = ko.observable(entity.JobTitle);
			self.JobTitle.subscribe(function (oldValue) {
				//todo
			}, self.JobTitle, "beforeChange");
			self.JobTitle.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JobTitle);
			
			//头衔
			self.Title = ko.observable(entity.Title);
			self.Title.subscribe(function (oldValue) {
				//todo
			}, self.Title, "beforeChange");
			self.Title.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Title);
			
			//电话1
			self.Phone1 = ko.observable(entity.Phone1);
			self.Phone1.subscribe(function (oldValue) {
				//todo
			}, self.Phone1, "beforeChange");
			self.Phone1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Phone1);
			
			//电话2
			self.Phone2 = ko.observable(entity.Phone2);
			self.Phone2.subscribe(function (oldValue) {
				//todo
			}, self.Phone2, "beforeChange");
			self.Phone2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Phone2);
			
			//传真
			self.Fax = ko.observable(entity.Fax);
			self.Fax.subscribe(function (oldValue) {
				//todo
			}, self.Fax, "beforeChange");
			self.Fax.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Fax);
			
			//企业邮箱
			self.Email1 = ko.observable(entity.Email1);
			self.Email1.subscribe(function (oldValue) {
				//todo
			}, self.Email1, "beforeChange");
			self.Email1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Email1);
			
			//个人邮箱
			self.Email2 = ko.observable(entity.Email2);
			self.Email2.subscribe(function (oldValue) {
				//todo
			}, self.Email2, "beforeChange");
			self.Email2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Email2);
			
			//IM1
			self.IM1 = ko.observable(entity.IM1);
			self.IM1.subscribe(function (oldValue) {
				//todo
			}, self.IM1, "beforeChange");
			self.IM1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IM1);
			
			//IM2
			self.IM2 = ko.observable(entity.IM2);
			self.IM2.subscribe(function (oldValue) {
				//todo
			}, self.IM2, "beforeChange");
			self.IM2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IM2);
			
			//IM3
			self.IM3 = ko.observable(entity.IM3);
			self.IM3.subscribe(function (oldValue) {
				//todo
			}, self.IM3, "beforeChange");
			self.IM3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IM3);
			
			//地址1
			self.Address1 = ko.observable(entity.Address1);
			self.Address1.subscribe(function (oldValue) {
				//todo
			}, self.Address1, "beforeChange");
			self.Address1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Address1);
			
			//地址2
			self.Address2 = ko.observable(entity.Address2);
			self.Address2.subscribe(function (oldValue) {
				//todo
			}, self.Address2, "beforeChange");
			self.Address2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Address2);
			
			//爱好
			self.Hobbies = ko.observable(entity.Hobbies);
			self.Hobbies.subscribe(function (oldValue) {
				//todo
			}, self.Hobbies, "beforeChange");
			self.Hobbies.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Hobbies);
					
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

    }
    return entityModel;
});
