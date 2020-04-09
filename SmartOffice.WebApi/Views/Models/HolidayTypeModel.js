/**************************************************************
    MagicBox自动生成
    "HolidayType" - 假期类型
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
		
		//职位福利待遇
		myModel.HolidayTypeLine = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
			//编码
			self.Code = ko.observable(entity.Code);
			self.Code.subscribe(function (oldValue) {
				//todo
			}, self.Code, "beforeChange");
			self.Code.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Code);
			
			//行号
			self.LineNum = ko.observable(entity.LineNum);
			self.LineNum.subscribe(function (oldValue) {
				//todo
			}, self.LineNum, "beforeChange");
			self.LineNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Remarks);
			
			//司龄最小
			self.Min = ko.observable(entity.Min);
			self.Min.subscribe(function (oldValue) {
				//todo
			}, self.Min, "beforeChange");
			self.Min.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Min);
			
			//司龄最大
			self.Max = ko.observable(entity.Max);
			self.Max.subscribe(function (oldValue) {
				//todo
			}, self.Max, "beforeChange");
			self.Max.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Max);
			
			//角色编码
			self.RoleId = ko.observable(entity.RoleId);
			self.RoleId.subscribe(function (oldValue) {
				//todo
			}, self.RoleId, "beforeChange");
			self.RoleId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RoleId);
			
			//角色名称
			self.RoleName = ko.observable(entity.RoleName);
			self.RoleName.subscribe(function (oldValue) {
				//todo
			}, self.RoleName, "beforeChange");
			self.RoleName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RoleName);
			
			//休假天数
			self.Value = ko.observable(entity.Value);
			self.Value.subscribe(function (oldValue) {
				//todo
			}, self.Value, "beforeChange");
			self.Value.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Value);
					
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
		

		//假期类型
		myModel.HolidayType = function (entity) {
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
			
			//部门代码
			self.OrganizationCode = ko.observable(entity.OrganizationCode);
			self.OrganizationCode.subscribe(function (oldValue) {
				//todo
			}, self.OrganizationCode, "beforeChange");
			self.OrganizationCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OrganizationCode);
			
			//部门名称
			self.OrganizationName = ko.observable(entity.OrganizationName);
			self.OrganizationName.subscribe(function (oldValue) {
				//todo
			}, self.OrganizationName, "beforeChange");
			self.OrganizationName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OrganizationName);
			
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
			
			//编码
			self.Code = ko.observable(entity.Code);
			self.Code.subscribe(function (oldValue) {
				//todo
			}, self.Code, "beforeChange");
			self.Code.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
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
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Name);
			
			//是否带薪
			self.isSalary = ko.observable(entity.isSalary);
			self.isSalary.subscribe(function (oldValue) {
				//todo
			}, self.isSalary, "beforeChange");
			self.isSalary.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isSalary);
			
			//按等级
			self.isLevel = ko.observable(entity.isLevel);
			self.isLevel.subscribe(function (oldValue) {
				//todo
			}, self.isLevel, "beforeChange");
			self.isLevel.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isLevel);
			
			//天数
			self.Qty = ko.observable(entity.Qty);
			self.Qty.subscribe(function (oldValue) {
				//todo
			}, self.Qty, "beforeChange");
			self.Qty.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Qty);
			
			//周期
			self.Period = ko.observable(entity.Period);
			self.Period.subscribe(function (oldValue) {
				//todo
			}, self.Period, "beforeChange");
			self.Period.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Period);
			
			//周期期是否末清零
			self.IsPeriodEndClear = ko.observable(entity.IsPeriodEndClear);
			self.IsPeriodEndClear.subscribe(function (oldValue) {
				//todo
			}, self.IsPeriodEndClear, "beforeChange");
			self.IsPeriodEndClear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsPeriodEndClear);
			
			//延期至
			self.ExtendsTo = ko.observable(entity.ExtendsTo);
			self.ExtendsTo.subscribe(function (oldValue) {
				//todo
			}, self.ExtendsTo, "beforeChange");
			self.ExtendsTo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExtendsTo);
			
			//最后延期期限
			self.LastDoDate = ko.observable(entity.LastDoDate);
			self.LastDoDate.subscribe(function (oldValue) {
				//todo
			}, self.LastDoDate, "beforeChange");
			self.LastDoDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LastDoDate);
			
			//是否上传附件
			self.IsUploadFiles = ko.observable(entity.IsUploadFiles);
			self.IsUploadFiles.subscribe(function (oldValue) {
				//todo
			}, self.IsUploadFiles, "beforeChange");
			self.IsUploadFiles.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsUploadFiles);
			
			//是否折算
			self.IsConversion = ko.observable(entity.IsConversion);
			self.IsConversion.subscribe(function (oldValue) {
				//todo
			}, self.IsConversion, "beforeChange");
			self.IsConversion.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsConversion);
			
			//是否限制最低司令
			self.IsLimitMinCompanyAge = ko.observable(entity.IsLimitMinCompanyAge);
			self.IsLimitMinCompanyAge.subscribe(function (oldValue) {
				//todo
			}, self.IsLimitMinCompanyAge, "beforeChange");
			self.IsLimitMinCompanyAge.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsLimitMinCompanyAge);
			
			//最小司龄
			self.MinCompanyAge = ko.observable(entity.MinCompanyAge);
			self.MinCompanyAge.subscribe(function (oldValue) {
				//todo
			}, self.MinCompanyAge, "beforeChange");
			self.MinCompanyAge.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MinCompanyAge);
			
			//最小司龄单位
			self.MinCompanyAgeUnit = ko.observable(entity.MinCompanyAgeUnit);
			self.MinCompanyAgeUnit.subscribe(function (oldValue) {
				//todo
			}, self.MinCompanyAgeUnit, "beforeChange");
			self.MinCompanyAgeUnit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MinCompanyAgeUnit);
			
			//是否启用最小请假时长限制
			self.IsEnableMinLimit = ko.observable(entity.IsEnableMinLimit);
			self.IsEnableMinLimit.subscribe(function (oldValue) {
				//todo
			}, self.IsEnableMinLimit, "beforeChange");
			self.IsEnableMinLimit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsEnableMinLimit);
			
			//最小请假时长
			self.MinQty = ko.observable(entity.MinQty);
			self.MinQty.subscribe(function (oldValue) {
				//todo
			}, self.MinQty, "beforeChange");
			self.MinQty.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MinQty);
			
			//最小请假时长单位
			self.MinQtyUnit = ko.observable(entity.MinQtyUnit);
			self.MinQtyUnit.subscribe(function (oldValue) {
				//todo
			}, self.MinQtyUnit, "beforeChange");
			self.MinQtyUnit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MinQtyUnit);
			
			//是否启用最大请假时长限制
			self.IsEnableMaxLimit = ko.observable(entity.IsEnableMaxLimit);
			self.IsEnableMaxLimit.subscribe(function (oldValue) {
				//todo
			}, self.IsEnableMaxLimit, "beforeChange");
			self.IsEnableMaxLimit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsEnableMaxLimit);
			
			//最大请假时长
			self.MaxQty = ko.observable(entity.MaxQty);
			self.MaxQty.subscribe(function (oldValue) {
				//todo
			}, self.MaxQty, "beforeChange");
			self.MaxQty.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MaxQty);
			
			//最大请假时长单位
			self.MaxQtyUnit = ko.observable(entity.MaxQtyUnit);
			self.MaxQtyUnit.subscribe(function (oldValue) {
				//todo
			}, self.MaxQtyUnit, "beforeChange");
			self.MaxQtyUnit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MaxQtyUnit);
					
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
			
			//职位福利待遇 - 集合
			self.HolidayTypeLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.HolidayTypeLines, myModel.HolidayTypeLine));
			self.HolidayTypeLines.subscribe(function (oldValue) {
				//todo
			}, self.HolidayTypeLines, "beforeChange");
			self.HolidayTypeLines.subscribe(function (newValue) {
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
			}, self.HolidayTypeLines);
			
			/***************************************************************************/
		};

    }
    return entityModel;
});
