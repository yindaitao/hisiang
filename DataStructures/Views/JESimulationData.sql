Create View AccountCode
AS
SELECT T.AcctCode,T.AcctName
FROM (
	select AcctCode,AcctName FROM JESetting
	UNION ALL
	select XAcctCode,XAcctName FROM JESetting
	UNION ALL
	select JAcctCode,JAcctName FROM JESetting
	UNION ALL
	select CAcctCode,CAcctName FROM JESetting
	UNION ALL
	SELECT AcctCode,AcctName FROM JESettingLine
) T
Where ISNULL(T.AcctCode,'') <> ''
Group By T.AcctCode,T.AcctName

go

alter View JournalEntryViewBT
AS
		--管理费用，销售费用
		Select T3.CompanyId,T3.InvCompanyId,T3.ObjType,T0.DocEntry,'A'[Type],t0.ReimbursementTypeCode Code,t1.ReimbursementTypeName Name
			,SUM(Round(
					Case When T2.InvoiceType = 'D'
				
						Then (((Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End) / (1 + t0.VatRate)))

						Else
							(Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End)
					End
			,2,2)) Debit,NULL Credit
			,T4.JEType
			,Case T4.JEType 
				When 'M' then '管理费用' 
				when 'S' Then '销售费用'
			 End JETypeName
		From BusinessTravelLine t0
			left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
			left join Vat t2 on t0.VatCode = t2.Code
			left JOIN BusinessTravel T3 On T0.DocEntry = t3.DocEntry
			LEFT JOIN Organization T4 On T3.InvOrganizationCode = T4.Code
		--Where t0.DocEntry = 26
		Group by T3.CompanyId,T3.InvCompanyId,T0.DocEntry,T3.ObjType,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,T4.JEType

		
		UNION ALL
		
		Select T0.CompanyId,T0.InvCompanyId,T0.ObjType,T0.DocEntry,'B' [Type],'CCBT' Code,'出差补贴' Name
			,t0.AllowanceAmount Debit,NULL Credit
			,T2.JEType JEType
			,Case T2.JEType 
				When 'M' then '管理费用' 
				when 'S' Then '销售费用'
			 End JETypeName
		From BusinessTravel t0
			LEFT JOIN [User] T1 On T0.CreatorId = T1.UserId
			LEFT JOIN [Organization] T2 On T1.OrganizationCode = T2.Code
		Where T0.AllowanceAmount > 0
			--and t0.DocEntry = 26

			
		UNION ALL
		
		--增值税
		SELECT TT.CompanyId,TT.InvCompanyId,TT.ObjType,TT.DocEntry,'C' [Type],NULL Code,'增值税' Name
			,(

					Select SUM((Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End) - Round((Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End) / (1 + T0.VatRate),2,2)) Amount
					From BusinessTravelLine t0
						left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
						left join Vat t2 on t0.VatCode = t2.Code
						left JOIN BusinessTravel T3 On T0.DocEntry = t3.DocEntry
						LEFT JOIN Organization T4 On T3.InvOrganizationCode = T4.Code
					Where T2.InvoiceType = 'D'
						 and t0.DocEntry = TT.DocEntry
					Group by T0.DocEntry--,T2.Code,T2.Name
		
			 ) Deibt
			 ,NULL Credit
			,NULL JEType
			,NUll JETypeName
		FROM BusinessTravel TT
		--Where TT.DocEntry = 26

		UNION ALL

		select T0.CompanyId,T0.InvCompanyId,T0.ObjType,T0.DocEntry,'D' [Type],null Code,'手续费' Name
			,t0.Commiession Deibt,NULL Credit
			,NULL JEType
			,'财务费用' JETypeName
		from BusinessTravel t0
		Where T0.Commiession > 0
		--and t0.DocEntry = 26

		UNION ALL

		--总费用
		
		select T0.CompanyId,T0.InvCompanyId,T0.ObjType,T0.DocEntry,'E' [Type],null Code,'差旅费' Name
			,NULL Debit,t0.ReimbursementAmount Credit
			,NULL JEType
			,NULL JETypeName
		from BusinessTravel t0

go

Create View JournalEntryViewWithInAcctForBT
AS
	Select T0.*
		,Case T0.Type 
			When 'A' Then T2.AcctCode
			When 'B' Then T2.AcctCode
			When 'C' Then T1.JAcctCode 
			When 'D' Then T1.CAcctCode
			When 'E' Then T1.AcctCode
		End AcctCode
		,Case T0.Type 
			When 'A' Then T2.AcctName
			When 'B' Then T2.AcctName
			When 'C' Then T1.JAcctName 
			When 'D' Then T1.CAcctName
			When 'E' Then T1.AcctName
		End AcctName
	From journalEntryViewBt T0 
		LEFT JOIN JESetting T1 On T0.CompanyId = T1.CompanyId And T0.InvCompanyId = T1.InvCompanyId
		LEFT JOIN JESettingLine T2 On T1.JECode = T2.JECode And T0.Code = T2.ReimbursementTypeCode And T0.JEType = T2.JEType
	Where (ISNULL(Debit,0) <> 0 OR ISNULL(Credit,0) <> 0) 

go

alter View JournalEntryViewWithInAcctGroupByAcctForBT
AS
	SELECT T0.CompanyId,T0.InvCompanyId,T0.ObjType,T0.DocEntry
		,Case When SUM(ISNULL(T0.Debit,0)) =0 then null else SUM(ISNULL(T0.Debit,0)) End Debit
		,Case When SUM(ISNULL(T0.Credit,0)) = 0 then null else SUM(ISNULL(T0.Credit,0)) End Credit
		,T0.AcctCode,T0.AcctName
	FROM (
		Select T0.*
			,Case T0.Type 
				When 'A' Then T2.AcctCode
				When 'B' Then T2.AcctCode
				When 'C' Then T1.JAcctCode 
				When 'D' Then T1.CAcctCode
				When 'E' Then T1.AcctCode
			End AcctCode
			,Case T0.Type 
				When 'A' Then T2.AcctName
				When 'B' Then T2.AcctName
				When 'C' Then T1.JAcctName 
				When 'D' Then T1.CAcctName
				When 'E' Then T1.AcctName
			End AcctName
		From journalEntryViewBt T0 
			LEFT JOIN JESetting T1 On T0.CompanyId = T1.CompanyId And T0.InvCompanyId = T1.InvCompanyId
			LEFT JOIN JESettingLine T2 On T1.JECode = T2.JECode And T0.Code = T2.ReimbursementTypeCode And T0.JEType = T2.JEType
		Where (ISNULL(Debit,0) <> 0 OR ISNULL(Credit,0) <> 0) 
	) T0
	Group by T0.CompanyId,T0.InvCompanyId,T0.ObjType,T0.DocEntry,T0.AcctCode,T0.AcctName


go

Create View JESimulationData
AS
	SELECT * From JournalEntryViewWithInAcctGroupByAcctForBT
