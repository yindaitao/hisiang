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
A.Amount AS ARepaymentAmount, 
B.DocEntry AS BDocEntry,
B.CreateDate AS BCreateDate, 
B.ObjType AS BObjType,
'差旅费报销单' AS 'BObjTypeName',
B.FinalState AS BFinalState
FROM dbo.BusinessTravelRequestRepaymentLine AS A 
LEFT OUTER JOIN dbo.BusinessTravelRequest AS B ON A.DocEntry = B.DocEntry 
LEFT OUTER JOIN dbo.BorrowRequest AS C ON A.BorrowRequestDocEntry = C.DocEntry
WHERE B.Canceled='N'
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
A.Amount AS ARepaymentAmount, 
B.DocEntry AS BDocEntry,
B.CreateDate AS BCreateDate, 
B.ObjType AS BObjType,
'普通报销单' AS 'BObjTypeName',
B.FinalState AS BFinalState
FROM dbo.ReimbursementRequestRepaymentLine AS A 
LEFT OUTER JOIN dbo.ReimbursementRequest AS B ON A.DocEntry = B.DocEntry 
LEFT OUTER JOIN dbo.BorrowRequest AS C ON A.BorrowRequestDocEntry = C.DocEntry
WHERE B.Canceled='N'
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
A.Amount AS ARepaymentAmount, 
B.DocEntry AS BDocEntry,
B.CreateDate AS BCreateDate, 
B.ObjType AS BObjType,
'还款单' AS 'BObjTypeName',
B.FinalState AS BFinalState
FROM dbo.RepaymentRequestLine AS A 
LEFT OUTER JOIN dbo.RepaymentRequest AS B ON A.DocEntry = B.DocEntry 
LEFT OUTER JOIN dbo.BorrowRequest AS C ON A.BorrowRequestDocEntry = C.DocEntry
WHERE B.Canceled='N'