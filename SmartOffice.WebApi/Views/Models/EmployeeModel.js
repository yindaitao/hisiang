/**************************************************************
    MagicBox自动生成
    "Employee" - 员工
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
		
		//教育经历
		myModel.EmployeeEduLine = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);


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
			
			//专业
			self.StudyWay = ko.observable(entity.StudyWay);
			self.StudyWay.subscribe(function (oldValue) {
				//todo
			}, self.StudyWay, "beforeChange");
			self.StudyWay.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.StudyWay);
			
			//毕业院校
			self.College = ko.observable(entity.College);
			self.College.subscribe(function (oldValue) {
				//todo
			}, self.College, "beforeChange");
			self.College.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.College);
			
			//学历
			self.Academic = ko.observable(entity.Academic);
			self.Academic.subscribe(function (oldValue) {
				//todo
			}, self.Academic, "beforeChange");
			self.Academic.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Academic);
			
			//学历号码
			self.AcademicId = ko.observable(entity.AcademicId);
			self.AcademicId.subscribe(function (oldValue) {
				//todo
			}, self.AcademicId, "beforeChange");
			self.AcademicId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcademicId);
			
			//证书
			self.Certificate = ko.observable(entity.Certificate);
			self.Certificate.subscribe(function (oldValue) {
				//todo
			}, self.Certificate, "beforeChange");
			self.Certificate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Certificate);
			
			//证书附件
			self.CertificateAttachment = ko.observable(entity.CertificateAttachment);
			self.CertificateAttachment.subscribe(function (oldValue) {
				//todo
			}, self.CertificateAttachment, "beforeChange");
			self.CertificateAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CertificateAttachment);
			
			//学历类型
			self.AcademicType = ko.observable(entity.AcademicType);
			self.AcademicType.subscribe(function (oldValue) {
				//todo
			}, self.AcademicType, "beforeChange");
			self.AcademicType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcademicType);
			
			//入学时间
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
			
			//毕业时间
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
		
		//工作经历
		myModel.EmployeeWorkingLine = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);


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
			
			//公司名称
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
			
			//入职时间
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
			
			//离职时间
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
			
			//职位名称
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
			
			//离职原因
			self.TermReason = ko.observable(entity.TermReason);
			self.TermReason.subscribe(function (oldValue) {
				//todo
			}, self.TermReason, "beforeChange");
			self.TermReason.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TermReason);
					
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
		
		//薪资情况
		myModel.EmployeeSalary = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);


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
			
			//薪资项目
			self.SBICode = ko.observable(entity.SBICode);
			self.SBICode.subscribe(function (oldValue) {
				//todo
			}, self.SBICode, "beforeChange");
			self.SBICode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SBICode);
			
			//薪资项目
			self.SBIName = ko.observable(entity.SBIName);
			self.SBIName.subscribe(function (oldValue) {
				//todo
			}, self.SBIName, "beforeChange");
			self.SBIName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SBIName);
			
			//金额
			self.Amount = ko.observable(entity.Amount);
			self.Amount.subscribe(function (oldValue) {
				//todo
			}, self.Amount, "beforeChange");
			self.Amount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Amount);
					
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
		
		//薪资变动日志
		myModel.EmployeeSalaryChangeLog = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);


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
			
			//变动日期
			self.ChangeDate = ko.observable(entity.ChangeDate);
			self.ChangeDate.subscribe(function (oldValue) {
				//todo
			}, self.ChangeDate, "beforeChange");
			self.ChangeDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ChangeDate);
			
			//薪资项目
			self.SBICode = ko.observable(entity.SBICode);
			self.SBICode.subscribe(function (oldValue) {
				//todo
			}, self.SBICode, "beforeChange");
			self.SBICode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SBICode);
			
			//薪资项目
			self.SBIName = ko.observable(entity.SBIName);
			self.SBIName.subscribe(function (oldValue) {
				//todo
			}, self.SBIName, "beforeChange");
			self.SBIName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SBIName);
			
			//金额
			self.OldAmount = ko.observable(entity.OldAmount);
			self.OldAmount.subscribe(function (oldValue) {
				//todo
			}, self.OldAmount, "beforeChange");
			self.OldAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OldAmount);
			
			//金额
			self.Amount = ko.observable(entity.Amount);
			self.Amount.subscribe(function (oldValue) {
				//todo
			}, self.Amount, "beforeChange");
			self.Amount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Amount);
			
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
		

		//员工主数据
		myModel.Employee = function (entity) {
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
			
			//用户编码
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
			
			//用户编码名称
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

			//登录账户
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
			
			//姓名
			self.EmployeeName = ko.observable(entity.EmployeeName);
			self.EmployeeName.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeName, "beforeChange");
			self.EmployeeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployeeName);
			
			//英文名
			self.ForeignName = ko.observable(entity.ForeignName);
			self.ForeignName.subscribe(function (oldValue) {
				//todo
			}, self.ForeignName, "beforeChange");
			self.ForeignName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ForeignName);
			
			//钉钉UserID
			self.DingDingId = ko.observable(entity.DingDingId);
			self.DingDingId.subscribe(function (oldValue) {
				//todo
			}, self.DingDingId, "beforeChange");
			self.DingDingId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DingDingId);
			
			//移动电话1
			self.Mobile1 = ko.observable(entity.Mobile1);
			self.Mobile1.subscribe(function (oldValue) {
				//todo
			}, self.Mobile1, "beforeChange");
			self.Mobile1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Mobile1);
			
			//移动电话2
			self.Mobile2 = ko.observable(entity.Mobile2);
			self.Mobile2.subscribe(function (oldValue) {
				//todo
			}, self.Mobile2, "beforeChange");
			self.Mobile2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Mobile2);
			
			//微信1
			self.WeChat1 = ko.observable(entity.WeChat1);
			self.WeChat1.subscribe(function (oldValue) {
				//todo
			}, self.WeChat1, "beforeChange");
			self.WeChat1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.WeChat1);
			
			//微信2
			self.WeChat2 = ko.observable(entity.WeChat2);
			self.WeChat2.subscribe(function (oldValue) {
				//todo
			}, self.WeChat2, "beforeChange");
			self.WeChat2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.WeChat2);
			
			//QQ1
			self.QQ1 = ko.observable(entity.QQ1);
			self.QQ1.subscribe(function (oldValue) {
				//todo
			}, self.QQ1, "beforeChange");
			self.QQ1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.QQ1);
			
			//QQ2
			self.QQ2 = ko.observable(entity.QQ2);
			self.QQ2.subscribe(function (oldValue) {
				//todo
			}, self.QQ2, "beforeChange");
			self.QQ2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.QQ2);
			
			//个人邮箱
			self.Email = ko.observable(entity.Email);
			self.Email.subscribe(function (oldValue) {
				//todo
			}, self.Email, "beforeChange");
			self.Email.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Email);
			
			//国籍
			self.Country = ko.observable(entity.Country);
			self.Country.subscribe(function (oldValue) {
				//todo
			}, self.Country, "beforeChange");
			self.Country.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Country);
			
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
			
			//证件类型
			self.CardType = ko.observable(entity.CardType);
			self.CardType.subscribe(function (oldValue) {
				//todo
			}, self.CardType, "beforeChange");
			self.CardType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CardType);
			
			//证件号码
			self.IdentityId = ko.observable(entity.IdentityId);
			self.IdentityId.subscribe(function (oldValue) {
				//todo
			}, self.IdentityId, "beforeChange");
			self.IdentityId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IdentityId);
			
			//证件有效期
			self.CardValidDate = ko.observable(entity.CardValidDate);
			self.CardValidDate.subscribe(function (oldValue) {
				//todo
			}, self.CardValidDate, "beforeChange");
			self.CardValidDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CardValidDate);
			
			//证件附件
			self.CardAttachment = ko.observable(entity.CardAttachment);
			self.CardAttachment.subscribe(function (oldValue) {
				//todo
			}, self.CardAttachment, "beforeChange");
			self.CardAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CardAttachment);
			
			//户口性质
			self.RegistStatus = ko.observable(entity.RegistStatus);
			self.RegistStatus.subscribe(function (oldValue) {
				//todo
			}, self.RegistStatus, "beforeChange");
			self.RegistStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RegistStatus);
			
			//户口所在地
			self.RegisterAddress = ko.observable(entity.RegisterAddress);
			self.RegisterAddress.subscribe(function (oldValue) {
				//todo
			}, self.RegisterAddress, "beforeChange");
			self.RegisterAddress.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RegisterAddress);
			
			//住址
			self.Address = ko.observable(entity.Address);
			self.Address.subscribe(function (oldValue) {
				//todo
			}, self.Address, "beforeChange");
			self.Address.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Address);
			
			//出生地
			self.NativePlace = ko.observable(entity.NativePlace);
			self.NativePlace.subscribe(function (oldValue) {
				//todo
			}, self.NativePlace, "beforeChange");
			self.NativePlace.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.NativePlace);
			
			//生育状况
			self.ProCreativeStatus = ko.observable(entity.ProCreativeStatus);
			self.ProCreativeStatus.subscribe(function (oldValue) {
				//todo
			}, self.ProCreativeStatus, "beforeChange");
			self.ProCreativeStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ProCreativeStatus);
			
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
			
			//年龄
			self.Age = ko.observable(entity.Age);
			self.Age.subscribe(function (oldValue) {
				//todo
			}, self.Age, "beforeChange");
			self.Age.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Age);
			
			//血型
			self.BloodType = ko.observable(entity.BloodType);
			self.BloodType.subscribe(function (oldValue) {
				//todo
			}, self.BloodType, "beforeChange");
			self.BloodType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BloodType);
			
			//民族
			self.Nation = ko.observable(entity.Nation);
			self.Nation.subscribe(function (oldValue) {
				//todo
			}, self.Nation, "beforeChange");
			self.Nation.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Nation);
			
			//是否私人记账
			self.PrivateRequest = ko.observable(entity.PrivateRequest);
			self.PrivateRequest.subscribe(function (oldValue) {
				//todo
			}, self.PrivateRequest, "beforeChange");
			self.PrivateRequest.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PrivateRequest);
			
			//挂账用户编码
			self.BelongToUserId = ko.observable(entity.BelongToUserId);
			self.BelongToUserId.subscribe(function (oldValue) {
				//todo
			}, self.BelongToUserId, "beforeChange");
			self.BelongToUserId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BelongToUserId);
			
			//用户编码名称
			self.BelongToUserName = ko.observable(entity.BelongToUserName);
			self.BelongToUserName.subscribe(function (oldValue) {
				//todo
			}, self.BelongToUserName, "beforeChange");
			self.BelongToUserName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BelongToUserName);
			
			//婚姻状况
			self.MaritalStatus = ko.observable(entity.MaritalStatus);
			self.MaritalStatus.subscribe(function (oldValue) {
				//todo
			}, self.MaritalStatus, "beforeChange");
			self.MaritalStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MaritalStatus);
			
			//紧急联系人
			self.EmergencyContact = ko.observable(entity.EmergencyContact);
			self.EmergencyContact.subscribe(function (oldValue) {
				//todo
			}, self.EmergencyContact, "beforeChange");
			self.EmergencyContact.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmergencyContact);
			
			//紧急联系人电话
			self.EmergencyPhone = ko.observable(entity.EmergencyPhone);
			self.EmergencyPhone.subscribe(function (oldValue) {
				//todo
			}, self.EmergencyPhone, "beforeChange");
			self.EmergencyPhone.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmergencyPhone);

			//紧急联系人2
			self.EmergencyContact2 = ko.observable(entity.EmergencyContact2);
			self.EmergencyContact.subscribe(function (oldValue) {
				//todo
			}, self.EmergencyContact2, "beforeChange");
			self.EmergencyContact2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmergencyContact2);

			//紧急联系人电话2
			self.EmergencyPhone2 = ko.observable(entity.EmergencyPhone2);
			self.EmergencyPhone.subscribe(function (oldValue) {
				//todo
			}, self.EmergencyPhone2, "beforeChange");
			self.EmergencyPhone2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmergencyPhone2);
			
			//招聘渠道
			self.RecruitChannel = ko.observable(entity.RecruitChannel);
			self.RecruitChannel.subscribe(function (oldValue) {
				//todo
			}, self.RecruitChannel, "beforeChange");
			self.RecruitChannel.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RecruitChannel);
			
			//政治面貌
			self.PoliticalStatus = ko.observable(entity.PoliticalStatus);
			self.PoliticalStatus.subscribe(function (oldValue) {
				//todo
			}, self.PoliticalStatus, "beforeChange");
			self.PoliticalStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PoliticalStatus);
			
			//入党时间
			self.PartyDate = ko.observable(entity.PartyDate);
			self.PartyDate.subscribe(function (oldValue) {
				//todo
			}, self.PartyDate, "beforeChange");
			self.PartyDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PartyDate);
			
			//存档机构
			self.Archive = ko.observable(entity.Archive);
			self.Archive.subscribe(function (oldValue) {
				//todo
			}, self.Archive, "beforeChange");
			self.Archive.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Archive);
			
			//居住证城市
			self.ResidentCity = ko.observable(entity.ResidentCity);
			self.ResidentCity.subscribe(function (oldValue) {
				//todo
			}, self.ResidentCity, "beforeChange");
			self.ResidentCity.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ResidentCity);
			
			//居住证办理日期
			self.ResidentStartDate = ko.observable(entity.ResidentStartDate);
			self.ResidentStartDate.subscribe(function (oldValue) {
				//todo
			}, self.ResidentStartDate, "beforeChange");
			self.ResidentStartDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ResidentStartDate);
			
			//居住证截止日期
			self.ResidentEndDate = ko.observable(entity.ResidentEndDate);
			self.ResidentEndDate.subscribe(function (oldValue) {
				//todo
			}, self.ResidentEndDate, "beforeChange");
			self.ResidentEndDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ResidentEndDate);
			
			//有无违法乱纪行为
			self.Illegality = ko.observable(entity.Illegality);
			self.Illegality.subscribe(function (oldValue) {
				//todo
			}, self.Illegality, "beforeChange");
			self.Illegality.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Illegality);
			
			//有无重大病史
			self.Hisstory = ko.observable(entity.Hisstory);
			self.Hisstory.subscribe(function (oldValue) {
				//todo
			}, self.Hisstory, "beforeChange");
			self.Hisstory.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Hisstory);
			
			//是否残疾烈属孤老
			self.SpecialBody = ko.observable(entity.SpecialBody);
			self.SpecialBody.subscribe(function (oldValue) {
				//todo
			}, self.SpecialBody, "beforeChange");
			self.SpecialBody.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SpecialBody);
			
			//残疾烈属孤老证附件
			self.SpecialBodyAttachment = ko.observable(entity.SpecialBodyAttachment);
			self.SpecialBodyAttachment.subscribe(function (oldValue) {
				//todo
			}, self.SpecialBodyAttachment, "beforeChange");
			self.SpecialBodyAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SpecialBodyAttachment);
			
			//职位申请表
			self.isJobTable = ko.observable(entity.isJobTable);
			self.isJobTable.subscribe(function (oldValue) {
				//todo
			}, self.isJobTable, "beforeChange");
			self.isJobTable.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isJobTable);
			
			//职位申请表附件
			self.JobTitleAttachment = ko.observable(entity.JobTitleAttachment);
			self.JobTitleAttachment.subscribe(function (oldValue) {
				//todo
			}, self.JobTitleAttachment, "beforeChange");
			self.JobTitleAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JobTitleAttachment);
			
			//转正表
			self.isRecruit = ko.observable(entity.isRecruit);
			self.isRecruit.subscribe(function (oldValue) {
				//todo
			}, self.isRecruit, "beforeChange");
			self.isRecruit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isRecruit);
			
			//转正表附件
			self.RecruitAttachment = ko.observable(entity.RecruitAttachment);
			self.RecruitAttachment.subscribe(function (oldValue) {
				//todo
			}, self.RecruitAttachment, "beforeChange");
			self.RecruitAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RecruitAttachment);
			
			//背景调查表
			self.isCheck = ko.observable(entity.isCheck);
			self.isCheck.subscribe(function (oldValue) {
				//todo
			}, self.isCheck, "beforeChange");
			self.isCheck.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isCheck);
			
			//背景调查表附件
			self.CheckAttachment = ko.observable(entity.CheckAttachment);
			self.CheckAttachment.subscribe(function (oldValue) {
				//todo
			}, self.CheckAttachment, "beforeChange");
			self.CheckAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CheckAttachment);
			
			//保密协议
			self.isSecrecy = ko.observable(entity.isSecrecy);
			self.isSecrecy.subscribe(function (oldValue) {
				//todo
			}, self.isSecrecy, "beforeChange");
			self.isSecrecy.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isSecrecy);
			
			//保密协议附件
			self.SecrecyAttachment = ko.observable(entity.SecrecyAttachment);
			self.SecrecyAttachment.subscribe(function (oldValue) {
				//todo
			}, self.SecrecyAttachment, "beforeChange");
			self.SecrecyAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SecrecyAttachment);
			
			//员工资料表
			self.isData = ko.observable(entity.isData);
			self.isData.subscribe(function (oldValue) {
				//todo
			}, self.isData, "beforeChange");
			self.isData.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isData);
			
			//员工资料表附件
			self.DataAttachment = ko.observable(entity.DataAttachment);
			self.DataAttachment.subscribe(function (oldValue) {
				//todo
			}, self.DataAttachment, "beforeChange");
			self.DataAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DataAttachment);
			
			//体检证明
			self.isPhysical = ko.observable(entity.isPhysical);
			self.isPhysical.subscribe(function (oldValue) {
				//todo
			}, self.isPhysical, "beforeChange");
			self.isPhysical.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isPhysical);
			
			//体检证明附件
			self.PhysicalAttachment = ko.observable(entity.PhysicalAttachment);
			self.PhysicalAttachment.subscribe(function (oldValue) {
				//todo
			}, self.PhysicalAttachment, "beforeChange");
			self.PhysicalAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PhysicalAttachment);
			
			//员工状态
			self.EmployeeStatus = ko.observable(entity.EmployeeStatus);
			self.EmployeeStatus.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeStatus, "beforeChange");
			self.EmployeeStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployeeStatus);
			
			//入职日期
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
			
			//离职日期
			self.TermDate = ko.observable(entity.TermDate);
			self.TermDate.subscribe(function (oldValue) {
				//todo
			}, self.TermDate, "beforeChange");
			self.TermDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TermDate);
			
			//离职原因
			self.TermReason = ko.observable(entity.TermReason);
			self.TermReason.subscribe(function (oldValue) {
				//todo
			}, self.TermReason, "beforeChange");
			self.TermReason.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TermReason);
			
			//试用周期
			self.TrialPeriod = ko.observable(entity.TrialPeriod);
			self.TrialPeriod.subscribe(function (oldValue) {
				//todo
			}, self.TrialPeriod, "beforeChange");
			self.TrialPeriod.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TrialPeriod);
			
			//转证日期
			self.OfficalStartDate = ko.observable(entity.OfficalStartDate);
			self.OfficalStartDate.subscribe(function (oldValue) {
				//todo
			}, self.OfficalStartDate, "beforeChange");
			self.OfficalStartDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OfficalStartDate);

			//试用期薪酬
			self.TrialSalary = ko.observable(entity.TrialSalary);
			self.TrialSalary.subscribe(function (oldValue) {
				//todo
			}, self.TrialSalary, "beforeChange");
			self.TrialSalary.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TrialSalary);

			//角色/岗位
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
			
			//岗位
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
			
			//岗位(手填)
			self.WriteJobTitle = ko.observable(entity.WriteJobTitle);
			self.WriteJobTitle.subscribe(function (oldValue) {
				//todo
			}, self.WriteJobTitle, "beforeChange");
			self.WriteJobTitle.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.WriteJobTitle);
			
			//工作邮箱
			self.OfficeEmail = ko.observable(entity.OfficeEmail);
			self.OfficeEmail.subscribe(function (oldValue) {
				//todo
			}, self.OfficeEmail, "beforeChange");
			self.OfficeEmail.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OfficeEmail);
			
			//固定电话
			self.Phone = ko.observable(entity.Phone);
			self.Phone.subscribe(function (oldValue) {
				//todo
			}, self.Phone, "beforeChange");
			self.Phone.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Phone);
			
			//聘用形式
			self.EmployType = ko.observable(entity.EmployType);
			self.EmployType.subscribe(function (oldValue) {
				//todo
			}, self.EmployType, "beforeChange");
			self.EmployType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployType);
			
			//司龄
			self.ComapnyAge = ko.observable(entity.ComapnyAge);
			self.ComapnyAge.subscribe(function (oldValue) {
				//todo
			}, self.ComapnyAge, "beforeChange");
			self.ComapnyAge.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ComapnyAge);
			
			//办公地点
			self.OfficeLocation = ko.observable(entity.OfficeLocation);
			self.OfficeLocation.subscribe(function (oldValue) {
				//todo
			}, self.OfficeLocation, "beforeChange");
			self.OfficeLocation.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OfficeLocation);
			
			//工龄
			self.WorkingAge = ko.observable(entity.WorkingAge);
			self.WorkingAge.subscribe(function (oldValue) {
				//todo
			}, self.WorkingAge, "beforeChange");
			self.WorkingAge.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
            }, self.WorkingAge);

            //工作地
            self.WorkLocation = ko.observable(entity.WorkLocation);
            self.WorkLocation.subscribe(function (oldValue) {
                //todo
            }, self.WorkLocation, "beforeChange");
            self.WorkLocation.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.WorkLocation);
			
			//所属公司Id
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
			
			//首次参加工作时间
			self.FirstWorkTime = ko.observable(entity.FirstWorkTime);
			self.FirstWorkTime.subscribe(function (oldValue) {
				//todo
			}, self.FirstWorkTime, "beforeChange");
			self.FirstWorkTime.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FirstWorkTime);
			
			//汇报对象
			self.SuperiorId = ko.observable(entity.SuperiorId);
			self.SuperiorId.subscribe(function (oldValue) {
				//todo
			}, self.SuperiorId, "beforeChange");
			self.SuperiorId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SuperiorId);
			
			//汇报对象
			self.SuperiorName = ko.observable(entity.SuperiorName);
			self.SuperiorName.subscribe(function (oldValue) {
				//todo
			}, self.SuperiorName, "beforeChange");
			self.SuperiorName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SuperiorName);
			
			//开户行
			self.BankName = ko.observable(entity.BankName);
			self.BankName.subscribe(function (oldValue) {
				//todo
			}, self.BankName, "beforeChange");
			self.BankName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BankName);
			
			//卡号
			self.BankCard = ko.observable(entity.BankCard);
			self.BankCard.subscribe(function (oldValue) {
				//todo
			}, self.BankCard, "beforeChange");
			self.BankCard.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BankCard);
			
			//银行卡附件
			self.BankCardAttachment = ko.observable(entity.BankCardAttachment);
			self.BankCardAttachment.subscribe(function (oldValue) {
				//todo
			}, self.BankCardAttachment, "beforeChange");
			self.BankCardAttachment.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BankCardAttachment);
					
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
			
			//教育经历 - 集合
			self.EmployeeEduLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.EmployeeEduLines, myModel.EmployeeEduLine));
			self.EmployeeEduLines.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeEduLines, "beforeChange");
			self.EmployeeEduLines.subscribe(function (newValue) {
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
			}, self.EmployeeEduLines);
			
			//工作经历 - 集合
			self.EmployeeWorkingLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.EmployeeWorkingLines, myModel.EmployeeWorkingLine));
			self.EmployeeWorkingLines.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeWorkingLines, "beforeChange");
			self.EmployeeWorkingLines.subscribe(function (newValue) {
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
			}, self.EmployeeWorkingLines);
			
			//薪资情况 - 集合
			self.EmployeeSalarys = ko.observableArray(Common.Utilities.arrayModelmapping(entity.EmployeeSalarys, myModel.EmployeeSalary));
			self.EmployeeSalarys.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeSalarys, "beforeChange");
			self.EmployeeSalarys.subscribe(function (newValue) {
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
			}, self.EmployeeSalarys);
			
			//薪资变动日志 - 集合
			self.EmployeeSalaryChangeLogs = ko.observableArray(Common.Utilities.arrayModelmapping(entity.EmployeeSalaryChangeLogs, myModel.EmployeeSalaryChangeLog));
			self.EmployeeSalaryChangeLogs.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeSalaryChangeLogs, "beforeChange");
			self.EmployeeSalaryChangeLogs.subscribe(function (newValue) {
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
			}, self.EmployeeSalaryChangeLogs);
			
			/***************************************************************************/
		};

    }
    return entityModel;
});
