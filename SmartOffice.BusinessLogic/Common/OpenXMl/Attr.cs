using MagicBox.Common.WebApi;
using NewMediaOperationalPlatform.BusinessLogic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MagicBox.BusinessLogic
{
    public class Attr<UI>
         where UI : new()
    {
        public UI obj;
        public FilesAttribute files;
    }

    public class AttrP
    {
        public WebApiRequest obj;
        public FilesAttribute files;
    }
}
