using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Xml;

namespace OfficeOpenXMLTest
{
    class XMLRead
    {
        #region 获取xml 所有表信息
        public XmlNodeList Readroot(string xmlPath)
        {
            try
            {
                //创建xmldocument对象
                XmlDocument doc = new XmlDocument();
                //根据路径加载xml文件
                doc.Load(xmlPath);
                //得到xml root根节点
                XmlElement root = doc.DocumentElement;
                //默认根节点是表结构，所以取第一个根节点所有值
                XmlNode nodes = root.ChildNodes[0];
                //得到表结构文件
                XmlNodeList element = nodes.ChildNodes;
                return element;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion

        #region 获取xml table 列节点
        public XmlNodeList ReadXmlColNode(XmlNode node)
        {
            if (node.ChildNodes.Count > 0)
            {
                return node.ChildNodes;
            }
            else
            {
                throw new Exception("表结构内容为空，请检查table标签是否是空标签！！！");
            }
        }
        #endregion
    }
}
