ALTER PROC [dbo].[P_PRINT_BUSINESSTRAVIL_BY_DOCENTRY]
@DocEntry varchar(100)
AS
DECLARE @COVDOCENTRY INT
SET @COVDOCENTRY=CAST(@DocEntry AS INT)
--SELECT * FROM V_PRINT_BUSINESSTRAVEL WHERE DocEntry=@COVDOCENTRY;
SELECT * FROM (select * from 
(
 select ROW_NUMBER() over(order by docentry) [id],* from V_PRINT_BUSINESSTRAVEL_TRAFFIC_LINES WHERE DocEntry=@COVDOCENTRY
) T
 full join
(
select ROW_NUMBER() over(order by docentry) [oid],
OT.DocEntry AS ODocEntry,
OT.AllowanceAmount AS OAllowanceAmount,
OT.Amount AS OAmount,
OT.Count AS OCount,
OT.LineNum AS OLineNum,
OT.ReimbursementTypeCode AS OReimbursementTypeCode,
OT.ReimbursementTypeName AS OReimbursementTypeName
from V_PRINT_BUSINESSTRAVEL_OTHER_LINES OT WHERE DocEntry=@COVDOCENTRY
) T1 on T.id=T1.oid
 union all
 select null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null
 from
 (select number from master..spt_values where type='p' and number >0) bb,
 (select count(*) 'totalcn',
        CASE WHEN COUNT(*)%6.0 <>0 
        THEN 6-COUNT(*)%6.0
        ELSE 0 END as 'maxcn'
 from (
  select * from 
(
 select ROW_NUMBER() over(order by docentry) [id],* from V_PRINT_BUSINESSTRAVEL_TRAFFIC_LINES WHERE DocEntry=@COVDOCENTRY
) T
 full join
(
select ROW_NUMBER() over(order by docentry) [oid],
OT.DocEntry AS ODocEntry,
OT.AllowanceAmount AS OAllowanceAmount,
OT.Amount AS OAmount,
OT.Count AS OCount,
OT.LineNum AS OLineNum,
OT.ReimbursementTypeCode AS OReimbursementTypeCode,
OT.ReimbursementTypeName AS OReimbursementTypeName
from V_PRINT_BUSINESSTRAVEL_OTHER_LINES OT WHERE DocEntry=@COVDOCENTRY
) T1 on T.id=T1.oid
 ) TT
  ) cc --WHERE TT.DocEntry=@COVDOCENTRY
 where bb.number<=cc.maxcn) TA