ALTER PROC [dbo].[SP_SalaryCalculate]
	@CompanyId nvarchar(50),
	@SolutionId nvarchar(50),
	@YearMonth nvarchar(7)
As
Begin
	Begin TRY

		Begin TRAN

		
		Declare @message nvarchar(max)

		--Declare @YearMonth nvarchar(7)
		--SET @YearMonth = '2019-11'

		--创建临时表，记录执行远程及时间
		Create Table #RunLog(RowId int,Content nvarchar(max),StartDate datetime,EndDate Datetime,UsedTime int)

		Declare @StartDate datetime
		Declare @EndDate datetime
	
		------------------------------------------------------------------------------------------
		Print N'获取配置数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (1,N'获取配置数据',GETDATE())

		--获取配置数据
		Declare @AttendanceMode char(1),@EndDateBelong char(1),@StartDay nvarchar(2),@EndDay nvarchar(2)
		Select @AttendanceMode=AttendanceMode,@EndDateBelong=EndDateBelong,@StartDay=StartDate,@EndDay=EndDate 
		From Initialize 
		Where CompanyId = @CompanyId

		--计算计薪开始日期和结束日期
		IF(@AttendanceMode='A')
		BEGIN
			--配置
			IF(@EndDateBelong = 'N')
			BEGIN
				--下一个月
				SET @StartDate = @YearMonth+'-'+@StartDay
				SET @EndDate = Convert(nvarchar(7),DATEADD(month,1,@YearMonth+'-01'),120)+'-'+@EndDay		
			END
		END
		BEGIN
			SET @StartDate = @YearMonth+'-'+@StartDay
			SET @EndDate = Convert(nvarchar(7),DATEADD(month,1,@YearMonth+'-01'),120)+'-'+@EndDay
		END

		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 1
		------------------------------------------------------------------------------------------		
		Declare @ARCounter int,@ARPCounter int
		SET @ARCounter =0
		SET @ARPCounter=0
		--判断考勤数据是否已进行审核
		SELECT @ARCounter = Count(*) 
		FROM AttendanceRecord t0
		Where T0.Canceled = 'N' And T0.[ARDateYear] =SUBSTRING(@YearMonth,0,5) And T0.ARDateMonth = SUBSTRING(@YearMonth,6,2)

		SELECT @ARPCounter = Count(*) 
		FROM AttendanceRecord t0
		Where T0.Canceled = 'N' And T0.Closed = 'Y' And T0.DocStatus = 'C'
			 And T0.[ARDateYear] =SUBSTRING(@YearMonth,0,5) And T0.ARDateMonth = SUBSTRING(@YearMonth,6,2)

		IF @ARCounter = 0 OR @ARCounter <> @ARPCounter
		Begin
			Set @message = '【'+@YearMonth+'】月份的考勤数据未确认，请先确认考勤';
			Throw 520000,@message,1
		End

		------------------------------------------------------------------------------------------
		Print N'重新计算'
		Insert Into #RunLog (RowId,Content,StartDate) Values (2,N'重新计算',GETDATE())
		
		--判断当前月份是否可以重新计算
		IF Exists(
					SELECT *
					FROM SalaryStatus
					Where Canceled = 'N' And ((Closed = 'Y' And DocStatus = 'C') Or Approve = 'Y')
						And CompanyId = @CompanyId And SolutionId = @SolutionId
						And [YEAR] =SUBSTRING(@YearMonth,0,5) And [Month] = SUBSTRING(@YearMonth,6,2)
					)
		Begin
			Set @message = '【'+@YearMonth+'】月份的薪资数据已审核不允许重新计算';
			Throw 510000,@message,1
		End

		--重新计算
		Delete T1
		From Salary T0
			left join SalaryLine T1 On T0.DocEntry = T1.DocEntry
		Where T0.Canceled = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'
			And T0.CompanyId = @CompanyId  And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)

		Delete Salary 
		Where Canceled = 'N' And Closed = 'N' And DocStatus = 'O'
			And CompanyId = @CompanyId  And SolutionId = @SolutionId
			And [YEAR] =SUBSTRING(@YearMonth,0,5) And [Month] = SUBSTRING(@YearMonth,6,2)

		Delete SalaryStatus
		Where Canceled = 'N' And Closed = 'N' And DocStatus = 'O' And Approve = 'N'
			And CompanyId = @CompanyId  And SolutionId = @SolutionId
			And [YEAR] =SUBSTRING(@YearMonth,0,5) And [Month] = SUBSTRING(@YearMonth,6,2)
		
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 2
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'获取需要发薪水的人员（在职，已离职，临时）'
		Insert Into #RunLog (RowId,Content,StartDate) Values (3,N'获取需要发薪水的人员（在职，已离职，临时）',GETDATE())

		--薪资状态表
		Insert Into SalaryStatus (DocEntry,DocNum,ObjType,CreatorId,CreateDate,UpdatorId,UpdateDate,[Version],CompanyId,Canceled,Closed,DocStatus,Approve,ApproveStatus,ApproveComments,ApproveNoteEntry,Remarks,[Year],[Month],SolutionId)
			Values ((select ISNULL(MAX(DocEntry),0) + 1 from SalaryStatus),(select ISNULL(MAX(DocEntry),0) + 1 from SalaryStatus),'SalaryStatus',-1,GetDate(),null,null,1,@CompanyId,'N','N','O','N',null,null,null,null,SUBSTRING(@YearMonth,0,5),SUBSTRING(@YearMonth,6,2),@SolutionId)
			
		--获取需要发薪水的人员（在职，已离职，临时）
		Insert Into Salary (DocEntry,DocNum,ObjType,CreatorId,CreateDate,UpdatorId,UpdateDate,[Version],CompanyId,Canceled,Closed,DocStatus,Remarks,[Year],[Month],EmployeeId,SolutionId)
			Select ROW_NUMBER() over(order by T1.EmployeeId) + (Select ISNULL(MAX(DocEntry),0) + 1 From Salary) DocEntry
							,ROW_NUMBER() over(order by T1.EmployeeId) + (Select ISNULL(MAX(DocEntry),0) + 1 From Salary) DocNum
							,'Salary',-1,getdate(),null,null,1,T0.CompanyId,'N','N','O',null
							,SUBSTRING(@YearMonth,0,5),SUBSTRING(@YearMonth,6,2),T1.EmployeeId
							,@SolutionId
			From AttendanceRecord t0
				LEFT JOIN Employee  T1 On T0.UserId = T1.UserId And T0.CompanyId = T1.CompanyId
				LEFT JOIN SalarySolutionLine T2 On T1.EmployeeId = T2.EmployeeId 
			where T0.CompanyId = @CompanyId And T2.DocEntry = @SolutionId
				And t0.ARDateYear =SUBSTRING(@YearMonth,0,5) and t0.ARDateMonth = SUBSTRING(@YearMonth,6,2)

		Insert Into SalaryLine (DocEntry,LineNum,ObjType,VisOrder,[Version],Remarks,LineStatus,Closed,Canceled,FieldCode,FieldName,[Value])
			Select T0.DocEntry,ROW_NUMBER() Over(partition by T0.DocEntry Order by T1.VisOrder),'Salary'
				,ROW_NUMBER() Over(partition by T0.DocEntry Order by T1.VisOrder),1,null,'O','N','N',T1.FieldCode,T1.FieldName,0
			From Salary T0,SalaryItem T1
			Where T0.CompanyId = @CompanyId And T1.CompanyId = @CompanyId
				And T0.SolutionId = @SolutionId
				And T1.SolutionId = @SolutionId
				And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			Order by T0.DocEntry,T1.VisOrder
	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 3
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'获取薪酬方案里的固定值'
		Insert Into #RunLog (RowId,Content,StartDate) Values (4,N'获取薪酬方案里的固定值',GETDATE())

		Update T1 SET T1.Value = ISNULL(T2.Value,0)
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
		Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And t2.SalaryItemType = '7'

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 4
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'获取员工薪资数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (5,N'获取员工薪资数据',GETDATE())
	

		----获取员工薪资数据的固定值（员工薪资数据）
		Update T1 SET T1.Value = ISNULL(t4.Amount,0)
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId 
			LEFT JOIN EmployeeSalary T4 On T0.EmployeeId = T4.EmployeeId And T2.Value = T4.SBICode
		Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And t2.SalaryItemType = '2'

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 5
		------------------------------------------------------------------------------------------
		
	
		------------------------------------------------------------------------------------------
		Print N'获取上月结存数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (6,N'获取上月结存数据',GETDATE())
	
		Declare @ProivousMonth nvarchar(7)
		SET @ProivousMonth = Convert(nvarchar(7),DATEADD(month,-1,Cast(@YearMonth+'-01'AS datetime)),121)
		Update T1 SET T1.Value = ISNULL(t3.Value,0)
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
			LEFT JOIN (

						Select T0.CompanyId,T0.EmployeeId,T1.FieldCode,T1.Value
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
						Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
							And T0.[YEAR] =SUBSTRING(@ProivousMonth,0,5) And T0.[Month] = SUBSTRING(@ProivousMonth,6,2)

						) T3 On T0.CompanyId = T3.CompanyId And T0.EmployeeId = T3.EmployeeId And T2.Value = T3.FieldCode
		Where T0.CompanyId = @CompanyId  And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And t2.SalaryItemType = '4'
	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 6
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'获取考勤数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (7,N'获取考勤数据',GETDATE())

		Declare @SQL nvarchar(max)
		Declare @FieldCode nvarchar(50),@value nvarchar(max)

		--考勤数据
		Declare Attendance Cursor For 
			Select FieldCode,Value 
			From SalaryItem T0
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.SalaryItemType = '5'
		Open Attendance
		Fetch Next From Attendance Into @FieldCode,@value
		While @@FETCH_STATUS = 0 
		BEGIN

			SET @SQL = '
						Update T1 SET T1.Value = (Select TT0.'+@value+'
													From AttendanceRecord TT0
														left join Employee TT1 On TT0.UserId = TT1.UserId
													Where TT0.CompanyId = '''+@CompanyId+''' And TT0.ARDateYear = SUBSTRING('''+@YearMonth+''',0,5) And TT0.ARDateMonth = SUBSTRING('''+@YearMonth+''',6,2)
														And TT1.EmployeeId = T0.EmployeeId
													)
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
						Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
							And T2.[SalaryItemType] = ''5'' And T2.FieldCode = '''+ @FieldCode +'''
						'
			--print @SQL
			EXEC(@SQL)
	
			Fetch Next From Attendance Into @FieldCode,@value
		END
		Close Attendance
		Deallocate Attendance

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 7
		------------------------------------------------------------------------------------------

		------------------------------------------------------------------------------------------
		Print N'获取绩效业绩数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (8,N'获取绩效业绩数据',GETDATE())

		SET @SQL = ''
		SET @FieldCode = ''
		SET @value  = ''

		--考勤数据
		Declare Performance Cursor For 
			Select FieldCode,Value 
			From SalaryItem T0
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.SalaryItemType = '3'
		Open Performance
		Fetch Next From Performance Into @FieldCode,@value
		While @@FETCH_STATUS = 0 
		BEGIN

			SET @SQL = '
						Update T1 SET T1.Value = ISNULL((Select TT0.'+@value+'
													From Performance TT0
														left join Employee TT1 On TT0.EmployeeId = TT1.EmployeeId
													Where TT0.CompanyId = '''+@CompanyId+''' And TT0.[YEAR] = SUBSTRING('''+@YearMonth+''',0,5) And TT0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
														And TT1.EmployeeId = T0.EmployeeId
													),0)
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
						Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
							And T2.[SalaryItemType] = ''3'' And T2.FieldCode = '''+ @FieldCode +'''
						'
			--print @SQL
			EXEC(@SQL)
	
			Fetch Next From Performance Into @FieldCode,@value
		END
		Close Performance
		Deallocate Performance

		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 8
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'转换为行，开始计算公式'
		Insert Into #RunLog (RowId,Content,StartDate) Values (9,N'转换为行，开始计算公式',GETDATE())

		--转换行为后续公式
		SET @SQL=''
		SET @SQL = '
					IF Object_Id(''V_SalaryFormulaTemp'') > 0
					BEGIN
						DROP View V_SalaryFormulaTemp
					END'
		EXEC(@SQL)
		SET @SQL='
					Create View V_SalaryFormulaTemp
					AS
					Select *
					From 
						(
							Select T0.docentry,T0.employeeId,T1.FieldCode,T1.Value
							From Salary T0
								LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
								LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
							Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
						) T0
					Pivot
					(
						sum(T0.Value)
						For T0.FieldCode in ('

		Select 
			@SQL=@SQL + '['+ T0.FieldCode + '],'
		From (
			Select T1.FieldCode
			From Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
				And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			group by T1.VisOrder,T1.LineNum,T1.FieldCode
		) T0
		SET @SQL = SUBSTRING(@SQL,0,len(@SQL))
		SET @SQL = @SQL + ') ) PVT '
		Print @SQL
		EXEC(@SQL)

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 9
		------------------------------------------------------------------------------------------
	
		------------------------------------------------------------------------------------------
		Print N'公式SQL插入临时表'
		Insert Into #RunLog (RowId,Content,StartDate) Values (10,N'公式SQL插入临时表',GETDATE())
	
		CREATE TABLE #SalaryTempSQL (RowId INT,FieldCode Nvarchar(50),FieldName Nvarchar(200),[SQL] Nvarchar(max),VisOrder int)
		--公式计算
		SET @SQL=''
		Declare @FieldName nvarchar(200),@RowId INT,@VisOrder int
		SET @RowId = 1;
		Declare FormulaCursor Cursor For 
			Select T1.FieldCode,T1.FieldName,T2.Value,T2.VisOrder
			From Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
				LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
				And T2.SalaryItemType = '6'	
			Group by T2.VisOrder,T1.FieldCode,T1.FieldName,T2.Value
		Open FormulaCursor
		Fetch Next From FormulaCursor Into @FieldCode,@FieldName,@value,@VisOrder
		while @@FETCH_STATUS=0
		BEGIN
		
			SET @SQL='Update T1 SET T1.Value = (Select '+ @value + ' From V_SalaryFormulaTemp  Where DocEntry = T0.DocEntry)
			From Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+'''  
				And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
				And T1.FieldCode = '''+@FieldCode+''''
			--print '-----------------------------------------------------------------'
			--print '------'+ @FieldName +'-------------------------------------------'
			--print '-----------------------------------------------------------------'
			--print @SQL

			Insert Into #SalaryTempSQL (RowId,FieldCode,FieldName,[SQL],VisOrder) VALUES (@RowId,@FieldCode,@FieldName,@SQL,@VisOrder)
			SET @RowId=@RowId+1;
			Fetch Next From FormulaCursor Into @FieldCode,@FieldName,@value,@VisOrder
		END
		close FormulaCursor
		deallocate FormulaCursor
	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 10
		------------------------------------------------------------------------------------------
	
		------------------------------------------------------------------------------------------
		Print N'按顺序执行SQL语句'
		Insert Into #RunLog (RowId,Content,StartDate) Values (11,N'按顺序执行SQL语句',GETDATE())
	
		Declare RunSQLCursor Cursor For
			Select FieldCode,FieldName,[SQL] From #SalaryTempSQL order by VisOrder
		Open RunSQLCursor
		Fetch Next From RunSQLCursor Into @FieldCode,@FieldName,@SQL
		while @@FETCH_STATUS=0
		BEGIN
			print @FieldCode + ' -- ' + @FieldName
			print @SQL
			EXEC(@SQL)
			Fetch Next From RunSQLCursor Into @FieldCode,@FieldName,@SQL
		End
		close RunSQLCursor
		deallocate RunSQLCursor

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 11
		------------------------------------------------------------------------------------------

		Insert Into #RunLog (Content,UsedTime) Values (N'合计用时',(SELECT SUM(UsedTime) FROM #RunLog))

		SELECT * FROM #RunLog

		COMMIT TRAN
	End TRY
	BEGIN CATCH
		IF @@TRANCOUNT > 0
		Begin
			Rollback Tran
		End
		SELECT ERROR_NUMBER() AS ErrorNumber,ERROR_MESSAGE() AS ErrorMessage;
	End CATCH
End

GO

/*
	薪资数据重新进行计算，原来人员数据不变
*/
Alter PROC [dbo].[SP_SalaryRecalculate]
	@CompanyId nvarchar(50),
	@SolutionId nvarchar(50),
	@YearMonth nvarchar(7)
As
Begin
	Begin TRY

		Begin TRAN

		
		Declare @message nvarchar(max)

		--Declare @YearMonth nvarchar(7)
		--SET @YearMonth = '2019-11'

		--创建临时表，记录执行远程及时间
		Create Table #RunLog(RowId int,Content nvarchar(max),StartDate datetime,EndDate Datetime,UsedTime int)

		Declare @StartDate datetime
		Declare @EndDate datetime
	
		------------------------------------------------------------------------------------------
		Print N'获取配置数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (1,N'获取配置数据',GETDATE())

		--获取配置数据
		Declare @AttendanceMode char(1),@EndDateBelong char(1),@StartDay nvarchar(2),@EndDay nvarchar(2)
		Select @AttendanceMode=AttendanceMode,@EndDateBelong=EndDateBelong,@StartDay=StartDate,@EndDay=EndDate 
		From Initialize 
		Where CompanyId = @CompanyId

		--计算计薪开始日期和结束日期
		IF(@AttendanceMode='A')
		BEGIN
			--配置
			IF(@EndDateBelong = 'N')
			BEGIN
				--下一个月
				SET @StartDate = @YearMonth+'-'+@StartDay
				SET @EndDate = Convert(nvarchar(7),DATEADD(month,1,@YearMonth+'-01'),120)+'-'+@EndDay		
			END
		END
		BEGIN
			SET @StartDate = @YearMonth+'-'+@StartDay
			SET @EndDate = Convert(nvarchar(7),DATEADD(month,1,@YearMonth+'-01'),120)+'-'+@EndDay
		END

		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 1
		------------------------------------------------------------------------------------------		
		Declare @ARCounter int,@ARPCounter int
		SET @ARCounter =0
		SET @ARPCounter=0
		--判断考勤数据是否已进行审核
		SELECT @ARCounter = Count(*) 
		FROM AttendanceRecord t0
		Where T0.Canceled = 'N' And T0.[ARDateYear] =SUBSTRING(@YearMonth,0,5) And T0.ARDateMonth = SUBSTRING(@YearMonth,6,2)

		SELECT @ARPCounter = Count(*) 
		FROM AttendanceRecord t0
		Where T0.Canceled = 'N' And T0.Closed = 'Y' And T0.DocStatus = 'C'
			 And T0.[ARDateYear] =SUBSTRING(@YearMonth,0,5) And T0.ARDateMonth = SUBSTRING(@YearMonth,6,2)

		IF @ARCounter = 0 OR @ARCounter <> @ARPCounter
		Begin
			Set @message = '【'+@YearMonth+'】月份的考勤数据未确认，请先确认考勤';
			Throw 520000,@message,1
		End

		------------------------------------------------------------------------------------------
		Print N'获取薪酬方案里的固定值'
		Insert Into #RunLog (RowId,Content,StartDate) Values (4,N'获取薪酬方案里的固定值',GETDATE())

		Update T1 SET T1.Value = ISNULL(T2.Value,0)
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
		Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And t2.SalaryItemType = '7'

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 4
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'获取员工薪资数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (5,N'获取员工薪资数据',GETDATE())
	

		----获取员工薪资数据的固定值（员工薪资数据）
		Update T1 SET T1.Value = ISNULL(t4.Amount,0)
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId 
			LEFT JOIN EmployeeSalary T4 On T0.EmployeeId = T4.EmployeeId And T2.Value = T4.SBICode
		Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And t2.SalaryItemType = '2'

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 5
		------------------------------------------------------------------------------------------
		
	
		------------------------------------------------------------------------------------------
		Print N'获取上月结存数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (6,N'获取上月结存数据',GETDATE())
	
		Declare @ProivousMonth nvarchar(7)
		SET @ProivousMonth = Convert(nvarchar(7),DATEADD(month,-1,Cast(@YearMonth+'-01'AS datetime)),121)
		Update T1 SET T1.Value = ISNULL(t3.Value,0)
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
			LEFT JOIN (

						Select T0.CompanyId,T0.EmployeeId,T1.FieldCode,T1.Value
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
						Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
							And T0.[YEAR] =SUBSTRING(@ProivousMonth,0,5) And T0.[Month] = SUBSTRING(@ProivousMonth,6,2)

						) T3 On T0.CompanyId = T3.CompanyId And T0.EmployeeId = T3.EmployeeId And T2.Value = T3.FieldCode
		Where T0.CompanyId = @CompanyId  And T0.SolutionId = @SolutionId
			And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And t2.SalaryItemType = '4'
	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 6
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'获取考勤数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (7,N'获取考勤数据',GETDATE())

		Declare @SQL nvarchar(max)
		Declare @FieldCode nvarchar(50),@value nvarchar(max)

		--考勤数据
		Declare Attendance Cursor For 
			Select FieldCode,Value 
			From SalaryItem T0
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.SalaryItemType = '5'
		Open Attendance
		Fetch Next From Attendance Into @FieldCode,@value
		While @@FETCH_STATUS = 0 
		BEGIN

			SET @SQL = '
						Update T1 SET T1.Value = (Select TT0.'+@value+'
													From AttendanceRecord TT0
														left join Employee TT1 On TT0.UserId = TT1.UserId
													Where TT0.CompanyId = '''+@CompanyId+''' And TT0.ARDateYear = SUBSTRING('''+@YearMonth+''',0,5) And TT0.ARDateMonth = SUBSTRING('''+@YearMonth+''',6,2)
														And TT1.EmployeeId = T0.EmployeeId
													)
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
						Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
							And T2.[SalaryItemType] = ''5'' And T2.FieldCode = '''+ @FieldCode +'''
						'
			--print @SQL
			EXEC(@SQL)
	
			Fetch Next From Attendance Into @FieldCode,@value
		END
		Close Attendance
		Deallocate Attendance

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 7
		------------------------------------------------------------------------------------------

		------------------------------------------------------------------------------------------
		Print N'获取绩效业绩数据'
		Insert Into #RunLog (RowId,Content,StartDate) Values (8,N'获取绩效业绩数据',GETDATE())

		SET @SQL = ''
		SET @FieldCode = ''
		SET @value  = ''

		--考勤数据
		Declare Performance Cursor For 
			Select FieldCode,Value 
			From SalaryItem T0
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.SalaryItemType = '3'
		Open Performance
		Fetch Next From Performance Into @FieldCode,@value
		While @@FETCH_STATUS = 0 
		BEGIN

			SET @SQL = '
						Update T1 SET T1.Value = ISNULL((Select TT0.'+@value+'
													From Performance TT0
														left join Employee TT1 On TT0.EmployeeId = TT1.EmployeeId
													Where TT0.CompanyId = '''+@CompanyId+''' And TT0.[YEAR] = SUBSTRING('''+@YearMonth+''',0,5) And TT0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
														And TT1.EmployeeId = T0.EmployeeId
													),0)
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
						Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
							And T2.[SalaryItemType] = ''3'' And T2.FieldCode = '''+ @FieldCode +'''
						'
			--print @SQL
			EXEC(@SQL)
	
			Fetch Next From Performance Into @FieldCode,@value
		END
		Close Performance
		Deallocate Performance

		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 8
		------------------------------------------------------------------------------------------
		------------------------------------------------------------------------------------------
		Print N'转换为行，开始计算公式'
		Insert Into #RunLog (RowId,Content,StartDate) Values (9,N'转换为行，开始计算公式',GETDATE())

		--转换行为后续公式
		SET @SQL=''
		SET @SQL = '
					IF Object_Id(''V_SalaryFormulaTemp'') > 0
					BEGIN
						DROP View V_SalaryFormulaTemp
					END'
		EXEC(@SQL)
		SET @SQL='
					Create View V_SalaryFormulaTemp
					AS
					Select *
					From 
						(
							Select T0.docentry,T0.employeeId,T1.FieldCode,T1.Value
							From Salary T0
								LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
								LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
							Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
						) T0
					Pivot
					(
						sum(T0.Value)
						For T0.FieldCode in ('

		Select 
			@SQL=@SQL + '['+ T0.FieldCode + '],'
		From (
			Select T1.FieldCode
			From Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId
				And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			group by T1.VisOrder,T1.LineNum,T1.FieldCode
		) T0
		SET @SQL = SUBSTRING(@SQL,0,len(@SQL))
		SET @SQL = @SQL + ') ) PVT '
		Print @SQL
		EXEC(@SQL)

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 9
		------------------------------------------------------------------------------------------
	
		------------------------------------------------------------------------------------------
		Print N'公式SQL插入临时表'
		Insert Into #RunLog (RowId,Content,StartDate) Values (10,N'公式SQL插入临时表',GETDATE())
	
		CREATE TABLE #SalaryTempSQL (RowId INT,FieldCode Nvarchar(50),FieldName Nvarchar(200),[SQL] Nvarchar(max),VisOrder int)
		--公式计算
		SET @SQL=''
		Declare @FieldName nvarchar(200),@RowId INT,@VisOrder int
		SET @RowId = 1;
		Declare FormulaCursor Cursor For 
			Select T1.FieldCode,T1.FieldName,T2.Value,T2.VisOrder
			From Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
				LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
			Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
				And T2.SalaryItemType = '6'	
			Group by T2.VisOrder,T1.FieldCode,T1.FieldName,T2.Value
		Open FormulaCursor
		Fetch Next From FormulaCursor Into @FieldCode,@FieldName,@value,@VisOrder
		while @@FETCH_STATUS=0
		BEGIN
		
			SET @SQL='Update T1 SET T1.Value = (Select '+ @value + ' From V_SalaryFormulaTemp  Where DocEntry = T0.DocEntry)
			From Salary T0
				LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+'''  
				And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
				And T1.FieldCode = '''+@FieldCode+''''
			--print '-----------------------------------------------------------------'
			--print '------'+ @FieldName +'-------------------------------------------'
			--print '-----------------------------------------------------------------'
			--print @SQL

			Insert Into #SalaryTempSQL (RowId,FieldCode,FieldName,[SQL],VisOrder) VALUES (@RowId,@FieldCode,@FieldName,@SQL,@VisOrder)
			SET @RowId=@RowId+1;
			Fetch Next From FormulaCursor Into @FieldCode,@FieldName,@value,@VisOrder
		END
		close FormulaCursor
		deallocate FormulaCursor
	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 10
		------------------------------------------------------------------------------------------
	
		------------------------------------------------------------------------------------------
		Print N'按顺序执行SQL语句'
		Insert Into #RunLog (RowId,Content,StartDate) Values (11,N'按顺序执行SQL语句',GETDATE())
	
		Declare RunSQLCursor Cursor For
			Select FieldCode,FieldName,[SQL] From #SalaryTempSQL order by VisOrder
		Open RunSQLCursor
		Fetch Next From RunSQLCursor Into @FieldCode,@FieldName,@SQL
		while @@FETCH_STATUS=0
		BEGIN
			print @FieldCode + ' -- ' + @FieldName
			print @SQL
			EXEC(@SQL)
			Fetch Next From RunSQLCursor Into @FieldCode,@FieldName,@SQL
		End
		close RunSQLCursor
		deallocate RunSQLCursor

	
		UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 11
		------------------------------------------------------------------------------------------

		Insert Into #RunLog (Content,UsedTime) Values (N'合计用时',(SELECT SUM(UsedTime) FROM #RunLog))

		SELECT * FROM #RunLog

		COMMIT TRAN
	End TRY
	BEGIN CATCH
		IF @@TRANCOUNT > 0
		Begin
			Rollback Tran
		End
		SELECT ERROR_NUMBER() AS ErrorNumber,ERROR_MESSAGE() AS ErrorMessage;
	End CATCH
End

go 

ALTER PROC [dbo].[SP_SalaryShow]
	@CompanyId nvarchar(50),
	@SolutionId nvarchar(50),
	@YearMonth nvarchar(7)
AS
BEGIN
	
	--------------------------------------------------------------------------------------------------------------------------------------------------------------
	----展示数据
	Declare @SQL Nvarchar(max)
	SET @SQL = '
				Select *
				From 
					(
						Select T0.EmployeeId [工号],T3.EmployeeName [员工],T3.OrganizationCode [部门],T4.Name [部门名称],T1.FieldName,T1.Value
						From Salary T0
							LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
							LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
							LEFT JOIN Employee T3 On T0.EmployeeId = T3.EmployeeId
							LEFT JOIN Organization T4 On T3.OrganizationCode=T4.Code
						Where T0.CompanyId = '''+@CompanyId+''' And T0.SolutionId = '''+@SolutionId+''' And T0.[YEAR] =SUBSTRING('''+@YearMonth+''',0,5) And T0.[Month] = SUBSTRING('''+@YearMonth+''',6,2)
					) T0
				Pivot
				(
					sum(T0.Value)
					For T0.FieldName in (
				'

	Select 
		@SQL=@SQL + '['+ T0.FieldName + '],'
	From (
		Select T1.FieldName
		From Salary T0
			LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
			LEFT JOIN SalaryItem T2 On T1.FieldCode = T2.FieldCode And T0.SolutionId = T2.SolutionId
		Where T0.CompanyId = @CompanyId And T0.SolutionId = @SolutionId And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
			And T2.IsVisible ='Y'
		group by T2.VisOrder,T1.LineNum,T1.FieldName
	) T0
	SET @SQL = SUBSTRING(@SQL,0,len(@SQL))
	SET @SQL = @SQL + ')  ) PVT '
	Print @sql
	EXEC(@SQL)
END

Go

ALTER PROC [dbo].[SP_SalaryApproveContent]
	@CompanyId nvarchar(50),
	@SolutionId nvarchar(50),
	@YearMonth nvarchar(7)
AS
BEGIN
	
	Declare @Year nvarchar(4)
	Declare @Month nvarchar(2)
	SET @Year = SUBSTRING(@YearMonth,0,5) 
	SET @Month = SUBSTRING(@YearMonth,6,2)

	Select '【'+@YearMonth+'】月份员工人数为【'+ Cast(Count(*) as nvarchar(max)) +'】人，需支付薪酬为【'+ Cast(Cast(ROUND(SUM(ISNULL(T1.Value,0)),2) as numeric(19,2)) as nvarchar(max))   +'】' Content
	From Salary T0
		LEFT JOIN SalaryLine T1 On T0.DocEntry = T1.DocEntry
	Where T0.[Year] = @Year And T0.[Month] = @Month
		And T0.CompanyId = @CompanyId
		And T0.SolutionId = @SolutionId
		And T1.FieldCode = 'N'
End
