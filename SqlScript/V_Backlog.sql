
ALTER View Backlog
AS


--普通报销待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode,'' IsInspectAgain,'' FinalState,'' isCFO
	from ReimbursementRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--普通报销(财务)待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,'' CreatorId,T0.OrganizationCode,T0.IsInspectAgain,T0.FinalState,'Y' isCFO
	from Reimbursement T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--差旅报销待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode,'' IsInspectAgain,'' FinalState,'' isCFO
	from BusinesstravelRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--差旅报销(财务)待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,'' CreatorId,T0.OrganizationCode,T0.IsInspectAgain,T0.FinalState,'Y' isCFO
	from Businesstravel T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--借款申请待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode,'' IsInspectAgain,'' FinalState,'' isCFO
	from BorrowRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--借款申请(财务)待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,'' CreatorId,T0.OrganizationCode,T0.IsInspectAgain,T0.FinalState,'Y' isCFO
	from Borrow T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--还款申请待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode,'' IsInspectAgain,'' FinalState,'' isCFO
	from RepaymentRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--还款申请(财务)待处理项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,'' CreatorId,T0.OrganizationCode,T0.IsInspectAgain,T0.FinalState,'Y' isCFO
	from Repayment T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

UNION ALL

--待审批项
select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,U.OrganizationCode,'' IsInspectAgain,'' FinalState,'' isCFO
	from ApprovalNote T0 
	left join [User] U on T0.Originator=U.UserId
	where t0.Canceled = 'N' And ISNULL(T0.ApproveStatus,'N') = 'P' And T0.Closed = 'N' And T0.DocStatus = 'O'