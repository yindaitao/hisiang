
alter View Backlog
AS
	select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode
	from ReimbursementRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'
	
	UNION ALL
	select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,(select Tu.OrganizationCode from [User] Tu where Tu.UserId=T0.CreatorId) as OrganizationCode
	from LeaveRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

	UNION ALL
	select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode
	from ExpendRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'

	UNION ALL
	select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks,T0.CreatorId,T0.OrganizationCode
	from BorrowRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'
