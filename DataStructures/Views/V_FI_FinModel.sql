ALTER VIEW [dbo].[V_FI_FinModel]
AS
SELECT   m.DocEntry, m.DocNum, m.ObjType, m.CreatorId, m.CreateDate, m.UpdatorId, m.UpdateDate, m.Version, m.Canceled, 
                m.Closed, m.DocStatus, m.CompanyId, m.Remarks, m.InvCompanyId, m.InvOrganizationCode, m.BaseType, m.TempId, 
                m.TempName, m.TempGroup, m.JeType, m.JeExtType, m.PostingBy, m.Abstract, m.AbstractForm, m.JeBills, 
                m.JeBillsForm, m.ActCode, m.Ref1, m.Ref2, m.Ref3, b.Name AS PostingByName
FROM      dbo.FI_FinModel AS m LEFT OUTER JOIN
                dbo.BusinessObjectDateField AS b ON m.BaseType = b.BusinessObject AND m.PostingBy = b.Field
GO