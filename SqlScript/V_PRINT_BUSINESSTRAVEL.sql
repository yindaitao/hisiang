ALTER VIEW V_PRINT_BUSINESSTRAVEL
AS
SELECT 
BT.DocEntry ,
CAST(DATEPART(YYYY, GETDATE()) AS VARCHAR(4)) + 'Äê    ' + CAST(DATENAME(MM, GETDATE()) AS VARCHAR(2)) + 'ÔÂ    ' + CAST(DATENAME(DAY, GETDATE()) AS VARCHAR(2)) + 'ÈÕ' AS CurrentDate,
BT.InvOrganizationCode,
OT.Name AS OrganizationName,
BT.CreatorId,
U.UserName,
BT.Reasons,
CAST(BT.Amount AS decimal(18,2)) AS Amount,
dbo.toUppercaseRMB(BT.Amount) AS BigAmount,
CAST(BT.BorrowAmount AS decimal(18,2)) AS BorrowAmount,
CAST(BT.ReceiveAmount AS decimal(18,2)) AS ReceiveAmount,
CAST(BT.ReturnAmount AS decimal(18,2)) AS ReturnAmount,
dbo.getApprovalUserAndDate(BT.BaseEntry) AS ApprovalInfo,
BT.InspectUserId,
_U.UserName AS InspectUserName,
BT.InvCompanyId,
BS.BranchName,
BS.Name,
BT.Remarks,
CAST(BT.AllowanceAmount AS decimal(18,2)) AS AllowanceAmount,
CAST(BT.Days AS decimal(18,1))
FROM Businesstravel BT
LEFT JOIN Organization OT ON BT.InvOrganizationCode=OT.Code
LEFT JOIN [User] U ON BT.CreatorId=U.UserId
LEFT JOIN [User] _U ON BT.InspectUserId=_U.UserId
LEFT JOIN BusinessPartner BS ON BT.InvCompanyId=BS.DocEntry
