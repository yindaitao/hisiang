
alter View WriteOffForBorrow
AS
Select T0.DocEntry,'»¹¿îµ¥' ObjType,T0.CreateDate,T0.CreatorId,T0.CompanyId,T0.OrganizationCode,T0.InvCompanyId,T0.InvOrganizationCode
	,T1.BaseEntry BorrowEntry
	,T2.BaseEntry BorrowRequestEntry
	,T1.Amount
from Repayment T0
	LEFT JOIN RepaymentLine T1 On T0.DocEntry = T1.DocEntry
	LEFT JOIN Borrow T2 On T1.BaseType = T2.ObjType And T1.BaseEntry = T2.DocEntry
Where T0.FinalState = 'F'
	And T0.Closed = 'Y' And T0.DocStatus = 'C'