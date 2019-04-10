
Create View Backlog
AS
	select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks
	from ReimbursementRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'
	UNION ALL
	select T0.ObjType BaseType,T0.DocEntry,T0.CreateDate,T0.Remarks
	from LeaveRequest T0
	where t0.Canceled = 'N' And ISNULL(T0.Approve,'N') = 'N' And T0.Closed = 'N' And T0.DocStatus = 'O'