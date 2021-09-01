using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MagicBox.Log;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 商机
    /// </summary>
    public class CaseManager : DocumentData<Case>
    {
        /// <summary>
        /// 线索转商机
        /// </summary>
        /// <param name="DocEntry"></param>
        /// <returns></returns>
        public WebApiResponse ChanceToCase(int DocEntry, int CurrentUserId)
        {
            try
            {
                var cri = new Criteria();
                var con = cri.Conditions.New();
                con.FieldName = "DocEntry";
                con.Operation = emOperateSymbol.EQUAL;
                con.ConditionValue = DocEntry;
                var parser = new BusinessObjectParser();
                var result = parser.Search<IChance>(cri);
                var chance = result.BusinessObjects.FirstOrDefault();
                var caseObj = new Case();
                caseObj.CompanyId = chance.CompanyId;
                caseObj.CreatorId = chance.DirectorId.Value;
                caseObj.BaseType = chance.BaseType;
                caseObj.BaseEntry = chance.BaseEntry;
                caseObj.Subject = chance.ChanceName;
                var ssResult = parser.Search<ISalesSolution>();
                var solution = ssResult.BusinessObjects.LastOrDefault();
                foreach (var line in solution.SalesSolutionStages)
                {
                    var caseStage = caseObj.CaseStages.New();
                    caseStage.LineNum = caseObj.CaseStages.Count();
                    caseStage.SolutionCode = line.Code;
                    caseStage.Stage = line.Stage;
                    caseStage.Rate = line.Rate;
                    caseStage.Remarks = line.Remarks;
                    foreach (var subline in line.SalesSolutionContents)
                    {
                        var stagecontent = caseStage.CaseContents.New();
                        stagecontent.ParentLineNum = caseStage.LineNum;
                        stagecontent.LineNum = caseStage.CaseContents.Count();
                        stagecontent.SolutionCode = subline.Code;
                        stagecontent.Item = subline.Item;
                        stagecontent.Content = subline.Content;
                        stagecontent.IsToDo = subline.IsToDo;
                    }
                }

                parser.BeginTransaction();
                try
                {
                    chance.ChanceStatus = Enumerator.emChanceStatus.Case;
                    var chanceResult = parser.Save<IChance>(chance);
                    if (chanceResult.ResultFlag == false) throw new Exception(chanceResult.ResultMessage);
                    var caseResult = parser.Save<ICase>(caseObj);
                    if (caseResult.ResultFlag == false) throw new Exception(caseResult.ResultMessage);
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                }
                catch (Exception ex)
                {
                    parser.EndTransaction(MagicBox.Database.TransactionOptions.Rollback);
                    throw ex;
                }
                return new WebApiResponse
                {
                    RecordCount = 1,
                    data = caseObj.DocEntry.ToString()
                };
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
