
Create view [JournalEntry-Rimebursement]
as
	select 'Reimbursement' ObjType,T0.DocEntry,t0.ReimbursementTypeCode,t0.ReimbursementTypeName
			,t0.VatCode,t0.VatName,t0.VatRate,t0.InvoiceType
			,t1.JEType,t1.JETypeName,t1.Amount AmountVatAfter,Round(t1.Amount / (1 + t0.VatRate),2,2) AmountVatBefore,t1.Amount-Round(t1.Amount / (1 + t0.VatRate),2,2) Vat
	from (
			select T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName
			,t0.VatCode,t2.Name VatName,t0.VatRate,t2.InvoiceType
			,SUM(t0.Amount) Amount
			from ReimbursementLine t0
				left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
				left join Vat t2 on t0.VatCode = t2.Code
			group by T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,t0.VatCode,t2.Name,t0.VatRate,t2.InvoiceType

		) t0
		left join (
			select t0.DocEntry,t1.JEType
				,Case t1.JEType 
					When 'M' then '管理费用' 
					when 'S' Then '销售费用'
				 End JETypeName
				,SUM(t0.Amount) Amount
			from ReimbursementDividingLine t0
				left join Organization t1 on t0.InvOrganizationCode = t1.Code
			group by T0.DocEntry,t1.JEType
	) t1 on t0.DocEntry = t1.DocEntry

alter View [dbo].[JournalEntryView]
as

		select t0.ObjType,t0.DocEntry,t0.ReimbursementTypeCode Code,t0.ReimbursementTypeName Name
			,T0.AmountVatBefore Amount
			,T0.JEType
			,T0.JETypeName
		from [JournalEntry-Rimebursement] t0
		--where DocEntry = 36

		UNION ALL

		select t0.ObjType,t0.DocEntry,T0.VatCode Code,T0.VatName Name
			,SUM(ISNULL(T0.Vat,0)) Amount
			,NULL JEType
			,NULL JETypeName
		from [JournalEntry-Rimebursement] t0
		where T0.VatRate > 0 --And T0.DocEntry = 36
		Group by t0.ObjType,T0.DocEntry,T0.VatCode,T0.VatName

		UNION ALL

		select 'Reimbursement' ObjType,T0.DocEntry,t0.CommiessionCurrency Code,'手续费' Name
			,t0.Commiession Amount
			,NULL JEType
			,NUll JETypeName
		from Reimbursement t0
		Where T0.Commiession > 0

UNION ALL
		--管理费用，销售费用
		select 'BusinessTravel' ObjType,T0.DocEntry,t0.ReimbursementTypeCode Code,t1.ReimbursementTypeName Name
			,SUM(Round((Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End) / (1 + t0.VatRate),2,2)) Amount
			,T4.JEType
			,Case T4.JEType 
				When 'M' then '管理费用' 
				when 'S' Then '销售费用'
			 End JETypeName
		from BusinessTravelLine t0
			left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
			left join Vat t2 on t0.VatCode = t2.Code
			left JOIN BusinessTravel T3 On T0.DocEntry = t3.DocEntry
			LEFT JOIN Organization T4 On T3.InvOrganizationCode = T4.Code
		--where t0.DocEntry = 1
		group by T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,T4.JEType

		UNION ALL

		select 'BusinessTravel' ObjType,T0.DocEntry,T2.Code,T2.Name
			,SUM((Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End) - Round((Case when T0.TrafficType = 'A' Then ISNULL(t0.AmountVat,T0.Amount) Else T0.Amount End) / (1 + T0.VatRate),2,2)) Amount
			,NULL JEType
			,NUll JETypeName
		from BusinessTravelLine t0
			left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
			left join Vat t2 on t0.VatCode = t2.Code
			left JOIN BusinessTravel T3 On T0.DocEntry = t3.DocEntry
			LEFT JOIN Organization T4 On T3.InvOrganizationCode = T4.Code
		Where T0.VatRate <> 0
			-- and t0.DocEntry = 1
		group by T0.DocEntry,T2.Code,T2.Name
		UNION ALL
		select 'BusinessTravel' ObjType,T0.DocEntry,t0.CommiessionCurrency Code,'手续费' Name
			,t0.Commiession Amount
			,NULL JEType
			,NUll JETypeName
		from BusinessTravel t0
		Where T0.Commiession > 0


select * from [JournalEntry] where DocEntry = 2
select * from [JournalEntry-1] where DocEntry = 1


