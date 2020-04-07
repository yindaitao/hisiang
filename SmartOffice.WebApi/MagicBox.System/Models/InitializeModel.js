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
			
			//每天标准工时
			self.Day = ko.observable(entity.Day);
			self.Day.subscribe(function (oldValue) {
				//todo
			}, self.Day, "beforeChange");
			self.Day.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Day);
			
			//每周工作时间
			self.Week = ko.observable(entity.Week);
			self.Week.subscribe(function (oldValue) {
				//todo
			}, self.Week, "beforeChange");
			self.Week.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Week);
			
			//每月工作时间
			self.Month = ko.observable(entity.Month);
			self.Month.subscribe(function (oldValue) {
				//todo
			}, self.Month, "beforeChange");
			self.Month.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Month);
			
			//考勤统计方式
			self.AttendanceMode = ko.observable(entity.AttendanceMode);
			self.AttendanceMode.subscribe(function (oldValue) {
				//todo
			}, self.AttendanceMode, "beforeChange");
			self.AttendanceMode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AttendanceMode);
			
			//计薪开始日期
			self.StartDate = ko.observable(entity.StartDate);
			self.StartDate.subscribe(function (oldValue) {
				//todo
			}, self.StartDate, "beforeChange");
			self.StartDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.StartDate);
			
			//计薪结束日期
			self.EndDate = ko.observable(entity.EndDate);
			self.EndDate.subscribe(function (oldValue) {
				//todo
			}, self.EndDate, "beforeChange");
			self.EndDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EndDate);
			
			//计薪结束日期归属
			self.EndDateBelong = ko.observable(entity.EndDateBelong);
			self.EndDateBelong.subscribe(function (oldValue) {
				//todo
			}, self.EndDateBelong, "beforeChange");
			self.EndDateBelong.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EndDateBelong);
			
			//病假代码
			self.SickLeave = ko.observable(entity.SickLeave);
			self.SickLeave.subscribe(function (oldValue) {
				//todo
			}, self.SickLeave, "beforeChange");
			self.SickLeave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SickLeave);
			
			//事假代码
			self.PersonalLeave = ko.observable(entity.PersonalLeave);
			self.PersonalLeave.subscribe(function (oldValue) {
				//todo
			}, self.PersonalLeave, "beforeChange");
			self.PersonalLeave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PersonalLeave);
			
			//年假代码
			self.Annualeave = ko.observable(entity.Annualeave);
			self.Annualeave.subscribe(function (oldValue) {
				//todo
			}, self.Annualeave, "beforeChange");
			self.Annualeave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Annualeave);
			
			//亲情假代码
			self.Familyleave = ko.observable(entity.Familyleave);
			self.Familyleave.subscribe(function (oldValue) {
				//todo
			}, self.Familyleave, "beforeChange");
			self.Familyleave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Familyleave);
			
			//关于我们链接
			self.AboutUs = ko.observable(entity.AboutUs);
			self.AboutUs.subscribe(function (oldValue) {
				//todo
			}, self.AboutUs, "beforeChange");
			self.AboutUs.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AboutUs);
			
			//年假延长至日期
			self.ExtendToDate = ko.observable(entity.ExtendToDate);
			self.ExtendToDate.subscribe(function (oldValue) {
				//todo
			}, self.ExtendToDate, "beforeChange");
			self.ExtendToDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExtendToDate);
			
			//累计是否清除
			self.CumulIsClear = ko.observable(entity.CumulIsClear);
			self.CumulIsClear.subscribe(function (oldValue) {
				//todo
			}, self.CumulIsClear, "beforeChange");
			self.CumulIsClear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CumulIsClear);
			
			//累计清除月份
			self.CumulClearMonth = ko.observable(entity.CumulClearMonth);
			self.CumulClearMonth.subscribe(function (oldValue) {
				//todo
			}, self.CumulClearMonth, "beforeChange");
			self.CumulClearMonth.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CumulClearMonth);
			
			//薪资报销单默认部门编码
			self.SRDefaultOrgCode = ko.observable(entity.SRDefaultOrgCode);
			self.SRDefaultOrgCode.subscribe(function (oldValue) {
				//todo
			}, self.SRDefaultOrgCode, "beforeChange");
			self.SRDefaultOrgCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SRDefaultOrgCode);
			
			//薪资报销单默认部门名称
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
			
			//收款单默认部门编码
			self.CollDefaultOrgCode = ko.observable(entity.CollDefaultOrgCode);
			self.CollDefaultOrgCode.subscribe(function (oldValue) {
				//todo
			}, self.CollDefaultOrgCode, "beforeChange");
			self.CollDefaultOrgCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CollDefaultOrgCode);
			
			//收款单默认部门名称
			self.CollDefaultOrgName = ko.observable(entity.CollDefaultOrgName);
			self.CollDefaultOrgName.subscribe(function (oldValue) {
				//todo
			}, self.CollDefaultOrgName, "beforeChange");
			self.CollDefaultOrgName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CollDefaultOrgName);
			
			//每月加班倒休次数
			self.ChangeShiftsCountEveryMonth = ko.observable(entity.ChangeShiftsCountEveryMonth);
			self.ChangeShiftsCountEveryMonth.subscribe(function (oldValue) {
				//todo
			}, self.ChangeShiftsCountEveryMonth, "beforeChange");
			self.ChangeShiftsCountEveryMonth.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ChangeShiftsCountEveryMonth);
			
			//加班倒休延长使用月份
			self.ChangeShiftsExtendUseMonth = ko.observable(entity.ChangeShiftsExtendUseMonth);
			self.ChangeShiftsExtendUseMonth.subscribe(function (oldValue) {
				//todo
			}, self.ChangeShiftsExtendUseMonth, "beforeChange");
			self.ChangeShiftsExtendUseMonth.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ChangeShiftsExtendUseMonth);
			
			//付款功能只用于内部结算
			self.PaymentInnerSettle = ko.observable(entity.PaymentInnerSettle);
			self.PaymentInnerSettle.subscribe(function (oldValue) {
				//todo
			}, self.PaymentInnerSettle, "beforeChange");
			self.PaymentInnerSettle.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PaymentInnerSettle);
					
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
