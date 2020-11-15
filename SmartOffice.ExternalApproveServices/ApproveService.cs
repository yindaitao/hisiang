using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartOffice.ExternalApproveServices
{
    public abstract class ApproveService : IApproveService
    {

        public abstract void Run(string BusinessType, string BusinessOrderNo, string ApproveStatus, Boolean last, string path, string Approver, string ApprovalComments = null);

        /// <summary>
        /// 获取本地配置文件的值
        /// </summary>
        /// <param name="name"></param>
        /// <returns></returns>
        public string AppSettings(string name)
        {
            var map = new System.Configuration.ExeConfigurationFileMap();
            var assembly = System.Reflection.Assembly.GetCallingAssembly();
            var uri = new Uri(System.IO.Path.GetDirectoryName(assembly.CodeBase));
            map.ExeConfigFilename = System.IO.Path.Combine(uri.LocalPath, assembly.GetName().Name + ".dll.config");
            string value = System.Configuration.ConfigurationManager.OpenMappedExeConfiguration(map, 0).AppSettings.Settings[name].Value;
            return value;
        }

    }
}
