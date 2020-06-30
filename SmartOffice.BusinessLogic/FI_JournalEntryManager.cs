using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 财务凭证
    /// </summary>
    public class FI_JournalEntryManager : DocumentData<FI_JournalEntry>
    {
        public WebApiResponse CreateJournalEntry(CreateJEParaModel para)
        {
            try
            {
                var parser = new BusinessObjectParser();
                DataSet ds = parser.ExecuteDataSet("EXEC [P_CreateJE] "+ para.DocEntry + "," + para.TemplateDocEntry);
                if (int.Parse(ds.Tables[3].Rows[0]["MsgCode"].ToString()) != 0)//有错误信息
                {
                    return new WebApiResponse {
                        RecordCount = 0,
                        data = ds.Tables[3].Rows[0]["ErrMsg"]
                    };
                }
                ds.Tables[0].TableName = "FI_JournalEntry";
                ds.Tables[1].TableName = "FI_JournalEntry_Lines";
                ds.Tables[2].TableName = "FI_JournalEntry_Prjs";
                string jeStr = Newtonsoft.Json.JsonConvert.SerializeObject(ds.Tables[0]);
                FI_JournalEntry journalEntry = Newtonsoft.Json.JsonConvert.DeserializeObject<List<FI_JournalEntry>>(jeStr)[0];
                string jelineStr = Newtonsoft.Json.JsonConvert.SerializeObject(ds.Tables[1]);
                List<FI_JournalEntry_Line> jeLines = Newtonsoft.Json.JsonConvert.DeserializeObject<List<FI_JournalEntry_Line>>(jelineStr);
                string jePrjStr = Newtonsoft.Json.JsonConvert.SerializeObject(ds.Tables[2]);
                List<FI_JournalEntry_Prj> jePrjs = Newtonsoft.Json.JsonConvert.DeserializeObject<List<FI_JournalEntry_Prj>>(jePrjStr);

                foreach (FI_JournalEntry_Line line in jeLines)
                {
                    foreach (FI_JournalEntry_Prj prj in jePrjs)
                    {
                        if (line.LineNum == prj.JeLineId)//关联关系
                        {
                            line.FI_JournalEntry_Prjs.Add(prj);
                        }
                    }
                    journalEntry.FI_JournalEntry_Lines.Add(line);
                }
                List<FI_JournalEntry> list = new List<FI_JournalEntry>();
                list.Add(journalEntry);
                return new WebApiResponse {
                    RecordCount = 1,
                    data = list
                };


            }
            catch (Exception ex)
            {
                return new WebApiResponse { RecordCount = 0, data = ex.Message };
                throw;
            }

        }
        public WebApiResponse Save(FI_JournalEntry entity, int CurrentUserId)
        {
            var parser = new BusinessObjectParser();
            try
            {
                parser.BeginTransaction();
                var companyId = UserManager.GetUser(CurrentUserId, parser).CompanyId;
                entity.CompanyId = companyId;
                parser.EndTransaction(MagicBox.Database.TransactionOptions.Commit);
                var result = Save(entity, CurrentUserId, parser);//FI_JE
                if (result.RecordCount <= 0) throw new Exception(result.data.ToString());

                JournalEntry jeModel = new JournalEntry();
                jeModel.BaseEntry = entity.BaseEntry.ToString();
                jeModel.BaseType = entity.BaseType;
                jeModel.CompanyId = companyId;
                jeModel.CreateDate = entity.CreateDate;
                jeModel.CreatorId = entity.CreatorId;
                jeModel.DocDate = entity.JeDate;
                jeModel.DocNum = entity.JeNo;
                jeModel.Enter = entity.TallyerName;
                jeModel.InvCompanyId = "";
                return new WebApiResponse { };
            }
            catch (Exception ex)
            {

                throw ex;
            }
            
        }
    }
    //存储过程需要的参数
    public class CreateJEParaModel
    {
        //单据
        public int DocEntry { get; set; }
        //模板
        public int TemplateDocEntry { get; set; }
    }
}
