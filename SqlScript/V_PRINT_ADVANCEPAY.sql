ALTER VIEW V_PRINT_ADVANCEPAY
AS
SELECT   TREIM.DocEntry, CAST(DATEPART(YYYY, GETDATE()) AS VARCHAR(4)) + '年    ' + CAST(DATENAME(MM, GETDATE()) AS VARCHAR(2)) + '月    ' + CAST(DATENAME(DAY, GETDATE()) AS VARCHAR(2)) + '日' AS CurrentDate, 
                TREIM.InvCompanyId,
				TBRANSET.BranchName, 
				TBRANSET.Name, 
				TREIM.PayToCompanyId, 
                _TBRANSET.BranchName AS PayToFullName, 
				_TBRANSET.Name AS PayToName, 
				TREIM.CostTypeCode, 
                TRT.CostTypeName, 
				TREIM.Remarks, 
				TREIM.Instructions, 
				CONVERT(decimal(18, 2), TREIM.Amount) AS Amount, 
                dbo.toUppercaseRMB(TREIM.Amount) AS BigAmount, 
				CASE WHEN ISNULL(TREIM.Amount, 0) >= 100000 THEN '马羽农' WHEN ISNULL(TREIM.Amount, 0) < 100000 THEN '' END AS BigLeader, 
				TREIM.InspectUserId, 
                TU.UserName AS InspectUserName, 
				dbo.getApprovalUserAndDate(TREIM.BaseEntry) AS ApprovalInfo, 
				TREIM.CreatorId, 
                _TU.UserName AS RequestUserName
FROM      dbo.AdvancePay AS TREIM LEFT OUTER JOIN
                dbo.BusinessPartner AS TBRANSET ON TREIM.InvCompanyId = TBRANSET.DocEntry LEFT OUTER JOIN
                dbo.BusinessPartner AS _TBRANSET ON TREIM.PayToCompanyId = _TBRANSET.DocEntry LEFT OUTER JOIN
                dbo.CostType AS TRT ON TREIM.CostTypeCode = TRT.CostTypeCode LEFT OUTER JOIN
                dbo.[User] AS TU ON TREIM.InspectUserId = TU.UserId LEFT OUTER JOIN
                dbo.[User] AS _TU ON TREIM.CreatorId = _TU.UserId