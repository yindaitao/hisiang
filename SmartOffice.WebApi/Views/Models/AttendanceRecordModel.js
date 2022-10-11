/**************************************************************
    MagicBox自动生成
    "AttendanceRecord" - 考勤表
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
		
		//考勤表-汇总
		myModel.AttendanceRecordTotalLine = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
			//单据编号
			self.DocEntry = ko.observable(entity.DocEntry);
			self.DocEntry.subscribe(function (oldValue) {
				//todo
			}, self.DocEntry, "beforeChange");
			self.DocEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocEntry);
			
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
			
			//取消
			self.Canceled = ko.observable(entity.Canceled);
			self.Canceled.subscribe(function (oldValue) {
				//todo
			}, self.Canceled, "beforeChange");
			self.Canceled.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//关闭
			self.Closed = ko.observable(entity.Closed);
			self.Closed.subscribe(function (oldValue) {
				//todo
			}, self.Closed, "beforeChange");
			self.Closed.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Closed);
			
			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineStatus);
			
			//在职离职
			self.IsOnJob = ko.observable(entity.IsOnJob);
			self.IsOnJob.subscribe(function (oldValue) {
				//todo
			}, self.IsOnJob, "beforeChange");
			self.IsOnJob.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsOnJob);
			
			//是否工作日
			self.IsWorkDate = ko.observable(entity.IsWorkDate);
			self.IsWorkDate.subscribe(function (oldValue) {
				//todo
			}, self.IsWorkDate, "beforeChange");
			self.IsWorkDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsWorkDate);
			
			//工作日名称
			self.WorkDateText = ko.observable(entity.WorkDateText);
			self.WorkDateText.subscribe(function (oldValue) {
				//todo
			}, self.WorkDateText, "beforeChange");
			self.WorkDateText.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.WorkDateText);
			
			//上班打卡时间
			self.FirstCheckDate = ko.observable(entity.FirstCheckDate);
			self.FirstCheckDate.subscribe(function (oldValue) {
				//todo
			}, self.FirstCheckDate, "beforeChange");
			self.FirstCheckDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FirstCheckDate);
			
			//下班打卡时间
			self.SecondCheckDate = ko.observable(entity.SecondCheckDate);
			self.SecondCheckDate.subscribe(function (oldValue) {
				//todo
			}, self.SecondCheckDate, "beforeChange");
			self.SecondCheckDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SecondCheckDate);
			
			//员工Id
			self.UserId = ko.observable(entity.UserId);
			self.UserId.subscribe(function (oldValue) {
				//todo
			}, self.UserId, "beforeChange");
			self.UserId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UserId);
			
			//员工
			self.UserName = ko.observable(entity.UserName);
			self.UserName.subscribe(function (oldValue) {
				//todo
			}, self.UserName, "beforeChange");
			self.UserName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UserName);
			
			//部门编码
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
			
			//考勤年份
			self.ARDateYear = ko.observable(entity.ARDateYear);
			self.ARDateYear.subscribe(function (oldValue) {
				//todo
			}, self.ARDateYear, "beforeChange");
			self.ARDateYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDateYear);
			
			//考勤月份
			self.ARDateMonth = ko.observable(entity.ARDateMonth);
			self.ARDateMonth.subscribe(function (oldValue) {
				//todo
			}, self.ARDateMonth, "beforeChange");
			self.ARDateMonth.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDateMonth);
			
			//考勤年月
			self.ARDate = ko.observable(entity.ARDate);
			self.ARDate.subscribe(function (oldValue) {
				//todo
			}, self.ARDate, "beforeChange");
			self.ARDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDate);
			
			//请假
			self.Leave = ko.observable(entity.Leave);
			self.Leave.subscribe(function (oldValue) {
				//todo
			}, self.Leave, "beforeChange");
			self.Leave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Leave);
			
			//病假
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
			
			//事假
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
			
			//带薪假
			self.SalaryLeave = ko.observable(entity.SalaryLeave);
			self.SalaryLeave.subscribe(function (oldValue) {
				//todo
			}, self.SalaryLeave, "beforeChange");
			self.SalaryLeave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SalaryLeave);
			
			//旷工
			self.Absence = ko.observable(entity.Absence);
			self.Absence.subscribe(function (oldValue) {
				//todo
			}, self.Absence, "beforeChange");
			self.Absence.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Absence);
			
			//迟到
			self.Late = ko.observable(entity.Late);
			self.Late.subscribe(function (oldValue) {
				//todo
			}, self.Late, "beforeChange");
			self.Late.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Late);
			
			//早退
			self.Early = ko.observable(entity.Early);
			self.Early.subscribe(function (oldValue) {
				//todo
			}, self.Early, "beforeChange");
			self.Early.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Early);
			
			//国内出差天数
			self.DomesticGooutDays = ko.observable(entity.DomesticGooutDays);
			self.DomesticGooutDays.subscribe(function (oldValue) {
				//todo
			}, self.DomesticGooutDays, "beforeChange");
			self.DomesticGooutDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DomesticGooutDays);
			
			//国外出差天数
			self.AbroadGooutDays = ko.observable(entity.AbroadGooutDays);
			self.AbroadGooutDays.subscribe(function (oldValue) {
				//todo
			}, self.AbroadGooutDays, "beforeChange");
			self.AbroadGooutDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AbroadGooutDays);
			
			//出差天数
			self.GooutDays = ko.observable(entity.GooutDays);
			self.GooutDays.subscribe(function (oldValue) {
				//todo
			}, self.GooutDays, "beforeChange");
			self.GooutDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GooutDays);
			
			//应出勤天数
			self.StandardAttendanceCount = ko.observable(entity.StandardAttendanceCount);
			self.StandardAttendanceCount.subscribe(function (oldValue) {
				//todo
			}, self.StandardAttendanceCount, "beforeChange");
			self.StandardAttendanceCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.StandardAttendanceCount);
			
			//实际勤天数
			self.ActualAttendanceCount = ko.observable(entity.ActualAttendanceCount);
			self.ActualAttendanceCount.subscribe(function (oldValue) {
				//todo
			}, self.ActualAttendanceCount, "beforeChange");
			self.ActualAttendanceCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActualAttendanceCount);
			
			//正常班延时(小时)
			self.GExtraWorkHours = ko.observable(entity.GExtraWorkHours);
			self.GExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.GExtraWorkHours, "beforeChange");
			self.GExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GExtraWorkHours);
			
			//正常班延时(费用-元)
			self.GExtraWorkMeal = ko.observable(entity.GExtraWorkMeal);
			self.GExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.GExtraWorkMeal, "beforeChange");
			self.GExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GExtraWorkMeal);
			
			//周末加班(小时)
			self.RExtraWorkHours = ko.observable(entity.RExtraWorkHours);
			self.RExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.RExtraWorkHours, "beforeChange");
			self.RExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RExtraWorkHours);
			
			//周末加班(费用-元)
			self.RExtraWorkMeal = ko.observable(entity.RExtraWorkMeal);
			self.RExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.RExtraWorkMeal, "beforeChange");
			self.RExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RExtraWorkMeal);
			
			//节假日加班(小时)
			self.HExtraWorkHours = ko.observable(entity.HExtraWorkHours);
			self.HExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.HExtraWorkHours, "beforeChange");
			self.HExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.HExtraWorkHours);
			
			//节假日加班(费用-元)
			self.HExtraWorkMeal = ko.observable(entity.HExtraWorkMeal);
			self.HExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.HExtraWorkMeal, "beforeChange");
			self.HExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.HExtraWorkMeal);
			
			//加班费用合计
			self.ExtraWorkTotalMeal = ko.observable(entity.ExtraWorkTotalMeal);
			self.ExtraWorkTotalMeal.subscribe(function (oldValue) {
				//todo
			}, self.ExtraWorkTotalMeal, "beforeChange");
			self.ExtraWorkTotalMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExtraWorkTotalMeal);
					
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
		
		//考勤表-明细
		myModel.AttendanceRecordDetailLine = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
			//单据编号
			self.DocEntry = ko.observable(entity.DocEntry);
			self.DocEntry.subscribe(function (oldValue) {
				//todo
			}, self.DocEntry, "beforeChange");
			self.DocEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocEntry);
			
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
			
			//取消
			self.Canceled = ko.observable(entity.Canceled);
			self.Canceled.subscribe(function (oldValue) {
				//todo
			}, self.Canceled, "beforeChange");
			self.Canceled.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//关闭
			self.Closed = ko.observable(entity.Closed);
			self.Closed.subscribe(function (oldValue) {
				//todo
			}, self.Closed, "beforeChange");
			self.Closed.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Closed);
			
			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineStatus);
			
			//员工Id
			self.UserId = ko.observable(entity.UserId);
			self.UserId.subscribe(function (oldValue) {
				//todo
			}, self.UserId, "beforeChange");
			self.UserId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UserId);
			
			//员工
			self.UserName = ko.observable(entity.UserName);
			self.UserName.subscribe(function (oldValue) {
				//todo
			}, self.UserName, "beforeChange");
			self.UserName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UserName);
			
			//部门编码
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
			
			//考勤日期
			self.ARDate = ko.observable(entity.ARDate);
			self.ARDate.subscribe(function (oldValue) {
				//todo
			}, self.ARDate, "beforeChange");
			self.ARDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDate);
			
			//请假
			self.Leave = ko.observable(entity.Leave);
			self.Leave.subscribe(function (oldValue) {
				//todo
			}, self.Leave, "beforeChange");
			self.Leave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Leave);
			
			//病假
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
			
			//事假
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
			
			//旷工
			self.Absence = ko.observable(entity.Absence);
			self.Absence.subscribe(function (oldValue) {
				//todo
			}, self.Absence, "beforeChange");
			self.Absence.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Absence);
			
			//迟到
			self.Late = ko.observable(entity.Late);
			self.Late.subscribe(function (oldValue) {
				//todo
			}, self.Late, "beforeChange");
			self.Late.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Late);
			
			//早退
			self.Early = ko.observable(entity.Early);
			self.Early.subscribe(function (oldValue) {
				//todo
			}, self.Early, "beforeChange");
			self.Early.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Early);
			
			//应出勤天数
			self.StandardAttendanceCount = ko.observable(entity.StandardAttendanceCount);
			self.StandardAttendanceCount.subscribe(function (oldValue) {
				//todo
			}, self.StandardAttendanceCount, "beforeChange");
			self.StandardAttendanceCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.StandardAttendanceCount);
			
			//实际勤天数
			self.ActualAttendanceCount = ko.observable(entity.ActualAttendanceCount);
			self.ActualAttendanceCount.subscribe(function (oldValue) {
				//todo
			}, self.ActualAttendanceCount, "beforeChange");
			self.ActualAttendanceCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActualAttendanceCount);
			
			//正常班延时(小时)
			self.GExtraWorkHours = ko.observable(entity.GExtraWorkHours);
			self.GExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.GExtraWorkHours, "beforeChange");
			self.GExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GExtraWorkHours);
			
			//正常班延时(费用-元)
			self.GExtraWorkMeal = ko.observable(entity.GExtraWorkMeal);
			self.GExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.GExtraWorkMeal, "beforeChange");
			self.GExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GExtraWorkMeal);
			
			//周末加班(小时)
			self.RExtraWorkHours = ko.observable(entity.RExtraWorkHours);
			self.RExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.RExtraWorkHours, "beforeChange");
			self.RExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RExtraWorkHours);
			
			//周末加班(费用-元)
			self.RExtraWorkMeal = ko.observable(entity.RExtraWorkMeal);
			self.RExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.RExtraWorkMeal, "beforeChange");
			self.RExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RExtraWorkMeal);
			
			//节假日加班(小时)
			self.HExtraWorkHours = ko.observable(entity.HExtraWorkHours);
			self.HExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.HExtraWorkHours, "beforeChange");
			self.HExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.HExtraWorkHours);
			
			//节假日加班(费用-元)
			self.HExtraWorkMeal = ko.observable(entity.HExtraWorkMeal);
			self.HExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.HExtraWorkMeal, "beforeChange");
			self.HExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.HExtraWorkMeal);
			
			//加班费用合计
			self.ExtraWorkTotalMeal = ko.observable(entity.ExtraWorkTotalMeal);
			self.ExtraWorkTotalMeal.subscribe(function (oldValue) {
				//todo
			}, self.ExtraWorkTotalMeal, "beforeChange");
			self.ExtraWorkTotalMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExtraWorkTotalMeal);
					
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
		

		//考勤表
		myModel.AttendanceRecord = function (entity) {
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

			
			//单据编号
			self.DocEntry = ko.observable(entity.DocEntry);
			self.DocEntry.subscribe(function (oldValue) {
				//todo
			}, self.DocEntry, "beforeChange");
			self.DocEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocEntry);
			
			//单据编码
			self.DocNum = ko.observable(entity.DocNum);
			self.DocNum.subscribe(function (oldValue) {
				//todo
			}, self.DocNum, "beforeChange");
			self.DocNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocNum);
			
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
			
			//取消
			self.Canceled = ko.observable(entity.Canceled);
			self.Canceled.subscribe(function (oldValue) {
				//todo
			}, self.Canceled, "beforeChange");
			self.Canceled.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//关闭
			self.Closed = ko.observable(entity.Closed);
			self.Closed.subscribe(function (oldValue) {
				//todo
			}, self.Closed, "beforeChange");
			self.Closed.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Closed);
			
			//单据状态
			self.DocStatus = ko.observable(entity.DocStatus);
			self.DocStatus.subscribe(function (oldValue) {
				//todo
			}, self.DocStatus, "beforeChange");
			self.DocStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocStatus);
			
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
			
			//员工Id
			self.UserId = ko.observable(entity.UserId);
			self.UserId.subscribe(function (oldValue) {
				//todo
			}, self.UserId, "beforeChange");
			self.UserId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UserId);
			
			//员工
			self.UserName = ko.observable(entity.UserName);
			self.UserName.subscribe(function (oldValue) {
				//todo
			}, self.UserName, "beforeChange");
			self.UserName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UserName);
			
			//工号
			self.EmployeeId = ko.observable(entity.EmployeeId);
			self.EmployeeId.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeId, "beforeChange");
			self.EmployeeId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployeeId);

			//工号
			self.EmployeeName = ko.observable(entity.EmployeeName);
			self.EmployeeName.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeName, "beforeChange");
			self.EmployeeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployeeName);

			//记账公司编号
			self.InvCompanyId = ko.observable(entity.InvCompanyId);
			self.InvCompanyId.subscribe(function (oldValue) {
				//todo
			}, self.InvCompanyId, "beforeChange");
			self.InvCompanyId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvCompanyId);
			
			//记账公司
			self.InvCompanyName = ko.observable(entity.InvCompanyName);
			self.InvCompanyName.subscribe(function (oldValue) {
				//todo
			}, self.InvCompanyName, "beforeChange");
			self.InvCompanyName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvCompanyName);
			
			//部门编码
			self.InvOrganizationCode = ko.observable(entity.InvOrganizationCode);
			self.InvOrganizationCode.subscribe(function (oldValue) {
				//todo
			}, self.InvOrganizationCode, "beforeChange");
			self.InvOrganizationCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationCode);
			
			//部门名称
			self.InvOrganizationName = ko.observable(entity.InvOrganizationName);
			self.InvOrganizationName.subscribe(function (oldValue) {
				//todo
			}, self.InvOrganizationName, "beforeChange");
			self.InvOrganizationName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationName);
			
			//考勤月份
			self.ARDate = ko.observable(entity.ARDate);
			self.ARDate.subscribe(function (oldValue) {
				//todo
			}, self.ARDate, "beforeChange");
			self.ARDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDate);
			
			//是否发送用户
			self.IsSendToUser = ko.observable(entity.IsSendToUser);
			self.IsSendToUser.subscribe(function (oldValue) {
				//todo
			}, self.IsSendToUser, "beforeChange");
			self.IsSendToUser.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsSendToUser);
			
			//是否存档
			self.IsKeepOnFiles = ko.observable(entity.IsKeepOnFiles);
			self.IsKeepOnFiles.subscribe(function (oldValue) {
				//todo
			}, self.IsKeepOnFiles, "beforeChange");
			self.IsKeepOnFiles.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsKeepOnFiles);
			
			//发送次数
			self.SendCount = ko.observable(entity.SendCount);
			self.SendCount.subscribe(function (oldValue) {
				//todo
			}, self.SendCount, "beforeChange");
			self.SendCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SendCount);
			
			//用户是否确认
			self.IsConfirm = ko.observable(entity.IsConfirm);
			self.IsConfirm.subscribe(function (oldValue) {
				//todo
			}, self.IsConfirm, "beforeChange");
			self.IsConfirm.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsConfirm);
			
			//用户确认状态
			self.ApproveStatus = ko.observable(entity.ApproveStatus);
			self.ApproveStatus.subscribe(function (oldValue) {
				//todo
			}, self.ApproveStatus, "beforeChange");
			self.ApproveStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproveStatus);
			
			//考勤年份
			self.ARDateYear = ko.observable(entity.ARDateYear);
			self.ARDateYear.subscribe(function (oldValue) {
				//todo
			}, self.ARDateYear, "beforeChange");
			self.ARDateYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDateYear);
			
			//考勤月份
			self.ARDateMonth = ko.observable(entity.ARDateMonth);
			self.ARDateMonth.subscribe(function (oldValue) {
				//todo
			}, self.ARDateMonth, "beforeChange");
			self.ARDateMonth.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ARDateMonth);
			
			//请假
			self.Leave = ko.observable(entity.Leave);
			self.Leave.subscribe(function (oldValue) {
				//todo
			}, self.Leave, "beforeChange");
			self.Leave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Leave);
			
			//病假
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
			
			//事假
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
			
			//带薪假
			self.SalaryLeave = ko.observable(entity.SalaryLeave);
			self.SalaryLeave.subscribe(function (oldValue) {
				//todo
			}, self.SalaryLeave, "beforeChange");
			self.SalaryLeave.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SalaryLeave);
			
			//旷工
			self.Absence = ko.observable(entity.Absence);
			self.Absence.subscribe(function (oldValue) {
				//todo
			}, self.Absence, "beforeChange");
			self.Absence.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Absence);
			
			//迟到
			self.Late = ko.observable(entity.Late);
			self.Late.subscribe(function (oldValue) {
				//todo
			}, self.Late, "beforeChange");
			self.Late.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Late);
			
			//早退
			self.Early = ko.observable(entity.Early);
			self.Early.subscribe(function (oldValue) {
				//todo
			}, self.Early, "beforeChange");
			self.Early.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Early);
			
			//国内出差天数
			self.DomesticGooutDays = ko.observable(entity.DomesticGooutDays);
			self.DomesticGooutDays.subscribe(function (oldValue) {
				//todo
			}, self.DomesticGooutDays, "beforeChange");
			self.DomesticGooutDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DomesticGooutDays);
			
			//国外出差天数
			self.AbroadGooutDays = ko.observable(entity.AbroadGooutDays);
			self.AbroadGooutDays.subscribe(function (oldValue) {
				//todo
			}, self.AbroadGooutDays, "beforeChange");
			self.AbroadGooutDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AbroadGooutDays);
			
			//出差天数
			self.GooutDays = ko.observable(entity.GooutDays);
			self.GooutDays.subscribe(function (oldValue) {
				//todo
			}, self.GooutDays, "beforeChange");
			self.GooutDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GooutDays);
			
			//应出勤天数
			self.StandardAttendanceCount = ko.observable(entity.StandardAttendanceCount);
			self.StandardAttendanceCount.subscribe(function (oldValue) {
				//todo
			}, self.StandardAttendanceCount, "beforeChange");
			self.StandardAttendanceCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.StandardAttendanceCount);
			
			//实际勤天数
			self.ActualAttendanceCount = ko.observable(entity.ActualAttendanceCount);
			self.ActualAttendanceCount.subscribe(function (oldValue) {
				//todo
			}, self.ActualAttendanceCount, "beforeChange");
			self.ActualAttendanceCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActualAttendanceCount);
			
			//正常班延时(小时)
			self.GExtraWorkHours = ko.observable(entity.GExtraWorkHours);
			self.GExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.GExtraWorkHours, "beforeChange");
			self.GExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GExtraWorkHours);
			
			//正常班延时餐补(次数)
			self.GExtraWorkMeal = ko.observable(entity.GExtraWorkMeal);
			self.GExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.GExtraWorkMeal, "beforeChange");
			self.GExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.GExtraWorkMeal);
			
			//周末加班(小时)
			self.RExtraWorkHours = ko.observable(entity.RExtraWorkHours);
			self.RExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.RExtraWorkHours, "beforeChange");
			self.RExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RExtraWorkHours);
			
			//周末加班餐补(次数)
			self.RExtraWorkMeal = ko.observable(entity.RExtraWorkMeal);
			self.RExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.RExtraWorkMeal, "beforeChange");
			self.RExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RExtraWorkMeal);
			
			//节假日加班(小时)
			self.HExtraWorkHours = ko.observable(entity.HExtraWorkHours);
			self.HExtraWorkHours.subscribe(function (oldValue) {
				//todo
			}, self.HExtraWorkHours, "beforeChange");
			self.HExtraWorkHours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.HExtraWorkHours);
			
			//节假日加班餐补(次数)
			self.HExtraWorkMeal = ko.observable(entity.HExtraWorkMeal);
			self.HExtraWorkMeal.subscribe(function (oldValue) {
				//todo
			}, self.HExtraWorkMeal, "beforeChange");
			self.HExtraWorkMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.HExtraWorkMeal);
			
			//餐补（次数）
			self.Meals = ko.observable(entity.Meals);
			self.Meals.subscribe(function (oldValue) {
				//todo
			}, self.Meals, "beforeChange");
			self.Meals.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Meals);
			
			//数据来源
			self.DataSourceFrom = ko.observable(entity.DataSourceFrom);
			self.DataSourceFrom.subscribe(function (oldValue) {
				//todo
			}, self.DataSourceFrom, "beforeChange");
			self.DataSourceFrom.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DataSourceFrom);
			
			//加班费用合计
			self.ExtraWorkTotalMeal = ko.observable(entity.ExtraWorkTotalMeal);
			self.ExtraWorkTotalMeal.subscribe(function (oldValue) {
				//todo
			}, self.ExtraWorkTotalMeal, "beforeChange");
			self.ExtraWorkTotalMeal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExtraWorkTotalMeal);
			
			//选择查询类型[1:汇总,2:明细]
			self.SelectType = ko.observable(entity.SelectType);
			self.SelectType.subscribe(function (oldValue) {
				//todo
			}, self.SelectType, "beforeChange");
			self.SelectType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SelectType);
			
			//选择代码
			self.SelectOrgCode = ko.observable(entity.SelectOrgCode);
			self.SelectOrgCode.subscribe(function (oldValue) {
				//todo
			}, self.SelectOrgCode, "beforeChange");
			self.SelectOrgCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SelectOrgCode);
			
			//选择名称
			self.SelectOrgName = ko.observable(entity.SelectOrgName);
			self.SelectOrgName.subscribe(function (oldValue) {
				//todo
			}, self.SelectOrgName, "beforeChange");
			self.SelectOrgName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SelectOrgName);
			
			//选择类型[公司、部门、人员]
			self.SelectOrgType = ko.observable(entity.SelectOrgType);
			self.SelectOrgType.subscribe(function (oldValue) {
				//todo
			}, self.SelectOrgType, "beforeChange");
			self.SelectOrgType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SelectOrgType);
			
			//选择日期
			self.SelectDate = ko.observable(entity.SelectDate);
			self.SelectDate.subscribe(function (oldValue) {
				//todo
			}, self.SelectDate, "beforeChange");
			self.SelectDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SelectDate);
			
			//考勤参数1
			self.ref1 = ko.observable(entity.ref1);
			self.ref1.subscribe(function (oldValue) {
				//todo
			}, self.ref1, "beforeChange");
			self.ref1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref1);
			
			//考勤参数2
			self.ref2 = ko.observable(entity.ref2);
			self.ref2.subscribe(function (oldValue) {
				//todo
			}, self.ref2, "beforeChange");
			self.ref2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref2);
			
			//考勤参数3
			self.ref3 = ko.observable(entity.ref3);
			self.ref3.subscribe(function (oldValue) {
				//todo
			}, self.ref3, "beforeChange");
			self.ref3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref3);
			
			//考勤参数4
			self.ref4 = ko.observable(entity.ref4);
			self.ref4.subscribe(function (oldValue) {
				//todo
			}, self.ref4, "beforeChange");
			self.ref4.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref4);
			
			//考勤参数5
			self.ref5 = ko.observable(entity.ref5);
			self.ref5.subscribe(function (oldValue) {
				//todo
			}, self.ref5, "beforeChange");
			self.ref5.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref5);
			
			//考勤参数6
			self.ref6 = ko.observable(entity.ref6);
			self.ref6.subscribe(function (oldValue) {
				//todo
			}, self.ref6, "beforeChange");
			self.ref6.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref6);
			
			//考勤参数7
			self.ref7 = ko.observable(entity.ref7);
			self.ref7.subscribe(function (oldValue) {
				//todo
			}, self.ref7, "beforeChange");
			self.ref7.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref7);
			
			//考勤参数8
			self.ref8 = ko.observable(entity.ref8);
			self.ref8.subscribe(function (oldValue) {
				//todo
			}, self.ref8, "beforeChange");
			self.ref8.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref8);
			
			//考勤参数9
			self.ref9 = ko.observable(entity.ref9);
			self.ref9.subscribe(function (oldValue) {
				//todo
			}, self.ref9, "beforeChange");
			self.ref9.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref9);
			
			//考勤参数10
			self.ref10 = ko.observable(entity.ref10);
			self.ref10.subscribe(function (oldValue) {
				//todo
			}, self.ref10, "beforeChange");
			self.ref10.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref10);
			
			//考勤参数11
			self.ref11 = ko.observable(entity.ref11);
			self.ref11.subscribe(function (oldValue) {
				//todo
			}, self.ref11, "beforeChange");
			self.ref11.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref11);
			
			//考勤参数12
			self.ref12 = ko.observable(entity.ref12);
			self.ref12.subscribe(function (oldValue) {
				//todo
			}, self.ref12, "beforeChange");
			self.ref12.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref12);
			
			//考勤参数13
			self.ref13 = ko.observable(entity.ref13);
			self.ref13.subscribe(function (oldValue) {
				//todo
			}, self.ref13, "beforeChange");
			self.ref13.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref13);
			
			//考勤参数14
			self.ref14 = ko.observable(entity.ref14);
			self.ref14.subscribe(function (oldValue) {
				//todo
			}, self.ref14, "beforeChange");
			self.ref14.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref14);
			
			//考勤参数15
			self.ref15 = ko.observable(entity.ref15);
			self.ref15.subscribe(function (oldValue) {
				//todo
			}, self.ref15, "beforeChange");
			self.ref15.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref15);
			
			//考勤参数16
			self.ref16 = ko.observable(entity.ref16);
			self.ref16.subscribe(function (oldValue) {
				//todo
			}, self.ref16, "beforeChange");
			self.ref16.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref16);
			
			//考勤参数17
			self.ref17 = ko.observable(entity.ref17);
			self.ref17.subscribe(function (oldValue) {
				//todo
			}, self.ref17, "beforeChange");
			self.ref17.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref17);
			
			//考勤参数18
			self.ref18 = ko.observable(entity.ref18);
			self.ref18.subscribe(function (oldValue) {
				//todo
			}, self.ref18, "beforeChange");
			self.ref18.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref18);
			
			//考勤参数19
			self.ref19 = ko.observable(entity.ref19);
			self.ref19.subscribe(function (oldValue) {
				//todo
			}, self.ref19, "beforeChange");
			self.ref19.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref19);
			
			//考勤参数20
			self.ref20 = ko.observable(entity.ref20);
			self.ref20.subscribe(function (oldValue) {
				//todo
			}, self.ref20, "beforeChange");
			self.ref20.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref20);
			
			//考勤参数21
			self.ref21 = ko.observable(entity.ref21);
			self.ref21.subscribe(function (oldValue) {
				//todo
			}, self.ref21, "beforeChange");
			self.ref21.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref21);
			
			//考勤参数22
			self.ref22 = ko.observable(entity.ref22);
			self.ref22.subscribe(function (oldValue) {
				//todo
			}, self.ref22, "beforeChange");
			self.ref22.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref22);
			
			//考勤参数23
			self.ref23 = ko.observable(entity.ref23);
			self.ref23.subscribe(function (oldValue) {
				//todo
			}, self.ref23, "beforeChange");
			self.ref23.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref23);
			
			//考勤参数24
			self.ref24 = ko.observable(entity.ref24);
			self.ref24.subscribe(function (oldValue) {
				//todo
			}, self.ref24, "beforeChange");
			self.ref24.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref24);
			
			//考勤参数25
			self.ref25 = ko.observable(entity.ref25);
			self.ref25.subscribe(function (oldValue) {
				//todo
			}, self.ref25, "beforeChange");
			self.ref25.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref25);
			
			//考勤参数26
			self.ref26 = ko.observable(entity.ref26);
			self.ref26.subscribe(function (oldValue) {
				//todo
			}, self.ref26, "beforeChange");
			self.ref26.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref26);
			
			//考勤参数27
			self.ref27 = ko.observable(entity.ref27);
			self.ref27.subscribe(function (oldValue) {
				//todo
			}, self.ref27, "beforeChange");
			self.ref27.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref27);
			
			//考勤参数28
			self.ref28 = ko.observable(entity.ref28);
			self.ref28.subscribe(function (oldValue) {
				//todo
			}, self.ref28, "beforeChange");
			self.ref28.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref28);
			
			//考勤参数29
			self.ref29 = ko.observable(entity.ref29);
			self.ref29.subscribe(function (oldValue) {
				//todo
			}, self.ref29, "beforeChange");
			self.ref29.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref29);
			
			//考勤参数30
			self.ref30 = ko.observable(entity.ref30);
			self.ref30.subscribe(function (oldValue) {
				//todo
			}, self.ref30, "beforeChange");
			self.ref30.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref30);
					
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
			
			//考勤表-汇总 - 集合
			self.AttendanceRecordTotalLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.AttendanceRecordTotalLines, myModel.AttendanceRecordTotalLine));
			self.AttendanceRecordTotalLines.subscribe(function (oldValue) {
				//todo
			}, self.AttendanceRecordTotalLines, "beforeChange");
			self.AttendanceRecordTotalLines.subscribe(function (newValue) {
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
			}, self.AttendanceRecordTotalLines);
			
			//考勤表-明细 - 集合
			self.AttendanceRecordDetailLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.AttendanceRecordDetailLines, myModel.AttendanceRecordDetailLine));
			self.AttendanceRecordDetailLines.subscribe(function (oldValue) {
				//todo
			}, self.AttendanceRecordDetailLines, "beforeChange");
			self.AttendanceRecordDetailLines.subscribe(function (newValue) {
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
			}, self.AttendanceRecordDetailLines);
			
			/***************************************************************************/
		};

    }
    return entityModel;
});
