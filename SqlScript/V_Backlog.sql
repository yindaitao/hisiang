ALTER VIEW [dbo].[Backlog]
AS

	/*普通报销待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO,Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
		,T0.CompanyId
	FROM ReimbursementRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*普通报销(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, 0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM Reimbursement T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*差旅报销待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
					,T0.CompanyId
	FROM BusinesstravelRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*差旅报销(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, 0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM Businesstravel T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*借款申请待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
					,T0.CompanyId
	FROM BorrowRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*借款申请(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks,0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM Borrow T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*还款申请待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
					,T0.CompanyId
	FROM RepaymentRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*还款申请(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks,0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM Repayment T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL

	/*预支报销申请待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
					,T0.CompanyId
	FROM AdvancePayRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*预支(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks,0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM AdvancePay T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*付款申请待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
					,T0.CompanyId
	FROM PaymentRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*付款申请(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks,0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM Payment T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*收款申请待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.OrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.Amount AllAmount
					,T0.CompanyId
	FROM CollectionRequest T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*收款申请(财务)待处理项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks,0 CreatorId, 
					T0.OrganizationCode, T0.IsInspectAgain, T0.FinalState, 'Y' isCFO, Cast(T0.BaseEntry as nvarchar(max)) FirstDocEntry, 
					T0.Amount AllAmount
					,T0.CompanyId
	FROM Collection T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*待审批项*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, U.OrganizationCode, 
					'' IsInspectAgain, '' FinalState, '' isCFO, Cast(T0.BusinessOrderNo as nvarchar(max)) FirstDocEntry, 
					dbo.getAmountByBusinessOrderNo(T0.BusinessType, t0.BusinessOrderNo) AllAmount
					,T0.CompanyId
	FROM ApprovalNote T0 
		LEFT JOIN [User] U ON T0.Originator = U.UserId
	WHERE   t0.Canceled = 'N' AND ISNULL(T0.ApproveStatus, 'N') = 'P' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
	UNION ALL
	/*消耗申请*/ 
	SELECT T0.ObjType BaseType, T0.DocEntry, T0.CreateDate, T0.Remarks, T0.CreatorId, 
					T0.InvOrganizationCode, '' IsInspectAgain, '' FinalState, '' isCFO,Cast(T0.DocEntry as nvarchar(max)) FirstDocEntry, T0.AmountOrQuantity AllAmount
		,T0.CompanyId
	FROM DepleteDetails T0
	WHERE t0.Canceled = 'N' AND ISNULL(T0.Approve, 'N') = 'N' AND T0.Closed = 'N' AND T0.DocStatus = 'O'
GO


