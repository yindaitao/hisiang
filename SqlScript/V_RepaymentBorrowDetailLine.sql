ALTER VIEW RepaymentBorrowDetailLine
AS
SELECT   
C.DocEntry, 
C.DocEntry AS LineNum, 
C.ObjType, 
A.VisOrder, 
A.Version, 
A.Remarks, 
A.LineStatus, 
A.LineStatus AS ALineStatus, 
A.Canceled, 
A.Closed, 
A.DocEntry AS ADocEntry, 
A.LineNum AS ALineNum, 
A.RepaymentAmount AS ARepaymentAmount, 
B.DocEntry AS BDocEntry,
B.CreateDate AS BCreateDate, 
B.ObjType AS BObjType,
'差旅费报销单' AS 'BObjTypeName',
B.FinalState AS BFinalState
FROM      
dbo.BusinesstravelRequestRepaymentLine AS A 
LEFT OUTER JOIN dbo.BusinesstravelRequest AS B ON A.DocEntry = B.DocEntry 
LEFT OUTER JOIN dbo.BorrowRequest AS C ON A.BorrowRequestDocEntry = C.DocEntry

UNION ALL

SELECT   
C.DocEntry, 
C.DocEntry AS LineNum, 
C.ObjType, 
A.VisOrder, 
A.Version, 
A.Remarks, 
A.LineStatus, 
A.LineStatus AS ALineStatus, 
A.Canceled, 
A.Closed, 
A.DocEntry AS ADocEntry, 
A.LineNum AS ALineNum, 
A.RepaymentAmount AS ARepaymentAmount, 
B.DocEntry AS BDocEntry,
B.CreateDate AS BCreateDate, 
B.ObjType AS BObjType,
'普通报销单' AS 'BObjTypeName',
B.FinalState AS BFinalState
FROM      
dbo.ReimbursementRequestRepaymentLine AS A 
LEFT OUTER JOIN dbo.ReimbursementRequest AS B ON A.DocEntry = B.DocEntry 
LEFT OUTER JOIN dbo.BorrowRequest AS C ON A.BorrowRequestDocEntry = C.DocEntry