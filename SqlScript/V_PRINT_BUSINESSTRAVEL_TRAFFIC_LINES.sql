ALTER VIEW V_PRINT_BUSINESSTRAVEL_TRAFFIC_LINES
AS
SELECT 
BL.DocEntry,
BL.LineNum,
Datename(MONTH,BL.DocDateStart) AS SMonth,
Datename(DAY,BL.DocDateStart) AS SDay,
Datename(HOUR,BL.DocDateStart) AS SHour,
BL.StartPlace,
Datename(MONTH,BL.DocDateArrive) AS EMonth,
Datename(DAY,BL.DocDateArrive) AS EDay,
Datename(HOUR,BL.DocDateArrive) AS EHour,
BL.ArrivePlace,
CASE BL.TrafficType 
	WHEN 'G' THEN '高铁'
	WHEN 'H' THEN '火车'
	WHEN 'B' THEN '客车'
	WHEN 'S' THEN '轮船'
	WHEN 'T' THEN '出租车'
	WHEN 'P' THEN '公交车'
	WHEN 'Z' THEN '自驾租赁'
	WHEN 'M' THEN '自驾私车'
	WHEN 'C' THEN '自驾公车'
	WHEN 'O' THEN '其他工具'
END  AS TrafficType,
BL.Count,
CAST(BL.Amount AS decimal(18,2)) AS Amount,
--CONVERT(decimal(18,2),CONVERT(decimal(18,2),DATEDIFF(HOUR,BL.DocDateStart,BL.DocDateArrive))/24) AS SEDays,
'' AS SEDays,
--CAST(BL.AllowanceAmount AS decimal(18,2)) AS AllowanceAmount
'' AS AllowanceAmount
FROM BusinesstravelLine BL
WHERE BL.DetailType='T'