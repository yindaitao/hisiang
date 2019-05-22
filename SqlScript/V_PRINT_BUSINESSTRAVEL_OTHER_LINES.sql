ALTER VIEW V_PRINT_BUSINESSTRAVEL_OTHER_LINES
AS
SELECT 
BL.DocEntry,
BL.LineNum,
BL.Count,
CAST(BL.Amount AS decimal(18,2)) AS Amount,
0 AS AllowanceAmount,
BL.ReimbursementTypeCode,
TR.ReimbursementTypeName
FROM BusinesstravelLine BL
LEFT JOIN ReimbursementType TR ON BL.ReimbursementTypeCode=TR.ReimbursementTypeCode
WHERE BL.DetailType='O'