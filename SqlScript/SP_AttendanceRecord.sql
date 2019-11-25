/*
*备份时间：2019-11-25
*操作员：cfz
*原作者:Vincent
*/


USE [SO]
GO
/****** Object:  StoredProcedure [dbo].[SP_AttendanceRecord]    Script Date: 2019/11/25 11:05:05 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO


ALTER Proc [dbo].[SP_AttendanceRecord]
	@CompanyId nvarchar(50),	
	@UserId int=-999,
	@DateType char(1) = 'M',
	@Date nvarchar(10) = ''
as
Begin

	declare @DateString nvarchar(10)
	IF @DateType = 'M'
	Begin
		if @Date = ''
		begin
			SET @DateString = Convert(nvarchar(7),getdate(),121)
		End
		else
		begin
			SET @DateString = SUBSTRING(@Date,0,7)
		end
	End
	else
	begin
		set @DateString = @Date
	end

	select *
	into #temp_Date
	from fn_GetContinuousDate(@DateString,@DateType) T1
	
	select T0.*,T1.DataDate 
	into #temp_Schedule
	from V_Schedule T0, #temp_Date T1

	--打卡有效数据
	select *
	into #WorkRecord
	from WorkRecord
	Where Canceled = 'N' And CompanyId = @CompanyId And CreatorId = @UserId
		And @DateString =  case when @DateType = 'M' Then Convert(nvarchar(7),CheckDatetime,121) Else Convert(nvarchar(10),CheckDatetime,121) End

	--迟到，早退
	select *
		,(
		
			SELECT Count(*) Counter
			FROM #WorkRecord TT0
			Where TT0.Canceled = 'N' And TT0.CompanyId = T0.CompanyId And TT0.CreatorId = T0.UserId
				And Convert(nvarchar(10),TT0.CheckDatetime,121) = T0.DataDate
				And Convert(nvarchar(10),T0.DataDate,121) + ' ' +Cast(T0.FirstLatestOnTime as nvarchar(13)) >= TT0.CheckDatetime
			Group by TT0.CompanyId,TT0.CreatorId,Convert(nvarchar(10),TT0.CheckDatetime,121) 
		
		) as FirstRecord--第一班出勤
		,(
		
			SELECT 'Y'
			FROM #WorkRecord TT0
			Where TT0.Canceled = 'N' And TT0.CompanyId = T0.CompanyId And TT0.CreatorId = T0.UserId
				And Convert(nvarchar(10),TT0.CheckDatetime,121) = T0.DataDate
				And Convert(nvarchar(10),T0.DataDate,121) + ' ' +Cast(T0.FirstEarliestOnTime as nvarchar(13)) <= TT0.CheckDatetime
				And Convert(nvarchar(10),T0.DataDate,121) + ' ' +Cast(T0.FirstLatestOnTime as nvarchar(13)) >= TT0.CheckDatetime
			Group by TT0.CompanyId,TT0.CreatorId,Convert(nvarchar(10),TT0.CheckDatetime,121) 

		) LateTemp--迟到
		,(
		
			SELECT Count(*) Counter
			FROM #WorkRecord TT0
			Where TT0.Canceled = 'N' And TT0.CompanyId = T0.CompanyId And TT0.CreatorId = T0.UserId
				And Convert(nvarchar(10),TT0.CheckDatetime,121) = T0.DataDate
				And Convert(nvarchar(10),T0.DataDate,121) + ' ' +Cast(T0.SecondEarliestOffTime as nvarchar(13)) <= TT0.CheckDatetime
			Group by TT0.CompanyId,TT0.CreatorId,Convert(nvarchar(10),TT0.CheckDatetime,121) 
		
		) as SecondRecord--第二班出勤
		,(
		
			SELECT 'Y'
			FROM #WorkRecord TT0
			Where TT0.Canceled = 'N' And TT0.CompanyId = T0.CompanyId And TT0.CreatorId = T0.UserId
				And Convert(nvarchar(10),TT0.CheckDatetime,121) = T0.DataDate
				And Convert(nvarchar(10),T0.DataDate,121) + ' ' +Cast(T0.SecondEarliestOffTime as nvarchar(13)) <= TT0.CheckDatetime
				--And Convert(nvarchar(10),T0.DataDate,121) + ' ' +Cast(T0.SecondEarliestOffTime as nvarchar(13)) >= TT0.CheckDatetime
			Group by TT0.CompanyId,TT0.CreatorId,Convert(nvarchar(10),TT0.CheckDatetime,121) 

		) EarlTemp --早退
	Into #temp_Schedule_LE
	from #temp_Schedule T0
	Where T0.CompanyId = @CompanyId And (T0.UserId = @UserId Or @UserId=-999)

	--迟到，早退
	select t0.CompanyId,t0.ScheduleCode,t0.WorkType,t0.StartValidDate,t0.EndValidDate,t0.UserId,t0.FirstEarliestOnTime,t0.FirstLatestOnTime,t0.FirstOnTime,t0.FirstOffTime
		,t0.SecondEarliestOffTime,t0.SecondLatestOffTime,t0.SecondOnTime,t0.SecondOffTime
		,t0.DataDate
		,t0.FirstRecord
		,Case when T0.FirstRecord > 0 And ISNULL(T0.LateTemp,'N') <> 'Y' Then 'Y' Else NULL End Late
		,t0.SecondRecord
		,Case when T0.SecondRecord > 0 And ISNULL(T0.EarlTemp,'N') <> 'Y' Then 'Y' Else NULL End Early
	into #temp_Schedule_LE2
	from #temp_Schedule_LE t0
	
	--判断当天有没有打卡，
	--请半天假，上午打卡，下午打卡
	--外出
	--出差
	
	--出差同行人
	select *
	into #trip
	from (
		select T0.DocEntry,T0.CompanyId,T0.CreatorId,T0.Canceled,T0.Approve,T0.ApproveStatus,t0.BeginDate,t0.EndDate,t0.TripHours
		from trip t0
		where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
		UNION ALL
		select T0.DocEntry,T0.CompanyId,t1.UserId CreatorId,T0.Canceled,T0.Approve,T0.ApproveStatus,t0.BeginDate,t0.EndDate,t0.TripHours
		from trip t0
			left join TripCompanion t1 on t0.DocEntry = t1.DocEntry
		where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
	) T

	--请假数据
	select *,(
			select SUM((ISNULL(Case tt0.LeaveHoursText 
							When 'H' Then tt0.LeaveHours
							When 'D' Then tt0.LeaveHours * tt2.Day
							When 'W' Then tt0.LeaveHours * tt2.Day * tt2.Week
							When 'M' Then tt0.LeaveHours * tt2.Day * tt2.Month
						End,0)/tt2.Day)) [Days]
			from Leave tt0
				LEFT JOIN Initialize tT2 On tT0.CompanyId = tT2.CompanyId
			where Tt0.Canceled = 'N' And Tt0.Approve = 'Y' And Tt0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId 
					and Convert(nvarchar(10),tt0.BeginDate,121) <= t0.DataDate and Convert(nvarchar(10),tt0.EndDate,121) >= t0.DataDate
			Group by Tt0.CreatorId,Tt0.CompanyId
			) Leave		
			,(
				select SUM((ISNULL(Case tt0.LeaveHoursText 
							When 'H' Then tt0.LeaveHours
							When 'D' Then tt0.LeaveHours * tt2.Day
							When 'W' Then tt0.LeaveHours * tt2.Day * tt2.Week
							When 'M' Then tt0.LeaveHours * tt2.Day * tt2.Month
						End,0)/tt2.Day)) [Days]
	
				from Leave Tt0
					LEFT JOIN HolidayType tT1 On tt0.HolidayType = Tt1.Code
					LEFT JOIN Initialize Tt2 On Tt0.CompanyId = Tt2.CompanyId
				Where tT0.Canceled = 'N' And tT1.isSalary = 'N' And tT0.Approve = 'Y' And tT0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId 
					And tT2.SickLeave = tT1.Code
					and Convert(nvarchar(10),tt0.BeginDate,121) <= t0.DataDate and Convert(nvarchar(10),tt0.EndDate,121) >= t0.DataDate
				Group by tT0.CreatorId,tT0.CompanyId,tT1.Code,tT1.Name
			) SickLeave
			,(
				select SUM((ISNULL(Case tt0.LeaveHoursText 
							When 'H' Then tt0.LeaveHours
							When 'D' Then tt0.LeaveHours * tt2.Day
							When 'W' Then tt0.LeaveHours * tt2.Day * tt2.Week
							When 'M' Then tt0.LeaveHours * tt2.Day * tt2.Month
						End,0)/tt2.Day)) [Days]
	
				from Leave Tt0
					LEFT JOIN HolidayType tT1 On tt0.HolidayType = Tt1.Code
					LEFT JOIN Initialize Tt2 On Tt0.CompanyId = Tt2.CompanyId
				Where tT0.Canceled = 'N' And tT1.isSalary = 'N' And tT0.Approve = 'Y' And tT0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId 
					And tT2.PersonalLeave = tT1.Code
					and Convert(nvarchar(10),tt0.BeginDate,121) <= t0.DataDate and Convert(nvarchar(10),tt0.EndDate,121) >= t0.DataDate
				Group by tT0.CreatorId,tT0.CompanyId,tT1.Code,tT1.Name
			) PersonalLeave
			,(
				select 1 [Days]
				from Goout tt0
					LEFT JOIN Initialize tT2 On tT0.CompanyId = tT2.CompanyId
				where Tt0.Canceled = 'N' And Tt0.Approve = 'Y' And Tt0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId and tt0.BeginDate <= t0.DataDate and tt0.EndDate >= t0.DataDate
				Group by Tt0.CreatorId,Tt0.CompanyId
			) Goout
			,(
				select 1 [Days]
				from #Trip tt0
					LEFT JOIN Initialize tT2 On tT0.CompanyId = tT2.CompanyId
				where Tt0.Canceled = 'N' And Tt0.Approve = 'Y' And Tt0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId and tt0.BeginDate <= t0.DataDate and tt0.EndDate >= t0.DataDate
				Group by Tt0.CreatorId,Tt0.CompanyId
			) Trip
	into #temp_Schedule_LE3
	from #temp_Schedule_LE2 t0

	--旷工
	select *
		,case when 
			isnull(t0.FirstRecord,-999) = -999 and 
			isnull(t0.SecondRecord,-999) = -999 and 
			isnull(t0.Leave,-999) = -999 and 
			isnull(t0.goout,-999) = -999 and 
			isnull(t0.trip,-999) = -999 
			then 1 else null end Absence
	into #temp_Schedule_LE4
	from #temp_Schedule_LE3 t0

	--加班
	select *
		,(
			select Case When SUM(T0.Hours)-1 > t1.day then t1.Day else sum(t0.hours)-1 end
			from ExtraWork T0
				left join Initialize t1 on t0.CompanyId = t1.CompanyId
			Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
				and t0.CompanyId = t.CompanyId and t0.CreatorId = t.UserId
				And Convert(nvarchar(10),t0.BeginDate,121) <= t.DataDate and Convert(nvarchar(10),t0.EndDate,121) >= t.DataDate
				And Not exists(select Tt0.ScheduleType
					from HolidaySchedule TT0
					Where TT0.Date = T.DataDate And (Tt0.ScheduleType = 'R' Or TT0.ScheduleType = 'H'))
			Group by t0.CompanyId,t0.CreatorId,t1.Day
		) [G-ExtraWorkHours]
		,--工作日加班(员工超过下班时间一小时后为加班。下班后一小时为晚餐时间。加班时间统计从下班1小时后开始计算，加班时间计算单位为0.5个小时，加班超过1.5小时给予20元餐费补助)
		(
			select Case 
					When 
						Case 
							When SUM(T0.Hours)-1 > t1.day then t1.Day 
							else sum(t0.hours)-1 
						end >= 1.5 then 1 
					else 0 
					End
			from ExtraWork T0
				left join Initialize t1 on t0.CompanyId = t1.CompanyId
			Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
				and t0.CompanyId = t.CompanyId and t0.CreatorId = t.UserId
				And Convert(nvarchar(10),t0.BeginDate,121) <= t.DataDate and Convert(nvarchar(10),t0.EndDate,121) >= t.DataDate
				And Not exists(select Tt0.ScheduleType
					from HolidaySchedule TT0
					Where TT0.Date = T.DataDate And (Tt0.ScheduleType = 'R' Or TT0.ScheduleType = 'H'))
			Group by t0.CompanyId,t0.CreatorId,t1.Day
		) [G-ExtraWorkMeal]
		,
		(
			select Case When SUM(T0.Hours) > t1.day then t1.Day else sum(t0.hours) end
			from ExtraWork T0
				left join Initialize t1 on t0.CompanyId = t1.CompanyId
			Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
				and t0.CompanyId = t.CompanyId and t0.CreatorId = t.UserId
				And Convert(nvarchar(10),t0.BeginDate,121) <= t.DataDate and Convert(nvarchar(10),t0.EndDate,121) >= t.DataDate
				And exists(select Tt0.ScheduleType
					from HolidaySchedule TT0
					Where TT0.Date = T.DataDate And Tt0.ScheduleType = 'R')
			Group by t0.CompanyId,t0.CreatorId,t1.Day
		) [R-ExtraWorkHours]
		,--周末加班(双休日或法定节假日加班公司在支付加班费的同时，超过半日(不含，4小时以上)支付补贴，45元/人/日。)
		(
			select Round((Case When SUM(T0.Hours) > t1.day then t1.Day else sum(t0.hours) end) / 4,0,1)
			from ExtraWork T0
				left join Initialize t1 on t0.CompanyId = t1.CompanyId
			Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
				and t0.CompanyId = t.CompanyId and t0.CreatorId = t.UserId
				And Convert(nvarchar(10),t0.BeginDate,121) <= t.DataDate and Convert(nvarchar(10),t0.EndDate,121) >= t.DataDate
				And exists(select Tt0.ScheduleType
					from HolidaySchedule TT0
					Where TT0.Date = T.DataDate And Tt0.ScheduleType = 'R')
			Group by t0.CompanyId,t0.CreatorId,t1.Day
		) [R-ExtraWorkMeal]
		,(
			select Case When SUM(T0.Hours) > t1.day then t1.Day else sum(t0.hours) end
			from ExtraWork T0
				left join Initialize t1 on t0.CompanyId = t1.CompanyId
			Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
				and t0.CompanyId = t.CompanyId and t0.CreatorId = t.UserId
				And Convert(nvarchar(10),t0.BeginDate,121) <= t.DataDate and Convert(nvarchar(10),t0.EndDate,121) >= t.DataDate
				And exists(select Tt0.ScheduleType
					from HolidaySchedule TT0
					Where TT0.Date = T.DataDate And Tt0.ScheduleType = 'H')
			Group by t0.CompanyId,t0.CreatorId,t1.Day
		) [H-ExtraWorkHours]
		,--法定节日加班(双休日或法定节假日加班公司在支付加班费的同时，超过半日(不含，4小时以上)支付补贴，45元/人/日。)
		(
			select Round((Case When SUM(T0.Hours) > t1.day then t1.Day else sum(t0.hours) end) / 4,0,1)
			from ExtraWork T0
				left join Initialize t1 on t0.CompanyId = t1.CompanyId
			Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
				and t0.CompanyId = t.CompanyId and t0.CreatorId = t.UserId
				And Convert(nvarchar(10),t0.BeginDate,121) <= t.DataDate and Convert(nvarchar(10),t0.EndDate,121) >= t.DataDate
				And exists(select Tt0.ScheduleType
					from HolidaySchedule TT0
					Where TT0.Date = T.DataDate And Tt0.ScheduleType = 'H')
			Group by t0.CompanyId,t0.CreatorId,t1.Day
		) [H-ExtraWorkMeal]
	from #temp_Schedule_LE4 T
End
