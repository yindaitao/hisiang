Begin

	INSERT INTO [User] (UserId, ObjType, Activated, CreatorId, CreateDate, UserCode, UserName, [Password],[Version],CompanyId,UserType)
		Values (-2,'User','N',-1,GETDATE(),'SqlAuto','数据库自动创建','',1,'-1','UR')
	INSERT INTO [User] (UserId, ObjType, Activated, CreatorId, CreateDate, UserCode, UserName, [Password],[Version],CompanyId,UserType)
		Values (-1,'User','N',-1,GETDATE(),'SysAuto','系统自动创建','',1,'-1','UR')
	INSERT INTO [User] (UserId, ObjType, Activated, CreatorId, CreateDate, UserCode, UserName, [Password],[Version],CompanyId,UserType)
		Values (1,'User','Y',-1,GETDATE(),'manager','管理员','56b0fbc82e5050909a1fbd10de711dbd',1,'-1','MA')--/1q2w/
	UPDATE [BusinessObject] SET AutoKey = 2 Where ObjectCode = 'User'

End