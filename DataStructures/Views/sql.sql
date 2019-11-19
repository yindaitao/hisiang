
create view HolidayForYear
as
select t0.Code,t0.Name,t1.RoleId,t2.Name RoleName,t1.Min,t1.Max,t1.Value
from HolidayType t0
	left join HolidayTypeLine t1 on t0.Code = t1.Code
	LEFT JOIN [Role] t2 On t1.RoleId = t2.Code
where T0.Activated = 'Y' And t0.isSalary = 'Y' and t0.isLevel = 'Y' And T0.Code = '01' --年假，编码暂定，有可能会变


alter View EmployeeCompangAge
as
select EmployeeId,RoleId,UserId,T0.StartDate,Round(DATEDIFF(MONTH,T0.StartDate,GETDATE())/12.00,2) CompanyAge,Case When DATEDIFF(day, ISNULL(T0.OfficalStartDate,'2000-01-01'),GETDATE()) >= 0 then 'Y' Else 'N' End isOffical
from Employee t0


alter View EmployeeCompangAge2
as
select *
	,Case 
		When CompanyAge < 1 Then CompanyAge * 12 * 5/12
		Else
			(
				select [Value] 
				from HolidayForYear 
				where RoleId = t0.RoleId 
					and ISNULL([Min],0) <= T0.CompanyAge And ISNULL([Max],100) >= T0.CompanyAge
			)
	End HolidayForMonth
from EmployeeCompangAge t0


alter View EmployeeCompangAgeForYearHoliday
as
select *
	,case 
		when HolidayForMonth - (HolidayForMonth-(HolidayForMonth % 1))>0.5 then (HolidayForMonth-(HolidayForMonth % 1)) + 0.5
		else  (HolidayForMonth-(HolidayForMonth % 1))
	End Holiday
from EmployeeCompangAge2

--带薪年假
select * from EmployeeCompangAgeForYearHoliday

select * from EmployeeCompangAgeForYearHoliday where UserId = 260

alter Proc GetRestDaysForHolidayTypeAndUser
	@HolidayType nvarchar(30),
	@UserId int,
	@Company nvarchar(30)
as
Begin
	Declare @holiday numeric(19,6),@restDays numeric(19,6),@leaveHours numeric(19,6)
	set @holiday = 0.0
	set @restDays = 0.0
	set @leaveHours = 0.0

	Declare @Month numeric(19,6)--每月工作天数
	Declare @Week numeric(19,6)--每周工作天数
	Declare @Day numeric(19,6)--每天工作小时数
	Declare @StartDate int--开始计薪日期
	Declare @EndDate int--结束计薪日期


	--获取标准的工作时间
	select @Month = [MONTH],@Week = [Week],@Day = [Day],@StartDate = StartDate,@EndDate = @EndDate
	from Initialize
	where CompanyId = @Company

	--当月请假时长（小时）
	SELECT @leaveHours = ((Case LeaveHoursText 
			When 'H' Then LeaveHours
			When 'D' Then LeaveHours * @Day
			When 'W' Then LeaveHours * @Day * @Week
			When 'M' Then LeaveHours * @Day * @Month
		End)/@Day)
	From Leave 
	Where Canceled = 'N' And Approve = 'Y' And ApproveStatus = 'A' 
		And CreatorId = @UserId And HolidayType = @HolidayType
		And CreateDate >= (Cast(Cast(convert(nvarchar(4),GETDATE(),121) as int) - 1 as nvarchar(4))+'-12-'+Cast(@StartDate as nvarchar(10))) 
		And CreateDate <= (Convert(nvarchar(7),GETDATE(),121)+'-'+Cast(@EndDate as nvarchar(10))) 

	--年假
	if @HolidayType = '01'
	Begin
	
		Declare @yearDays numeric(19,6),@yearDelary numeric(19,6)
	
		--总的带薪假
		SELECT @yearDays = Holiday from EmployeeCompangAgeForYearHoliday where UserId = @UserId
		
		--延期年假
		select @yearDelary = T0.[Days]
		from HolidayDelay T0
		Where T0.Canceled = 'N' And GETDATE() > (convert(nvarchar(4),GETDATE(),121)+'-03-31') 
			And T0.CompanyId = @Company And T0.CreatorId = @UserId
	
		SET @holiday =  @yearDays + isnull(@yearDelary,0)

		--剩余年假 = 总的带薪年假 + 延期年假 - 截止当月请年假
		Set @restDays = @yearDays + isnull(@yearDelary,0) - isnull(@leaveHours,0)

	End
	Else If @HolidayType = '03'--带薪病假
	Begin
		--转正员工，都可享有五天年假
		IF Exists(select * from EmployeeCompangAge where UserId = @UserId And isOffical = 'Y')
		Begin
			SET @holiday =5
		end
		
		--剩余带薪病假 = 总的带薪病假 - 截止当月请的假
		Set @restDays = @holiday - @leaveHours

	End
	Else If @HolidayType = '05'--亲情假
	Begin
		
		--所有满一年的员工，都有三天亲情假
		IF Exists(select * from EmployeeCompangAge where UserId = @UserId And CompanyAge > 1)
		Begin
			SET @holiday =3
		end
		
		--剩余亲情假 = 总的亲情假 - 截止当月请的假
		Set @restDays = @holiday - @leaveHours

	End

	SELECT @holiday Holidays,@restDays RestDays
End

go 

EXEC GetRestDaysForHolidayTypeAndUser '05',260,'magic'

go 

--当月请假时长
alter View GetCurrentMonthLeave
as
select T0.CompanyId,t0.CreatorId
	,SUM(ISNULL( Case t0.LeaveHoursText 
			When 'H' Then LeaveHours
			When 'D' Then LeaveHours * t2.Day
			When 'W' Then LeaveHours * t2.Day * t2.Week
			When 'M' Then LeaveHours * t2.Day * t2.Month
		End,0)) [Hours]
	,SUM((ISNULL(Case t0.LeaveHoursText 
			When 'H' Then LeaveHours
			When 'D' Then LeaveHours * t2.Day
			When 'W' Then LeaveHours * t2.Day * t2.Week
			When 'M' Then LeaveHours * t2.Day * t2.Month
		End,0)/t2.Day)) [Days]
	
from Leave T0
	LEFT JOIN HolidayType T1 On t0.HolidayType = T1.Code
	LEFT JOIN Initialize T2 On T0.CompanyId = T2.CompanyId
Where T0.CreateDate > convert(nvarchar(7),DATEADD(month,-1, getdate()),121) +'-'+ Cast(T2.StartDate as nvarchar(2))
	And T0.Canceled = 'N' And T1.isSalary = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'
Group by T0.CreatorId,T0.CompanyId


go

--有效的排班表
Create View V_Schedule
	as
	--有效的排班表
	select T0.CompanyId,T0.ScheduleCode,T0.WorkType,T0.StartValidDate,T0.EndValidDate,T1.UserId
		,T0.FirstEarliestOnTime,T0.FirstLatestOnTime,T0.FirstOnTime,T0.FirstOffTime
		,T0.SecondEarliestOffTime,T0.SecondLatestOffTime,T0.SecondOnTime,T0.SecondOffTime
	from Schedule T0
		LEFT JOIN ScheduleLine T1 On T0.ScheduleCode = T1.ScheduleCode
	Where T0.Activated = 'Y' And ISNULL(T0.StartValidDate,'1900-01-01') <= GETDATE() And ISNULL(T0.EndValidDate,'2099-12-31') >= GETDATE()

-----------------------------------------------------------------------
--加班,餐补
	create View V_ExtraWork
	as
		--加班
		select T0.CompanyId,T0.DocEntry,T0.CreatorId,T0.CreateDate,t0.BeginDate
			,ISNULL((
				select Tt0.ScheduleType
				from HolidaySchedule TT0
				Where TT0.Year = CONVERT(nvarchar(4),getdate(),121)
					And TT0.Date = T0.BeginDate
			),'G') BeginType
			,T0.EndDate
			,ISNULL((
				select Tt0.ScheduleType
				from HolidaySchedule TT0
				Where TT0.Year = CONVERT(nvarchar(4),getdate(),121)
					And TT0.Date = T0.EndDate
			),'G') EndType
			,T0.Hours
		from ExtraWork T0
		Where T0.Canceled = 'N' And T0.Approve = 'Y' And T0.ApproveStatus = 'A'

	alter View CurrentMonthExtraWork 
	as
	/*
		部门经理级以上人员、不考核考勤的员工及有特殊规定的员工考勤不做记录，同时不享受加班补助。
	*/
		--工作日加班(员工超过下班时间一小时后为加班。下班后一小时为晚餐时间。加班时间统计从下班1小时后开始计算，加班时间计算单位为0.5个小时，加班超过1.5小时给予20元餐费补助)
		select T0.CompanyId,T0.DocEntry,T0.CreatorId,T0.CreateDate,T0.BeginDate,T0.EndDate,'G' ExtraWorkType,T0.Hours,Case When T0.Hours - 1 > 1.5 Then 1 Else 0 End Meal
		from V_ExtraWork T0
			LEFT JOIN Initialize T1 On T0.CompanyId = T1.CompanyId
		Where T0.BeginType = 'G' And T0.CreatorId In (SELECT UserId FROM V_Schedule Group by UserId)

		UNION ALL

		--周末加班(双休日或法定节假日加班公司在支付加班费的同时，超过半日(不含，4小时以上)支付补贴，45元/人/日。)
		select T0.CompanyId,T0.DocEntry,T0.CreatorId,T0.CreateDate,T0.BeginDate,T0.EndDate,'R' ExtraWorkType,T0.Hours,Case When T0.Hours > (T1.Day / 2) Then 1 Else 0 End Meal
		from V_ExtraWork T0
			LEFT JOIN Initialize T1 On T0.CompanyId = T1.CompanyId
		Where T0.BeginType = 'R' And T0.CreatorId In (SELECT UserId FROM V_Schedule Group by UserId)

		UNION ALL

		--法定节日加班(双休日或法定节假日加班公司在支付加班费的同时，超过半日(不含，4小时以上)支付补贴，45元/人/日。)
		select T0.CompanyId,T0.DocEntry,T0.CreatorId,T0.CreateDate,T0.BeginDate,T0.EndDate,'H' ExtraWorkType,T0.Hours,Case When T0.Hours > (T1.Day / 2) Then 1 Else 0 End Meal
		from V_ExtraWork T0
			LEFT JOIN Initialize T1 On T0.CompanyId = T1.CompanyId
		Where T0.BeginType = 'H' And T0.CreatorId In (SELECT UserId FROM V_Schedule Group by UserId)


------------------------------------------------------------
--旷工


------------------------------------------------------------
--迟到,早退

alter Proc SP_AttendanceRecord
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
									When 'H' Then LeaveHours
									When 'D' Then LeaveHours * tt2.Day
									When 'W' Then LeaveHours * tt2.Day * tt2.Week
									When 'M' Then LeaveHours * tt2.Day * tt2.Month
								End,0)/tt2.Day)) [Days]
			from Leave tt0
				LEFT JOIN Initialize tT2 On tT0.CompanyId = tT2.CompanyId
			where Tt0.Canceled = 'N' And Tt0.Approve = 'Y' And Tt0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId and tt0.BeginDate <= t0.DataDate and tt0.EndDate >= t0.DataDate
			Group by Tt0.CreatorId,Tt0.CompanyId
			) Leave		
			,(
				select SUM((ISNULL(Case tt0.GooutHoursText 
									When 'H' Then GooutHoursText
									When 'D' Then GooutHoursText * tt2.Day
									When 'W' Then GooutHoursText * tt2.Day * tt2.Week
									When 'M' Then GooutHoursText * tt2.Day * tt2.Month
								End,0)/tt2.Day)) [Days]
				from Goout tt0
					LEFT JOIN Initialize tT2 On tT0.CompanyId = tT2.CompanyId
				where Tt0.Canceled = 'N' And Tt0.Approve = 'Y' And Tt0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId and tt0.BeginDate <= t0.DataDate and tt0.EndDate >= t0.DataDate
				Group by Tt0.CreatorId,Tt0.CompanyId
			) Goout
			,(
				select SUM(tt0.TripHours) [Days]
				from #Trip tt0
					LEFT JOIN Initialize tT2 On tT0.CompanyId = tT2.CompanyId
				where Tt0.Canceled = 'N' And Tt0.Approve = 'Y' And Tt0.ApproveStatus = 'A'
					And tt0.CompanyId = t0.CompanyId and tt0.CreatorId = t0.UserId and tt0.BeginDate <= t0.DataDate and tt0.EndDate >= t0.DataDate
				Group by Tt0.CreatorId,Tt0.CompanyId
			) Trip
	into #temp_Schedule_LE3
	from #temp_Schedule_LE2 t0


	select *
		,case when 
			isnull(t0.FirstRecord,-999) = -999 and 
			isnull(t0.SecondRecord,-999) = -999 and 
			isnull(t0.Leave,-999) = -999 and 
			isnull(t0.goout,-999) = -999 and 
			isnull(t0.trip,-999) = -999 
			then 1 else null end Absence
	from #temp_Schedule_LE3 t0

End

go
exec SP_AttendanceRecord 'magic',260

