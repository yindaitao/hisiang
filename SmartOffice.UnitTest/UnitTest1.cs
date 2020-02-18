using System;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace SmartOffice.UnitTest
{
    [TestClass]
    public class UnitTest1
    {
        [TestMethod]
        public void TestMethod1()
        {
            var assemblyFile = AppDomain.CurrentDomain.BaseDirectory + @"\ExternalDlls\SmartOffice.Approve.Hisiang.dll";
            var assembly = System.Reflection.Assembly.LoadFrom(assemblyFile);
            foreach (var type in assembly.GetTypes())
            {
                if (type.BaseType != typeof(SmartOffice.ExternalApproveServices.ApproveService)) continue;

                var instance = assembly.CreateInstance(type.FullName) as SmartOffice.ExternalApproveServices.IApproveService;
                instance.Run("", "", "");
                break;
            }
            Console.WriteLine(assembly.ToString());
        }
    }
}
