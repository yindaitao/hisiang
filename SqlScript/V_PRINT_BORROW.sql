ALTER VIEW V_PRINT_BORROW
AS
SELECT 
B.DocEntry, 
CAST(DATEPART(YYYY, GETDATE()) AS VARCHAR(4)) + '年    ' + CAST(DATENAME(MM, GETDATE()) AS VARCHAR(2)) + '月    ' + CAST(DATENAME(DAY, GETDATE()) AS VARCHAR(2)) + '日' AS CurrentDate,
B.CostTypeCode,
CT.CostTypeName,
B.InvCompanyId,
BS.BranchName,
BS.Name,
B.InvOrganizationCode,
O.Name AS OrgName,
CAST(B.Amount AS decimal(18,2)) AS Amount,
DBO.toUppercaseRMB(B.Amount) AS BigAmount,
dbo.getApprovalUserAndDate(B.BaseEntry) AS ApprovalInfo,
dbo.Fun_GetStrArrayStrOfIndex(replace(dbo.getApprovalUserAndDate(B.BaseEntry),'  ','-'),'-',1) AS FirstSH,
dbo.Fun_GetStrArrayStrOfIndex(replace(dbo.getApprovalUserAndDate(B.BaseEntry),'  ','-'),'-',2) AS SecondSH,
B.CreatorId,
U.UserName,
B.CreateDate,
B.UpdateDate,
dbo.Fun_GetStrArrayStrOfIndex(dbo.Fun_GetStrArrayStrOfIndex(CONVERT(varchar(100),B.UpdateDate, 23),' ',1),'-',1)+'  年'+dbo.Fun_GetStrArrayStrOfIndex(dbo.Fun_GetStrArrayStrOfIndex(CONVERT(varchar(100),B.UpdateDate, 23),' ',1),'-',2)+'  月'+dbo.Fun_GetStrArrayStrOfIndex(dbo.Fun_GetStrArrayStrOfIndex(CONVERT(varchar(100),B.UpdateDate, 23),' ',1),'-',3)+'  日' AS FinishDate, 
B.InspectUserId,
_U.UserName AS InspectUserName,
B.Remarks
FROM Borrow B
LEFT JOIN CostType CT ON B.CostTypeCode=CT.CostTypeCode
LEFT JOIN BusinessPartner BS ON B.InvCompanyId=BS.DocEntry
LEFT JOIN Organization O ON B.InvOrganizationCode=O.Code
LEFT JOIN [User] U ON B.CreatorId=U.UserId
LEFT JOIN [User] _U ON B.InspectUserId=_U.UserId