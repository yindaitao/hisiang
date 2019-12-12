alter proc SP_SalaryCalculate
	@CompanyId nvarchar(50),
	@YearMonth nvarchar(7)
As
Begin

--declare @YearMonth nvarchar(7)
--set @YearMonth = '2019-11'

	declare @StartDate datetime
	declare @EndDate datetime

	--配置数据
	declare @AttendanceMode char(1),@EndDateBelong char(1),@StartDay nvarchar(2),@EndDay nvarchar(2)
	select @AttendanceMode=AttendanceMode,@EndDateBelong=EndDateBelong,@StartDay=StartDate,@EndDay=EndDate 
	from Initialize 
	where CompanyId = @CompanyId

	--计算计薪开始日期和结束日期
	if(@AttendanceMode='A')
	begin
		--配置
		if(@EndDateBelong = 'N')
		begin
			--下一个月
			set @StartDate = @YearMonth+'-'+@StartDay
			set @EndDate = convert(nvarchar(7),DATEADD(month,1,@YearMonth+'-01'),120)+'-'+@EndDay		
		end
	end
	begin
		set @StartDate = @YearMonth+'-'+@StartDay
		set @EndDate = convert(nvarchar(7),DATEADD(month,1,@YearMonth+'-01'),120)+'-'+@EndDay
	end

	print '1'

	--重新计算
	delete t1
	from Salary t0
		left join SalaryLine T1 On T0.DocEntry = T1.DocEntry
	where T0.Canceled = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O' And T0.Approve = 'N'
		And t0.CompanyId = @CompanyId 
		And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And t0.[Month] = SUBSTRING(@YearMonth,6,2)
	delete salary 
	where Canceled = 'N' And Closed = 'N' And DocStatus = 'O' And Approve = 'N'
		And CompanyId = @CompanyId 
		And [YEAR] =SUBSTRING(@YearMonth,0,5) And [Month] = SUBSTRING(@YearMonth,6,2)

	print '2'
	--获取需要发薪水的人员（在职，已离职，临时）

	insert into Salary
	select ROW_NUMBER() over(order by t0.employeeId) + (select count(*) from Salary) DocEntry
		,ROW_NUMBER() over(order by t0.employeeId) + (select count(*) from Salary) DocNum
		,'Salary',-1,getdate(),null,null,1,t0.CompanyId,'N','N','O','N',null,null,null,null
		,SUBSTRING(@YearMonth,0,5),SUBSTRING(@YearMonth,6,2),T0.EmployeeId
	from Employee t0
	where t0.Activated = 'Y' And t0.CompanyId = @CompanyId
		And (T0.TermDate >= @StartDate Or ISNULL(T0.TermDate,'') = '') 	

	insert into SalaryLine
	select T0.DocEntry,ROW_NUMBER() Over(partition by T0.DocEntry Order by T1.VisOrder),'Salary'
		,ROW_NUMBER() Over(partition by T0.DocEntry Order by T1.VisOrder),1,null,'O','N','N',T1.FieldCode,T1.FieldName,0
	from Salary t0,SalaryItem t1
	Where t0.CompanyId = @CompanyId And T1.CompanyId = @CompanyId
		And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And t0.[Month] = SUBSTRING(@YearMonth,6,2)
	Order by T0.DocEntry,t1.VisOrder

	print '3'

	----更新固定值（员工薪资数据）
	update t1 set t1.Value = ISNULL(t4.Amount,0)
	from Salary T0
		LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
		LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode
		LEFT JOIN EmployeeSalary T4 On T0.EmployeeId = T4.EmployeeId And T2.Value = T4.SBICode
	Where t0.CompanyId = @CompanyId 
		And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And t0.[Month] = SUBSTRING(@YearMonth,6,2)
		And t2.SalaryItemType = '2'


	print '4'

	declare @sql nvarchar(max)
	declare @fieldCode nvarchar(50),@value nvarchar(max)
	
	print '5'

	--考勤数据
	declare Attendance cursor for 
		select FieldCode,Value 
		from SalaryItem t0
		where t0.CompanyId = @CompanyId And T0.SalaryItemType = '5'
	open Attendance
	fetch next from Attendance into @fieldCode,@value
	While @@FETCH_STATUS = 0 
	begin

		set @sql = '
		update t1 set t1.Value = (Select TT0.'+@value+'
									from AttendanceRecord TT0
										left join Employee TT1 On TT0.UserId = TT1.UserId
									Where TT0.CompanyId = '''+@CompanyId+''' And TT0.ARDateYear = SUBSTRING('''+@YearMonth+''',0,5) And TT0.ARDateMonth = SUBSTRING('''+@YearMonth+''',6,2)
										And TT1.EmployeeId = T0.EmployeeId
									)
		from Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode
		Where t0.CompanyId = '''+@CompanyId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And t0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
			and T2.[SalaryItemType] = ''5'' and T2.FieldCode = '''+ @fieldCode +'''
		'
		--print @sql
		exec(@sql)
	
		fetch next from Attendance into @fieldCode,@value
	end
	Close Attendance
	Deallocate Attendance

	print '6'

	--转换行为后续公式
	set @sql=''
	set @sql = '
	if object_id(''Salarytemp'') > 0
	begin
		drop table SalaryTemp
	end
	select *
	into salarytemp
	from 
		(
			select t0.docentry,t0.employeeId,t1.fieldCode,t1.Value
			from Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
				LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode
			Where t0.CompanyId = '''+@CompanyId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And t0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
		) t0
	Pivot
	(
		sum(t0.Value)
		for t0.fieldCode in ('

	select 
		@sql=@sql + '['+ t0.FieldCode + '],'
	from (
		select t1.FieldCode
		from Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
		Where t0.CompanyId = @CompanyId And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And t0.[Month] = SUBSTRING(@YearMonth,6,2)
		group by T1.LineNum,t1.FieldCode
	) t0
	set @sql = SUBSTRING(@sql,0,len(@sql))
	set @sql = @sql + ') 
	) pvt
	'
	print @sql
	exec(@sql)

	print '7'

	--公式计算
	set @sql=''
	--declare @fieldCode nvarchar(50),@value nvarchar(max)
	declare formula cursor for 
		select t1.FieldCode,t2.Value
		from Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode
		Where t0.CompanyId = @CompanyId And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And t0.[Month] = SUBSTRING(@YearMonth,6,2)
			and T2.SalaryItemType = '6'		
	open formula
	fetch next from formula into @fieldCode,@value
	while @@FETCH_STATUS=0
	begin

		set @sql='update t1 set t1.Value = (select '+ @value + ' from Salarytemp  where DocEntry = t0.DocEntry)
		from Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
		Where t0.CompanyId = '''+@CompanyId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And t0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
			and t1.fieldCode = '''+@fieldCode+''''
		--print @sql
		fetch next from formula into @fieldCode,@value
	end
	close formula
	deallocate formula

print '8'

End

go 

alter proc SP_SalaryShow
	@CompanyId nvarchar(50),
	@YearMonth nvarchar(7)
as
begin
	
	--------------------------------------------------------------------------------------------------------------------------------------------------------------
	----展示数据
	declare @sql nvarchar(max)
	set @sql = '
	if object_id(''Salarytemp'') > 0
	begin
		drop table SalaryTemp
	end
	select *
	into salarytemp
	from 
		(
			select t0.EmployeeId [工号],T3.EmployeeName [员工],t1.FieldName,t1.Value
			from Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
				LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode
				LEFT JOIN Employee T3 On T0.EmployeeId = T3.EmployeeId
			Where t0.CompanyId = '''+@CompanyId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And t0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
		) t0
	Pivot
	(
		sum(t0.Value)
		for t0.FieldName in ('

	select 
		@sql=@sql + '['+ t0.FieldName + '],'
	from (
		select t1.FieldName
		from Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
		Where t0.CompanyId = @CompanyId And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And t0.[Month] = SUBSTRING(@YearMonth,6,2)
		group by T1.LineNum,t1.FieldName
	) t0
	set @sql = SUBSTRING(@sql,0,len(@sql))
	set @sql = @sql + ') 
	) pvt
	'

	exec(@sql)
	select * from Salarytemp
end