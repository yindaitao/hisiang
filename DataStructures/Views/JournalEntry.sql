alter View JournalEntry
as
select 'Reimbursement' ObjType,T0.*,t1.JEType,t1.JETypeName,t1.Amount DividingAmount
from (
		select T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,t0.VatCode,t2.Name VatName,t0.VatRate,SUM(t0.Amount) Amount
		from ReimbursementLine t0
			left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
			left join Vat t2 on t0.VatCode = t2.Code
		group by T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,t0.VatCode,t2.Name,t0.VatRate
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

UNION ALL

select 'BusinessTravel' ObjType,T0.*,t1.JEType,t1.JETypeName,t1.Amount DividingAmount
from (
		select T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,t0.VatCode,t2.Name VatName,t0.VatRate,SUM(t0.Amount) Amount
		from BusinessTravelLine t0
			left join ReimbursementType t1 on t0.ReimbursementTypeCode = t1.ReimbursementTypeCode
			left join Vat t2 on t0.VatCode = t2.Code
		group by T0.DocEntry,t0.ReimbursementTypeCode,t1.ReimbursementTypeName,t0.VatCode,t2.Name,t0.VatRate
	) t0
	left join (
		select t0.DocEntry,t1.JEType
			,Case t1.JEType 
				When 'M' then '管理费用' 
				when 'S' Then '销售费用'
			 End JETypeName
			,SUM(t0.Amount) Amount
		from BusinessTravelDividingLine t0
			left join Organization t1 on t0.InvOrganizationCode = t1.Code
		group by T0.DocEntry,t1.JEType
) t1 on t0.DocEntry = t1.DocEntry