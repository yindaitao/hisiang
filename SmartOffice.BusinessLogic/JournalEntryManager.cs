using SmartOffice.Models;
using MagicBox.BusinessLogic;
using MagicBox.Common.WebApi;
using MagicBox.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.BusinessLogic
{
    /// <summary>
    /// 凭证模拟数据
    /// </summary>
    public class JESimulationDataManager : MasterData<IJESimulationData>
    {
    }

    /// <summary>
    /// 凭证模拟数据
    /// </summary>
    public class JESimulationDataCashFlowManager : MasterData<IJESimulationDataCashFlow>
    {
    }

    /// <summary>
    /// 财务凭证
    /// </summary>
    public class JournalEntryManager : DocumentData<JournalEntry>
    {
    }
}
