Begin

	INSERT INTO [User] (UserId, ObjType, Activated, Creator, CreateDate, UserCode, UserName, [Password], SuperUser,[Version],CompanyId)
		Values (-2,'User','N',-1,GETDATE(),'SqlAuto','数据库自动创建','','N',1,'-1')
	INSERT INTO [User] (UserId, ObjType, Activated, Creator, CreateDate, UserCode, UserName, [Password], SuperUser,[Version],CompanyId)
		Values (-1,'User','N',-1,GETDATE(),'SysAuto','系统自动创建','','N',1,'-1')
	INSERT INTO [User] (UserId, ObjType, Activated, Creator, CreateDate, UserCode, UserName, [Password], SuperUser,[Version],CompanyId)
		Values (1,'User','Y',-1,GETDATE(),'manager','管理员','56b0fbc82e5050909a1fbd10de711dbd','Y',1,'-1')--/1q2w/
	UPDATE [BusinessObject] SET AutoKey = 2 Where ObjectCode = 'User'

End