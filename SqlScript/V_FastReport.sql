
Create View FastReport
AS
	select ReportId,ReportSQL,ReportPath from PrintReport T0
	Where T0.ReportType = 'D'
	UNION ALL
	select ReportId,T1.ReportContent,ReportPath from PrintReport T0
		LEFT JOIN Report T1 On T0.DocType = T1.DocEntry
	Where T0.ReportType = 'R'