/**************************************************************
    MagicBox自动生成
    "WorkRecord" - 出勤记录（工作记录）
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
		

		//出勤记录（工作记录）
		myModel.WorkRecord = function (entity) {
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
			
			//审批
			self.Approve = ko.observable(entity.Approve);
			self.Approve.subscribe(function (oldValue) {
				//todo
			}, self.Approve, "beforeChange");
			self.Approve.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Approve);
			
			//审批状态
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
			
			//审批意见
			self.ApproveComments = ko.observable(entity.ApproveComments);
			self.ApproveComments.subscribe(function (oldValue) {
				//todo
			}, self.ApproveComments, "beforeChange");
			self.ApproveComments.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproveComments);
			
			//审批流水号
			self.ApproveNoteEntry = ko.observable(entity.ApproveNoteEntry);
			self.ApproveNoteEntry.subscribe(function (oldValue) {
				//todo
			}, self.ApproveNoteEntry, "beforeChange");
			self.ApproveNoteEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproveNoteEntry);
			
			//审批次数
			self.ApprovalCount = ko.observable(entity.ApprovalCount);
			self.ApprovalCount.subscribe(function (oldValue) {
				//todo
			}, self.ApprovalCount, "beforeChange");
			self.ApprovalCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApprovalCount);
			
			//数据来源
			self.DataFrom = ko.observable(entity.DataFrom);
			self.DataFrom.subscribe(function (oldValue) {
				//todo
			}, self.DataFrom, "beforeChange");
			self.DataFrom.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DataFrom);
			
			//打卡点地址
			self.RecordAddress = ko.observable(entity.RecordAddress);
			self.RecordAddress.subscribe(function (oldValue) {
				//todo
			}, self.RecordAddress, "beforeChange");
			self.RecordAddress.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RecordAddress);
			
			//打卡备注图片
			self.RecordPicPath = ko.observable(entity.RecordPicPath);
			self.RecordPicPath.subscribe(function (oldValue) {
				//todo
			}, self.RecordPicPath, "beforeChange");
			self.RecordPicPath.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RecordPicPath);
			
			//打卡备注
			self.RecordRemarks = ko.observable(entity.RecordRemarks);
			self.RecordRemarks.subscribe(function (oldValue) {
				//todo
			}, self.RecordRemarks, "beforeChange");
			self.RecordRemarks.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RecordRemarks);
			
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
			
			//打卡用户Id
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
			
			//打卡用户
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
			
			//打卡时间（年月日时分秒）
			self.CheckDatetime = ko.observable(entity.CheckDatetime);
			self.CheckDatetime.subscribe(function (oldValue) {
				//todo
			}, self.CheckDatetime, "beforeChange");
			self.CheckDatetime.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CheckDatetime);
			
			//打卡类型
			self.CheckType = ko.observable(entity.CheckType);
			self.CheckType.subscribe(function (oldValue) {
				//todo
			}, self.CheckType, "beforeChange");
			self.CheckType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CheckType);
			
			//考勤打卡类型依据
			self.AttendanceAccording = ko.observable(entity.AttendanceAccording);
			self.AttendanceAccording.subscribe(function (oldValue) {
				//todo
			}, self.AttendanceAccording, "beforeChange");
			self.AttendanceAccording.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AttendanceAccording);
			
			//当前排班纬度
			self.ScheduleLat = ko.observable(entity.ScheduleLat);
			self.ScheduleLat.subscribe(function (oldValue) {
				//todo
			}, self.ScheduleLat, "beforeChange");
			self.ScheduleLat.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ScheduleLat);
			
			//当前排班经度
			self.ScheduleLng = ko.observable(entity.ScheduleLng);
			self.ScheduleLng.subscribe(function (oldValue) {
				//todo
			}, self.ScheduleLng, "beforeChange");
			self.ScheduleLng.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ScheduleLng);
			
			//当前排班限制半径
			self.ScheduleLmt = ko.observable(entity.ScheduleLmt);
			self.ScheduleLmt.subscribe(function (oldValue) {
				//todo
			}, self.ScheduleLmt, "beforeChange");
			self.ScheduleLmt.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ScheduleLmt);
			
			//当前纬度
			self.CurentLat = ko.observable(entity.CurentLat);
			self.CurentLat.subscribe(function (oldValue) {
				//todo
			}, self.CurentLat, "beforeChange");
			self.CurentLat.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CurentLat);
			
			//当前经度
			self.CurentLng = ko.observable(entity.CurentLng);
			self.CurentLng.subscribe(function (oldValue) {
				//todo
			}, self.CurentLng, "beforeChange");
			self.CurentLng.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CurentLng);
			
			//距中心点距离
			self.DistanceToAim = ko.observable(entity.DistanceToAim);
			self.DistanceToAim.subscribe(function (oldValue) {
				//todo
			}, self.DistanceToAim, "beforeChange");
			self.DistanceToAim.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DistanceToAim);
			
			//Wifi打卡时是否有效
			self.RecordIsEffective = ko.observable(entity.RecordIsEffective);
			self.RecordIsEffective.subscribe(function (oldValue) {
				//todo
			}, self.RecordIsEffective, "beforeChange");
			self.RecordIsEffective.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RecordIsEffective);
			
			//是否外勤打卡
			self.IsGooutWRecord = ko.observable(entity.IsGooutWRecord);
			self.IsGooutWRecord.subscribe(function (oldValue) {
				//todo
			}, self.IsGooutWRecord, "beforeChange");
			self.IsGooutWRecord.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsGooutWRecord);
			
			//外出时长
			self.Hours = ko.observable(entity.Hours);
			self.Hours.subscribe(function (oldValue) {
				//todo
			}, self.Hours, "beforeChange");
			self.Hours.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Hours);

			////是否居家
			//self.IsHomeOffice = ko.observable(entity.IsHomeOffice);
			//self.IsHomeOffice.subscribe(function (oldValue) {
			//	//todo
			//}, self.IsHomeOffice, "beforeChange");
			//self.IsHomeOffice.subscribe(function (newValue) {
			//	if (self.UIStatus() !== undefined) {
			//		if (self.UIStatus() === "Original") {
			//			self.UIStatus("Modify");
			//			self.Status(true);
			//			myModel.Status(true);
			//		}
			//	}
			//}, self.IsHomeOffice);
					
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
