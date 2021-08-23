USE [smartoffice-hisiang]
GO
/****** Object:  StoredProcedure [dbo].[SP_SalaryCalculate]    Script Date: 2021/8/17 14:51:18 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

ALTER PROC [dbo].[SP_SalaryCalculate]
 @CompanyId nvarchar(50),
 @SolutionId nvarchar(50),
 @YearMonth nvarchar(7)
As
Begin
	Begin TRY

	Begin TRAN

	Declare @message nvarchar(max)


	declare @SalaryOrInsure char(1)    set @SalaryOrInsure=''            --标记该方案是薪资还是社保
	select @SalaryOrInsure=SalaryType from SalarySolution where DocEntry=@SolutionId and CompanyId=@CompanyId and Canceled='N'

	if ISNULL(@SalaryOrInsure,'')=''
	begin
		Set @message = '查询不到方案类型';
		RAISERROR (@message,10,1);
	end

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

	Print N'标记-00001'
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
		IF(@EndDateBelong = 'L')
		BEGIN
			--下一个月
			SET @StartDate =Convert(nvarchar(7),DATEADD(month,-1,@YearMonth+'-01'),120)+'-'+@EndDay
			SET @EndDate =  @YearMonth+'-'+@StartDay  
		END
	END
	ELSE IF (@AttendanceMode='N')
	BEGIN
		SET @StartDate = @YearMonth+'-01'
		SET @EndDate = CONVERT(varchar(10),dateadd(month, datediff(month, 0, dateadd(month, 1, @YearMonth+'-01')), -1),121)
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
		AND t0.CompanyId = @CompanyId

	SELECT @ARPCounter = Count(*) 
	FROM AttendanceRecord t0
	Where T0.Canceled = 'N' And T0.Closed = 'Y' And T0.DocStatus = 'C'
		And T0.[ARDateYear] =SUBSTRING(@YearMonth,0,5) And T0.ARDateMonth = SUBSTRING(@YearMonth,6,2)
		AND t0.CompanyId = @CompanyId

	IF @ARCounter = 0 OR @ARCounter <> @ARPCounter
	Begin
		Set @message = '【'+@YearMonth+'】月份的考勤数据未确认，请先确认考勤';
		RAISERROR (@message,10,1);
		--Throw 520000,@message,1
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
		RAISERROR (@message,10,1);
		--Throw 510000,@message,1
	End

	--重新计算
	Delete T1
	From Salary T0
		left join SalaryLine T1 On T0.DocEntry = T1.DocEntry
	Where T0.Canceled = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'
		And T0.CompanyId = @CompanyId  And T0.SolutionId = @SolutionId
		And T0.[YEAR] =SUBSTRING(@YearMonth,0,5) And T0.[Month] = SUBSTRING(@YearMonth,6,2)
	insert into #RunLog values(100,'删除SalaryLine表'+CONVERT(varchar(100),@@ROWCOUNT),GETDATE(),GETDATE(),100) 

	Delete Salary 
	Where Canceled = 'N' And Closed = 'N' And DocStatus = 'O'
		And CompanyId = @CompanyId  And SolutionId = @SolutionId
		And [YEAR] =SUBSTRING(@YearMonth,0,5) And [Month] = SUBSTRING(@YearMonth,6,2)  
	insert into #RunLog values(101,'删除Salary表'+CONVERT(varchar(100),@@ROWCOUNT),GETDATE(),GETDATE(),100) 

	Delete SalaryStatus
	Where Canceled = 'N' And Closed = 'N' And DocStatus = 'O' --And Approve = 'N'
		And CompanyId = @CompanyId  And SolutionId = @SolutionId
		And [YEAR] =SUBSTRING(@YearMonth,0,5) And [Month] = SUBSTRING(@YearMonth,6,2)  
	insert into #RunLog values(102,'删除SalaryStatus表'+CONVERT(varchar(100),@@ROWCOUNT),GETDATE(),GETDATE(),100) 

	UPDATE #RunLog SET EndDate = GETDATE(),UsedTime = DATEDIFF(MS,StartDate,GETDATE()) Where RowId = 2
	------------------------------------------------------------------------------------------
	------------------------------------------------------------------------------------------
	Print N'获取需要发薪水的人员（在职，已离职，临时）'
	Insert Into #RunLog (RowId,Content,StartDate) Values (3,N'获取需要发薪水的人员（非离职）',GETDATE())

	--薪资状态表(该方案下有几个记账公司需要添加几条记录)
	select B.InvCompanyId into #SSwithInvcmp 
	from SalarySolutionLine A 
		left join Employee B on A.EmployeeId=B.EmployeeId 
	where A.DocEntry=@SolutionId  
		and /*非离职*/B.EmployeeStatus<>'L' 
	group by B.InvCompanyId

	--重新编号
	select  ROW_NUMBER() over(order by InvCompanyId) as Rnum ,(select ISNULL(MAX(DocEntry),0) from SalaryStatus) as DocEntry ,(select ISNULL(MAX(DocEntry),0) from SalaryStatus) as DocNum ,'SalaryStatus'as ObjType ,-1 as CreatorId ,GetDate() as CreateDate ,null as UpdatorId ,null as UpdateDate ,1 as [Version] ,@CompanyId as CompanyId ,'N' as Canceled ,'N' as Closed ,'O' as DocStatus ,'N' as Approve ,null as ApproveStatus ,null as ApproveComments ,null as ApproveNoteEntry ,null as Remarks ,SUBSTRING(@YearMonth,0,5) as [Year] ,SUBSTRING(@YearMonth,6,2) as [Month] ,@SolutionId as SolutionId ,InvCompanyId as InvCompanyId 
	into #_SSwithInvcmp 
	from #SSwithInvcmp
	select Rnum+DocEntry as DocEntry,Rnum+DocNum as DocNum,ObjType,CreatorId,CreateDate,UpdatorId,UpdateDate,[Version],CompanyId,Canceled,Closed,DocStatus,Approve,ApproveStatus,ApproveComments,ApproveNoteEntry,Remarks,[Year],[Month],SolutionId,InvCompanyId 
	into #__SSwithInvcmp 
	from #_SSwithInvcmp

	Insert Into SalaryStatus (DocEntry,DocNum,ObjType,CreatorId,CreateDate,UpdatorId,UpdateDate,[Version],CompanyId,Canceled,Closed,DocStatus,Approve,ApproveStatus,ApproveComments,ApproveNoteEntry,[Year],[Month],SolutionId,InvCompanyId)
	select DocEntry,DocNum,ObjType,CreatorId,CreateDate,UpdatorId,UpdateDate,[Version],CompanyId,Canceled,Closed,DocStatus,Approve,ApproveStatus,ApproveComments,ApproveNoteEntry,[Year],[Month],SolutionId,InvCompanyId 
	from #__SSwithInvcmp

  
	--获取需要发薪水的人员（薪资方案中定义的发薪人员）
	Insert Into Salary (DocEntry,DocNum,ObjType,CreatorId,CreateDate,UpdatorId,UpdateDate,[Version],CompanyId,Canceled,Closed,DocStatus,Remarks,[Year],[Month],EmployeeId,SolutionId)
	Select ROW_NUMBER() over(order by T1.EmployeeId) + (Select ISNULL(MAX(DocEntry),0) + 1 From Salary) DocEntry
		,ROW_NUMBER() over(order by T1.EmployeeId) + (Select ISNULL(MAX(DocEntry),0) + 1 From Salary) DocNum
		,'Salary',-1,getdate(),null,null,1,T1.CompanyId,'N','N','O',null
		,SUBSTRING(@YearMonth,0,5),SUBSTRING(@YearMonth,6,2),T1.EmployeeId
		,@SolutionId
	From SalarySolutionLine T2
		LEFT JOIN Employee  T1 On T2.EmployeeId = T1.EmployeeId
	where T1.CompanyId = @CompanyId And T2.DocEntry = @SolutionId
		And T1.EmployeeStatus <> 'L'

	Insert Into SalaryLine (DocEntry,LineNum,ObjType,VisOrder,[Version],Remarks,LineStatus,Closed,Canceled,FieldCode,FieldName,[Value],IsShowInClient)
	Select T0.DocEntry,ROW_NUMBER() Over(partition by T0.DocEntry Order by T1.VisOrder),'Salary'
		,ROW_NUMBER() Over(partition by T0.DocEntry Order by T1.VisOrder),1,null,'O','N','N',T1.FieldCode,T1.FieldName,0,T1.IsShowInClient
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
	Print N'期末需要清除选项-归零'
	declare @IsClear char(1)
	declare @CumulClearMonth varchar(30)
	select @IsClear=CumulIsClear,@CumulClearMonth=CumulClearMonth from Initialize where CompanyId=@CompanyId and Activated='Y'
	if ISNULL(@IsClear,'')='' or ISNULL(@CumulClearMonth,'')=''
	begin
	Set @message = '初始化表异常,请联系管理员';
	RAISERROR (@message,20,1);
	end
  
	if @IsClear='Y'
	begin
	declare @monthNum int
	select @monthNum=MONTH(@YearMonth+'-01')
	if CAST(@CumulClearMonth as int)=CAST(@monthNum as int)
	begin
	-------------------------------------------------开始清零-------------------------
	Update T1 SET T1.Value = 0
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
		And T2.CumulIsClear='Y'
	-------------------------------------------------结束清零-------------------------
	end
	end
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
		Update T1 SET T1.Value = ISNULL((Select SUM(TT0.'+@value+')  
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
  
	SET @SQL='Update T1 SET T1.Value = (Select '+ REPLACE(REPLACE(@value,'@StartDate',Convert(nvarchar(10),@StartDate,121)),'@EndDate',Convert(nvarchar(10),@EndDate,121)) + ' From V_SalaryFormulaTemp  Where DocEntry = T0.DocEntry)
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
 
	declare @index int
	set @index=0
	declare @total int
	select @total=count(*) from #SalaryTempSQL
	Declare RunSQLCursor Cursor For
	Select FieldCode,FieldName,[SQL] From #SalaryTempSQL order by VisOrder
	Open RunSQLCursor
	Fetch Next From RunSQLCursor Into @FieldCode,@FieldName,@SQL
	while @@FETCH_STATUS=0
	BEGIN
	print CAST(@index as varchar(100))+'---------------------开始------------------------'+CAST(@total as varchar(100))
	print @FieldCode + ' -- ' + @FieldName
	print @SQL
	EXEC(@SQL)
	Fetch Next From RunSQLCursor Into @FieldCode,@FieldName,@SQL
	set @index=@index+1
	print '----------------------结束-----------------------'
	End
	close RunSQLCursor
	deallocate RunSQLCursor
	--select * from #SalaryTempSQL
	--print '跳出游标'
	--select * from V_SalaryFormulaTemp
 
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
