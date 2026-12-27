const BANK = [
  {
    "chapter": 2,
    "topic": 1,
    "title": "加载街区面并定位全图",
    "steps": [
      "连接副本目录",
      "添加 Blocks.shp",
      "右键图层缩放至图层",
      "核对属性表"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "标准工具条→添加数据",
    "params": {
      "操作": "右键图层缩放至图层",
      "核对": "219"
    },
    "keyPoints": [
      "标准工具条→添加数据",
      "219"
    ],
    "pitfalls": [
      "目录窗口的文件夹连接不会自动把数据画到地图上。"
    ],
    "freq": "高",
    "explanation": "每个面对应一行，Parcels 才是宗地层。",
    "id": "p001",
    "type": "choice",
    "prompt": "核对完整加载时，清除选择后表中应有多少条记录？",
    "answer": "219",
    "options": [
      "219",
      "3525",
      "25"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 2,
    "topic": 1,
    "title": "加载街区面并定位全图",
    "steps": [
      "连接副本目录",
      "添加 Blocks.shp",
      "右键图层缩放至图层",
      "核对属性表"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "标准工具条→添加数据",
    "params": {
      "操作": "右键图层缩放至图层",
      "核对": "219"
    },
    "keyPoints": [
      "标准工具条→添加数据",
      "219"
    ],
    "pitfalls": [
      "目录窗口的文件夹连接不会自动把数据画到地图上。"
    ],
    "freq": "高",
    "explanation": "每个面对应一行，Parcels 才是宗地层。",
    "id": "l001",
    "type": "locate",
    "prompt": "在哪个入口完成任务？加载街区面并定位全图",
    "answer": "标准工具条→添加数据",
    "options": [
      "标准工具条→添加数据",
      "窗口→内容列表",
      "工具条→转到 XY"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 2,
    "topic": 2,
    "title": "排查宗地遮挡与内容列表顺序",
    "steps": [
      "打开内容列表",
      "切到按绘制顺序列出",
      "把 Parcels 拖到 Blocks 上方",
      "将宗地填充改为空心并检查边界"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "窗口→内容列表",
    "params": {
      "操作": "把 Parcels 拖到 Blocks 上方",
      "核对": "空心填充并保留轮廓"
    },
    "keyPoints": [
      "窗口→内容列表",
      "空心填充并保留轮廓"
    ],
    "pitfalls": [
      "按源列出时不适合调整跨源绘制顺序。"
    ],
    "freq": "中",
    "explanation": "上层面会遮盖下方图形，空心仍能显示界线。",
    "id": "p002",
    "type": "choice",
    "prompt": "要让下层街区底色透出又保留宗地边界，应如何设置上层？",
    "answer": "空心填充并保留轮廓",
    "options": [
      "空心填充并保留轮廓",
      "取消勾选图层",
      "移除轮廓且保留实心填充"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 2,
    "topic": 2,
    "title": "排查宗地遮挡与内容列表顺序",
    "steps": [
      "打开内容列表",
      "切到按绘制顺序列出",
      "把 Parcels 拖到 Blocks 上方",
      "将宗地填充改为空心并检查边界"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "窗口→内容列表",
    "params": {
      "操作": "把 Parcels 拖到 Blocks 上方",
      "核对": "空心填充并保留轮廓"
    },
    "keyPoints": [
      "窗口→内容列表",
      "空心填充并保留轮廓"
    ],
    "pitfalls": [
      "按源列出时不适合调整跨源绘制顺序。"
    ],
    "freq": "中",
    "explanation": "上层面会遮盖下方图形，空心仍能显示界线。",
    "id": "s002",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。排查宗地遮挡与内容列表顺序",
    "answer": [
      "打开内容列表",
      "切到按绘制顺序列出",
      "把 Parcels 拖到 Blocks 上方",
      "将宗地填充改为空心并检查边界"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 2,
    "topic": 3,
    "title": "用 Python 字段计算器把人口换为万人",
    "steps": [
      "导出工作副本并清除选择",
      "添加 Double 字段 pop_w",
      "在 pop_w 上打开计算器并选 Python",
      "输入 !county_pop! / 10000.0 并抽查"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "属性表→右键目标字段→字段计算器",
    "params": {
      "操作": "在 pop_w 上打开计算器并选 Python",
      "核对": "!county_pop! / 10000.0"
    },
    "keyPoints": [
      "属性表→右键目标字段→字段计算器",
      "!county_pop! / 10000.0"
    ],
    "pitfalls": [
      "只选中部分记录会限制计算范围。"
    ],
    "freq": "高",
    "explanation": "浮点除数可保留小数，感叹号引用 Python 解析器中的字段。",
    "id": "p003",
    "type": "choice",
    "prompt": "保留不足一万的尾数，Python 2 解析器应填什么？",
    "answer": "!county_pop! / 10000.0",
    "options": [
      "!county_pop! / 10000.0",
      "[county_pop] / 10000",
      "!county_pop! // 10000"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 2,
    "topic": 3,
    "title": "用 Python 字段计算器把人口换为万人",
    "steps": [
      "导出工作副本并清除选择",
      "添加 Double 字段 pop_w",
      "在 pop_w 上打开计算器并选 Python",
      "输入 !county_pop! / 10000.0 并抽查"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "属性表→右键目标字段→字段计算器",
    "params": {
      "操作": "在 pop_w 上打开计算器并选 Python",
      "核对": "!county_pop! / 10000.0"
    },
    "keyPoints": [
      "属性表→右键目标字段→字段计算器",
      "!county_pop! / 10000.0"
    ],
    "pitfalls": [
      "只选中部分记录会限制计算范围。"
    ],
    "freq": "高",
    "explanation": "浮点除数可保留小数，感叹号引用 Python 解析器中的字段。",
    "id": "s003",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。用 Python 字段计算器把人口换为万人",
    "answer": [
      "导出工作副本并清除选择",
      "添加 Double 字段 pop_w",
      "在 pop_w 上打开计算器并选 Python",
      "输入 !county_pop! / 10000.0 并抽查"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 2,
    "topic": 4,
    "title": "按属性筛选人口大于十万的区县",
    "steps": [
      "选 TestRegion1 和新建选择",
      "双击 county_pop 构造大于表达式",
      "应用后在属性表只显示选中行",
      "导出所选要素"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "选择→按属性选择",
    "params": {
      "操作": "应用后在属性表只显示选中行",
      "核对": "\"county_pop\" > 100000"
    },
    "keyPoints": [
      "选择→按属性选择",
      "\"county_pop\" > 100000"
    ],
    "pitfalls": [
      "叠加到当前选择会混入旧结果。"
    ],
    "freq": "高",
    "explanation": "严格大于排除临界值，数值比较不需要字符串通配符。",
    "id": "p004",
    "type": "choice",
    "prompt": "县人口为数值时哪条 SQL 符合严格大于十万？",
    "answer": "\"county_pop\" > 100000",
    "options": [
      "\"county_pop\" > 100000",
      "\"county_pop\" >= 100000",
      "\"county_pop\" LIKE '10%'"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 2,
    "topic": 4,
    "title": "按属性筛选人口大于十万的区县",
    "steps": [
      "选 TestRegion1 和新建选择",
      "双击 county_pop 构造大于表达式",
      "应用后在属性表只显示选中行",
      "导出所选要素"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "选择→按属性选择",
    "params": {
      "操作": "应用后在属性表只显示选中行",
      "核对": "\"county_pop\" > 100000"
    },
    "keyPoints": [
      "选择→按属性选择",
      "\"county_pop\" > 100000"
    ],
    "pitfalls": [
      "叠加到当前选择会混入旧结果。"
    ],
    "freq": "高",
    "explanation": "严格大于排除临界值，数值比较不需要字符串通配符。",
    "id": "l004",
    "type": "locate",
    "prompt": "在哪个入口完成任务？按属性筛选人口大于十万的区县",
    "answer": "选择→按属性选择",
    "options": [
      "选择→按属性选择",
      "工具条→转到 XY",
      "工具条→测量"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 2,
    "topic": 5,
    "title": "测量街区边长并以米读数",
    "steps": [
      "查看图层源的线性单位",
      "打开测量并选距离",
      "在单位菜单选米",
      "沿边单击后双击结束"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "工具条→测量",
    "params": {
      "操作": "在单位菜单选米",
      "核对": "测量工具的距离单位"
    },
    "keyPoints": [
      "工具条→测量",
      "测量工具的距离单位"
    ],
    "pitfalls": [
      "面积工具返回平方单位。"
    ],
    "freq": "中",
    "explanation": "显示单位控制读数，源坐标数值保持原样。",
    "id": "p005",
    "type": "choice",
    "prompt": "如果数据以英尺存储，要直接读米数应改哪里？",
    "answer": "测量工具的距离单位",
    "options": [
      "测量工具的距离单位",
      "图层名称",
      "比例尺文字"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 2,
    "topic": 5,
    "title": "测量街区边长并以米读数",
    "steps": [
      "查看图层源的线性单位",
      "打开测量并选距离",
      "在单位菜单选米",
      "沿边单击后双击结束"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "工具条→测量",
    "params": {
      "操作": "在单位菜单选米",
      "核对": "测量工具的距离单位"
    },
    "keyPoints": [
      "工具条→测量",
      "测量工具的距离单位"
    ],
    "pitfalls": [
      "面积工具返回平方单位。"
    ],
    "freq": "中",
    "explanation": "显示单位控制读数，源坐标数值保持原样。",
    "id": "l005",
    "type": "locate",
    "prompt": "在哪个入口完成任务？测量街区边长并以米读数",
    "answer": "工具条→测量",
    "options": [
      "工具条→测量",
      "属性表→右键目标字段→字段计算器",
      "选择→按属性选择"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 2,
    "topic": 6,
    "title": "用十进制度定位并保存可返回的视图",
    "steps": [
      "打开转到 XY 并选十进制度",
      "输入 X 为经度和 Y 为纬度",
      "平移到位置并调好比例尺",
      "书签菜单创建书签并保存 MXD"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "工具条→转到 XY",
    "params": {
      "操作": "平移到位置并调好比例尺",
      "核对": "空间书签"
    },
    "keyPoints": [
      "工具条→转到 XY",
      "空间书签"
    ],
    "pitfalls": [
      "经纬度顺序写反可能定位到研究区之外。"
    ],
    "freq": "中",
    "explanation": "书签记录范围，可在文档中快速返回。",
    "id": "p006",
    "type": "choice",
    "prompt": "下次要恢复位置和当前显示范围，应保存什么？",
    "answer": "空间书签",
    "options": [
      "空间书签",
      "选择集",
      "符号样式"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 2,
    "topic": 6,
    "title": "用十进制度定位并保存可返回的视图",
    "steps": [
      "打开转到 XY 并选十进制度",
      "输入 X 为经度和 Y 为纬度",
      "平移到位置并调好比例尺",
      "书签菜单创建书签并保存 MXD"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "工具条→转到 XY",
    "params": {
      "操作": "平移到位置并调好比例尺",
      "核对": "空间书签"
    },
    "keyPoints": [
      "工具条→转到 XY",
      "空间书签"
    ],
    "pitfalls": [
      "经纬度顺序写反可能定位到研究区之外。"
    ],
    "freq": "中",
    "explanation": "书签记录范围，可在文档中快速返回。",
    "id": "s006",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。用十进制度定位并保存可返回的视图",
    "answer": [
      "打开转到 XY 并选十进制度",
      "输入 X 为经度和 Y 为纬度",
      "平移到位置并调好比例尺",
      "书签菜单创建书签并保存 MXD"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 7,
    "title": "建立文件地理数据库与统一空间参考的数据集",
    "steps": [
      "连接练习输出目录",
      "新建 lab.gdb",
      "在库中创建要素数据集 Land",
      "从 Blocks 导入坐标系并核对 XY 容差",
      "导入两个面类"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "目录→文件夹右键→新建→文件地理数据库",
    "params": {
      "操作": "在库中创建要素数据集 Land",
      "核对": "同一个要素数据集"
    },
    "keyPoints": [
      "目录→文件夹右键→新建→文件地理数据库",
      "同一个要素数据集"
    ],
    "pitfalls": [
      "文件夹改成 .gdb 后缀不会建立数据库结构。"
    ],
    "freq": "高",
    "explanation": "要素数据集协调空间参考、分辨率与容差。",
    "id": "p007",
    "type": "choice",
    "prompt": "让两个面类参与同一地理数据库拓扑，应放在哪里？",
    "answer": "同一个要素数据集",
    "options": [
      "同一个要素数据集",
      "两个独立文件夹",
      "不同 GDB 的根层"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 7,
    "title": "建立文件地理数据库与统一空间参考的数据集",
    "steps": [
      "连接练习输出目录",
      "新建 lab.gdb",
      "在库中创建要素数据集 Land",
      "从 Blocks 导入坐标系并核对 XY 容差",
      "导入两个面类"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "目录→文件夹右键→新建→文件地理数据库",
    "params": {
      "操作": "在库中创建要素数据集 Land",
      "核对": "同一个要素数据集"
    },
    "keyPoints": [
      "目录→文件夹右键→新建→文件地理数据库",
      "同一个要素数据集"
    ],
    "pitfalls": [
      "文件夹改成 .gdb 后缀不会建立数据库结构。"
    ],
    "freq": "高",
    "explanation": "要素数据集协调空间参考、分辨率与容差。",
    "id": "s007",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。建立文件地理数据库与统一空间参考的数据集",
    "answer": [
      "连接练习输出目录",
      "新建 lab.gdb",
      "在库中创建要素数据集 Land",
      "从 Blocks 导入坐标系并核对 XY 容差",
      "导入两个面类"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 8,
    "title": "建立新的宗地面类和文本地号字段",
    "steps": [
      "在练习库创建 Land",
      "新建宗地类并选面",
      "增加长度足够的文本地号字段",
      "试录带前导零的编号"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "目录→要素数据集右键→新建→要素类",
    "params": {
      "操作": "增加长度足够的文本地号字段",
      "核对": "文本"
    },
    "keyPoints": [
      "目录→要素数据集右键→新建→要素类",
      "文本"
    ],
    "pitfalls": [
      "先定字段类型再装载，无法靠数字显示格式恢复原码。"
    ],
    "freq": "中",
    "explanation": "编号不参与加减，文本可保留前导零。",
    "id": "p008",
    "type": "choice",
    "prompt": "地号 00123 要逐字保留，字段类型选什么？",
    "answer": "文本",
    "options": [
      "文本",
      "短整型",
      "双精度"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 8,
    "title": "建立新的宗地面类和文本地号字段",
    "steps": [
      "在练习库创建 Land",
      "新建宗地类并选面",
      "增加长度足够的文本地号字段",
      "试录带前导零的编号"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "目录→要素数据集右键→新建→要素类",
    "params": {
      "操作": "增加长度足够的文本地号字段",
      "核对": "文本"
    },
    "keyPoints": [
      "目录→要素数据集右键→新建→要素类",
      "文本"
    ],
    "pitfalls": [
      "先定字段类型再装载，无法靠数字显示格式恢复原码。"
    ],
    "freq": "中",
    "explanation": "编号不参与加减，文本可保留前导零。",
    "id": "l008",
    "type": "locate",
    "prompt": "在哪个入口完成任务？建立新的宗地面类和文本地号字段",
    "answer": "目录→要素数据集右键→新建→要素类",
    "options": [
      "目录→要素数据集右键→新建→要素类",
      "数据管理工具→栅格→镶嵌数据集→创建镶嵌数据集",
      "目录→文件夹右键→新建→文件地理数据库"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 9,
    "title": "为不同用地子类型分配编码域",
    "steps": [
      "在工作库创建短整型编码域并维护代码描述",
      "在宗地副本添加两个短整型字段 Kind 和 State",
      "在要素类属性中用 Kind 创建子类型",
      "给各子类型的 State 绑定域和默认值"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "目录→数据库属性→域",
    "params": {
      "操作": "在要素类属性中用 Kind 创建子类型",
      "核对": "编码值域"
    },
    "keyPoints": [
      "目录→数据库属性→域",
      "编码值域"
    ],
    "pitfalls": [
      "子类型字段需要整数，域类型要匹配受约束字段。"
    ],
    "freq": "中",
    "explanation": "范围域还可能放行 2，编码域只列允许值。",
    "id": "p009",
    "type": "choice",
    "prompt": "想限制为离散的 1 自用、3 出租，应建什么？",
    "answer": "编码值域",
    "options": [
      "编码值域",
      "范围域 1 到 3",
      "空间索引"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 9,
    "title": "为不同用地子类型分配编码域",
    "steps": [
      "在工作库创建短整型编码域并维护代码描述",
      "在宗地副本添加两个短整型字段 Kind 和 State",
      "在要素类属性中用 Kind 创建子类型",
      "给各子类型的 State 绑定域和默认值"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "目录→数据库属性→域",
    "params": {
      "操作": "在要素类属性中用 Kind 创建子类型",
      "核对": "编码值域"
    },
    "keyPoints": [
      "目录→数据库属性→域",
      "编码值域"
    ],
    "pitfalls": [
      "子类型字段需要整数，域类型要匹配受约束字段。"
    ],
    "freq": "中",
    "explanation": "范围域还可能放行 2，编码域只列允许值。",
    "id": "s009",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。为不同用地子类型分配编码域",
    "answer": [
      "在工作库创建短整型编码域并维护代码描述",
      "在宗地副本添加两个短整型字段 Kind 和 State",
      "在要素类属性中用 Kind 创建子类型",
      "给各子类型的 State 绑定域和默认值"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 10,
    "title": "对 Blocks、Parcels 分别检查面重叠和空隙，导出三种错误",
    "steps": [
      "新建 lab.gdb 和 Land 并从 Blocks 导入空间参考",
      "导入同目录两类并保留名称",
      "创建 Quality 拓扑，集群容差输入 0.001，等级均为 1",
      "对两类分别加 Must Not Overlap 和 Must Not Have Gaps",
      "验证整个拓扑",
      "导出拓扑错误到库根，前缀 err"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "数据管理工具→拓扑→创建拓扑",
    "params": {
      "操作": "创建 Quality 拓扑，集群容差输入 0.001，等级均为 1",
      "核对": "Must Not Overlap (Area)"
    },
    "keyPoints": [
      "数据管理工具→拓扑→创建拓扑",
      "Must Not Overlap (Area)"
    ],
    "pitfalls": [
      "外边界也可能被空隙规则标出，先核查再设例外。容差按库的有效下限处理。"
    ],
    "freq": "高",
    "explanation": "重叠是面交集，空隙检查边界的封闭缺口。",
    "id": "p010",
    "type": "choice",
    "prompt": "哪条规则专门检查同类面内部相互侵占？",
    "answer": "Must Not Overlap (Area)",
    "options": [
      "Must Not Overlap (Area)",
      "Must Not Have Gaps (Area)",
      "Must Be Single Part (Area)"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 10,
    "title": "对 Blocks、Parcels 分别检查面重叠和空隙，导出三种错误",
    "steps": [
      "新建 lab.gdb 和 Land 并从 Blocks 导入空间参考",
      "导入同目录两类并保留名称",
      "创建 Quality 拓扑，集群容差输入 0.001，等级均为 1",
      "对两类分别加 Must Not Overlap 和 Must Not Have Gaps",
      "验证整个拓扑",
      "导出拓扑错误到库根，前缀 err"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Blocks.shp",
    "tool": "数据管理工具→拓扑→创建拓扑",
    "params": {
      "操作": "创建 Quality 拓扑，集群容差输入 0.001，等级均为 1",
      "核对": "Must Not Overlap (Area)"
    },
    "keyPoints": [
      "数据管理工具→拓扑→创建拓扑",
      "Must Not Overlap (Area)"
    ],
    "pitfalls": [
      "外边界也可能被空隙规则标出，先核查再设例外。容差按库的有效下限处理。"
    ],
    "freq": "高",
    "explanation": "重叠是面交集，空隙检查边界的封闭缺口。",
    "id": "q01",
    "type": "practice",
    "prompt": "对 Blocks、Parcels 分别检查面重叠和空隙，导出三种错误。两类等级 1，容差输入 0.001，分别加两条规则。错误前缀 err。输出到 workspace/q01/，成果名为 lab.gdb/err_point、lab.gdb/err_line、lab.gdb/Land/Quality、lab.gdb/err_poly",
    "answer": [
      "lab.gdb/err_point",
      "lab.gdb/err_line",
      "lab.gdb/Land/Quality",
      "lab.gdb/err_poly"
    ],
    "check": {
      "lab.gdb/err_point": {
        "count": 0,
        "sr": "NAD_1927_StatePlane_Alabama_East_FIPS_0101",
        "kind": "FeatureClass",
        "geometry": "Point",
        "fields": [
          "destinationobjectclassname",
          "destinationobjectid",
          "isexception",
          "originobjectclassname",
          "originobjectid",
          "ruledescription",
          "ruletype"
        ]
      },
      "lab.gdb/err_line": {
        "XMin": 503926.65624909475,
        "YMin": 680112.5625033528,
        "count": 220,
        "kind": "FeatureClass",
        "YMax": 689082.1875116974,
        "area": 0,
        "geometry": "Polyline",
        "fields": [
          "destinationobjectclassname",
          "destinationobjectid",
          "isexception",
          "originobjectclassname",
          "originobjectid",
          "ruledescription",
          "ruletype",
          "shape_length"
        ],
        "length": 371359.2824880934,
        "XMax": 512512.56249709055,
        "sr": "NAD_1927_StatePlane_Alabama_East_FIPS_0101"
      },
      "lab.gdb/Land/Quality": {
        "sr": "Unknown",
        "kind": "Topology",
        "tolerance": 0.001,
        "members": [
          "Blocks",
          "Parcels"
        ]
      },
      "lab.gdb/err_poly": {
        "count": 0,
        "sr": "NAD_1927_StatePlane_Alabama_East_FIPS_0101",
        "kind": "FeatureClass",
        "geometry": "Polygon",
        "fields": [
          "destinationobjectclassname",
          "destinationobjectid",
          "isexception",
          "originobjectclassname",
          "originobjectid",
          "ruledescription",
          "ruletype",
          "shape_area",
          "shape_length"
        ]
      }
    },
    "difficulty": 3,
    "minutes": 20,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 11,
    "title": "让拓扑规则真正产生可交付的错误图层",
    "steps": [
      "将 Parcels 导入要素数据集",
      "创建拓扑并添加参与类",
      "加入不能有空隙规则",
      "验证全部范围",
      "导出错误至 GDB"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "数据管理工具→拓扑→导出拓扑错误",
    "params": {
      "操作": "加入不能有空隙规则",
      "核对": "验证拓扑"
    },
    "keyPoints": [
      "数据管理工具→拓扑→导出拓扑错误",
      "验证拓扑"
    ],
    "pitfalls": [
      "不要把错误数简单等同于需要删除的宗地数。"
    ],
    "freq": "高",
    "explanation": "规则描述约束，验证才检查脏区并形成错误记录。",
    "id": "p011",
    "type": "choice",
    "prompt": "刚加规则就导出却得不到预期错误，优先补哪步？",
    "answer": "验证拓扑",
    "options": [
      "验证拓扑",
      "重建金字塔",
      "删除空间索引"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 11,
    "title": "让拓扑规则真正产生可交付的错误图层",
    "steps": [
      "将 Parcels 导入要素数据集",
      "创建拓扑并添加参与类",
      "加入不能有空隙规则",
      "验证全部范围",
      "导出错误至 GDB"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "数据管理工具→拓扑→导出拓扑错误",
    "params": {
      "操作": "加入不能有空隙规则",
      "核对": "验证拓扑"
    },
    "keyPoints": [
      "数据管理工具→拓扑→导出拓扑错误",
      "验证拓扑"
    ],
    "pitfalls": [
      "不要把错误数简单等同于需要删除的宗地数。"
    ],
    "freq": "高",
    "explanation": "规则描述约束，验证才检查脏区并形成错误记录。",
    "id": "s011",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。让拓扑规则真正产生可交付的错误图层",
    "answer": [
      "将 Parcels 导入要素数据集",
      "创建拓扑并添加参与类",
      "加入不能有空隙规则",
      "验证全部范围",
      "导出错误至 GDB"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 12,
    "title": "在同一数据集的管线与节点副本上构建几何网络",
    "steps": [
      "在新库准备共用空间参考的线和节点",
      "启动几何网络向导",
      "指定边和交汇点并检查捕捉容差",
      "完成后检查连通与流向"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.5/water.gdb/water_net/net_distribution",
    "tool": "目录→要素数据集右键→新建→几何网络",
    "params": {
      "操作": "指定边和交汇点并检查捕捉容差",
      "核对": "边"
    },
    "keyPoints": [
      "目录→要素数据集右键→新建→几何网络",
      "边"
    ],
    "pitfalls": [
      "网络数据集路径求解与几何网络追踪入口不同。"
    ],
    "freq": "中",
    "explanation": "边承载连通路径，交汇点连接边。",
    "id": "p012",
    "type": "choice",
    "prompt": "供水网络中管道通常作为何种网络元素？",
    "answer": "边",
    "options": [
      "边",
      "交汇点",
      "栅格源"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 12,
    "title": "在同一数据集的管线与节点副本上构建几何网络",
    "steps": [
      "在新库准备共用空间参考的线和节点",
      "启动几何网络向导",
      "指定边和交汇点并检查捕捉容差",
      "完成后检查连通与流向"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.5/water.gdb/water_net/net_distribution",
    "tool": "目录→要素数据集右键→新建→几何网络",
    "params": {
      "操作": "指定边和交汇点并检查捕捉容差",
      "核对": "边"
    },
    "keyPoints": [
      "目录→要素数据集右键→新建→几何网络",
      "边"
    ],
    "pitfalls": [
      "网络数据集路径求解与几何网络追踪入口不同。"
    ],
    "freq": "中",
    "explanation": "边承载连通路径，交汇点连接边。",
    "id": "l012",
    "type": "locate",
    "prompt": "在哪个入口完成任务？在同一数据集的管线与节点副本上构建几何网络",
    "answer": "目录→要素数据集右键→新建→几何网络",
    "options": [
      "目录→要素数据集右键→新建→几何网络",
      "数据管理工具→栅格→镶嵌数据集→创建镶嵌数据集",
      "目录→要素数据集右键→新建→要素类"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 3,
    "topic": 13,
    "title": "将 Ex2 两批 TIFF 编入 WGS 84 镶嵌数据集，构建边界并计算统计值",
    "steps": [
      "创建 lab.gdb",
      "创建 CityMosaic，空间参考 EPSG 4326",
      "以 Raster Dataset 类型依次添加 1 与 2 两个目录",
      "构建边界",
      "计算统计值并核对源景数"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex2",
    "tool": "数据管理工具→栅格→镶嵌数据集→创建镶嵌数据集",
    "params": {
      "操作": "以 Raster Dataset 类型依次添加 1 与 2 两个目录",
      "核对": "18 景，尺寸不全相同，均为 3 波段"
    },
    "keyPoints": [
      "数据管理工具→栅格→镶嵌数据集→创建镶嵌数据集",
      "18 景，尺寸不全相同，均为 3 波段"
    ],
    "pitfalls": [
      "目录重复添加会让景数虚高，源路径失效也会导致空白。"
    ],
    "freq": "高",
    "explanation": "两组各九景，ArcPy 实测有 10 种宽高组合，1290×1271 只代表部分影像。",
    "id": "p013",
    "type": "choice",
    "prompt": "两批影像逐景检查后，哪项描述正确？",
    "answer": "18 景，尺寸不全相同，均为 3 波段",
    "options": [
      "18 景，尺寸不全相同，均为 3 波段",
      "9 景，尺寸完全相同",
      "18 景，全部为 1290×1271 单波段"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 3,
    "topic": 13,
    "title": "将 Ex2 两批 TIFF 编入 WGS 84 镶嵌数据集，构建边界并计算统计值",
    "steps": [
      "创建 lab.gdb",
      "创建 CityMosaic，空间参考 EPSG 4326",
      "以 Raster Dataset 类型依次添加 1 与 2 两个目录",
      "构建边界",
      "计算统计值并核对源景数"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex2",
    "tool": "数据管理工具→栅格→镶嵌数据集→创建镶嵌数据集",
    "params": {
      "操作": "以 Raster Dataset 类型依次添加 1 与 2 两个目录",
      "核对": "18 景，尺寸不全相同，均为 3 波段"
    },
    "keyPoints": [
      "数据管理工具→栅格→镶嵌数据集→创建镶嵌数据集",
      "18 景，尺寸不全相同，均为 3 波段"
    ],
    "pitfalls": [
      "目录重复添加会让景数虚高，源路径失效也会导致空白。"
    ],
    "freq": "高",
    "explanation": "两组各九景，ArcPy 实测有 10 种宽高组合，1290×1271 只代表部分影像。",
    "id": "q02",
    "type": "practice",
    "prompt": "将 Ex2 两批 TIFF 编入 WGS 84 镶嵌数据集，构建边界并计算统计值。输出到 workspace/q02/，成果名为 lab.gdb/CityMosaic",
    "answer": [
      "lab.gdb/CityMosaic"
    ],
    "check": {
      "lab.gdb/CityMosaic": {
        "count": 18,
        "sr": "GCS_WGS_1984",
        "kind": "MosaicDataset",
        "sources": [
          "1c1",
          "1c2",
          "1c3",
          "1c4",
          "1c5",
          "1c6",
          "1c7",
          "1c8",
          "1c9",
          "2c1",
          "2c2",
          "2c3",
          "2c4",
          "2c5",
          "2c6",
          "2c7",
          "2c8",
          "2c9"
        ],
        "bands": 3
      }
    },
    "difficulty": 3,
    "minutes": 20,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 14,
    "title": "将 NewParcels 从 NAD83 UTM 13N 转成地理坐标 NAD83，保留属性",
    "steps": [
      "检查源为 NAD_1983_UTM_Zone_13N",
      "打开矢量投影工具",
      "输出坐标系选 NAD83 地理坐标系 EPSG 4269",
      "输出为 nad83.shp 并核对范围与记录数"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.2/NewParcels.shp",
    "tool": "数据管理工具→投影和变换→投影",
    "params": {
      "操作": "输出坐标系选 NAD83 地理坐标系 EPSG 4269",
      "核对": "投影 Project"
    },
    "keyPoints": [
      "数据管理工具→投影和变换→投影",
      "投影 Project"
    ],
    "pitfalls": [
      "定义投影只写空间参考，错用会让图层偏移。"
    ],
    "freq": "高",
    "explanation": "投影重新计算每个顶点，输出保留 25 个面。",
    "id": "p014",
    "type": "choice",
    "prompt": "已知坐标正确，哪项操作会实际将米坐标换成经纬度？",
    "answer": "投影 Project",
    "options": [
      "投影 Project",
      "定义投影",
      "仅修改数据框显示单位"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 14,
    "title": "将 NewParcels 从 NAD83 UTM 13N 转成地理坐标 NAD83，保留属性",
    "steps": [
      "检查源为 NAD_1983_UTM_Zone_13N",
      "打开矢量投影工具",
      "输出坐标系选 NAD83 地理坐标系 EPSG 4269",
      "输出为 nad83.shp 并核对范围与记录数"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.2/NewParcels.shp",
    "tool": "数据管理工具→投影和变换→投影",
    "params": {
      "操作": "输出坐标系选 NAD83 地理坐标系 EPSG 4269",
      "核对": "投影 Project"
    },
    "keyPoints": [
      "数据管理工具→投影和变换→投影",
      "投影 Project"
    ],
    "pitfalls": [
      "定义投影只写空间参考，错用会让图层偏移。"
    ],
    "freq": "高",
    "explanation": "投影重新计算每个顶点，输出保留 25 个面。",
    "id": "q03",
    "type": "practice",
    "prompt": "将 NewParcels 从 NAD83 UTM 13N 转成地理坐标 NAD83，保留属性。输出到 workspace/q03/，成果名为 nad83.shp",
    "answer": [
      "nad83.shp"
    ],
    "check": {
      "nad83.shp": {
        "XMin": -89.70054438016312,
        "YMin": 3.389580210941863,
        "count": 25,
        "kind": "ShapeFile",
        "YMax": 3.3911126664495854,
        "area": 5.953724849324689e-06,
        "geometry": "Polygon",
        "fields": [
          "fid_",
          "objectid",
          "parcels_id",
          "shape_area",
          "shape_leng"
        ],
        "length": 0.05038431503606708,
        "XMax": -89.69528333137595,
        "sr": "GCS_North_American_1983"
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 15,
    "title": "给丢失 .prj 且已由原件确认来源的练习副本补写坐标系",
    "steps": [
      "对照完整原件记录源坐标系",
      "选缺失定义的副本",
      "指定 NAD83 UTM 13N",
      "重新加载并和原件叠合"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.2/NewParcels.shp",
    "tool": "数据管理工具→投影和变换→定义投影",
    "params": {
      "操作": "指定 NAD83 UTM 13N",
      "核对": "原始坐标数值所处的坐标系"
    },
    "keyPoints": [
      "数据管理工具→投影和变换→定义投影",
      "原始坐标数值所处的坐标系"
    ],
    "pitfalls": [
      "绝不能仅靠图形形状猜分带。"
    ],
    "freq": "中",
    "explanation": "缺标签时需要恢复原始解释。",
    "id": "p015",
    "type": "choice",
    "prompt": "应填写哪一个空间参考？",
    "answer": "原始坐标数值所处的坐标系",
    "options": [
      "原始坐标数值所处的坐标系",
      "最终想要的任意目标系",
      "默认 WGS84"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 15,
    "title": "给丢失 .prj 且已由原件确认来源的练习副本补写坐标系",
    "steps": [
      "对照完整原件记录源坐标系",
      "选缺失定义的副本",
      "指定 NAD83 UTM 13N",
      "重新加载并和原件叠合"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.2/NewParcels.shp",
    "tool": "数据管理工具→投影和变换→定义投影",
    "params": {
      "操作": "指定 NAD83 UTM 13N",
      "核对": "原始坐标数值所处的坐标系"
    },
    "keyPoints": [
      "数据管理工具→投影和变换→定义投影",
      "原始坐标数值所处的坐标系"
    ],
    "pitfalls": [
      "绝不能仅靠图形形状猜分带。"
    ],
    "freq": "中",
    "explanation": "缺标签时需要恢复原始解释。",
    "id": "l015",
    "type": "locate",
    "prompt": "在哪个入口完成任务？给丢失 .prj 且已由原件确认来源的练习副本补写坐标系",
    "answer": "数据管理工具→投影和变换→定义投影",
    "options": [
      "数据管理工具→投影和变换→定义投影",
      "数据管理工具→栅格→栅格处理→裁剪",
      "数据管理工具→栅格→栅格数据集→镶嵌至新栅格"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 16,
    "title": "把连续 DEM 转到指定投影并平滑重采样",
    "steps": [
      "确认源坐标系和目标分带",
      "设目标坐标系和以目标单位表示的像元",
      "选双线性并设置对齐基准",
      "检查输出范围"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.3/4.3.1/dem.tif",
    "tool": "数据管理工具→投影和变换→栅格→投影栅格",
    "params": {
      "操作": "选双线性并设置对齐基准",
      "核对": "BILINEAR"
    },
    "keyPoints": [
      "数据管理工具→投影和变换→栅格→投影栅格",
      "BILINEAR"
    ],
    "pitfalls": [
      "土地利用代码通常用最近邻，插值会产生错误类别。"
    ],
    "freq": "高",
    "explanation": "双线性用四邻点插值。",
    "id": "p016",
    "type": "choice",
    "prompt": "希望连续高程使用相邻四点加权，选哪个方法？",
    "answer": "BILINEAR",
    "options": [
      "BILINEAR",
      "NEAREST",
      "MAJORITY"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 16,
    "title": "把连续 DEM 转到指定投影并平滑重采样",
    "steps": [
      "确认源坐标系和目标分带",
      "设目标坐标系和以目标单位表示的像元",
      "选双线性并设置对齐基准",
      "检查输出范围"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.3/4.3.1/dem.tif",
    "tool": "数据管理工具→投影和变换→栅格→投影栅格",
    "params": {
      "操作": "选双线性并设置对齐基准",
      "核对": "BILINEAR"
    },
    "keyPoints": [
      "数据管理工具→投影和变换→栅格→投影栅格",
      "BILINEAR"
    ],
    "pitfalls": [
      "土地利用代码通常用最近邻，插值会产生错误类别。"
    ],
    "freq": "高",
    "explanation": "双线性用四邻点插值。",
    "id": "l016",
    "type": "locate",
    "prompt": "在哪个入口完成任务？把连续 DEM 转到指定投影并平滑重采样",
    "answer": "数据管理工具→投影和变换→栅格→投影栅格",
    "options": [
      "数据管理工具→投影和变换→栅格→投影栅格",
      "数据管理工具→制图综合→融合",
      "数据管理工具→投影和变换→定义投影"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 17,
    "title": "按报告用四对链接做相似变换",
    "steps": [
      "在工作副本启动编辑",
      "指定 NewParcels 作为待校正数据",
      "从源到 SimpleParcels 建四对同名点链接",
      "选择相似变换并预览残差",
      "执行校正并保存编辑"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.2/NewParcels.shp",
    "tool": "空间校正工具条→空间校正→设置校正方法",
    "params": {
      "操作": "从源到 SimpleParcels 建四对同名点链接",
      "核对": "相似变换"
    },
    "keyPoints": [
      "空间校正工具条→空间校正→设置校正方法",
      "相似变换"
    ],
    "pitfalls": [
      "源和目标链接方向颠倒会移错图层。"
    ],
    "freq": "中",
    "explanation": "相似变换保持角度及整体形状。",
    "id": "p017",
    "type": "choice",
    "prompt": "同时允许平移、旋转和统一比例缩放，应选？",
    "answer": "相似变换",
    "options": [
      "相似变换",
      "仅平移",
      "邻近分析"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 17,
    "title": "按报告用四对链接做相似变换",
    "steps": [
      "在工作副本启动编辑",
      "指定 NewParcels 作为待校正数据",
      "从源到 SimpleParcels 建四对同名点链接",
      "选择相似变换并预览残差",
      "执行校正并保存编辑"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.2/NewParcels.shp",
    "tool": "空间校正工具条→空间校正→设置校正方法",
    "params": {
      "操作": "从源到 SimpleParcels 建四对同名点链接",
      "核对": "相似变换"
    },
    "keyPoints": [
      "空间校正工具条→空间校正→设置校正方法",
      "相似变换"
    ],
    "pitfalls": [
      "源和目标链接方向颠倒会移错图层。"
    ],
    "freq": "中",
    "explanation": "相似变换保持角度及整体形状。",
    "id": "s017",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。按报告用四对链接做相似变换",
    "answer": [
      "在工作副本启动编辑",
      "指定 NewParcels 作为待校正数据",
      "从源到 SimpleParcels 建四对同名点链接",
      "选择相似变换并预览残差",
      "执行校正并保存编辑"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 18,
    "title": "将 polygon 面按分类代码落到格网",
    "steps": [
      "加载 polygon.shp 并检查分类列",
      "选择 gridcode 为值字段",
      "设置像元 0.000833 度与捕捉基准",
      "输出后核对类别"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.1/polygon.shp",
    "tool": "转换工具→转为栅格→面转栅格",
    "params": {
      "操作": "设置像元 0.000833 度与捕捉基准",
      "核对": "gridcode"
    },
    "keyPoints": [
      "转换工具→转为栅格→面转栅格",
      "gridcode"
    ],
    "pitfalls": [
      "经纬度像元大小不能直接填米数。"
    ],
    "freq": "高",
    "explanation": "gridcode 记录主题分类，FID 只标识记录。",
    "id": "p018",
    "type": "choice",
    "prompt": "想保留原用地编码应选哪个字段？",
    "answer": "gridcode",
    "options": [
      "gridcode",
      "FID",
      "Shape"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 18,
    "title": "将 polygon 面按分类代码落到格网",
    "steps": [
      "加载 polygon.shp 并检查分类列",
      "选择 gridcode 为值字段",
      "设置像元 0.000833 度与捕捉基准",
      "输出后核对类别"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.1/polygon.shp",
    "tool": "转换工具→转为栅格→面转栅格",
    "params": {
      "操作": "设置像元 0.000833 度与捕捉基准",
      "核对": "gridcode"
    },
    "keyPoints": [
      "转换工具→转为栅格→面转栅格",
      "gridcode"
    ],
    "pitfalls": [
      "经纬度像元大小不能直接填米数。"
    ],
    "freq": "高",
    "explanation": "gridcode 记录主题分类，FID 只标识记录。",
    "id": "s018",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。将 polygon 面按分类代码落到格网",
    "answer": [
      "加载 polygon.shp 并检查分类列",
      "选择 gridcode 为值字段",
      "设置像元 0.000833 度与捕捉基准",
      "输出后核对类别"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 4,
    "topic": 19,
    "title": "把整数分类格网恢复为沿像元边界的面",
    "steps": [
      "核对输入为整数栅格",
      "选择 Value",
      "关闭简化面",
      "检查台阶边界与输出编码"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.2/polygon.tif",
    "tool": "转换工具→由栅格转出→栅格转面",
    "params": {
      "操作": "关闭简化面",
      "核对": "NO_SIMPLIFY"
    },
    "keyPoints": [
      "转换工具→由栅格转出→栅格转面",
      "NO_SIMPLIFY"
    ],
    "pitfalls": [
      "浮点 DEM 要先合理分级再转分类面。"
    ],
    "freq": "中",
    "explanation": "关闭简化可沿栅格边界追踪。",
    "id": "p019",
    "type": "choice",
    "prompt": "应怎样保留原始像元台阶？",
    "answer": "NO_SIMPLIFY",
    "options": [
      "NO_SIMPLIFY",
      "SIMPLIFY",
      "先做双线性插值"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 19,
    "title": "把整数分类格网恢复为沿像元边界的面",
    "steps": [
      "核对输入为整数栅格",
      "选择 Value",
      "关闭简化面",
      "检查台阶边界与输出编码"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.2/polygon.tif",
    "tool": "转换工具→由栅格转出→栅格转面",
    "params": {
      "操作": "关闭简化面",
      "核对": "NO_SIMPLIFY"
    },
    "keyPoints": [
      "转换工具→由栅格转出→栅格转面",
      "NO_SIMPLIFY"
    ],
    "pitfalls": [
      "浮点 DEM 要先合理分级再转分类面。"
    ],
    "freq": "中",
    "explanation": "关闭简化可沿栅格边界追踪。",
    "id": "l019",
    "type": "locate",
    "prompt": "在哪个入口完成任务？把整数分类格网恢复为沿像元边界的面",
    "answer": "转换工具→由栅格转出→栅格转面",
    "options": [
      "转换工具→由栅格转出→栅格转面",
      "数据管理工具→投影和变换→定义投影",
      "数据管理工具→栅格→栅格数据集→镶嵌至新栅格"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 4,
    "topic": 20,
    "title": "按裁剪几何裁切 DEM 并拼接相邻图幅",
    "steps": [
      "打开 4.3.2 的 dem1 与 dem2",
      "核对像元和空间参考并设适当像素深度",
      "以 MEAN 拼接为新栅格",
      "准备同坐标系的裁剪面",
      "运行栅格裁剪并勾选使用输入要素裁剪几何"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.3/4.3.2/dem1.tif",
    "tool": "数据管理工具→栅格→栅格数据集→镶嵌至新栅格",
    "params": {
      "操作": "以 MEAN 拼接为新栅格",
      "核对": "130"
    },
    "keyPoints": [
      "数据管理工具→栅格→栅格数据集→镶嵌至新栅格",
      "130"
    ],
    "pitfalls": [
      "仅设置矩形范围会保留面外角落。"
    ],
    "freq": "中",
    "explanation": "重叠区取算术平均，边缘只有一景时沿用该景。",
    "id": "p020",
    "type": "choice",
    "prompt": "重叠像元分别为 120 和 140，MEAN 结果是多少？",
    "answer": "130",
    "options": [
      "130",
      "140",
      "260"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 20,
    "title": "按裁剪几何裁切 DEM 并拼接相邻图幅",
    "steps": [
      "打开 4.3.2 的 dem1 与 dem2",
      "核对像元和空间参考并设适当像素深度",
      "以 MEAN 拼接为新栅格",
      "准备同坐标系的裁剪面",
      "运行栅格裁剪并勾选使用输入要素裁剪几何"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.3/4.3.2/dem1.tif",
    "tool": "数据管理工具→栅格→栅格数据集→镶嵌至新栅格",
    "params": {
      "操作": "以 MEAN 拼接为新栅格",
      "核对": "130"
    },
    "keyPoints": [
      "数据管理工具→栅格→栅格数据集→镶嵌至新栅格",
      "130"
    ],
    "pitfalls": [
      "仅设置矩形范围会保留面外角落。"
    ],
    "freq": "中",
    "explanation": "重叠区取算术平均，边缘只有一景时沿用该景。",
    "id": "s020",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。按裁剪几何裁切 DEM 并拼接相邻图幅",
    "answer": [
      "打开 4.3.2 的 dem1 与 dem2",
      "核对像元和空间参考并设适当像素深度",
      "以 MEAN 拼接为新栅格",
      "准备同坐标系的裁剪面",
      "运行栅格裁剪并勾选使用输入要素裁剪几何"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 4,
    "topic": 21,
    "title": "按用地代码合并内部边界",
    "steps": [
      "选择宗地副本",
      "按 LANDUSE_CO 设置融合字段",
      "指定统计项与多部件策略",
      "核验相邻同类面边界"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "数据管理工具→制图综合→融合",
    "params": {
      "操作": "指定统计项与多部件策略",
      "核对": "Dissolve"
    },
    "keyPoints": [
      "数据管理工具→制图综合→融合",
      "Dissolve"
    ],
    "pitfalls": [
      "不指定融合字段可能把所有类别并到一起。"
    ],
    "freq": "中",
    "explanation": "合并拼接记录，融合按字段汇总几何。",
    "id": "p021",
    "type": "choice",
    "prompt": "前一步用 Merge 追加同结构面后仍有内部边界，应用哪个工具消除？",
    "answer": "Dissolve",
    "options": [
      "Dissolve",
      "Merge",
      "Append"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 4,
    "topic": 21,
    "title": "按用地代码合并内部边界",
    "steps": [
      "选择宗地副本",
      "按 LANDUSE_CO 设置融合字段",
      "指定统计项与多部件策略",
      "核验相邻同类面边界"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "数据管理工具→制图综合→融合",
    "params": {
      "操作": "指定统计项与多部件策略",
      "核对": "Dissolve"
    },
    "keyPoints": [
      "数据管理工具→制图综合→融合",
      "Dissolve"
    ],
    "pitfalls": [
      "不指定融合字段可能把所有类别并到一起。"
    ],
    "freq": "中",
    "explanation": "合并拼接记录，融合按字段汇总几何。",
    "id": "l021",
    "type": "locate",
    "prompt": "在哪个入口完成任务？按用地代码合并内部边界",
    "answer": "数据管理工具→制图综合→融合",
    "options": [
      "数据管理工具→制图综合→融合",
      "地理配准工具条→地理配准→校正",
      "转换工具→转为 CAD→要素转 CAD"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 4,
    "topic": 22,
    "title": "按行政代码连接外表并固化人口字段",
    "steps": [
      "从副本导出含 ADMINCODE 与 county_pop 的独立表",
      "检查两侧代码类型及唯一性",
      "按 ADMINCODE 连接",
      "新建双精度字段并用字段计算器复制连接列",
      "移除连接后核验"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "图层右键→连接和关联→连接",
    "params": {
      "操作": "按 ADMINCODE 连接",
      "核对": "目标要素类的实体字段"
    },
    "keyPoints": [
      "图层右键→连接和关联→连接",
      "目标要素类的实体字段"
    ],
    "pitfalls": [
      "代码前导零、重复键和空值会影响匹配。"
    ],
    "freq": "中",
    "explanation": "临时连接仅在图层视图展示外表字段。",
    "id": "p022",
    "type": "choice",
    "prompt": "移除连接后要保留计算值，应写到哪里？",
    "answer": "目标要素类的实体字段",
    "options": [
      "目标要素类的实体字段",
      "别名",
      "图例标题"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 22,
    "title": "按行政代码连接外表并固化人口字段",
    "steps": [
      "从副本导出含 ADMINCODE 与 county_pop 的独立表",
      "检查两侧代码类型及唯一性",
      "按 ADMINCODE 连接",
      "新建双精度字段并用字段计算器复制连接列",
      "移除连接后核验"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "图层右键→连接和关联→连接",
    "params": {
      "操作": "按 ADMINCODE 连接",
      "核对": "目标要素类的实体字段"
    },
    "keyPoints": [
      "图层右键→连接和关联→连接",
      "目标要素类的实体字段"
    ],
    "pitfalls": [
      "代码前导零、重复键和空值会影响匹配。"
    ],
    "freq": "中",
    "explanation": "临时连接仅在图层视图展示外表字段。",
    "id": "s022",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。按行政代码连接外表并固化人口字段",
    "answer": [
      "从副本导出含 ADMINCODE 与 county_pop 的独立表",
      "检查两侧代码类型及唯一性",
      "按 ADMINCODE 连接",
      "新建双精度字段并用字段计算器复制连接列",
      "移除连接后核验"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 5,
    "topic": 23,
    "title": "给区县人口做七级自然间断设色",
    "steps": [
      "打开 TestRegion1 属性",
      "选数量中的分级色彩",
      "指定 county_pop 和七级自然间断点",
      "选顺序色带并检查图例"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "图层属性→符号系统→数量→分级色彩",
    "params": {
      "操作": "指定 county_pop 和七级自然间断点",
      "核对": "county_pop"
    },
    "keyPoints": [
      "图层属性→符号系统→数量→分级色彩",
      "county_pop"
    ],
    "pitfalls": [
      "绘制密度时还要用合适的面积归一化。"
    ],
    "freq": "高",
    "explanation": "人口值是定量属性，行政编码只表示身份。",
    "id": "p023",
    "type": "choice",
    "prompt": "复现报告中人口总量图应取哪个字段？",
    "answer": "county_pop",
    "options": [
      "county_pop",
      "ADMINCODE",
      "PYNAME"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 23,
    "title": "给区县人口做七级自然间断设色",
    "steps": [
      "打开 TestRegion1 属性",
      "选数量中的分级色彩",
      "指定 county_pop 和七级自然间断点",
      "选顺序色带并检查图例"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "图层属性→符号系统→数量→分级色彩",
    "params": {
      "操作": "指定 county_pop 和七级自然间断点",
      "核对": "county_pop"
    },
    "keyPoints": [
      "图层属性→符号系统→数量→分级色彩",
      "county_pop"
    ],
    "pitfalls": [
      "绘制密度时还要用合适的面积归一化。"
    ],
    "freq": "高",
    "explanation": "人口值是定量属性，行政编码只表示身份。",
    "id": "s023",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。给区县人口做七级自然间断设色",
    "answer": [
      "打开 TestRegion1 属性",
      "选数量中的分级色彩",
      "指定 county_pop 和七级自然间断点",
      "选顺序色带并检查图例"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 24,
    "title": "按不同宗地用地代码逐类配色",
    "steps": [
      "选择 LANDUSE_CO",
      "添加所有值",
      "逐类修改颜色与标签",
      "排查未分类记录"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "图层属性→符号系统→类别→唯一值",
    "params": {
      "操作": "逐类修改颜色与标签",
      "核对": "唯一值"
    },
    "keyPoints": [
      "图层属性→符号系统→类别→唯一值",
      "唯一值"
    ],
    "pitfalls": [
      "代码大小不表示等级。"
    ],
    "freq": "高",
    "explanation": "类别符号按编码区分独立地类。",
    "id": "p024",
    "type": "choice",
    "prompt": "用地代码之间没有数量关系，应采用哪种图例？",
    "answer": "唯一值",
    "options": [
      "唯一值",
      "等间隔分级",
      "标准差分级"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 24,
    "title": "按不同宗地用地代码逐类配色",
    "steps": [
      "选择 LANDUSE_CO",
      "添加所有值",
      "逐类修改颜色与标签",
      "排查未分类记录"
    ],
    "dataPath": "workspace/data/Chp3data/ext/Chp3/Ex1/Parcels.shp",
    "tool": "图层属性→符号系统→类别→唯一值",
    "params": {
      "操作": "逐类修改颜色与标签",
      "核对": "唯一值"
    },
    "keyPoints": [
      "图层属性→符号系统→类别→唯一值",
      "唯一值"
    ],
    "pitfalls": [
      "代码大小不表示等级。"
    ],
    "freq": "高",
    "explanation": "类别符号按编码区分独立地类。",
    "id": "l024",
    "type": "locate",
    "prompt": "在哪个入口完成任务？按不同宗地用地代码逐类配色",
    "answer": "图层属性→符号系统→类别→唯一值",
    "options": [
      "图层属性→符号系统→类别→唯一值",
      "图层属性→显示→透明度",
      "文件→导出地图"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 25,
    "title": "用不同大小的圆表达区县人口等级",
    "steps": [
      "设置 county_pop",
      "选择分级方法和级数",
      "设最小最大符号尺寸",
      "检查遮挡和图例"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "图层属性→符号系统→数量→分级符号",
    "params": {
      "操作": "设最小最大符号尺寸",
      "核对": "分级符号"
    },
    "keyPoints": [
      "图层属性→符号系统→数量→分级符号",
      "分级符号"
    ],
    "pitfalls": [
      "符号过大时小区县容易被覆盖。"
    ],
    "freq": "中",
    "explanation": "分级符号把数值落入有限区间。",
    "id": "p025",
    "type": "choice",
    "prompt": "要让同一级内所有圆一样大，应选什么？",
    "answer": "分级符号",
    "options": [
      "分级符号",
      "比例符号连续缩放",
      "单一符号"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 25,
    "title": "用不同大小的圆表达区县人口等级",
    "steps": [
      "设置 county_pop",
      "选择分级方法和级数",
      "设最小最大符号尺寸",
      "检查遮挡和图例"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "图层属性→符号系统→数量→分级符号",
    "params": {
      "操作": "设最小最大符号尺寸",
      "核对": "分级符号"
    },
    "keyPoints": [
      "图层属性→符号系统→数量→分级符号",
      "分级符号"
    ],
    "pitfalls": [
      "符号过大时小区县容易被覆盖。"
    ],
    "freq": "中",
    "explanation": "分级符号把数值落入有限区间。",
    "id": "l025",
    "type": "locate",
    "prompt": "在哪个入口完成任务？用不同大小的圆表达区县人口等级",
    "answer": "图层属性→符号系统→数量→分级符号",
    "options": [
      "图层属性→符号系统→数量→分级符号",
      "文件→导出地图",
      "制图工具→制图表达→添加制图表达"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 26,
    "title": "用 Maplex 解决区县名称冲突",
    "steps": [
      "在自定义菜单启用标注工具条",
      "切换至 Maplex",
      "在图层属性启用名称标注并选 NAME",
      "调整优先级及冲突权重",
      "按输出比例尺复核"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "标注工具条→标注→使用 Maplex 标注引擎",
    "params": {
      "操作": "在图层属性启用名称标注并选 NAME",
      "核对": "标注优先级"
    },
    "keyPoints": [
      "标注工具条→标注→使用 Maplex 标注引擎",
      "标注优先级"
    ],
    "pitfalls": [
      "检查比例尺范围，范围外标注可能被隐藏。"
    ],
    "freq": "高",
    "explanation": "优先级影响放置顺序，权重控制避让程度。",
    "id": "p026",
    "type": "choice",
    "prompt": "希望某类名称在冲突时优先出现，先调什么？",
    "answer": "标注优先级",
    "options": [
      "标注优先级",
      "栅格透明度",
      "页面方向"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 26,
    "title": "用 Maplex 解决区县名称冲突",
    "steps": [
      "在自定义菜单启用标注工具条",
      "切换至 Maplex",
      "在图层属性启用名称标注并选 NAME",
      "调整优先级及冲突权重",
      "按输出比例尺复核"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "标注工具条→标注→使用 Maplex 标注引擎",
    "params": {
      "操作": "在图层属性启用名称标注并选 NAME",
      "核对": "标注优先级"
    },
    "keyPoints": [
      "标注工具条→标注→使用 Maplex 标注引擎",
      "标注优先级"
    ],
    "pitfalls": [
      "检查比例尺范围，范围外标注可能被隐藏。"
    ],
    "freq": "高",
    "explanation": "优先级影响放置顺序，权重控制避让程度。",
    "id": "s026",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。用 Maplex 解决区县名称冲突",
    "answer": [
      "在自定义菜单启用标注工具条",
      "切换至 Maplex",
      "在图层属性启用名称标注并选 NAME",
      "调整优先级及冲突权重",
      "按输出比例尺复核"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 27,
    "title": "在地理数据库中保存制图表达规则",
    "steps": [
      "将面导入工作文件地理数据库",
      "添加制图表达及规则 ID 与覆盖字段",
      "在符号系统配置规则",
      "编辑个别要素的表达并保存"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "制图工具→制图表达→添加制图表达",
    "params": {
      "操作": "在符号系统配置规则",
      "核对": "制图表达依赖地理数据库要素类"
    },
    "keyPoints": [
      "制图工具→制图表达→添加制图表达",
      "制图表达依赖地理数据库要素类"
    ],
    "pitfalls": [
      "只保存 .style 仅复用符号，不能替代要素级表达。"
    ],
    "freq": "中",
    "explanation": "规则与例外可随要素类管理。",
    "id": "p027",
    "type": "choice",
    "prompt": "为何先把 shapefile 导入 GDB？",
    "answer": "制图表达依赖地理数据库要素类",
    "options": [
      "制图表达依赖地理数据库要素类",
      "shapefile 无法画面",
      "导入会改成人口密度"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 27,
    "title": "在地理数据库中保存制图表达规则",
    "steps": [
      "将面导入工作文件地理数据库",
      "添加制图表达及规则 ID 与覆盖字段",
      "在符号系统配置规则",
      "编辑个别要素的表达并保存"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "制图工具→制图表达→添加制图表达",
    "params": {
      "操作": "在符号系统配置规则",
      "核对": "制图表达依赖地理数据库要素类"
    },
    "keyPoints": [
      "制图工具→制图表达→添加制图表达",
      "制图表达依赖地理数据库要素类"
    ],
    "pitfalls": [
      "只保存 .style 仅复用符号，不能替代要素级表达。"
    ],
    "freq": "中",
    "explanation": "规则与例外可随要素类管理。",
    "id": "l027",
    "type": "locate",
    "prompt": "在哪个入口完成任务？在地理数据库中保存制图表达规则",
    "answer": "制图工具→制图表达→添加制图表达",
    "options": [
      "制图工具→制图表达→添加制图表达",
      "标注工具条→标注→使用 Maplex 标注引擎",
      "数据管理工具→栅格→栅格处理→合成波段"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 5,
    "topic": 28,
    "title": "排好 A4 横版并输出带三要素的 PDF",
    "steps": [
      "切换布局视图并设置 A4 横向",
      "调整数据框范围与比例尺",
      "用插入菜单添加图例、比例尺和指北针",
      "整理标题及图例单位",
      "导出 PDF 并检查字体与裁切"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "文件→导出地图",
    "params": {
      "操作": "用插入菜单添加图例、比例尺和指北针",
      "核对": "布局视图"
    },
    "keyPoints": [
      "文件→导出地图",
      "布局视图"
    ],
    "pitfalls": [
      "多数据框时先激活正确的数据框再插入比例尺。"
    ],
    "freq": "高",
    "explanation": "布局视图包含整页图面元素。",
    "id": "p028",
    "type": "choice",
    "prompt": "想保留图框外围图例，应从何种视图导出？",
    "answer": "布局视图",
    "options": [
      "布局视图",
      "数据视图",
      "目录预览"
    ],
    "difficulty": 1,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 28,
    "title": "排好 A4 横版并输出带三要素的 PDF",
    "steps": [
      "切换布局视图并设置 A4 横向",
      "调整数据框范围与比例尺",
      "用插入菜单添加图例、比例尺和指北针",
      "整理标题及图例单位",
      "导出 PDF 并检查字体与裁切"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.1/TestRegion1.shp",
    "tool": "文件→导出地图",
    "params": {
      "操作": "用插入菜单添加图例、比例尺和指北针",
      "核对": "布局视图"
    },
    "keyPoints": [
      "文件→导出地图",
      "布局视图"
    ],
    "pitfalls": [
      "多数据框时先激活正确的数据框再插入比例尺。"
    ],
    "freq": "高",
    "explanation": "布局视图包含整页图面元素。",
    "id": "s028",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。排好 A4 横版并输出带三要素的 PDF",
    "answer": [
      "切换布局视图并设置 A4 横向",
      "调整数据框范围与比例尺",
      "用插入菜单添加图例、比例尺和指北针",
      "整理标题及图例单位",
      "导出 PDF 并检查字体与裁切"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 5,
    "topic": 29,
    "title": "制作带边县道线符号并存入样式库",
    "steps": [
      "双击县道线符号",
      "创建底层宽线 3.4 pt",
      "叠加上层细线 2.6 pt",
      "另存为自定义样式并引用"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.3/县道_polyline.shp",
    "tool": "符号选择器→编辑符号",
    "params": {
      "操作": "叠加上层细线 2.6 pt",
      "核对": "宽线在下、窄线在上"
    },
    "keyPoints": [
      "符号选择器→编辑符号",
      "宽线在下、窄线在上"
    ],
    "pitfalls": [
      "只更改当前图层不会自动增加可共享样式。"
    ],
    "freq": "中",
    "explanation": "下层宽线两侧露出形成边框。",
    "id": "p029",
    "type": "choice",
    "prompt": "要露出道路两侧边框，应怎样安排线层？",
    "answer": "宽线在下、窄线在上",
    "options": [
      "宽线在下、窄线在上",
      "宽线在上、窄线在下",
      "两层同宽且完全不透明"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 5,
    "topic": 29,
    "title": "制作带边县道线符号并存入样式库",
    "steps": [
      "双击县道线符号",
      "创建底层宽线 3.4 pt",
      "叠加上层细线 2.6 pt",
      "另存为自定义样式并引用"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.3/县道_polyline.shp",
    "tool": "符号选择器→编辑符号",
    "params": {
      "操作": "叠加上层细线 2.6 pt",
      "核对": "宽线在下、窄线在上"
    },
    "keyPoints": [
      "符号选择器→编辑符号",
      "宽线在下、窄线在上"
    ],
    "pitfalls": [
      "只更改当前图层不会自动增加可共享样式。"
    ],
    "freq": "中",
    "explanation": "下层宽线两侧露出形成边框。",
    "id": "s029",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。制作带边县道线符号并存入样式库",
    "answer": [
      "双击县道线符号",
      "创建底层宽线 3.4 pt",
      "叠加上层细线 2.6 pt",
      "另存为自定义样式并引用"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 30,
    "title": "对气象站生成 1000 米固定缓冲，默认 PLANAR，融合全部",
    "steps": [
      "清空选择并确认 55 个站点和 WGS84",
      "指定 1000 Meters",
      "融合选 ALL 并以 ring.shp 输出",
      "检查多部件面"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→缓冲区",
    "params": {
      "操作": "融合选 ALL 并以 ring.shp 输出",
      "核对": "ALL"
    },
    "keyPoints": [
      "分析工具→邻域分析→缓冲区",
      "ALL"
    ],
    "pitfalls": [
      "经纬度数据要明写线性距离单位。"
    ],
    "freq": "高",
    "explanation": "融合全部后此例为一条面记录，可包含分离的部分。",
    "id": "p030",
    "type": "choice",
    "prompt": "消去站点缓冲区内部相交边界的融合选项是？",
    "answer": "ALL",
    "options": [
      "ALL",
      "NONE",
      "LIST 按 NAME 分组"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 30,
    "title": "对气象站生成 1000 米固定缓冲，默认 PLANAR，融合全部",
    "steps": [
      "清空选择并确认 55 个站点和 WGS84",
      "指定 1000 Meters",
      "融合选 ALL 并以 ring.shp 输出",
      "检查多部件面"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→缓冲区",
    "params": {
      "操作": "融合选 ALL 并以 ring.shp 输出",
      "核对": "ALL"
    },
    "keyPoints": [
      "分析工具→邻域分析→缓冲区",
      "ALL"
    ],
    "pitfalls": [
      "经纬度数据要明写线性距离单位。"
    ],
    "freq": "高",
    "explanation": "融合全部后此例为一条面记录，可包含分离的部分。",
    "id": "q04",
    "type": "practice",
    "prompt": "对气象站生成 1000 米固定缓冲，默认 PLANAR，融合全部。使用原站点图层，不预投影。输出到 workspace/q04/，成果名为 ring.shp",
    "answer": [
      "ring.shp"
    ],
    "check": {
      "ring.shp": {
        "XMin": 118.44692407632022,
        "YMin": 31.75567036903277,
        "count": 1,
        "kind": "ShapeFile",
        "YMax": 32.18458593850664,
        "area": 0.007827369927503451,
        "geometry": "Polygon",
        "fields": [
          "id"
        ],
        "length": 1.5222201146739882,
        "XMax": 119.07212850833093,
        "sr": "GCS_WGS_1984"
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 31,
    "title": "按各站服务半径生成不同距离的缓冲区",
    "steps": [
      "投影副本到适合本区的米制投影",
      "新增数值字段 radius_m",
      "按站点填写正数米值",
      "距离选择字段 radius_m 并保留各站记录"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→缓冲区",
    "params": {
      "操作": "按站点填写正数米值",
      "核对": "每条记录的半径字段"
    },
    "keyPoints": [
      "分析工具→邻域分析→缓冲区",
      "每条记录的半径字段"
    ],
    "pitfalls": [
      "数值字段与投影的线性单位要配套。"
    ],
    "freq": "中",
    "explanation": "字段方式逐条读取距离，保留来源便于核查。",
    "id": "p031",
    "type": "choice",
    "prompt": "各站半径不一样，应从哪里读距离？",
    "answer": "每条记录的半径字段",
    "options": [
      "每条记录的半径字段",
      "统一填最大值",
      "按站名融合"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 31,
    "title": "按各站服务半径生成不同距离的缓冲区",
    "steps": [
      "投影副本到适合本区的米制投影",
      "新增数值字段 radius_m",
      "按站点填写正数米值",
      "距离选择字段 radius_m 并保留各站记录"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→缓冲区",
    "params": {
      "操作": "按站点填写正数米值",
      "核对": "每条记录的半径字段"
    },
    "keyPoints": [
      "分析工具→邻域分析→缓冲区",
      "每条记录的半径字段"
    ],
    "pitfalls": [
      "数值字段与投影的线性单位要配套。"
    ],
    "freq": "中",
    "explanation": "字段方式逐条读取距离，保留来源便于核查。",
    "id": "s031",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。按各站服务半径生成不同距离的缓冲区",
    "answer": [
      "投影副本到适合本区的米制投影",
      "新增数值字段 radius_m",
      "按站点填写正数米值",
      "距离选择字段 radius_m 并保留各站记录"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 32,
    "title": "一次生成距站 1、2、3 千米的分段环带",
    "steps": [
      "加载站点",
      "填入 1、2、3 并选择千米",
      "融合选 ALL",
      "按距离字段分类检查"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→多环缓冲区",
    "params": {
      "操作": "融合选 ALL",
      "核对": "Kilometers"
    },
    "keyPoints": [
      "分析工具→邻域分析→多环缓冲区",
      "Kilometers"
    ],
    "pitfalls": [
      "三次普通缓冲的圆盘可能相互嵌套。"
    ],
    "freq": "中",
    "explanation": "距离表给出各级外缘半径，同类可合并。",
    "id": "p032",
    "type": "choice",
    "prompt": "列表填 1、2、3 后要实现公里圈层应选什么单位？",
    "answer": "Kilometers",
    "options": [
      "Kilometers",
      "Meters",
      "Decimal Degrees"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 32,
    "title": "一次生成距站 1、2、3 千米的分段环带",
    "steps": [
      "加载站点",
      "填入 1、2、3 并选择千米",
      "融合选 ALL",
      "按距离字段分类检查"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→多环缓冲区",
    "params": {
      "操作": "融合选 ALL",
      "核对": "Kilometers"
    },
    "keyPoints": [
      "分析工具→邻域分析→多环缓冲区",
      "Kilometers"
    ],
    "pitfalls": [
      "三次普通缓冲的圆盘可能相互嵌套。"
    ],
    "freq": "中",
    "explanation": "距离表给出各级外缘半径，同类可合并。",
    "id": "l032",
    "type": "locate",
    "prompt": "在哪个入口完成任务？一次生成距站 1、2、3 千米的分段环带",
    "answer": "分析工具→邻域分析→多环缓冲区",
    "options": [
      "分析工具→邻域分析→多环缓冲区",
      "Network Analyst 工具条→新建最近设施点",
      "分析工具→邻域分析→创建泰森多边形"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 33,
    "title": "生成保留站名的最近站点分区并裁到县界",
    "steps": [
      "检查站点坐标范围",
      "按报告投影站点到 WGS84 UTM 50N",
      "创建泰森多边形，字段选 ALL",
      "将县界统一投影后裁剪"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→创建泰森多边形",
    "params": {
      "操作": "创建泰森多边形，字段选 ALL",
      "核对": "ALL"
    },
    "keyPoints": [
      "分析工具→邻域分析→创建泰森多边形",
      "ALL"
    ],
    "pitfalls": [
      "7.1.2 的 point 坐标异常，先排查再计算。"
    ],
    "freq": "高",
    "explanation": "默认范围下，55 行站点中投影后 4 行为空几何，51 个有效点对应 51 个泰森面。ALL 将站点属性传给对应分区。",
    "id": "p033",
    "type": "choice",
    "prompt": "要传递原站 NAME，输出字段选什么？",
    "answer": "ALL",
    "options": [
      "ALL",
      "ONLY_FID",
      "不保留字段"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 33,
    "title": "生成保留站名的最近站点分区并裁到县界",
    "steps": [
      "检查站点坐标范围",
      "按报告投影站点到 WGS84 UTM 50N",
      "创建泰森多边形，字段选 ALL",
      "将县界统一投影后裁剪"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→创建泰森多边形",
    "params": {
      "操作": "创建泰森多边形，字段选 ALL",
      "核对": "ALL"
    },
    "keyPoints": [
      "分析工具→邻域分析→创建泰森多边形",
      "ALL"
    ],
    "pitfalls": [
      "7.1.2 的 point 坐标异常，先排查再计算。"
    ],
    "freq": "高",
    "explanation": "默认范围下，55 行站点中投影后 4 行为空几何，51 个有效点对应 51 个泰森面。ALL 将站点属性传给对应分区。",
    "id": "s033",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。生成保留站名的最近站点分区并裁到县界",
    "answer": [
      "检查站点坐标范围",
      "按报告投影站点到 WGS84 UTM 50N",
      "创建泰森多边形，字段选 ALL",
      "将县界统一投影后裁剪"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 34,
    "title": "按 polygon、consult 顺序相交，默认属性和面输出，仅取公共区",
    "steps": [
      "添加两面并清除选择",
      "依次加入 polygon 与 consult",
      "保留 ALL 和 INPUT 并输出 both.shp",
      "核对双方来源属性"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→相交",
    "params": {
      "操作": "保留 ALL 和 INPUT 并输出 both.shp",
      "核对": "23"
    },
    "keyPoints": [
      "分析工具→叠加分析→相交",
      "23"
    ],
    "pitfalls": [
      "相交只保留双方覆盖的范围。"
    ],
    "freq": "高",
    "explanation": "本机默认容差相交得到 23 条，边界切分可增加记录。",
    "id": "p034",
    "type": "choice",
    "prompt": "本例公共部分切分后应有几条面记录？",
    "answer": "23",
    "options": [
      "23",
      "9",
      "50"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 34,
    "title": "按 polygon、consult 顺序相交，默认属性和面输出，仅取公共区",
    "steps": [
      "添加两面并清除选择",
      "依次加入 polygon 与 consult",
      "保留 ALL 和 INPUT 并输出 both.shp",
      "核对双方来源属性"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→相交",
    "params": {
      "操作": "保留 ALL 和 INPUT 并输出 both.shp",
      "核对": "23"
    },
    "keyPoints": [
      "分析工具→叠加分析→相交",
      "23"
    ],
    "pitfalls": [
      "相交只保留双方覆盖的范围。"
    ],
    "freq": "高",
    "explanation": "本机默认容差相交得到 23 条，边界切分可增加记录。",
    "id": "q05",
    "type": "practice",
    "prompt": "按 polygon、consult 顺序相交，默认属性和面输出，仅取公共区。输出到 workspace/q05/，成果名为 both.shp",
    "answer": [
      "both.shp"
    ],
    "check": {
      "both.shp": {
        "XMin": 70419921446.15674,
        "YMin": -340169928996.89307,
        "count": 23,
        "kind": "ShapeFile",
        "YMax": 302502213144.01776,
        "area": 8.364053561381906e+22,
        "geometry": "Polygon",
        "fields": [
          "fid_consul",
          "fid_polygo",
          "id",
          "id_1",
          "identity"
        ],
        "length": 5629877555417.112,
        "XMax": 782611464191.9524,
        "sr": "Unknown"
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 35,
    "title": "从 polygon 中扣除 consult，保留原面属性",
    "steps": [
      "输入要素选 polygon",
      "擦除要素选 consult",
      "保留默认容差并输出 outside.shp",
      "对照原图检查内部缺口"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→擦除",
    "params": {
      "操作": "保留默认容差并输出 outside.shp",
      "核对": "A 减 B"
    },
    "keyPoints": [
      "分析工具→叠加分析→擦除",
      "A 减 B"
    ],
    "pitfalls": [
      "只看记录数无法验证擦除是否发生。"
    ],
    "freq": "高",
    "explanation": "擦除具有方向，本例输出仍是 9 条，几何已经变化。",
    "id": "p035",
    "type": "choice",
    "prompt": "A 是 polygon，B 是 consult，输出为？",
    "answer": "A 减 B",
    "options": [
      "A 减 B",
      "B 减 A",
      "A 与 B 交集"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 35,
    "title": "从 polygon 中扣除 consult，保留原面属性",
    "steps": [
      "输入要素选 polygon",
      "擦除要素选 consult",
      "保留默认容差并输出 outside.shp",
      "对照原图检查内部缺口"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→擦除",
    "params": {
      "操作": "保留默认容差并输出 outside.shp",
      "核对": "A 减 B"
    },
    "keyPoints": [
      "分析工具→叠加分析→擦除",
      "A 减 B"
    ],
    "pitfalls": [
      "只看记录数无法验证擦除是否发生。"
    ],
    "freq": "高",
    "explanation": "擦除具有方向，本例输出仍是 9 条，几何已经变化。",
    "id": "q06",
    "type": "practice",
    "prompt": "从 polygon 中扣除 consult，保留原面属性。输出到 workspace/q06/，成果名为 outside.shp",
    "answer": [
      "outside.shp"
    ],
    "check": {
      "outside.shp": {
        "XMin": -196520711012.53064,
        "YMin": -465917852358.87494,
        "count": 9,
        "kind": "ShapeFile",
        "YMax": 465917852358.8754,
        "area": 4.733502524598226e+23,
        "geometry": "Polygon",
        "fields": [
          "id",
          "identity"
        ],
        "length": 10131458945001.924,
        "XMax": 809069435559.731,
        "sr": "Unknown"
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 36,
    "title": "将 polygon 和 consult 做全范围面联合，保留空隙选项默认值",
    "steps": [
      "依次添加 polygon 和 consult",
      "属性选 ALL，允许空隙",
      "输出 allzone.shp",
      "检查仅一方覆盖的面片"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→联合",
    "params": {
      "操作": "输出 allzone.shp",
      "核对": "50"
    },
    "keyPoints": [
      "分析工具→叠加分析→联合",
      "50"
    ],
    "pitfalls": [
      "Merge 不会按交线切开面。"
    ],
    "freq": "高",
    "explanation": "联合切分并携带两方属性，实测 50 条。",
    "id": "p036",
    "type": "choice",
    "prompt": "保留两侧全部区域且按彼此边界切分，应得到多少条？",
    "answer": "50",
    "options": [
      "50",
      "23",
      "4"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 7,
    "topic": 36,
    "title": "将 polygon 和 consult 做全范围面联合，保留空隙选项默认值",
    "steps": [
      "依次添加 polygon 和 consult",
      "属性选 ALL，允许空隙",
      "输出 allzone.shp",
      "检查仅一方覆盖的面片"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→联合",
    "params": {
      "操作": "输出 allzone.shp",
      "核对": "50"
    },
    "keyPoints": [
      "分析工具→叠加分析→联合",
      "50"
    ],
    "pitfalls": [
      "Merge 不会按交线切开面。"
    ],
    "freq": "高",
    "explanation": "联合切分并携带两方属性，实测 50 条。",
    "id": "q07",
    "type": "practice",
    "prompt": "将 polygon 和 consult 做全范围面联合，保留空隙选项默认值。输出到 workspace/q07/，成果名为 allzone.shp",
    "answer": [
      "allzone.shp"
    ],
    "check": {
      "allzone.shp": {
        "XMin": -196520711012.53064,
        "YMin": -465917852358.87494,
        "count": 50,
        "kind": "ShapeFile",
        "YMax": 465917852358.8754,
        "area": 6.834018133623123e+23,
        "geometry": "Polygon",
        "fields": [
          "fid_consul",
          "fid_polygo",
          "id",
          "id_1",
          "identity"
        ],
        "length": 25134732731266.383,
        "XMax": 990791918021.5093,
        "sr": "Unknown"
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 37,
    "title": "以 polyline 为主体，按 consult 面边界切段并追加区属",
    "steps": [
      "把 polyline 作为输入",
      "指定 consult 为标识要素",
      "保留所有属性并运行",
      "检查面外线段是否保留"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→标识",
    "params": {
      "操作": "保留所有属性并运行",
      "核对": "Identity"
    },
    "keyPoints": [
      "分析工具→叠加分析→标识",
      "Identity"
    ],
    "pitfalls": [
      "把面与线位置颠倒可能不符合几何要求。"
    ],
    "freq": "中",
    "explanation": "标识保持输入范围，面外部分没有匹配的面属性。",
    "id": "p037",
    "type": "choice",
    "prompt": "面外线也必须留下，应用什么？",
    "answer": "Identity",
    "options": [
      "Identity",
      "Intersect",
      "Clip"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 37,
    "title": "以 polyline 为主体，按 consult 面边界切段并追加区属",
    "steps": [
      "把 polyline 作为输入",
      "指定 consult 为标识要素",
      "保留所有属性并运行",
      "检查面外线段是否保留"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.2/polygon.shp",
    "tool": "分析工具→叠加分析→标识",
    "params": {
      "操作": "保留所有属性并运行",
      "核对": "Identity"
    },
    "keyPoints": [
      "分析工具→叠加分析→标识",
      "Identity"
    ],
    "pitfalls": [
      "把面与线位置颠倒可能不符合几何要求。"
    ],
    "freq": "中",
    "explanation": "标识保持输入范围，面外部分没有匹配的面属性。",
    "id": "l037",
    "type": "locate",
    "prompt": "在哪个入口完成任务？以 polyline 为主体，按 consult 面边界切段并追加区属",
    "answer": "分析工具→叠加分析→标识",
    "options": [
      "分析工具→叠加分析→标识",
      "分析工具→叠加分析→相交",
      "Network Analyst 工具条→新建路径"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 7,
    "topic": 38,
    "title": "使用路网求两个停靠点之间的最小阻抗路径",
    "steps": [
      "启用 Network Analyst 并加载 cd_dataset_ND",
      "新建路径分析图层",
      "在网络上定位两个停靠点",
      "选择可用成本属性和通行限制",
      "求解并查看总成本"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.4/cd.gdb/cd_dataset/cd_dataset_ND",
    "tool": "Network Analyst 工具条→新建路径",
    "params": {
      "操作": "在网络上定位两个停靠点",
      "核对": "网络阻抗和限制"
    },
    "keyPoints": [
      "Network Analyst 工具条→新建路径",
      "网络阻抗和限制"
    ],
    "pitfalls": [
      "道路要素类本身不能代替已构建的网络数据集。"
    ],
    "freq": "高",
    "explanation": "路径沿可通行边累计成本。",
    "id": "p038",
    "type": "choice",
    "prompt": "两点间直线穿过禁行道路，应依据什么求解？",
    "answer": "网络阻抗和限制",
    "options": [
      "网络阻抗和限制",
      "欧氏直线距离",
      "点密度"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 38,
    "title": "使用路网求两个停靠点之间的最小阻抗路径",
    "steps": [
      "启用 Network Analyst 并加载 cd_dataset_ND",
      "新建路径分析图层",
      "在网络上定位两个停靠点",
      "选择可用成本属性和通行限制",
      "求解并查看总成本"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.4/cd.gdb/cd_dataset/cd_dataset_ND",
    "tool": "Network Analyst 工具条→新建路径",
    "params": {
      "操作": "在网络上定位两个停靠点",
      "核对": "网络阻抗和限制"
    },
    "keyPoints": [
      "Network Analyst 工具条→新建路径",
      "网络阻抗和限制"
    ],
    "pitfalls": [
      "道路要素类本身不能代替已构建的网络数据集。"
    ],
    "freq": "高",
    "explanation": "路径沿可通行边累计成本。",
    "id": "s038",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。使用路网求两个停靠点之间的最小阻抗路径",
    "answer": [
      "启用 Network Analyst 并加载 cd_dataset_ND",
      "新建路径分析图层",
      "在网络上定位两个停靠点",
      "选择可用成本属性和通行限制",
      "求解并查看总成本"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 7,
    "topic": 39,
    "title": "绘制设施沿路网在给定成本内的可达面",
    "steps": [
      "加载网络并新建服务区",
      "把 hospital 作为设施点加载并检查定位",
      "按成本属性单位设置中断值",
      "求解并检查多边形"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.4/cd.gdb/cd_dataset/cd_dataset_ND",
    "tool": "Network Analyst 工具条→新建服务区",
    "params": {
      "操作": "按成本属性单位设置中断值",
      "核对": "阻抗中断值"
    },
    "keyPoints": [
      "Network Analyst 工具条→新建服务区",
      "阻抗中断值"
    ],
    "pitfalls": [
      "长度阻抗不能直接把 10 解释成分钟。"
    ],
    "freq": "中",
    "explanation": "服务区沿网络扩展到指定成本。",
    "id": "p039",
    "type": "choice",
    "prompt": "控制可达范围上限的参数是什么？",
    "answer": "阻抗中断值",
    "options": [
      "阻抗中断值",
      "缓冲区圆弧精度",
      "椭圆标准差倍数"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 39,
    "title": "绘制设施沿路网在给定成本内的可达面",
    "steps": [
      "加载网络并新建服务区",
      "把 hospital 作为设施点加载并检查定位",
      "按成本属性单位设置中断值",
      "求解并检查多边形"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.4/cd.gdb/cd_dataset/cd_dataset_ND",
    "tool": "Network Analyst 工具条→新建服务区",
    "params": {
      "操作": "按成本属性单位设置中断值",
      "核对": "阻抗中断值"
    },
    "keyPoints": [
      "Network Analyst 工具条→新建服务区",
      "阻抗中断值"
    ],
    "pitfalls": [
      "长度阻抗不能直接把 10 解释成分钟。"
    ],
    "freq": "中",
    "explanation": "服务区沿网络扩展到指定成本。",
    "id": "l039",
    "type": "locate",
    "prompt": "在哪个入口完成任务？绘制设施沿路网在给定成本内的可达面",
    "answer": "Network Analyst 工具条→新建服务区",
    "options": [
      "Network Analyst 工具条→新建服务区",
      "图层属性→时间",
      "分析工具→叠加分析→联合"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 7,
    "topic": 40,
    "title": "为事故点找沿路网成本最低的一家医院",
    "steps": [
      "加载路网并创建最近设施点图层",
      "加载 hospital 到设施点、accident 到事件点",
      "设从事件到设施及目标数 1",
      "求解并核查未定位点"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.4/cd.gdb/cd_dataset/cd_dataset_ND",
    "tool": "Network Analyst 工具条→新建最近设施点",
    "params": {
      "操作": "设从事件到设施及目标数 1",
      "核对": "事件到设施"
    },
    "keyPoints": [
      "Network Analyst 工具条→新建最近设施点",
      "事件到设施"
    ],
    "pitfalls": [
      "设施与事件加载反了会改变问题。"
    ],
    "freq": "中",
    "explanation": "单行限制会使正反成本不同。",
    "id": "p040",
    "type": "choice",
    "prompt": "本题要求病人去医院，方向选哪个？",
    "answer": "事件到设施",
    "options": [
      "事件到设施",
      "设施到事件",
      "只按经纬差排序"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 40,
    "title": "为事故点找沿路网成本最低的一家医院",
    "steps": [
      "加载路网并创建最近设施点图层",
      "加载 hospital 到设施点、accident 到事件点",
      "设从事件到设施及目标数 1",
      "求解并核查未定位点"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.3/7.3.4/cd.gdb/cd_dataset/cd_dataset_ND",
    "tool": "Network Analyst 工具条→新建最近设施点",
    "params": {
      "操作": "设从事件到设施及目标数 1",
      "核对": "事件到设施"
    },
    "keyPoints": [
      "Network Analyst 工具条→新建最近设施点",
      "事件到设施"
    ],
    "pitfalls": [
      "设施与事件加载反了会改变问题。"
    ],
    "freq": "中",
    "explanation": "单行限制会使正反成本不同。",
    "id": "s040",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。为事故点找沿路网成本最低的一家医院",
    "answer": [
      "加载路网并创建最近设施点图层",
      "加载 hospital 到设施点、accident 到事件点",
      "设从事件到设施及目标数 1",
      "求解并核查未定位点"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 7,
    "topic": 41,
    "title": "Ex1 筛出学校影响内且商业中心影响外的范围",
    "steps": [
      "核查 Ex1 坐标来源，未知时只按图上单位演练",
      "对 school 做 1000 单位融合缓冲",
      "以 Marketplace 生成 500 单位排除面",
      "用学校缓冲擦除商业缓冲",
      "核查与商业区是否还有面重叠"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/Ex1/school.shp",
    "tool": "分析工具→叠加分析→擦除",
    "params": {
      "操作": "以 Marketplace 生成 500 单位排除面",
      "核对": "相交"
    },
    "keyPoints": [
      "分析工具→叠加分析→擦除",
      "相交"
    ],
    "pitfalls": [
      "这里原始空间参考为 Unknown，未经确认不能宣称实际米数。"
    ],
    "freq": "中",
    "explanation": "同时满足两个正条件取交集，排除条件做差。",
    "id": "p041",
    "type": "choice",
    "prompt": "另要同时接近名胜和商业中心，应对两类缓冲用什么？",
    "answer": "相交",
    "options": [
      "相交",
      "擦除",
      "合并记录"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 41,
    "title": "Ex1 筛出学校影响内且商业中心影响外的范围",
    "steps": [
      "核查 Ex1 坐标来源，未知时只按图上单位演练",
      "对 school 做 1000 单位融合缓冲",
      "以 Marketplace 生成 500 单位排除面",
      "用学校缓冲擦除商业缓冲",
      "核查与商业区是否还有面重叠"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/Ex1/school.shp",
    "tool": "分析工具→叠加分析→擦除",
    "params": {
      "操作": "以 Marketplace 生成 500 单位排除面",
      "核对": "相交"
    },
    "keyPoints": [
      "分析工具→叠加分析→擦除",
      "相交"
    ],
    "pitfalls": [
      "这里原始空间参考为 Unknown，未经确认不能宣称实际米数。"
    ],
    "freq": "中",
    "explanation": "同时满足两个正条件取交集，排除条件做差。",
    "id": "s041",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex1 筛出学校影响内且商业中心影响外的范围",
    "answer": [
      "核查 Ex1 坐标来源，未知时只按图上单位演练",
      "对 school 做 1000 单位融合缓冲",
      "以 Marketplace 生成 500 单位排除面",
      "用学校缓冲擦除商业缓冲",
      "核查与商业区是否还有面重叠"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 7,
    "topic": 42,
    "title": "Ex2 找出新市场附近、避开旧市场和施工区的住宅点",
    "steps": [
      "确认坐标来源或限定为图上单位练习",
      "按新市场 500 和旧市场 800 建两个缓冲",
      "新范围依次擦除旧范围及 Construction",
      "按位置选落入剩余区的 Community",
      "导出选中点"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/Ex2/Community.shp",
    "tool": "选择→按位置选择",
    "params": {
      "操作": "新范围依次擦除旧范围及 Construction",
      "核对": "Community"
    },
    "keyPoints": [
      "选择→按位置选择",
      "Community"
    ],
    "pitfalls": [
      "此例同样缺少空间参考，勿直接指定任意投影。"
    ],
    "freq": "中",
    "explanation": "候选区作空间筛选条件，住宅点才是交付对象。",
    "id": "p042",
    "type": "choice",
    "prompt": "最后要交住宅点图层，应以谁为选择目标？",
    "answer": "Community",
    "options": [
      "Community",
      "Construction",
      "New Market"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 42,
    "title": "Ex2 找出新市场附近、避开旧市场和施工区的住宅点",
    "steps": [
      "确认坐标来源或限定为图上单位练习",
      "按新市场 500 和旧市场 800 建两个缓冲",
      "新范围依次擦除旧范围及 Construction",
      "按位置选落入剩余区的 Community",
      "导出选中点"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/Ex2/Community.shp",
    "tool": "选择→按位置选择",
    "params": {
      "操作": "新范围依次擦除旧范围及 Construction",
      "核对": "Community"
    },
    "keyPoints": [
      "选择→按位置选择",
      "Community"
    ],
    "pitfalls": [
      "此例同样缺少空间参考，勿直接指定任意投影。"
    ],
    "freq": "中",
    "explanation": "候选区作空间筛选条件，住宅点才是交付对象。",
    "id": "s042",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex2 找出新市场附近、避开旧市场和施工区的住宅点",
    "answer": [
      "确认坐标来源或限定为图上单位练习",
      "按新市场 500 和旧市场 800 建两个缓冲",
      "新范围依次擦除旧范围及 Construction",
      "按位置选落入剩余区的 Community",
      "导出选中点"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 43,
    "title": "统一水文处理中各输出的格网起点",
    "steps": [
      "设工作空间与输出坐标系",
      "范围按 DEM",
      "像元大小 5 并将 DEM 设为捕捉栅格",
      "需要时设置同区掩膜"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.5/data/dem",
    "tool": "地理处理→环境→处理范围→捕捉栅格",
    "params": {
      "操作": "像元大小 5 并将 DEM 设为捕捉栅格",
      "核对": "捕捉栅格"
    },
    "keyPoints": [
      "地理处理→环境→处理范围→捕捉栅格",
      "捕捉栅格"
    ],
    "pitfalls": [
      "同像元大小不保证原点相同。"
    ],
    "freq": "高",
    "explanation": "捕捉栅格约束格网对齐，范围与掩膜控制参与区域。",
    "id": "p043",
    "type": "choice",
    "prompt": "像元同样大却错半格，优先检查哪项？",
    "answer": "捕捉栅格",
    "options": [
      "捕捉栅格",
      "颜色带",
      "金字塔级数"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 43,
    "title": "统一水文处理中各输出的格网起点",
    "steps": [
      "设工作空间与输出坐标系",
      "范围按 DEM",
      "像元大小 5 并将 DEM 设为捕捉栅格",
      "需要时设置同区掩膜"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.5/data/dem",
    "tool": "地理处理→环境→处理范围→捕捉栅格",
    "params": {
      "操作": "像元大小 5 并将 DEM 设为捕捉栅格",
      "核对": "捕捉栅格"
    },
    "keyPoints": [
      "地理处理→环境→处理范围→捕捉栅格",
      "捕捉栅格"
    ],
    "pitfalls": [
      "同像元大小不保证原点相同。"
    ],
    "freq": "高",
    "explanation": "捕捉栅格约束格网对齐，范围与掩膜控制参与区域。",
    "id": "l043",
    "type": "locate",
    "prompt": "在哪个入口完成任务？统一水文处理中各输出的格网起点",
    "answer": "地理处理→环境→处理范围→捕捉栅格",
    "options": [
      "地理处理→环境→处理范围→捕捉栅格",
      "Spatial Analyst 工具→插值分析→反距离权重法",
      "Spatial Analyst 工具→距离分析→欧氏距离"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 44,
    "title": "按到最近源的直线距离生成栅格",
    "steps": [
      "从 Stowe.gdb 加载 source 和 landuse",
      "按 landuse 设置范围与捕捉栅格",
      "输入 source，像元大小 25",
      "检查源处最小距离"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.2/data/Stowe.gdb/source",
    "tool": "Spatial Analyst 工具→距离分析→欧氏距离",
    "params": {
      "操作": "输入 source，像元大小 25",
      "核对": "到最近源的直线距离"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→欧氏距离",
      "到最近源的直线距离"
    ],
    "pitfalls": [
      "只有单个点时务必给出有面积的分析范围。"
    ],
    "freq": "中",
    "explanation": "欧氏距离忽略地物通行差异。",
    "id": "p044",
    "type": "choice",
    "prompt": "已经统一为米制投影，此距离分析会考虑什么？",
    "answer": "到最近源的直线距离",
    "options": [
      "到最近源的直线距离",
      "每一地类的摩擦值",
      "单向道路限制"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 44,
    "title": "按到最近源的直线距离生成栅格",
    "steps": [
      "从 Stowe.gdb 加载 source 和 landuse",
      "按 landuse 设置范围与捕捉栅格",
      "输入 source，像元大小 25",
      "检查源处最小距离"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.2/data/Stowe.gdb/source",
    "tool": "Spatial Analyst 工具→距离分析→欧氏距离",
    "params": {
      "操作": "输入 source，像元大小 25",
      "核对": "到最近源的直线距离"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→欧氏距离",
      "到最近源的直线距离"
    ],
    "pitfalls": [
      "只有单个点时务必给出有面积的分析范围。"
    ],
    "freq": "中",
    "explanation": "欧氏距离忽略地物通行差异。",
    "id": "s044",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。按到最近源的直线距离生成栅格",
    "answer": [
      "从 Stowe.gdb 加载 source 和 landuse",
      "按 landuse 设置范围与捕捉栅格",
      "输入 source，像元大小 25",
      "检查源处最小距离"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 45,
    "title": "由 destination 回溯到 source 的最低成本路径",
    "steps": [
      "把 landuse 重分类为正成本",
      "用 source 和成本面计算成本距离且输出回溯链接",
      "把 destination 作为成本路径的目的数据",
      "输入前一步累积成本与回溯链接",
      "提取路径并检查障碍"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.2/data/Stowe.gdb/source",
    "tool": "Spatial Analyst 工具→距离分析→成本距离",
    "params": {
      "操作": "把 destination 作为成本路径的目的数据",
      "核对": "成本回溯链接"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→成本距离",
      "成本回溯链接"
    ],
    "pitfalls": [
      "成本面零负值不符合正通行代价要求。"
    ],
    "freq": "高",
    "explanation": "回溯栅格记录向低累计成本邻元前进的方向。",
    "id": "p045",
    "type": "choice",
    "prompt": "反推最优路径还需要成本距离工具的哪一输出？",
    "answer": "成本回溯链接",
    "options": [
      "成本回溯链接",
      "坡向",
      "等高线"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 45,
    "title": "由 destination 回溯到 source 的最低成本路径",
    "steps": [
      "把 landuse 重分类为正成本",
      "用 source 和成本面计算成本距离且输出回溯链接",
      "把 destination 作为成本路径的目的数据",
      "输入前一步累积成本与回溯链接",
      "提取路径并检查障碍"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.2/data/Stowe.gdb/source",
    "tool": "Spatial Analyst 工具→距离分析→成本距离",
    "params": {
      "操作": "把 destination 作为成本路径的目的数据",
      "核对": "成本回溯链接"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→成本距离",
      "成本回溯链接"
    ],
    "pitfalls": [
      "成本面零负值不符合正通行代价要求。"
    ],
    "freq": "高",
    "explanation": "回溯栅格记录向低累计成本邻元前进的方向。",
    "id": "s045",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。由 destination 回溯到 source 的最低成本路径",
    "answer": [
      "把 landuse 重分类为正成本",
      "用 source 和成本面计算成本距离且输出回溯链接",
      "把 destination 作为成本路径的目的数据",
      "输入前一步累积成本与回溯链接",
      "提取路径并检查障碍"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 46,
    "title": "按报告将臭氧观测权重平滑为核密度表面",
    "steps": [
      "加载 Ca_Ozone_pts 并核验 OZONE",
      "人口字段选 OZONE",
      "像元 5000、搜索半径 25000",
      "面积单位选平方千米并输出"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "Spatial Analyst 工具→密度分析→核密度分析",
    "params": {
      "操作": "像元 5000、搜索半径 25000",
      "核对": "5000、25000"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→核密度分析",
      "5000、25000"
    ],
    "pitfalls": [
      "加权密度不是污染物浓度插值。"
    ],
    "freq": "高",
    "explanation": "报告以 OZONE 作权重，半径为五个像元宽度。",
    "id": "p046",
    "type": "choice",
    "prompt": "哪组依次是像元大小、搜索半径（米）？",
    "answer": "5000、25000",
    "options": [
      "5000、25000",
      "25000、5000",
      "5、25"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 46,
    "title": "按报告将臭氧观测权重平滑为核密度表面",
    "steps": [
      "加载 Ca_Ozone_pts 并核验 OZONE",
      "人口字段选 OZONE",
      "像元 5000、搜索半径 25000",
      "面积单位选平方千米并输出"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "Spatial Analyst 工具→密度分析→核密度分析",
    "params": {
      "操作": "像元 5000、搜索半径 25000",
      "核对": "5000、25000"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→核密度分析",
      "5000、25000"
    ],
    "pitfalls": [
      "加权密度不是污染物浓度插值。"
    ],
    "freq": "高",
    "explanation": "报告以 OZONE 作权重，半径为五个像元宽度。",
    "id": "l046",
    "type": "locate",
    "prompt": "在哪个入口完成任务？按报告将臭氧观测权重平滑为核密度表面",
    "answer": "Spatial Analyst 工具→密度分析→核密度分析",
    "options": [
      "Spatial Analyst 工具→密度分析→核密度分析",
      "Spatial Analyst 工具→提取分析→按掩膜提取",
      "Spatial Analyst 工具→提取分析→按属性提取"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 47,
    "title": "计算 8.4 DEM 的平面坡度，单位为度，Z 因子 1",
    "steps": [
      "按 8.4 dem 设置范围和 5 单位格网",
      "选择 PLANAR 和 DEGREE",
      "Z 因子设 1，输出 slope.tif",
      "检查极值和格网"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→坡度",
    "params": {
      "操作": "Z 因子设 1，输出 slope.tif",
      "核对": "70.13"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→坡度",
      "70.13"
    ],
    "pitfalls": [
      "百分比坡度与度数不能直接混用。"
    ],
    "freq": "高",
    "explanation": "本机坡度在 0 至约 70.13 度之间。",
    "id": "p047",
    "type": "choice",
    "prompt": "本例坡度最大值约为多少度？",
    "answer": "70.13",
    "options": [
      "70.13",
      "359.99",
      "254"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 47,
    "title": "计算 8.4 DEM 的平面坡度，单位为度，Z 因子 1",
    "steps": [
      "按 8.4 dem 设置范围和 5 单位格网",
      "选择 PLANAR 和 DEGREE",
      "Z 因子设 1，输出 slope.tif",
      "检查极值和格网"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→坡度",
    "params": {
      "操作": "Z 因子设 1，输出 slope.tif",
      "核对": "70.13"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→坡度",
      "70.13"
    ],
    "pitfalls": [
      "百分比坡度与度数不能直接混用。"
    ],
    "freq": "高",
    "explanation": "本机坡度在 0 至约 70.13 度之间。",
    "id": "q08",
    "type": "practice",
    "prompt": "计算 8.4 DEM 的平面坡度，单位为度，Z 因子 1。输出到 workspace/q08/，成果名为 slope.tif",
    "answer": [
      "slope.tif"
    ],
    "check": {
      "slope.tif": {
        "std": 12.15295065909426,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 157300,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            9801,
            35.65297038912919
          ],
          [
            9882,
            30.84536463313862
          ],
          [
            9801,
            34.06144320381447
          ],
          [
            9720,
            34.195890353025234
          ],
          [
            9922,
            33.990694484617684
          ],
          [
            10004,
            35.023815333171456
          ],
          [
            9922,
            32.45242944679219
          ],
          [
            9840,
            34.39611455764228
          ],
          [
            9922,
            36.48472436528441
          ],
          [
            10004,
            36.93341784340079
          ],
          [
            9922,
            33.63701134853589
          ],
          [
            9840,
            37.23776640171806
          ],
          [
            9680,
            35.421686748215116
          ],
          [
            9760,
            36.72251435422461
          ],
          [
            9680,
            36.56301057889157
          ],
          [
            9600,
            35.57391277382597
          ]
        ],
        "maximum": 70.12926483154297,
        "width": 486,
        "minimum": 0.0,
        "dx": 5.0,
        "positive": 157219,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "F32",
        "mean": 34.94555737286322
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 48,
    "title": "提取 8.4 DEM 的平面坡向，保持原格网",
    "steps": [
      "检查 DEM 和像元大小",
      "运行默认平面坡向",
      "保存 aspect.tif",
      "查看平坦区域和北向的编码"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→坡向",
    "params": {
      "操作": "保存 aspect.tif",
      "核对": "平坦无方向"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→坡向",
      "平坦无方向"
    ],
    "pitfalls": [
      "0 度可表示北向，不能当空值删除。"
    ],
    "freq": "高",
    "explanation": "方位从北顺时针量取，平地没有唯一最大下降方向。",
    "id": "p048",
    "type": "choice",
    "prompt": "输出值 −1 表示什么？",
    "answer": "平坦无方向",
    "options": [
      "平坦无方向",
      "正北",
      "NoData"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 48,
    "title": "提取 8.4 DEM 的平面坡向，保持原格网",
    "steps": [
      "检查 DEM 和像元大小",
      "运行默认平面坡向",
      "保存 aspect.tif",
      "查看平坦区域和北向的编码"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→坡向",
    "params": {
      "操作": "保存 aspect.tif",
      "核对": "平坦无方向"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→坡向",
      "平坦无方向"
    ],
    "pitfalls": [
      "0 度可表示北向，不能当空值删除。"
    ],
    "freq": "高",
    "explanation": "方位从北顺时针量取，平地没有唯一最大下降方向。",
    "id": "q09",
    "type": "practice",
    "prompt": "提取 8.4 DEM 的平面坡向，保持原格网。输出到 workspace/q09/，成果名为 aspect.tif",
    "answer": [
      "aspect.tif"
    ],
    "check": {
      "aspect.tif": {
        "std": 103.29888125959742,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 157300,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            9801,
            177.9648596024873
          ],
          [
            9882,
            201.74122340221427
          ],
          [
            9801,
            190.09329174714165
          ],
          [
            9720,
            206.87749790312213
          ],
          [
            9922,
            162.89016224123807
          ],
          [
            10004,
            192.2800060887778
          ],
          [
            9922,
            224.27419676381933
          ],
          [
            9840,
            183.36481623859788
          ],
          [
            9922,
            185.96079498222724
          ],
          [
            10004,
            157.17161457184426
          ],
          [
            9922,
            190.3527863320148
          ],
          [
            9840,
            199.31430108012307
          ],
          [
            9680,
            204.17671324691065
          ],
          [
            9760,
            156.7419828561339
          ],
          [
            9680,
            180.72293098920153
          ],
          [
            9600,
            173.81812045862821
          ]
        ],
        "maximum": 359.9994201660156,
        "width": 486,
        "minimum": -1.0,
        "dx": 5.0,
        "positive": 157219,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "F32",
        "mean": 186.7309784316222
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 49,
    "title": "按西北光源为 8.4 DEM 生成默认平面山体阴影，方位 315°、高度 45°、Z 为 1，不建模投影阴影",
    "steps": [
      "载入 8.4 dem",
      "依次输入方位 315 和高度 45",
      "关闭模拟阴影并设 Z 为 1",
      "输出 hill.tif，检查明暗"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→山体阴影",
    "params": {
      "操作": "关闭模拟阴影并设 Z 为 1",
      "核对": "90°"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→山体阴影",
      "90°"
    ],
    "pitfalls": [
      "阴影亮度值不代表高程。"
    ],
    "freq": "高",
    "explanation": "北为 0°，顺时针转四分之一圈到东。",
    "id": "p049",
    "type": "choice",
    "prompt": "想让光源从正东方向照来，方位角改为？",
    "answer": "90°",
    "options": [
      "90°",
      "0°",
      "270°"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 49,
    "title": "按西北光源为 8.4 DEM 生成默认平面山体阴影，方位 315°、高度 45°、Z 为 1，不建模投影阴影",
    "steps": [
      "载入 8.4 dem",
      "依次输入方位 315 和高度 45",
      "关闭模拟阴影并设 Z 为 1",
      "输出 hill.tif，检查明暗"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→山体阴影",
    "params": {
      "操作": "关闭模拟阴影并设 Z 为 1",
      "核对": "90°"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→山体阴影",
      "90°"
    ],
    "pitfalls": [
      "阴影亮度值不代表高程。"
    ],
    "freq": "高",
    "explanation": "北为 0°，顺时针转四分之一圈到东。",
    "id": "q10",
    "type": "practice",
    "prompt": "按西北光源为 8.4 DEM 生成默认平面山体阴影，方位 315°、高度 45°、Z 为 1，不建模投影阴影。输出到 workspace/q10/，成果名为 hill.tif",
    "answer": [
      "hill.tif"
    ],
    "check": {
      "hill.tif": {
        "std": 68.97639822751479,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 157300,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            9801,
            137.80624426078973
          ],
          [
            9882,
            163.63418336369156
          ],
          [
            9801,
            148.95469850015306
          ],
          [
            9720,
            156.7019547325103
          ],
          [
            9922,
            157.36101592420883
          ],
          [
            10004,
            142.45341863254697
          ],
          [
            9922,
            170.8623261439226
          ],
          [
            9840,
            152.32794715447153
          ],
          [
            9922,
            165.39528320903042
          ],
          [
            10004,
            158.61825269892043
          ],
          [
            9922,
            157.71598468050797
          ],
          [
            9840,
            145.9609756097561
          ],
          [
            9680,
            167.04493801652893
          ],
          [
            9760,
            156.77684426229507
          ],
          [
            9680,
            160.97737603305785
          ],
          [
            9600,
            169.39447916666666
          ]
        ],
        "maximum": 254.0,
        "width": 486,
        "minimum": 0.0,
        "dx": 5.0,
        "positive": 154631,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "U8",
        "mean": 156.9734965034965
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 50,
    "title": "诊断地形沿最大坡降方向的弯曲变化",
    "steps": [
      "加载 DEM",
      "核实水平和垂直单位",
      "设置输出剖面曲率及平面曲率",
      "叠加等高线判读"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→曲率",
    "params": {
      "操作": "设置输出剖面曲率及平面曲率",
      "核对": "剖面曲率"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→曲率",
      "剖面曲率"
    ],
    "pitfalls": [
      "不要把不同曲率输出的符号含义混为一谈。"
    ],
    "freq": "中",
    "explanation": "剖面曲率反映顺坡方向的坡度变化。",
    "id": "p050",
    "type": "choice",
    "prompt": "沿最大坡降方向的曲率对应哪个输出？",
    "answer": "剖面曲率",
    "options": [
      "剖面曲率",
      "平面曲率",
      "坡向"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 8,
    "topic": 50,
    "title": "诊断地形沿最大坡降方向的弯曲变化",
    "steps": [
      "加载 DEM",
      "核实水平和垂直单位",
      "设置输出剖面曲率及平面曲率",
      "叠加等高线判读"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→表面分析→曲率",
    "params": {
      "操作": "设置输出剖面曲率及平面曲率",
      "核对": "剖面曲率"
    },
    "keyPoints": [
      "Spatial Analyst 工具→表面分析→曲率",
      "剖面曲率"
    ],
    "pitfalls": [
      "不要把不同曲率输出的符号含义混为一谈。"
    ],
    "freq": "中",
    "explanation": "剖面曲率反映顺坡方向的坡度变化。",
    "id": "l050",
    "type": "locate",
    "prompt": "在哪个入口完成任务？诊断地形沿最大坡降方向的弯曲变化",
    "answer": "Spatial Analyst 工具→表面分析→曲率",
    "options": [
      "Spatial Analyst 工具→表面分析→曲率",
      "Spatial Analyst 工具→距离分析→成本距离",
      "Spatial Analyst 工具→表面分析→坡向"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 51,
    "title": "从原始高程提取河网并划分对应子流域",
    "steps": [
      "填洼消除伪洼地",
      "用填洼面算 D8 流向",
      "由流向计算流量累积",
      "用 Con 将累积量大于 200 的位置赋 1，其余 NoData",
      "用河网与流向做河流链接",
      "以链接为倾泻点栅格和原流向划分分水岭"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.5/data/dem",
    "tool": "Spatial Analyst 工具→水文分析→流向",
    "params": {
      "操作": "由流向计算流量累积",
      "核对": "汇流累积量 > 200"
    },
    "keyPoints": [
      "Spatial Analyst 工具→水文分析→流向",
      "汇流累积量 > 200"
    ],
    "pitfalls": [
      "200 是本次练习参数，换分辨率后要重新判断。"
    ],
    "freq": "高",
    "explanation": "阈值控制河网疏密。本机按此链执行后，流量累积最大为 132723，河流链接最大编号为 328。",
    "id": "p051",
    "type": "choice",
    "prompt": "按报告练习，河网提取条件是什么？",
    "answer": "汇流累积量 > 200",
    "options": [
      "汇流累积量 > 200",
      "高程 > 200",
      "坡度 > 200"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 51,
    "title": "从原始高程提取河网并划分对应子流域",
    "steps": [
      "填洼消除伪洼地",
      "用填洼面算 D8 流向",
      "由流向计算流量累积",
      "用 Con 将累积量大于 200 的位置赋 1，其余 NoData",
      "用河网与流向做河流链接",
      "以链接为倾泻点栅格和原流向划分分水岭"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.5/data/dem",
    "tool": "Spatial Analyst 工具→水文分析→流向",
    "params": {
      "操作": "由流向计算流量累积",
      "核对": "汇流累积量 > 200"
    },
    "keyPoints": [
      "Spatial Analyst 工具→水文分析→流向",
      "汇流累积量 > 200"
    ],
    "pitfalls": [
      "200 是本次练习参数，换分辨率后要重新判断。"
    ],
    "freq": "高",
    "explanation": "阈值控制河网疏密。本机按此链执行后，流量累积最大为 132723，河流链接最大编号为 328。",
    "id": "s051",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。从原始高程提取河网并划分对应子流域",
    "answer": [
      "填洼消除伪洼地",
      "用填洼面算 D8 流向",
      "由流向计算流量累积",
      "用 Con 将累积量大于 200 的位置赋 1，其余 NoData",
      "用河网与流向做河流链接",
      "以链接为倾泻点栅格和原流向划分分水岭"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 52,
    "title": "把坡度分级后与同区土地利用分数加权叠加",
    "steps": [
      "用重分类将 slope 转为缓坡高分",
      "检查 landuse，范围不符时另取同区数据并统一格网",
      "用 0.6 乘坡度分加 0.4 乘用地分",
      "核查 NoData 和分值范围"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.6/data/slope",
    "tool": "Spatial Analyst 工具→地图代数→栅格计算器",
    "params": {
      "操作": "用 0.6 乘坡度分加 0.4 乘用地分",
      "核对": "3.8"
    },
    "keyPoints": [
      "Spatial Analyst 工具→地图代数→栅格计算器",
      "3.8"
    ],
    "pitfalls": [
      "8.6 的 slope 与 landuse 空间参考和范围不同，先核实是否同区，不能强行叠加。"
    ],
    "freq": "高",
    "explanation": "加权和为 3 加 0.8。",
    "id": "p052",
    "type": "choice",
    "prompt": "坡度分 5、用地分 2，按坡度 60%、用地 40%，结果是多少？",
    "answer": "3.8",
    "options": [
      "3.8",
      "3.2",
      "7"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 52,
    "title": "把坡度分级后与同区土地利用分数加权叠加",
    "steps": [
      "用重分类将 slope 转为缓坡高分",
      "检查 landuse，范围不符时另取同区数据并统一格网",
      "用 0.6 乘坡度分加 0.4 乘用地分",
      "核查 NoData 和分值范围"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.6/data/slope",
    "tool": "Spatial Analyst 工具→地图代数→栅格计算器",
    "params": {
      "操作": "用 0.6 乘坡度分加 0.4 乘用地分",
      "核对": "3.8"
    },
    "keyPoints": [
      "Spatial Analyst 工具→地图代数→栅格计算器",
      "3.8"
    ],
    "pitfalls": [
      "8.6 的 slope 与 landuse 空间参考和范围不同，先核实是否同区，不能强行叠加。"
    ],
    "freq": "高",
    "explanation": "加权和为 3 加 0.8。",
    "id": "s052",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。把坡度分级后与同区土地利用分数加权叠加",
    "answer": [
      "用重分类将 slope 转为缓坡高分",
      "检查 landuse，范围不符时另取同区数据并统一格网",
      "用 0.6 乘坡度分加 0.4 乘用地分",
      "核查 NoData 和分值范围"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 53,
    "title": "仅保留坡度大于 25 度的原坡度值",
    "steps": [
      "从 DEM 生成度制坡度",
      "按属性提取并写 VALUE > 25",
      "运行并查看被排除区域",
      "核对保留值"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→提取分析→按属性提取",
    "params": {
      "操作": "运行并查看被排除区域",
      "核对": "NoData"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按属性提取",
      "NoData"
    ],
    "pitfalls": [
      "只要二值分类时应另写条件表达式。"
    ],
    "freq": "中",
    "explanation": "按属性提取保留通过条件的原像元值。",
    "id": "p053",
    "type": "choice",
    "prompt": "不满足 WHERE 条件的像元输出为何值？",
    "answer": "NoData",
    "options": [
      "NoData",
      "0",
      "25"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 53,
    "title": "仅保留坡度大于 25 度的原坡度值",
    "steps": [
      "从 DEM 生成度制坡度",
      "按属性提取并写 VALUE > 25",
      "运行并查看被排除区域",
      "核对保留值"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→提取分析→按属性提取",
    "params": {
      "操作": "运行并查看被排除区域",
      "核对": "NoData"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按属性提取",
      "NoData"
    ],
    "pitfalls": [
      "只要二值分类时应另写条件表达式。"
    ],
    "freq": "中",
    "explanation": "按属性提取保留通过条件的原像元值。",
    "id": "l053",
    "type": "locate",
    "prompt": "在哪个入口完成任务？仅保留坡度大于 25 度的原坡度值",
    "answer": "Spatial Analyst 工具→提取分析→按属性提取",
    "options": [
      "Spatial Analyst 工具→提取分析→按属性提取",
      "Spatial Analyst 工具→地图代数→栅格计算器",
      "Spatial Analyst 工具→重分类→重分类"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 54,
    "title": "比较 1995 和 2015 两期分类栅格的土地利用转移",
    "steps": [
      "检查两期分类表、范围及坐标系",
      "以共同覆盖区和同一捕捉栅格对齐",
      "用组合工具统计两期编码组合",
      "读属性表中的类别对及 COUNT"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.7/data/1995",
    "tool": "Spatial Analyst 工具→局部分析→组合",
    "params": {
      "操作": "用组合工具统计两期编码组合",
      "核对": "代码是类别标识"
    },
    "keyPoints": [
      "Spatial Analyst 工具→局部分析→组合",
      "代码是类别标识"
    ],
    "pitfalls": [
      "1995 为 2073 列、2015 为 2181 列，先限定共同有效范围。"
    ],
    "freq": "中",
    "explanation": "不同转移可能给出相同差值，逐对统计可区分转入转出。",
    "id": "p054",
    "type": "choice",
    "prompt": "为何不直接把用地代码相减来表示变化量？",
    "answer": "代码是类别标识",
    "options": [
      "代码是类别标识",
      "两期都是浮点高程",
      "相减会自动修改原文件"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 54,
    "title": "比较 1995 和 2015 两期分类栅格的土地利用转移",
    "steps": [
      "检查两期分类表、范围及坐标系",
      "以共同覆盖区和同一捕捉栅格对齐",
      "用组合工具统计两期编码组合",
      "读属性表中的类别对及 COUNT"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.7/data/1995",
    "tool": "Spatial Analyst 工具→局部分析→组合",
    "params": {
      "操作": "用组合工具统计两期编码组合",
      "核对": "代码是类别标识"
    },
    "keyPoints": [
      "Spatial Analyst 工具→局部分析→组合",
      "代码是类别标识"
    ],
    "pitfalls": [
      "1995 为 2073 列、2015 为 2181 列，先限定共同有效范围。"
    ],
    "freq": "中",
    "explanation": "不同转移可能给出相同差值，逐对统计可区分转入转出。",
    "id": "s054",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。比较 1995 和 2015 两期分类栅格的土地利用转移",
    "answer": [
      "检查两期分类表、范围及坐标系",
      "以共同覆盖区和同一捕捉栅格对齐",
      "用组合工具统计两期编码组合",
      "读属性表中的类别对及 COUNT"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 55,
    "title": "用距离衰减估计未采样位置的高程",
    "steps": [
      "加载 point 并检查 height",
      "打开 IDW，指定 height",
      "设幂和搜索邻域以及像元",
      "用留出点检验误差"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→反距离权重法",
    "params": {
      "操作": "设幂和搜索邻域以及像元",
      "核对": "更偏重近邻"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→反距离权重法",
      "更偏重近邻"
    ],
    "pitfalls": [
      "样点空间参考为 Unknown，距离仅按图上单位理解。"
    ],
    "freq": "中",
    "explanation": "权重与距离幂成反比，近点相对影响增大。",
    "id": "p055",
    "type": "choice",
    "prompt": "幂指数增大通常怎样改变权重？",
    "answer": "更偏重近邻",
    "options": [
      "更偏重近邻",
      "更偏重远点",
      "所有点等权"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 55,
    "title": "用距离衰减估计未采样位置的高程",
    "steps": [
      "加载 point 并检查 height",
      "打开 IDW，指定 height",
      "设幂和搜索邻域以及像元",
      "用留出点检验误差"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→反距离权重法",
    "params": {
      "操作": "设幂和搜索邻域以及像元",
      "核对": "更偏重近邻"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→反距离权重法",
      "更偏重近邻"
    ],
    "pitfalls": [
      "样点空间参考为 Unknown，距离仅按图上单位理解。"
    ],
    "freq": "中",
    "explanation": "权重与距离幂成反比，近点相对影响增大。",
    "id": "l055",
    "type": "locate",
    "prompt": "在哪个入口完成任务？用距离衰减估计未采样位置的高程",
    "answer": "Spatial Analyst 工具→插值分析→反距离权重法",
    "options": [
      "Spatial Analyst 工具→插值分析→反距离权重法",
      "Spatial Analyst 工具→密度分析→核密度分析",
      "Spatial Analyst 工具→提取分析→按掩膜提取"
    ],
    "difficulty": 1,
    "stage": 5
  },
  {
    "chapter": 8,
    "topic": 56,
    "title": "以空间相关结构建立克里金预测面",
    "steps": [
      "检查 470 个样点及 height",
      "选普通克里金并拟合半变异函数",
      "指定搜索邻域和输出像元",
      "输出预测与方差并检查留出误差"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→克里金法",
    "params": {
      "操作": "指定搜索邻域和输出像元",
      "核对": "半变异函数"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→克里金法",
      "半变异函数"
    ],
    "pitfalls": [
      "平滑的图面不能代替预测精度检验。"
    ],
    "freq": "中",
    "explanation": "半变异函数描述差异随距离变化的规律。以 3.9 为像元，球状模型输出为 307 列、251 行。",
    "id": "p056",
    "type": "choice",
    "prompt": "与 IDW 的幂不同，描述空间相关结构的关键模型是什么？",
    "answer": "半变异函数",
    "options": [
      "半变异函数",
      "融合字段",
      "汇流阈值"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 56,
    "title": "以空间相关结构建立克里金预测面",
    "steps": [
      "检查 470 个样点及 height",
      "选普通克里金并拟合半变异函数",
      "指定搜索邻域和输出像元",
      "输出预测与方差并检查留出误差"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→克里金法",
    "params": {
      "操作": "指定搜索邻域和输出像元",
      "核对": "半变异函数"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→克里金法",
      "半变异函数"
    ],
    "pitfalls": [
      "平滑的图面不能代替预测精度检验。"
    ],
    "freq": "中",
    "explanation": "半变异函数描述差异随距离变化的规律。以 3.9 为像元，球状模型输出为 307 列、251 行。",
    "id": "s056",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。以空间相关结构建立克里金预测面",
    "answer": [
      "检查 470 个样点及 height",
      "选普通克里金并拟合半变异函数",
      "指定搜索邻域和输出像元",
      "输出预测与方差并检查留出误差"
    ],
    "difficulty": 2,
    "stage": 5
  },
  {
    "chapter": 9,
    "topic": 57,
    "title": "用 TIN_point 与 TIN_contour 建 TIN，再按 FLOAT、LINEAR、OBSERVATIONS 250、Z 因子 1 转栅格",
    "steps": [
      "使用 TIN_point 的空间参考",
      "将 1313 个点的 height 设为 Mass_Points",
      "将 38 条等高线的 CONTOUR 设为 Hard_Line",
      "输出文件夹下的 tin_new",
      "用 TIN 转栅格输出 height.tif"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/TIN_point",
    "tool": "3D Analyst 工具→数据管理→TIN→创建 TIN",
    "params": {
      "操作": "将 38 条等高线的 CONTOUR 设为 Hard_Line",
      "核对": "219×249，8.59 m"
    },
    "keyPoints": [
      "3D Analyst 工具→数据管理→TIN→创建 TIN",
      "219×249，8.59 m"
    ],
    "pitfalls": [
      "TIN_contour 未定义坐标，按该配套样例与点同域使用。TIN 放普通文件夹。"
    ],
    "freq": "高",
    "explanation": "线性插值实测约 185.93 至 283.46 m，宽 249 列。",
    "id": "p057",
    "type": "choice",
    "prompt": "维持报告采样，输出行数×列数和像元大小约为？",
    "answer": "219×249，8.59 m",
    "options": [
      "219×249，8.59 m",
      "203×249，4.80 m",
      "249×219，5 m"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 57,
    "title": "用 TIN_point 与 TIN_contour 建 TIN，再按 FLOAT、LINEAR、OBSERVATIONS 250、Z 因子 1 转栅格",
    "steps": [
      "使用 TIN_point 的空间参考",
      "将 1313 个点的 height 设为 Mass_Points",
      "将 38 条等高线的 CONTOUR 设为 Hard_Line",
      "输出文件夹下的 tin_new",
      "用 TIN 转栅格输出 height.tif"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/TIN_point",
    "tool": "3D Analyst 工具→数据管理→TIN→创建 TIN",
    "params": {
      "操作": "将 38 条等高线的 CONTOUR 设为 Hard_Line",
      "核对": "219×249，8.59 m"
    },
    "keyPoints": [
      "3D Analyst 工具→数据管理→TIN→创建 TIN",
      "219×249，8.59 m"
    ],
    "pitfalls": [
      "TIN_contour 未定义坐标，按该配套样例与点同域使用。TIN 放普通文件夹。"
    ],
    "freq": "高",
    "explanation": "线性插值实测约 185.93 至 283.46 m，宽 249 列。",
    "id": "q13",
    "type": "practice",
    "prompt": "用 TIN_point 与 TIN_contour 建 TIN，再按 FLOAT、LINEAR、OBSERVATIONS 250、Z 因子 1 转栅格。以点层为基准，height 作质量点、CONTOUR 作硬线。输出到 workspace/q13/，成果名为 tin_new、height.tif",
    "answer": [
      "tin_new",
      "height.tif"
    ],
    "check": {
      "tin_new": {
        "sr": "NAD_1927_UTM_Zone_16N",
        "kind": "Tin"
      },
      "height.tif": {
        "std": 25.050074237431083,
        "kind": "RasterDataset",
        "YMin": 4114416.250000002,
        "YMax": 4116298.418674698,
        "valid": 54471,
        "bands": 1,
        "XMax": 597738.4999999991,
        "sr": "NAD_1927_UTM_Zone_16N",
        "dy": 8.59437751002848,
        "tiles": [
          [
            3453,
            226.51208479743468
          ],
          [
            3410,
            239.62076563681325
          ],
          [
            3410,
            208.3923747043106
          ],
          [
            3407,
            193.35698900371133
          ],
          [
            3465,
            207.40704418804395
          ],
          [
            3410,
            241.54088274376832
          ],
          [
            3410,
            199.42878349058088
          ],
          [
            3410,
            188.30612787599088
          ],
          [
            3465,
            253.72344705160563
          ],
          [
            3410,
            209.77217664075388
          ],
          [
            3410,
            193.12761881092777
          ],
          [
            3410,
            191.82306049156747
          ],
          [
            3402,
            226.90190096254702
          ],
          [
            3348,
            194.09720606103164
          ],
          [
            3348,
            192.645135448825
          ],
          [
            3303,
            196.2741962909843
          ]
        ],
        "maximum": 283.4639892578125,
        "width": 249,
        "minimum": 185.92799377441406,
        "dx": 8.59437751002894,
        "positive": 54471,
        "XMin": 595598.5000000019,
        "height": 219,
        "pixel": "F32",
        "mean": 210.30122715814377
      }
    },
    "difficulty": 3,
    "minutes": 20,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 58,
    "title": "把已生成的 TIN 转成连续高程栅格",
    "steps": [
      "先用高程点和等高线建 TIN",
      "输入三角网",
      "选 FLOAT 和 LINEAR",
      "设置采样距离并检查像元"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/TIN_point",
    "tool": "3D Analyst 工具→转换→由 TIN 转出→TIN 转栅格",
    "params": {
      "操作": "选 FLOAT 和 LINEAR",
      "核对": "FLOAT"
    },
    "keyPoints": [
      "3D Analyst 工具→转换→由 TIN 转出→TIN 转栅格",
      "FLOAT"
    ],
    "pitfalls": [
      "采样方式 OBSERVATIONS 与 CELLSIZE 的数字含义不同。"
    ],
    "freq": "中",
    "explanation": "浮点能保留插值产生的小数部分。",
    "id": "p058",
    "type": "choice",
    "prompt": "保留小数高程应选哪个像素类型？",
    "answer": "FLOAT",
    "options": [
      "FLOAT",
      "INT",
      "1_BIT"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 58,
    "title": "把已生成的 TIN 转成连续高程栅格",
    "steps": [
      "先用高程点和等高线建 TIN",
      "输入三角网",
      "选 FLOAT 和 LINEAR",
      "设置采样距离并检查像元"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/TIN_point",
    "tool": "3D Analyst 工具→转换→由 TIN 转出→TIN 转栅格",
    "params": {
      "操作": "选 FLOAT 和 LINEAR",
      "核对": "FLOAT"
    },
    "keyPoints": [
      "3D Analyst 工具→转换→由 TIN 转出→TIN 转栅格",
      "FLOAT"
    ],
    "pitfalls": [
      "采样方式 OBSERVATIONS 与 CELLSIZE 的数字含义不同。"
    ],
    "freq": "中",
    "explanation": "浮点能保留插值产生的小数部分。",
    "id": "l058",
    "type": "locate",
    "prompt": "在哪个入口完成任务？把已生成的 TIN 转成连续高程栅格",
    "answer": "3D Analyst 工具→转换→由 TIN 转出→TIN 转栅格",
    "options": [
      "3D Analyst 工具→转换→由 TIN 转出→TIN 转栅格",
      "3D Analyst 工具→栅格表面→山体阴影",
      "ArcScene 图层属性→拉伸"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 59,
    "title": "控制从 DEM 重建三角网的复杂度",
    "steps": [
      "检查栅格投影和高程单位",
      "设定 Z 容差和最大点数",
      "输出到普通文件夹",
      "对照原 DEM 核验山脊"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex2/dem",
    "tool": "3D Analyst 工具→转换→由栅格转出→栅格转 TIN",
    "params": {
      "操作": "输出到普通文件夹",
      "核对": "允许更少节点"
    },
    "keyPoints": [
      "3D Analyst 工具→转换→由栅格转出→栅格转 TIN",
      "允许更少节点"
    ],
    "pitfalls": [
      "最大点数过低也会限制细节。"
    ],
    "freq": "中",
    "explanation": "容差越大，允许近似表面偏差越大。",
    "id": "p059",
    "type": "choice",
    "prompt": "其他条件相同，放宽 Z 容差通常会怎样？",
    "answer": "允许更少节点",
    "options": [
      "允许更少节点",
      "强制保留全部像元",
      "改变投影带号"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 59,
    "title": "控制从 DEM 重建三角网的复杂度",
    "steps": [
      "检查栅格投影和高程单位",
      "设定 Z 容差和最大点数",
      "输出到普通文件夹",
      "对照原 DEM 核验山脊"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex2/dem",
    "tool": "3D Analyst 工具→转换→由栅格转出→栅格转 TIN",
    "params": {
      "操作": "输出到普通文件夹",
      "核对": "允许更少节点"
    },
    "keyPoints": [
      "3D Analyst 工具→转换→由栅格转出→栅格转 TIN",
      "允许更少节点"
    ],
    "pitfalls": [
      "最大点数过低也会限制细节。"
    ],
    "freq": "中",
    "explanation": "容差越大，允许近似表面偏差越大。",
    "id": "s059",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。控制从 DEM 重建三角网的复杂度",
    "answer": [
      "检查栅格投影和高程单位",
      "设定 Z 容差和最大点数",
      "输出到普通文件夹",
      "对照原 DEM 核验山脊"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 60,
    "title": "对 dem 做 Surface Volume，ABOVE、基准 0、Z 因子 1，保存文本",
    "steps": [
      "选择 dem 而非 dem2",
      "指定新文本 volume.txt",
      "方向 ABOVE、高度 0、Z 因子 1",
      "核查最后一行面积与体积"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem",
    "tool": "3D Analyst 工具→功能性表面→表面体积",
    "params": {
      "操作": "方向 ABOVE、高度 0、Z 因子 1",
      "核对": "3D 表面积"
    },
    "keyPoints": [
      "3D Analyst 工具→功能性表面→表面体积",
      "3D 表面积"
    ],
    "pitfalls": [
      "源空间参考未知，单位依赖实验假设。旧文本会追加记录。"
    ],
    "freq": "高",
    "explanation": "二维面积约 1 153 825.59，体积约 1 311 884 968.32。坡面展开后面积更大。",
    "id": "p060",
    "type": "choice",
    "prompt": "按教材米制假设，结果中约 1 441 288.35 对应什么？",
    "answer": "3D 表面积",
    "options": [
      "3D 表面积",
      "2D 投影面积",
      "体积"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 60,
    "title": "对 dem 做 Surface Volume，ABOVE、基准 0、Z 因子 1，保存文本",
    "steps": [
      "选择 dem 而非 dem2",
      "指定新文本 volume.txt",
      "方向 ABOVE、高度 0、Z 因子 1",
      "核查最后一行面积与体积"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem",
    "tool": "3D Analyst 工具→功能性表面→表面体积",
    "params": {
      "操作": "方向 ABOVE、高度 0、Z 因子 1",
      "核对": "3D 表面积"
    },
    "keyPoints": [
      "3D Analyst 工具→功能性表面→表面体积",
      "3D 表面积"
    ],
    "pitfalls": [
      "源空间参考未知，单位依赖实验假设。旧文本会追加记录。"
    ],
    "freq": "高",
    "explanation": "二维面积约 1 153 825.59，体积约 1 311 884 968.32。坡面展开后面积更大。",
    "id": "q11",
    "type": "practice",
    "prompt": "对 dem 做 Surface Volume，ABOVE、基准 0、Z 因子 1，保存文本。输出到 workspace/q11/，成果名为 volume.txt",
    "answer": [
      "volume.txt"
    ],
    "check": {
      "volume.txt": {
        "volume": 1311884968.3248,
        "plane": 0.0,
        "factor": 1.0,
        "area2D": 1153825.5899098,
        "area3D": 1441288.3490552,
        "side": "ABOVE"
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 61,
    "title": "对表面分析库的 dem 生成晕渲以辅助判读",
    "steps": [
      "检查 dem 统计值",
      "指定光照参数",
      "生成山体阴影",
      "叠加半透明高程色带"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem",
    "tool": "3D Analyst 工具→栅格表面→山体阴影",
    "params": {
      "操作": "生成山体阴影",
      "核对": "原 DEM 高程范围"
    },
    "keyPoints": [
      "3D Analyst 工具→栅格表面→山体阴影",
      "原 DEM 高程范围"
    ],
    "pitfalls": [
      "不要从阴影灰度直接读取海拔。"
    ],
    "freq": "中",
    "explanation": "原 DEM 为 203 行 249 列，阴影编码光照明暗。",
    "id": "p061",
    "type": "choice",
    "prompt": "1021.01 至 1229.69 表示什么？",
    "answer": "原 DEM 高程范围",
    "options": [
      "原 DEM 高程范围",
      "阴影亮度",
      "道路高度"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 61,
    "title": "对表面分析库的 dem 生成晕渲以辅助判读",
    "steps": [
      "检查 dem 统计值",
      "指定光照参数",
      "生成山体阴影",
      "叠加半透明高程色带"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem",
    "tool": "3D Analyst 工具→栅格表面→山体阴影",
    "params": {
      "操作": "生成山体阴影",
      "核对": "原 DEM 高程范围"
    },
    "keyPoints": [
      "3D Analyst 工具→栅格表面→山体阴影",
      "原 DEM 高程范围"
    ],
    "pitfalls": [
      "不要从阴影灰度直接读取海拔。"
    ],
    "freq": "中",
    "explanation": "原 DEM 为 203 行 249 列，阴影编码光照明暗。",
    "id": "l061",
    "type": "locate",
    "prompt": "在哪个入口完成任务？对表面分析库的 dem 生成晕渲以辅助判读",
    "answer": "3D Analyst 工具→栅格表面→山体阴影",
    "options": [
      "3D Analyst 工具→栅格表面→山体阴影",
      "3D Analyst 工具→功能性表面→形状插值",
      "3D Analyst 工具→可见性→天际线"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 62,
    "title": "以 dem2 为表面、road 为观察线，用经典 Viewshed 默认参数输出视域",
    "steps": [
      "加载同库 dem2 和 road",
      "输入表面及观察线并保持默认偏移",
      "保存 view.tif",
      "对值大于 0 的有效像元计数"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem2",
    "tool": "3D Analyst 工具→栅格表面→视域分析",
    "params": {
      "操作": "保存 view.tif",
      "核对": "约 7.23%"
    },
    "keyPoints": [
      "3D Analyst 工具→栅格表面→视域分析",
      "约 7.23%"
    ],
    "pitfalls": [
      "统计条件是大于 0，NoData 不计入分母。"
    ],
    "freq": "高",
    "explanation": "4103 个可见像元除以 56767 个有效像元。",
    "id": "p062",
    "type": "choice",
    "prompt": "有一个以上观察位置能看见的像元占全部有效像元多少？",
    "answer": "约 7.23%",
    "options": [
      "约 7.23%",
      "约 92.77%",
      "约 4.10%"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 62,
    "title": "以 dem2 为表面、road 为观察线，用经典 Viewshed 默认参数输出视域",
    "steps": [
      "加载同库 dem2 和 road",
      "输入表面及观察线并保持默认偏移",
      "保存 view.tif",
      "对值大于 0 的有效像元计数"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem2",
    "tool": "3D Analyst 工具→栅格表面→视域分析",
    "params": {
      "操作": "保存 view.tif",
      "核对": "约 7.23%"
    },
    "keyPoints": [
      "3D Analyst 工具→栅格表面→视域分析",
      "约 7.23%"
    ],
    "pitfalls": [
      "统计条件是大于 0，NoData 不计入分母。"
    ],
    "freq": "高",
    "explanation": "4103 个可见像元除以 56767 个有效像元。",
    "id": "q12",
    "type": "practice",
    "prompt": "以 dem2 为表面、road 为观察线，用经典 Viewshed 默认参数输出视域。输出到 workspace/q12/，成果名为 view.tif",
    "answer": [
      "view.tif"
    ],
    "check": {
      "view.tif": {
        "std": 0.4225543525492293,
        "kind": "RasterDataset",
        "YMin": 3881202.7567825667,
        "YMax": 3904002.7567825667,
        "valid": 56767,
        "bands": 1,
        "XMax": 312219.8001140454,
        "sr": "Unknown",
        "dy": 100.0,
        "tiles": [
          [
            3591,
            0.04372041214146477
          ],
          [
            3534,
            0.25212224108658743
          ],
          [
            3534,
            0.005376344086021506
          ],
          [
            3534,
            0.0
          ],
          [
            3591,
            0.007518796992481203
          ],
          [
            3534,
            0.4818902093944539
          ],
          [
            3534,
            0.013582342954159592
          ],
          [
            3534,
            0.004244482173174873
          ],
          [
            3591,
            0.0
          ],
          [
            3534,
            0.3203169213355971
          ],
          [
            3534,
            0.17940011318619128
          ],
          [
            3534,
            0.0
          ],
          [
            3591,
            0.0
          ],
          [
            3534,
            0.07215619694397284
          ],
          [
            3534,
            0.277306168647425
          ],
          [
            3529,
            0.0
          ]
        ],
        "maximum": 8.0,
        "width": 249,
        "minimum": 0.0,
        "dx": 100.0,
        "positive": 4103,
        "XMin": 287319.8001140454,
        "height": 228,
        "pixel": "S32",
        "mean": 0.10324660454137087
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 63,
    "title": "查询哪些山峰观察点能看到同一个位置",
    "steps": [
      "加载 dem2 和 peak",
      "输入观察点集",
      "运行 Observer Points",
      "读输出表的观察点标识"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem2",
    "tool": "3D Analyst 工具→栅格表面→视点分析",
    "params": {
      "操作": "运行 Observer Points",
      "核对": "Observer Points"
    },
    "keyPoints": [
      "3D Analyst 工具→栅格表面→视点分析",
      "Observer Points"
    ],
    "pitfalls": [
      "此工具有观察点数量上限，先核对点数。"
    ],
    "freq": "中",
    "explanation": "视点分析区分观察者组合，普通视域主要给出次数。",
    "id": "p063",
    "type": "choice",
    "prompt": "若要求逐一识别可见的观察者，选什么？",
    "answer": "Observer Points",
    "options": [
      "Observer Points",
      "Hillshade",
      "Slope"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 63,
    "title": "查询哪些山峰观察点能看到同一个位置",
    "steps": [
      "加载 dem2 和 peak",
      "输入观察点集",
      "运行 Observer Points",
      "读输出表的观察点标识"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem2",
    "tool": "3D Analyst 工具→栅格表面→视点分析",
    "params": {
      "操作": "运行 Observer Points",
      "核对": "Observer Points"
    },
    "keyPoints": [
      "3D Analyst 工具→栅格表面→视点分析",
      "Observer Points"
    ],
    "pitfalls": [
      "此工具有观察点数量上限，先核对点数。"
    ],
    "freq": "中",
    "explanation": "视点分析区分观察者组合，普通视域主要给出次数。",
    "id": "l063",
    "type": "locate",
    "prompt": "在哪个入口完成任务？查询哪些山峰观察点能看到同一个位置",
    "answer": "3D Analyst 工具→栅格表面→视点分析",
    "options": [
      "3D Analyst 工具→栅格表面→视点分析",
      "3D Analyst 工具→栅格表面→视域分析",
      "3D Analyst 工具→3D 要素→3D 相交"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 64,
    "title": "检查一条给定视线被地形阻挡的位置",
    "steps": [
      "核对 linefeature 与表面覆盖",
      "准备起点为观察者、终点为目标的视线",
      "输入表面及视线并输出阻挡点",
      "查看线段 VisCode 与目标状态"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem",
    "tool": "3D Analyst 工具→可见性→通视分析",
    "params": {
      "操作": "输入表面及视线并输出阻挡点",
      "核对": "首尾分别表示观察者和目标"
    },
    "keyPoints": [
      "3D Analyst 工具→可见性→通视分析",
      "首尾分别表示观察者和目标"
    ],
    "pitfalls": [
      "先检查端点高程和坐标范围。"
    ],
    "freq": "中",
    "explanation": "阻挡位置及目标是否可见依赖观察方向。",
    "id": "p064",
    "type": "choice",
    "prompt": "视线方向为什么重要？",
    "answer": "首尾分别表示观察者和目标",
    "options": [
      "首尾分别表示观察者和目标",
      "首尾是缓冲半径",
      "决定像元大小"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 64,
    "title": "检查一条给定视线被地形阻挡的位置",
    "steps": [
      "核对 linefeature 与表面覆盖",
      "准备起点为观察者、终点为目标的视线",
      "输入表面及视线并输出阻挡点",
      "查看线段 VisCode 与目标状态"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/dem",
    "tool": "3D Analyst 工具→可见性→通视分析",
    "params": {
      "操作": "输入表面及视线并输出阻挡点",
      "核对": "首尾分别表示观察者和目标"
    },
    "keyPoints": [
      "3D Analyst 工具→可见性→通视分析",
      "首尾分别表示观察者和目标"
    ],
    "pitfalls": [
      "先检查端点高程和坐标范围。"
    ],
    "freq": "中",
    "explanation": "阻挡位置及目标是否可见依赖观察方向。",
    "id": "s064",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。检查一条给定视线被地形阻挡的位置",
    "answer": [
      "核对 linefeature 与表面覆盖",
      "准备起点为观察者、终点为目标的视线",
      "输入表面及视线并输出阻挡点",
      "查看线段 VisCode 与目标状态"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 65,
    "title": "从观察位置计算建筑形成的天际轮廓",
    "steps": [
      "载入 Sun_pt 与 CityModel",
      "确认观察点三维高度",
      "输入多面体障碍并设方位范围",
      "在场景中检查输出线"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/Sun_pt",
    "tool": "3D Analyst 工具→可见性→天际线",
    "params": {
      "操作": "输入多面体障碍并设方位范围",
      "核对": "三维折线"
    },
    "keyPoints": [
      "3D Analyst 工具→可见性→天际线",
      "三维折线"
    ],
    "pitfalls": [
      "天际线障碍物工具生成的面体另有用途。"
    ],
    "freq": "中",
    "explanation": "轮廓连接观察方向上的最高遮挡边缘。",
    "id": "p065",
    "type": "choice",
    "prompt": "天际线工具主要输出什么几何？",
    "answer": "三维折线",
    "options": [
      "三维折线",
      "二维密度表面",
      "最近点"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 9,
    "topic": 65,
    "title": "从观察位置计算建筑形成的天际轮廓",
    "steps": [
      "载入 Sun_pt 与 CityModel",
      "确认观察点三维高度",
      "输入多面体障碍并设方位范围",
      "在场景中检查输出线"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfaceanalysis.gdb/Sun_pt",
    "tool": "3D Analyst 工具→可见性→天际线",
    "params": {
      "操作": "输入多面体障碍并设方位范围",
      "核对": "三维折线"
    },
    "keyPoints": [
      "3D Analyst 工具→可见性→天际线",
      "三维折线"
    ],
    "pitfalls": [
      "天际线障碍物工具生成的面体另有用途。"
    ],
    "freq": "中",
    "explanation": "轮廓连接观察方向上的最高遮挡边缘。",
    "id": "l065",
    "type": "locate",
    "prompt": "在哪个入口完成任务？从观察位置计算建筑形成的天际轮廓",
    "answer": "3D Analyst 工具→可见性→天际线",
    "options": [
      "3D Analyst 工具→可见性→天际线",
      "3D Analyst 工具→功能性表面→形状插值",
      "3D Analyst 工具→转换→由栅格转出→栅格转 TIN"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 9,
    "topic": 66,
    "title": "把二维建筑面按高度拉伸并持久化为多面体",
    "steps": [
      "加载 polygon_2d",
      "启用拉伸并指定 height",
      "确认基底与拉伸单位",
      "运行将 3D 图层转至要素类并检查 MultiPatch"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/feature2Dto3D.gdb",
    "tool": "ArcScene 图层属性→拉伸",
    "params": {
      "操作": "确认基底与拉伸单位",
      "核对": "图层 3D 转要素类"
    },
    "keyPoints": [
      "ArcScene 图层属性→拉伸",
      "图层 3D 转要素类"
    ],
    "pitfalls": [
      "基底高程与相对楼高不能重复累加。"
    ],
    "freq": "中",
    "explanation": "场景拉伸是显示设置，转换后才有可分析的几何。",
    "id": "p066",
    "type": "choice",
    "prompt": "如何将场景中的拉伸效果保存为实体要素？",
    "answer": "图层 3D 转要素类",
    "options": [
      "图层 3D 转要素类",
      "仅保存视角",
      "导出截图"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 66,
    "title": "把二维建筑面按高度拉伸并持久化为多面体",
    "steps": [
      "加载 polygon_2d",
      "启用拉伸并指定 height",
      "确认基底与拉伸单位",
      "运行将 3D 图层转至要素类并检查 MultiPatch"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/feature2Dto3D.gdb",
    "tool": "ArcScene 图层属性→拉伸",
    "params": {
      "操作": "确认基底与拉伸单位",
      "核对": "图层 3D 转要素类"
    },
    "keyPoints": [
      "ArcScene 图层属性→拉伸",
      "图层 3D 转要素类"
    ],
    "pitfalls": [
      "基底高程与相对楼高不能重复累加。"
    ],
    "freq": "中",
    "explanation": "场景拉伸是显示设置，转换后才有可分析的几何。",
    "id": "s066",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。把二维建筑面按高度拉伸并持久化为多面体",
    "answer": [
      "加载 polygon_2d",
      "启用拉伸并指定 height",
      "确认基底与拉伸单位",
      "运行将 3D 图层转至要素类并检查 MultiPatch"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 9,
    "topic": 67,
    "title": "在地形表面为二维线插入 Z 值",
    "steps": [
      "加载同库 raster 和 line",
      "选择插值表面与输入线",
      "设采样间距并输出 Z 感知线",
      "检查剖面"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/feature2Dto3D.gdb",
    "tool": "3D Analyst 工具→功能性表面→形状插值",
    "params": {
      "操作": "设采样间距并输出 Z 感知线",
      "核对": "沿线位置的表面插值"
    },
    "keyPoints": [
      "3D Analyst 工具→功能性表面→形状插值",
      "沿线位置的表面插值"
    ],
    "pitfalls": [
      "超出表面范围的位置无法取得有效高程。"
    ],
    "freq": "中",
    "explanation": "形状插值沿几何采样表面。已有高度字段的点也可用按属性实现要素转 3D。",
    "id": "p067",
    "type": "choice",
    "prompt": "线顶点高程应从哪里获取？",
    "answer": "沿线位置的表面插值",
    "options": [
      "沿线位置的表面插值",
      "线的 OBJECTID",
      "符号宽度"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 67,
    "title": "在地形表面为二维线插入 Z 值",
    "steps": [
      "加载同库 raster 和 line",
      "选择插值表面与输入线",
      "设采样间距并输出 Z 感知线",
      "检查剖面"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/feature2Dto3D.gdb",
    "tool": "3D Analyst 工具→功能性表面→形状插值",
    "params": {
      "操作": "设采样间距并输出 Z 感知线",
      "核对": "沿线位置的表面插值"
    },
    "keyPoints": [
      "3D Analyst 工具→功能性表面→形状插值",
      "沿线位置的表面插值"
    ],
    "pitfalls": [
      "超出表面范围的位置无法取得有效高程。"
    ],
    "freq": "中",
    "explanation": "形状插值沿几何采样表面。已有高度字段的点也可用按属性实现要素转 3D。",
    "id": "l067",
    "type": "locate",
    "prompt": "在哪个入口完成任务？在地形表面为二维线插入 Z 值",
    "answer": "3D Analyst 工具→功能性表面→形状插值",
    "options": [
      "3D Analyst 工具→功能性表面→形状插值",
      "3D Analyst 工具→3D 要素→3D 相交",
      "3D Analyst 工具→栅格表面→视域分析"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 9,
    "topic": 68,
    "title": "比较相交、差异和联合三种三维实体运算",
    "steps": [
      "加载 CityModel 和 model_intersect",
      "验证多面体闭合及 Z 单位",
      "运行 3D 相交得到共有实体",
      "再用 model_minus 做 3D 差异并与 3D 联合结果比较"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/3danalysis.gdb/CityModel",
    "tool": "3D Analyst 工具→3D 要素→3D 相交",
    "params": {
      "操作": "运行 3D 相交得到共有实体",
      "核对": "Difference 3D"
    },
    "keyPoints": [
      "3D Analyst 工具→3D 要素→3D 相交",
      "Difference 3D"
    ],
    "pitfalls": [
      "平面投影重叠不代表高度范围也重叠。"
    ],
    "freq": "中",
    "explanation": "差异做实体减法，联合合并体积，相交保留共有体积。",
    "id": "p068",
    "type": "choice",
    "prompt": "从建筑 A 中挖去与 B 重合的体积，应选？",
    "answer": "Difference 3D",
    "options": [
      "Difference 3D",
      "Union 3D",
      "Intersect 3D"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 68,
    "title": "比较相交、差异和联合三种三维实体运算",
    "steps": [
      "加载 CityModel 和 model_intersect",
      "验证多面体闭合及 Z 单位",
      "运行 3D 相交得到共有实体",
      "再用 model_minus 做 3D 差异并与 3D 联合结果比较"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/3danalysis.gdb/CityModel",
    "tool": "3D Analyst 工具→3D 要素→3D 相交",
    "params": {
      "操作": "运行 3D 相交得到共有实体",
      "核对": "Difference 3D"
    },
    "keyPoints": [
      "3D Analyst 工具→3D 要素→3D 相交",
      "Difference 3D"
    ],
    "pitfalls": [
      "平面投影重叠不代表高度范围也重叠。"
    ],
    "freq": "中",
    "explanation": "差异做实体减法，联合合并体积，相交保留共有体积。",
    "id": "s068",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。比较相交、差异和联合三种三维实体运算",
    "answer": [
      "加载 CityModel 和 model_intersect",
      "验证多面体闭合及 Z 单位",
      "运行 3D 相交得到共有实体",
      "再用 model_minus 做 3D 差异并与 3D 联合结果比较"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 10,
    "topic": 69,
    "title": "计算江苏县级点坐标的算术中心",
    "steps": [
      "加载 97 个县级点",
      "权重与案例字段留空",
      "运行平均中心",
      "核查输出坐标与点群位置"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→平均中心",
    "params": {
      "操作": "运行平均中心",
      "核对": "不必，是坐标均值"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→平均中心",
      "不必，是坐标均值"
    ],
    "pitfalls": [
      "填入权重后中心会向高权重点移动。"
    ],
    "freq": "高",
    "explanation": "平均中心按各坐标分量求均值。",
    "id": "p069",
    "type": "choice",
    "prompt": "结果必须落在某个原始点上吗？",
    "answer": "不必，是坐标均值",
    "options": [
      "不必，是坐标均值",
      "必须，是最北点",
      "必须，是距离和最小的县"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 69,
    "title": "计算江苏县级点坐标的算术中心",
    "steps": [
      "加载 97 个县级点",
      "权重与案例字段留空",
      "运行平均中心",
      "核查输出坐标与点群位置"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→平均中心",
    "params": {
      "操作": "运行平均中心",
      "核对": "不必，是坐标均值"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→平均中心",
      "不必，是坐标均值"
    ],
    "pitfalls": [
      "填入权重后中心会向高权重点移动。"
    ],
    "freq": "高",
    "explanation": "平均中心按各坐标分量求均值。",
    "id": "l069",
    "type": "locate",
    "prompt": "在哪个入口完成任务？计算江苏县级点坐标的算术中心",
    "answer": "空间统计工具→度量地理分布→平均中心",
    "options": [
      "空间统计工具→度量地理分布→平均中心",
      "空间统计工具→分析模式→平均最近邻",
      "空间统计工具→分析模式→空间自相关（全局 Moran's I）"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 10,
    "topic": 70,
    "title": "从县级点中选出到其余各点欧氏距离总和最小者",
    "steps": [
      "确认投影及输入点集",
      "选择中心要素工具",
      "距离选欧氏且不设权重",
      "把结果与原点叠置"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→中心要素",
    "params": {
      "操作": "距离选欧氏且不设权重",
      "核对": "中心要素"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→中心要素",
      "中心要素"
    ],
    "pitfalls": [
      "存在并列时可能输出多个要素。"
    ],
    "freq": "中",
    "explanation": "中心要素从原记录中寻找距离和最小者。",
    "id": "p070",
    "type": "choice",
    "prompt": "要求结果为已有县级点，选哪项？",
    "answer": "中心要素",
    "options": [
      "中心要素",
      "平均中心",
      "标准距离"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 70,
    "title": "从县级点中选出到其余各点欧氏距离总和最小者",
    "steps": [
      "确认投影及输入点集",
      "选择中心要素工具",
      "距离选欧氏且不设权重",
      "把结果与原点叠置"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→中心要素",
    "params": {
      "操作": "距离选欧氏且不设权重",
      "核对": "中心要素"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→中心要素",
      "中心要素"
    ],
    "pitfalls": [
      "存在并列时可能输出多个要素。"
    ],
    "freq": "中",
    "explanation": "中心要素从原记录中寻找距离和最小者。",
    "id": "s070",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。从县级点中选出到其余各点欧氏距离总和最小者",
    "answer": [
      "确认投影及输入点集",
      "选择中心要素工具",
      "距离选欧氏且不设权重",
      "把结果与原点叠置"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 10,
    "topic": 71,
    "title": "绘制一倍标准差椭圆判断点群延伸方向",
    "steps": [
      "选县级点",
      "椭圆大小选一倍标准差",
      "不设案例字段并运行",
      "读长短轴及旋转角"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
    "params": {
      "操作": "不设案例字段并运行",
      "核对": "离散程度较大的方向"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
      "离散程度较大的方向"
    ],
    "pitfalls": [
      "它不能直接检验热点显著性。"
    ],
    "freq": "中",
    "explanation": "标准差椭圆概括方向性和离散程度。",
    "id": "p071",
    "type": "choice",
    "prompt": "长轴主要表示什么？",
    "answer": "离散程度较大的方向",
    "options": [
      "离散程度较大的方向",
      "最大人口所在位置",
      "行政区法定边界"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 71,
    "title": "绘制一倍标准差椭圆判断点群延伸方向",
    "steps": [
      "选县级点",
      "椭圆大小选一倍标准差",
      "不设案例字段并运行",
      "读长短轴及旋转角"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
    "params": {
      "操作": "不设案例字段并运行",
      "核对": "离散程度较大的方向"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
      "离散程度较大的方向"
    ],
    "pitfalls": [
      "它不能直接检验热点显著性。"
    ],
    "freq": "中",
    "explanation": "标准差椭圆概括方向性和离散程度。",
    "id": "l071",
    "type": "locate",
    "prompt": "在哪个入口完成任务？绘制一倍标准差椭圆判断点群延伸方向",
    "answer": "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
    "options": [
      "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
      "空间统计工具→度量地理分布→平均中心",
      "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 10,
    "topic": 72,
    "title": "检验江苏县级点是否显著聚集",
    "steps": [
      "使用全部县级点",
      "选欧氏距离和默认研究面积",
      "运行并读取比率与 p 值",
      "在 0.05 水平判断"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→分析模式→平均最近邻",
    "params": {
      "操作": "运行并读取比率与 p 值",
      "核对": "没有足够证据拒绝随机分布"
    },
    "keyPoints": [
      "空间统计工具→分析模式→平均最近邻",
      "没有足够证据拒绝随机分布"
    ],
    "pitfalls": [
      "研究区面积改变会影响期望距离，不能仅看比率方向。"
    ],
    "freq": "高",
    "explanation": "比率接近 1 且 p 大于 0.05，无法判为显著。",
    "id": "p072",
    "type": "choice",
    "prompt": "实测最近邻比率 1.020394，p≈0.701，怎样解释？",
    "answer": "没有足够证据拒绝随机分布",
    "options": [
      "没有足够证据拒绝随机分布",
      "显著离散",
      "显著聚集"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 72,
    "title": "检验江苏县级点是否显著聚集",
    "steps": [
      "使用全部县级点",
      "选欧氏距离和默认研究面积",
      "运行并读取比率与 p 值",
      "在 0.05 水平判断"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→分析模式→平均最近邻",
    "params": {
      "操作": "运行并读取比率与 p 值",
      "核对": "没有足够证据拒绝随机分布"
    },
    "keyPoints": [
      "空间统计工具→分析模式→平均最近邻",
      "没有足够证据拒绝随机分布"
    ],
    "pitfalls": [
      "研究区面积改变会影响期望距离，不能仅看比率方向。"
    ],
    "freq": "高",
    "explanation": "比率接近 1 且 p 大于 0.05，无法判为显著。",
    "id": "s072",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。检验江苏县级点是否显著聚集",
    "answer": [
      "使用全部县级点",
      "选欧氏距离和默认研究面积",
      "运行并读取比率与 p 值",
      "在 0.05 水平判断"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 10,
    "topic": 73,
    "title": "在臭氧观测点中寻找显著的局部高值簇",
    "steps": [
      "选 OZONE 为分析字段",
      "使用固定距离带并核查邻居",
      "运行后查看 GiZScore 与 GiPValue",
      "在既定显著性水平识别冷热区"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）",
    "params": {
      "操作": "运行后查看 GiZScore 与 GiPValue",
      "核对": "高值在邻域内聚集"
    },
    "keyPoints": [
      "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）",
      "高值在邻域内聚集"
    ],
    "pitfalls": [
      "核密度高值不能替代局部显著性检验。"
    ],
    "freq": "高",
    "explanation": "Gi* 同时考虑要素及其邻域，负向显著对应冷点。",
    "id": "p073",
    "type": "choice",
    "prompt": "显著正 z 值通常表示什么？",
    "answer": "高值在邻域内聚集",
    "options": [
      "高值在邻域内聚集",
      "孤立的最低值",
      "点一定在几何中心"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 73,
    "title": "在臭氧观测点中寻找显著的局部高值簇",
    "steps": [
      "选 OZONE 为分析字段",
      "使用固定距离带并核查邻居",
      "运行后查看 GiZScore 与 GiPValue",
      "在既定显著性水平识别冷热区"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）",
    "params": {
      "操作": "运行后查看 GiZScore 与 GiPValue",
      "核对": "高值在邻域内聚集"
    },
    "keyPoints": [
      "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）",
      "高值在邻域内聚集"
    ],
    "pitfalls": [
      "核密度高值不能替代局部显著性检验。"
    ],
    "freq": "高",
    "explanation": "Gi* 同时考虑要素及其邻域，负向显著对应冷点。",
    "id": "l073",
    "type": "locate",
    "prompt": "在哪个入口完成任务？在臭氧观测点中寻找显著的局部高值簇",
    "answer": "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）",
    "options": [
      "空间统计工具→聚类分布制图→热点分析（Getis-Ord Gi*）",
      "空间统计工具→度量地理分布→中心要素",
      "Spatial Analyst 工具→密度分析→点密度分析"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 10,
    "topic": 74,
    "title": "检验臭氧值的全局空间自相关",
    "steps": [
      "指定 OZONE",
      "选择反距离、欧氏距离和行标准化",
      "运行并读 I、z 及 p",
      "解释全局分布"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "空间统计工具→分析模式→空间自相关（全局 Moran's I）",
    "params": {
      "操作": "运行并读 I、z 及 p",
      "核对": "相似值显著聚集"
    },
    "keyPoints": [
      "空间统计工具→分析模式→空间自相关（全局 Moran's I）",
      "相似值显著聚集"
    ],
    "pitfalls": [
      "全局指标不能直接定位具体热点。"
    ],
    "freq": "中",
    "explanation": "在该权重设置下总体呈正相关。",
    "id": "p074",
    "type": "choice",
    "prompt": "本机 I≈0.476，z≈16.18，p 极小，支持哪种判断？",
    "answer": "相似值显著聚集",
    "options": [
      "相似值显著聚集",
      "完全无空间关联",
      "只说明西部有热点"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 74,
    "title": "检验臭氧值的全局空间自相关",
    "steps": [
      "指定 OZONE",
      "选择反距离、欧氏距离和行标准化",
      "运行并读 I、z 及 p",
      "解释全局分布"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "空间统计工具→分析模式→空间自相关（全局 Moran's I）",
    "params": {
      "操作": "运行并读 I、z 及 p",
      "核对": "相似值显著聚集"
    },
    "keyPoints": [
      "空间统计工具→分析模式→空间自相关（全局 Moran's I）",
      "相似值显著聚集"
    ],
    "pitfalls": [
      "全局指标不能直接定位具体热点。"
    ],
    "freq": "中",
    "explanation": "在该权重设置下总体呈正相关。",
    "id": "s074",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。检验臭氧值的全局空间自相关",
    "answer": [
      "指定 OZONE",
      "选择反距离、欧氏距离和行标准化",
      "运行并读 I、z 及 p",
      "解释全局分布"
    ],
    "difficulty": 2,
    "stage": 2
  },
  {
    "chapter": 10,
    "topic": 75,
    "title": "比较等权点密度与平滑的核密度",
    "steps": [
      "设置相同范围、像元和半径",
      "以 NONE 作人口字段生成点密度",
      "保持尺度生成核密度",
      "比较邻域边缘变化"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "Spatial Analyst 工具→密度分析→点密度分析",
    "params": {
      "操作": "保持尺度生成核密度",
      "核对": "点密度"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→点密度分析",
      "点密度"
    ],
    "pitfalls": [
      "换半径后两幅图的差异还混入尺度效应。"
    ],
    "freq": "中",
    "explanation": "核密度通常随距离衰减，点密度按指定邻域汇总。",
    "id": "p075",
    "type": "choice",
    "prompt": "希望每个邻域内点等权计数再除以面积，应采用什么？",
    "answer": "点密度",
    "options": [
      "点密度",
      "核密度",
      "克里金"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 10,
    "topic": 75,
    "title": "比较等权点密度与平滑的核密度",
    "steps": [
      "设置相同范围、像元和半径",
      "以 NONE 作人口字段生成点密度",
      "保持尺度生成核密度",
      "比较邻域边缘变化"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "Spatial Analyst 工具→密度分析→点密度分析",
    "params": {
      "操作": "保持尺度生成核密度",
      "核对": "点密度"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→点密度分析",
      "点密度"
    ],
    "pitfalls": [
      "换半径后两幅图的差异还混入尺度效应。"
    ],
    "freq": "中",
    "explanation": "核密度通常随距离衰减，点密度按指定邻域汇总。",
    "id": "l075",
    "type": "locate",
    "prompt": "在哪个入口完成任务？比较等权点密度与平滑的核密度",
    "answer": "Spatial Analyst 工具→密度分析→点密度分析",
    "options": [
      "Spatial Analyst 工具→密度分析→点密度分析",
      "空间统计工具→度量地理分布→中心要素",
      "空间统计工具→度量地理分布→平均中心"
    ],
    "difficulty": 1,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 76,
    "title": "在 ModelBuilder 中串联点缓冲和 DEM 掩膜提取",
    "steps": [
      "创建模型并拖入 Points 与缓冲区工具",
      "连接为输入要素并指定 5000 米",
      "把缓冲输出接到按掩膜提取的掩膜端",
      "连接同一 tutor1 下 DEM/dem.tif 为输入栅格",
      "验证、运行并保存"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor1/Points/Points.shp",
    "tool": "目录→自建工具箱右键→新建→模型",
    "params": {
      "操作": "把缓冲输出接到按掩膜提取的掩膜端",
      "核对": "矩形工具、椭圆变量"
    },
    "keyPoints": [
      "目录→自建工具箱右键→新建→模型",
      "矩形工具、椭圆变量"
    ],
    "pitfalls": [
      "不要把缓冲面接到输入栅格端。"
    ],
    "freq": "高",
    "explanation": "通过连接确定工具接收的参数，输出变量可以继续作为下游输入。",
    "id": "p076",
    "type": "choice",
    "prompt": "模型中工具和变量通常各是什么形状？",
    "answer": "矩形工具、椭圆变量",
    "options": [
      "矩形工具、椭圆变量",
      "椭圆工具、矩形变量",
      "都是菱形"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 76,
    "title": "在 ModelBuilder 中串联点缓冲和 DEM 掩膜提取",
    "steps": [
      "创建模型并拖入 Points 与缓冲区工具",
      "连接为输入要素并指定 5000 米",
      "把缓冲输出接到按掩膜提取的掩膜端",
      "连接同一 tutor1 下 DEM/dem.tif 为输入栅格",
      "验证、运行并保存"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor1/Points/Points.shp",
    "tool": "目录→自建工具箱右键→新建→模型",
    "params": {
      "操作": "把缓冲输出接到按掩膜提取的掩膜端",
      "核对": "矩形工具、椭圆变量"
    },
    "keyPoints": [
      "目录→自建工具箱右键→新建→模型",
      "矩形工具、椭圆变量"
    ],
    "pitfalls": [
      "不要把缓冲面接到输入栅格端。"
    ],
    "freq": "高",
    "explanation": "通过连接确定工具接收的参数，输出变量可以继续作为下游输入。",
    "id": "s076",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。在 ModelBuilder 中串联点缓冲和 DEM 掩膜提取",
    "answer": [
      "创建模型并拖入 Points 与缓冲区工具",
      "连接为输入要素并指定 5000 米",
      "把缓冲输出接到按掩膜提取的掩膜端",
      "连接同一 tutor1 下 DEM/dem.tif 为输入栅格",
      "验证、运行并保存"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 77,
    "title": "让模型双击运行时可以修改缓冲半径",
    "steps": [
      "从缓冲区工具创建距离变量",
      "为变量设置默认单位",
      "右键设为模型参数",
      "保存并从工具箱双击验证"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor1/Points/Points.shp",
    "tool": "ModelBuilder→变量右键→模型参数",
    "params": {
      "操作": "右键设为模型参数",
      "核对": "P"
    },
    "keyPoints": [
      "ModelBuilder→变量右键→模型参数",
      "P"
    ],
    "pitfalls": [
      "只改变变量名不会公开参数。"
    ],
    "freq": "中",
    "explanation": "参数变量在工具对话框中可交互填写。",
    "id": "p077",
    "type": "choice",
    "prompt": "哪个标记代表暴露给使用者的参数？",
    "answer": "P",
    "options": [
      "P",
      "Z",
      "FID"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 77,
    "title": "让模型双击运行时可以修改缓冲半径",
    "steps": [
      "从缓冲区工具创建距离变量",
      "为变量设置默认单位",
      "右键设为模型参数",
      "保存并从工具箱双击验证"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor1/Points/Points.shp",
    "tool": "ModelBuilder→变量右键→模型参数",
    "params": {
      "操作": "右键设为模型参数",
      "核对": "P"
    },
    "keyPoints": [
      "ModelBuilder→变量右键→模型参数",
      "P"
    ],
    "pitfalls": [
      "只改变变量名不会公开参数。"
    ],
    "freq": "中",
    "explanation": "参数变量在工具对话框中可交互填写。",
    "id": "l077",
    "type": "locate",
    "prompt": "在哪个入口完成任务？让模型双击运行时可以修改缓冲半径",
    "answer": "ModelBuilder→变量右键→模型参数",
    "options": [
      "ModelBuilder→变量右键→模型参数",
      "Spatial Analyst 工具→密度分析→点密度分析",
      "ModelBuilder→插入→迭代器→迭代要素选择"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 78,
    "title": "保留模型最终栅格并导出为 Python 脚本",
    "steps": [
      "将临时缓冲结果标记为中间数据",
      "取消最终结果的中间标记并设为输出参数",
      "验证运行并保存模型",
      "从模型菜单导出脚本",
      "核查导出的路径和许可"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor1/Points/Points.shp",
    "tool": "ModelBuilder→模型→导出→至 Python 脚本",
    "params": {
      "操作": "验证运行并保存模型",
      "核对": "仅临时缓冲面"
    },
    "keyPoints": [
      "ModelBuilder→模型→导出→至 Python 脚本",
      "仅临时缓冲面"
    ],
    "pitfalls": [
      "模型窗口交互运行时可能还需手工删除中间数据。"
    ],
    "freq": "中",
    "explanation": "中间结果可在作为工具运行时被清理。",
    "id": "p078",
    "type": "choice",
    "prompt": "希望中间面可清理，最终结果仍可交付，应把谁标为中间数据？",
    "answer": "仅临时缓冲面",
    "options": [
      "仅临时缓冲面",
      "最终栅格",
      "原始 DEM"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 78,
    "title": "保留模型最终栅格并导出为 Python 脚本",
    "steps": [
      "将临时缓冲结果标记为中间数据",
      "取消最终结果的中间标记并设为输出参数",
      "验证运行并保存模型",
      "从模型菜单导出脚本",
      "核查导出的路径和许可"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor1/Points/Points.shp",
    "tool": "ModelBuilder→模型→导出→至 Python 脚本",
    "params": {
      "操作": "验证运行并保存模型",
      "核对": "仅临时缓冲面"
    },
    "keyPoints": [
      "ModelBuilder→模型→导出→至 Python 脚本",
      "仅临时缓冲面"
    ],
    "pitfalls": [
      "模型窗口交互运行时可能还需手工删除中间数据。"
    ],
    "freq": "中",
    "explanation": "中间结果可在作为工具运行时被清理。",
    "id": "s078",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。保留模型最终栅格并导出为 Python 脚本",
    "answer": [
      "将临时缓冲结果标记为中间数据",
      "取消最终结果的中间标记并设为输出参数",
      "验证运行并保存模型",
      "从模型菜单导出脚本",
      "核查导出的路径和许可"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 79,
    "title": "将 raster_ascii.txt 转成单波段浮点 GeoTIFF",
    "steps": [
      "查看文本头的行列、原点、像元和 NoData",
      "指定输入文本",
      "输出类型 FLOAT，保存 grid.tif",
      "检查格网及高程"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor2/txt/raster_ascii.txt",
    "tool": "转换工具→转为栅格→ASCII 转栅格",
    "params": {
      "操作": "输出类型 FLOAT，保存 grid.tif",
      "核对": "389×425"
    },
    "keyPoints": [
      "转换工具→转为栅格→ASCII 转栅格",
      "389×425"
    ],
    "pitfalls": [
      "不要在文本头之外多加标题行。"
    ],
    "freq": "高",
    "explanation": "实测 389 列、425 行，像元大小为 1000。",
    "id": "p079",
    "type": "choice",
    "prompt": "按原文件头恢复后宽×高是多少？",
    "answer": "389×425",
    "options": [
      "389×425",
      "425×389",
      "365×420"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 79,
    "title": "将 raster_ascii.txt 转成单波段浮点 GeoTIFF",
    "steps": [
      "查看文本头的行列、原点、像元和 NoData",
      "指定输入文本",
      "输出类型 FLOAT，保存 grid.tif",
      "检查格网及高程"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor2/txt/raster_ascii.txt",
    "tool": "转换工具→转为栅格→ASCII 转栅格",
    "params": {
      "操作": "输出类型 FLOAT，保存 grid.tif",
      "核对": "389×425"
    },
    "keyPoints": [
      "转换工具→转为栅格→ASCII 转栅格",
      "389×425"
    ],
    "pitfalls": [
      "不要在文本头之外多加标题行。"
    ],
    "freq": "高",
    "explanation": "实测 389 列、425 行，像元大小为 1000。",
    "id": "q14",
    "type": "practice",
    "prompt": "将 raster_ascii.txt 转成单波段浮点 GeoTIFF。输出到 workspace/q14/，成果名为 grid.tif",
    "answer": [
      "grid.tif"
    ],
    "check": {
      "grid.tif": {
        "std": 247.40765139592662,
        "kind": "RasterDataset",
        "YMin": 3724665.0554099,
        "YMax": 4149665.0554099,
        "valid": 43770,
        "bands": 1,
        "XMax": 711838.06424487,
        "sr": "Unknown",
        "dy": 1000.0,
        "tiles": [
          [
            3414,
            1661.9671939074399
          ],
          [
            5234,
            1513.821169277799
          ],
          [
            0,
            0.0
          ],
          [
            0,
            0.0
          ],
          [
            7371,
            1642.332383665717
          ],
          [
            10203,
            1312.829559933353
          ],
          [
            1661,
            1394.3594220349187
          ],
          [
            0,
            0.0
          ],
          [
            4167,
            1633.7309815214783
          ],
          [
            8142,
            1192.1029231147138
          ],
          [
            3578,
            1290.979038569033
          ],
          [
            0,
            0.0
          ],
          [
            0,
            0.0
          ],
          [
            0,
            0.0
          ],
          [
            0,
            0.0
          ],
          [
            0,
            0.0
          ]
        ],
        "maximum": 2750.0,
        "width": 389,
        "minimum": 664.0,
        "dx": 1000.0,
        "positive": 43770,
        "XMin": 322838.06424487,
        "height": 425,
        "pixel": "F32",
        "mean": 1428.986543294494
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 80,
    "title": "用 tutor4 的 Boundary.shp 提取同目录 DEM 下的 dem，保持原像元",
    "steps": [
      "确认输入为 DEM 下的 dem",
      "掩膜选择 Boundary.shp 的全部 4 个面",
      "保持默认相交范围和原格网",
      "输出 mask.tif 并检查边界"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor4/Boundary.shp",
    "tool": "Spatial Analyst 工具→提取分析→按掩膜提取",
    "params": {
      "操作": "保持默认相交范围和原格网",
      "核对": "365×420"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按掩膜提取",
      "365×420"
    ],
    "pitfalls": [
      "使用矩形范围裁剪会留下不规则边界外的像元。"
    ],
    "freq": "高",
    "explanation": "本机以面掩膜提取，格网以源栅格为准，仅保留掩膜覆盖的有效值。",
    "id": "p080",
    "type": "choice",
    "prompt": "按默认环境输出的宽×高为何？",
    "answer": "365×420",
    "options": [
      "365×420",
      "374×425",
      "389×425"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 80,
    "title": "用 tutor4 的 Boundary.shp 提取同目录 DEM 下的 dem，保持原像元",
    "steps": [
      "确认输入为 DEM 下的 dem",
      "掩膜选择 Boundary.shp 的全部 4 个面",
      "保持默认相交范围和原格网",
      "输出 mask.tif 并检查边界"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor4/Boundary.shp",
    "tool": "Spatial Analyst 工具→提取分析→按掩膜提取",
    "params": {
      "操作": "保持默认相交范围和原格网",
      "核对": "365×420"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按掩膜提取",
      "365×420"
    ],
    "pitfalls": [
      "使用矩形范围裁剪会留下不规则边界外的像元。"
    ],
    "freq": "高",
    "explanation": "本机以面掩膜提取，格网以源栅格为准，仅保留掩膜覆盖的有效值。",
    "id": "q15",
    "type": "practice",
    "prompt": "用 tutor4 的 Boundary.shp 提取同目录 DEM 下的 dem，保持原像元。输出到 workspace/q15/，成果名为 mask.tif",
    "answer": [
      "mask.tif"
    ],
    "check": {
      "mask.tif": {
        "std": 430.45157792483263,
        "kind": "RasterDataset",
        "YMin": 3589289.658217218,
        "YMax": 4009289.658217218,
        "valid": 104789,
        "bands": 1,
        "XMax": 26295.16990114667,
        "sr": "NAD_1927_Albers",
        "dy": 1000.0,
        "tiles": [
          [
            4275,
            1643.7651461988305
          ],
          [
            8501,
            1519.445947535584
          ],
          [
            4223,
            1456.747099218565
          ],
          [
            0,
            0.0
          ],
          [
            8175,
            1617.6880733944954
          ],
          [
            9555,
            1305.0603872318159
          ],
          [
            9555,
            1324.4500261643118
          ],
          [
            4137,
            1188.859076625574
          ],
          [
            7556,
            1466.9941768131287
          ],
          [
            9555,
            1182.7899529042386
          ],
          [
            9555,
            1118.294400837258
          ],
          [
            7707,
            671.069547164915
          ],
          [
            1209,
            1136.2961124896608
          ],
          [
            7888,
            1102.0872210953346
          ],
          [
            8224,
            735.4434581712062
          ],
          [
            4674,
            890.0513478818999
          ]
        ],
        "maximum": 3621.0,
        "width": 365,
        "minimum": 303.0,
        "dx": 1000.0,
        "positive": 104789,
        "XMin": -338704.83009885333,
        "height": 420,
        "pixel": "F32",
        "mean": 1220.3806315548388
      }
    },
    "difficulty": 3,
    "minutes": 10,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 81,
    "title": "编写 Clip.py 以裁剪范围.shp 批量裁剪 data.gdb 根层，按原名输出 lab.gdb",
    "steps": [
      "设置输入工作空间、裁剪面与已建输出库三个参数",
      "按顺序 GetParameterAsText 读取下标 0、1、2",
      "将工作空间设为 data.gdb",
      "遍历 arcpy.ListFeatureClasses() 并对每类 Clip_analysis",
      "检查水系 3 条、行政区划 1 条"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor10/data/data.gdb",
    "tool": "目录→工具箱右键→添加→脚本",
    "params": {
      "操作": "将工作空间设为 data.gdb",
      "核对": "arcpy.ListFeatureClasses()"
    },
    "keyPoints": [
      "目录→工具箱右键→添加→脚本",
      "arcpy.ListFeatureClasses()"
    ],
    "pitfalls": [
      "输入库与输出库分开，脚本工具的参数顺序必须对应代码。"
    ],
    "freq": "高",
    "explanation": "列表里是类名，输出要与目标库路径拼接。",
    "id": "p081",
    "type": "choice",
    "prompt": "获取当前工作空间根层要素类名用什么？",
    "answer": "arcpy.ListFeatureClasses()",
    "options": [
      "arcpy.ListFeatureClasses()",
      "arcpy.ListRasters()",
      "arcpy.ListFields()"
    ],
    "difficulty": 2,
    "quick": true,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 81,
    "title": "编写 Clip.py 以裁剪范围.shp 批量裁剪 data.gdb 根层，按原名输出 lab.gdb",
    "steps": [
      "设置输入工作空间、裁剪面与已建输出库三个参数",
      "按顺序 GetParameterAsText 读取下标 0、1、2",
      "将工作空间设为 data.gdb",
      "遍历 arcpy.ListFeatureClasses() 并对每类 Clip_analysis",
      "检查水系 3 条、行政区划 1 条"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor10/data/data.gdb",
    "tool": "目录→工具箱右键→添加→脚本",
    "params": {
      "操作": "将工作空间设为 data.gdb",
      "核对": "arcpy.ListFeatureClasses()"
    },
    "keyPoints": [
      "目录→工具箱右键→添加→脚本",
      "arcpy.ListFeatureClasses()"
    ],
    "pitfalls": [
      "输入库与输出库分开，脚本工具的参数顺序必须对应代码。"
    ],
    "freq": "高",
    "explanation": "列表里是类名，输出要与目标库路径拼接。",
    "id": "q16",
    "type": "practice",
    "prompt": "编写 Clip.py 以裁剪范围.shp 批量裁剪 data.gdb 根层，按原名输出 lab.gdb。输出到 workspace/q16/，成果名为 lab.gdb/行政区划、lab.gdb/水系",
    "answer": [
      "lab.gdb/行政区划",
      "lab.gdb/水系"
    ],
    "check": {
      "lab.gdb/行政区划": {
        "XMin": 118.76969014696124,
        "YMin": 32.14612456969127,
        "count": 1,
        "kind": "FeatureClass",
        "YMax": 32.232797009999956,
        "area": 0.0069026699335947095,
        "geometry": "Polygon",
        "fields": [
          "name",
          "shape_area",
          "shape_length",
          "sname"
        ],
        "length": 0.3176854064623592,
        "XMax": 118.85535074317113,
        "sr": "GCS_WGS_1984"
      },
      "lab.gdb/水系": {
        "XMin": 118.76969014696124,
        "YMin": 32.146124569691096,
        "count": 3,
        "kind": "FeatureClass",
        "YMax": 32.23279701017407,
        "area": 0.0013917536925699423,
        "geometry": "Polygon",
        "fields": [
          "name",
          "shape_area",
          "shape_leng",
          "shape_length"
        ],
        "length": 1.243271753803724,
        "XMax": 118.85535074317113,
        "sr": "GCS_WGS_1984"
      }
    },
    "difficulty": 3,
    "minutes": 20,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 82,
    "title": "用批处理表一次运行多个裁剪任务",
    "steps": [
      "确定输入类和统一裁剪面",
      "打开批处理为每类新增一行",
      "填入不同输出名并验证",
      "执行后在结果窗口逐行检查"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor10/data/data.gdb",
    "tool": "ArcToolbox→分析工具→提取分析→裁剪右键→批处理",
    "params": {
      "操作": "填入不同输出名并验证",
      "核对": "冲突或覆盖"
    },
    "keyPoints": [
      "ArcToolbox→分析工具→提取分析→裁剪右键→批处理",
      "冲突或覆盖"
    ],
    "pitfalls": [
      "逐行确认输入和裁剪层没有颠倒。"
    ],
    "freq": "中",
    "explanation": "批处理每行对应一次调用，输出应唯一。",
    "id": "p082",
    "type": "choice",
    "prompt": "两行输出同名的主要风险是什么？",
    "answer": "冲突或覆盖",
    "options": [
      "冲突或覆盖",
      "坐标自动变换",
      "生成两个模型参数"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 1
  },
  {
    "chapter": 11,
    "topic": 82,
    "title": "用批处理表一次运行多个裁剪任务",
    "steps": [
      "确定输入类和统一裁剪面",
      "打开批处理为每类新增一行",
      "填入不同输出名并验证",
      "执行后在结果窗口逐行检查"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor10/data/data.gdb",
    "tool": "ArcToolbox→分析工具→提取分析→裁剪右键→批处理",
    "params": {
      "操作": "填入不同输出名并验证",
      "核对": "冲突或覆盖"
    },
    "keyPoints": [
      "ArcToolbox→分析工具→提取分析→裁剪右键→批处理",
      "冲突或覆盖"
    ],
    "pitfalls": [
      "逐行确认输入和裁剪层没有颠倒。"
    ],
    "freq": "中",
    "explanation": "批处理每行对应一次调用，输出应唯一。",
    "id": "s082",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。用批处理表一次运行多个裁剪任务",
    "answer": [
      "确定输入类和统一裁剪面",
      "打开批处理为每类新增一行",
      "填入不同输出名并验证",
      "执行后在结果窗口逐行检查"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 11,
    "topic": 83,
    "title": "通过迭代栅格依次处理多个 DEM",
    "steps": [
      "选择 tutor7 的 data.gdb",
      "设置 dem 开头的通配符",
      "将迭代输出连接到坡度工具",
      "将名称变量嵌入输出路径再运行"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor7/data/data.gdb",
    "tool": "ModelBuilder→插入→迭代器→迭代栅格",
    "params": {
      "操作": "将迭代输出连接到坡度工具",
      "核对": "slope_%Name%"
    },
    "keyPoints": [
      "ModelBuilder→插入→迭代器→迭代栅格",
      "slope_%Name%"
    ],
    "pitfalls": [
      "迭代器的实际名称变量要与表达式一致。"
    ],
    "freq": "中",
    "explanation": "行内变量替换把每轮名称放入路径。",
    "id": "p083",
    "type": "choice",
    "prompt": "避免各轮结果重名，常用哪种替换方式？",
    "answer": "slope_%Name%",
    "options": [
      "slope_%Name%",
      "固定 slope",
      "把所有输出标为中间"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 83,
    "title": "通过迭代栅格依次处理多个 DEM",
    "steps": [
      "选择 tutor7 的 data.gdb",
      "设置 dem 开头的通配符",
      "将迭代输出连接到坡度工具",
      "将名称变量嵌入输出路径再运行"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor7/data/data.gdb",
    "tool": "ModelBuilder→插入→迭代器→迭代栅格",
    "params": {
      "操作": "将迭代输出连接到坡度工具",
      "核对": "slope_%Name%"
    },
    "keyPoints": [
      "ModelBuilder→插入→迭代器→迭代栅格",
      "slope_%Name%"
    ],
    "pitfalls": [
      "迭代器的实际名称变量要与表达式一致。"
    ],
    "freq": "中",
    "explanation": "行内变量替换把每轮名称放入路径。",
    "id": "s083",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。通过迭代栅格依次处理多个 DEM",
    "answer": [
      "选择 tutor7 的 data.gdb",
      "设置 dem 开头的通配符",
      "将迭代输出连接到坡度工具",
      "将名称变量嵌入输出路径再运行"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 11,
    "topic": 84,
    "title": "在 Ex2 遍历两个库及各库道路要素类",
    "steps": [
      "以 Ex2/data 作外层工作空间",
      "子模型接受单库并迭代线要素类",
      "过滤国界等非道路图层",
      "把子模型接到外层库变量",
      "按库名和类名输出"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex2/data",
    "tool": "ModelBuilder→插入→迭代器→迭代工作空间",
    "params": {
      "操作": "过滤国界等非道路图层",
      "核对": "外层模型调用带迭代器的子模型"
    },
    "keyPoints": [
      "ModelBuilder→插入→迭代器→迭代工作空间",
      "外层模型调用带迭代器的子模型"
    ],
    "pitfalls": [
      "本机 Ex2 的国家级和省级库包含道路和边界，须过滤几何和名称。"
    ],
    "freq": "中",
    "explanation": "每个模型只放一个迭代器，嵌套实现两层循环。",
    "id": "p084",
    "type": "choice",
    "prompt": "一个模型中要实现双层迭代，通常如何组织？",
    "answer": "外层模型调用带迭代器的子模型",
    "options": [
      "外层模型调用带迭代器的子模型",
      "同一模型放两个并行迭代器",
      "把道路转成镶嵌数据集"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 84,
    "title": "在 Ex2 遍历两个库及各库道路要素类",
    "steps": [
      "以 Ex2/data 作外层工作空间",
      "子模型接受单库并迭代线要素类",
      "过滤国界等非道路图层",
      "把子模型接到外层库变量",
      "按库名和类名输出"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex2/data",
    "tool": "ModelBuilder→插入→迭代器→迭代工作空间",
    "params": {
      "操作": "过滤国界等非道路图层",
      "核对": "外层模型调用带迭代器的子模型"
    },
    "keyPoints": [
      "ModelBuilder→插入→迭代器→迭代工作空间",
      "外层模型调用带迭代器的子模型"
    ],
    "pitfalls": [
      "本机 Ex2 的国家级和省级库包含道路和边界，须过滤几何和名称。"
    ],
    "freq": "中",
    "explanation": "每个模型只放一个迭代器，嵌套实现两层循环。",
    "id": "l084",
    "type": "locate",
    "prompt": "在哪个入口完成任务？在 Ex2 遍历两个库及各库道路要素类",
    "answer": "ModelBuilder→插入→迭代器→迭代工作空间",
    "options": [
      "ModelBuilder→插入→迭代器→迭代工作空间",
      "ArcToolbox→分析工具→提取分析→裁剪右键→批处理",
      "ModelBuilder→插入→迭代器→迭代要素选择"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 4,
    "topic": 85,
    "title": "Ex1 更新同区两幅 DEM 并提取指定县域",
    "steps": [
      "核实 Vector 的假定地理参考和实际范围",
      "拼接同目录 dem1 与 dem2",
      "按 NAME 选择目标县并导出面",
      "以该面几何裁剪同区 DEM",
      "把结果投影到目标坐标系"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/Ex1/Vector.shp",
    "tool": "数据管理工具→栅格→栅格处理→裁剪",
    "params": {
      "操作": "按 NAME 选择目标县并导出面",
      "核对": "是否启用裁剪几何"
    },
    "keyPoints": [
      "数据管理工具→栅格→栅格处理→裁剪",
      "是否启用裁剪几何"
    ],
    "pitfalls": [
      "GCS_Assumed_Geographic_1 需先查来源，禁止随意定义。"
    ],
    "freq": "低",
    "explanation": "包络矩形只描述极值边界。",
    "id": "p085",
    "type": "choice",
    "prompt": "如果裁剪后范围恰好是矩形，先检查什么？",
    "answer": "是否启用裁剪几何",
    "options": [
      "是否启用裁剪几何",
      "颜色表",
      "图例列数"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 85,
    "title": "Ex1 更新同区两幅 DEM 并提取指定县域",
    "steps": [
      "核实 Vector 的假定地理参考和实际范围",
      "拼接同目录 dem1 与 dem2",
      "按 NAME 选择目标县并导出面",
      "以该面几何裁剪同区 DEM",
      "把结果投影到目标坐标系"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/Ex1/Vector.shp",
    "tool": "数据管理工具→栅格→栅格处理→裁剪",
    "params": {
      "操作": "按 NAME 选择目标县并导出面",
      "核对": "是否启用裁剪几何"
    },
    "keyPoints": [
      "数据管理工具→栅格→栅格处理→裁剪",
      "是否启用裁剪几何"
    ],
    "pitfalls": [
      "GCS_Assumed_Geographic_1 需先查来源，禁止随意定义。"
    ],
    "freq": "低",
    "explanation": "包络矩形只描述极值边界。",
    "id": "s085",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex1 更新同区两幅 DEM 并提取指定县域",
    "answer": [
      "核实 Vector 的假定地理参考和实际范围",
      "拼接同目录 dem1 与 dem2",
      "按 NAME 选择目标县并导出面",
      "以该面几何裁剪同区 DEM",
      "把结果投影到目标坐标系"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 4,
    "topic": 86,
    "title": "把栅格分类面导出为 DWG",
    "steps": [
      "以 Value 将整数栅格转面",
      "检查字段和坐标范围",
      "选导出至 CAD 工具",
      "按报告选 DWG_R2013 并核对输出"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.2/polygon.tif",
    "tool": "转换工具→转为 CAD→要素转 CAD",
    "params": {
      "操作": "选导出至 CAD 工具",
      "核对": "DWG_R2013"
    },
    "keyPoints": [
      "转换工具→转为 CAD→要素转 CAD",
      "DWG_R2013"
    ],
    "pitfalls": [
      "核对接收方的版本与模型单位。"
    ],
    "freq": "低",
    "explanation": "CAD 格式用于跨软件交换矢量几何。",
    "id": "p086",
    "type": "choice",
    "prompt": "报告中 CAD 输出选哪项？",
    "answer": "DWG_R2013",
    "options": [
      "DWG_R2013",
      "GeoTIFF",
      "File GDB"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 86,
    "title": "把栅格分类面导出为 DWG",
    "steps": [
      "以 Value 将整数栅格转面",
      "检查字段和坐标范围",
      "选导出至 CAD 工具",
      "按报告选 DWG_R2013 并核对输出"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.2/polygon.tif",
    "tool": "转换工具→转为 CAD→要素转 CAD",
    "params": {
      "操作": "选导出至 CAD 工具",
      "核对": "DWG_R2013"
    },
    "keyPoints": [
      "转换工具→转为 CAD→要素转 CAD",
      "DWG_R2013"
    ],
    "pitfalls": [
      "核对接收方的版本与模型单位。"
    ],
    "freq": "低",
    "explanation": "CAD 格式用于跨软件交换矢量几何。",
    "id": "s086",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。把栅格分类面导出为 DWG",
    "answer": [
      "以 Value 将整数栅格转面",
      "检查字段和坐标范围",
      "选导出至 CAD 工具",
      "按报告选 DWG_R2013 并核对输出"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 5,
    "topic": 87,
    "title": "用透明度混合高程分级色带与晕渲底图",
    "steps": [
      "为 testregion3 做 9 级等间距色带",
      "按报告用 Z 因子 5 生成阴影",
      "把 DEM 调到阴影上方",
      "将上层 DEM 设为 40% 透明"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.2/testregion3",
    "tool": "图层属性→显示→透明度",
    "params": {
      "操作": "把 DEM 调到阴影上方",
      "核对": "上层分级 DEM"
    },
    "keyPoints": [
      "图层属性→显示→透明度",
      "上层分级 DEM"
    ],
    "pitfalls": [
      "Z 因子 5 是此图的视觉夸张设置。"
    ],
    "freq": "低",
    "explanation": "混色后兼有明暗与高程分级信息。",
    "id": "p087",
    "type": "choice",
    "prompt": "哪一层需要半透明以透出地形？",
    "answer": "上层分级 DEM",
    "options": [
      "上层分级 DEM",
      "底层阴影",
      "图例"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 87,
    "title": "用透明度混合高程分级色带与晕渲底图",
    "steps": [
      "为 testregion3 做 9 级等间距色带",
      "按报告用 Z 因子 5 生成阴影",
      "把 DEM 调到阴影上方",
      "将上层 DEM 设为 40% 透明"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.2/testregion3",
    "tool": "图层属性→显示→透明度",
    "params": {
      "操作": "把 DEM 调到阴影上方",
      "核对": "上层分级 DEM"
    },
    "keyPoints": [
      "图层属性→显示→透明度",
      "上层分级 DEM"
    ],
    "pitfalls": [
      "Z 因子 5 是此图的视觉夸张设置。"
    ],
    "freq": "低",
    "explanation": "混色后兼有明暗与高程分级信息。",
    "id": "s087",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。用透明度混合高程分级色带与晕渲底图",
    "answer": [
      "为 testregion3 做 9 级等间距色带",
      "按报告用 Z 因子 5 生成阴影",
      "把 DEM 调到阴影上方",
      "将上层 DEM 设为 40% 透明"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 5,
    "topic": 88,
    "title": "按土地利用类别配色显示分类栅格",
    "steps": [
      "检查 landuse1 属性表",
      "按类别字段添加唯一值",
      "区分水域和建设用地",
      "核对类别标签和图例"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.2/landuse/data.gdb/landuse1",
    "tool": "图层属性→符号系统→唯一值",
    "params": {
      "操作": "区分水域和建设用地",
      "核对": "按类别唯一值"
    },
    "keyPoints": [
      "图层属性→符号系统→唯一值",
      "按类别唯一值"
    ],
    "pitfalls": [
      "跨类连续拉伸会暗示不存在的数值顺序。"
    ],
    "freq": "低",
    "explanation": "相同编码对应同类。",
    "id": "p088",
    "type": "choice",
    "prompt": "分类栅格适合什么渲染？",
    "answer": "按类别唯一值",
    "options": [
      "按类别唯一值",
      "连续拉伸",
      "仅显示阴影"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 88,
    "title": "按土地利用类别配色显示分类栅格",
    "steps": [
      "检查 landuse1 属性表",
      "按类别字段添加唯一值",
      "区分水域和建设用地",
      "核对类别标签和图例"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.2/landuse/data.gdb/landuse1",
    "tool": "图层属性→符号系统→唯一值",
    "params": {
      "操作": "区分水域和建设用地",
      "核对": "按类别唯一值"
    },
    "keyPoints": [
      "图层属性→符号系统→唯一值",
      "按类别唯一值"
    ],
    "pitfalls": [
      "跨类连续拉伸会暗示不存在的数值顺序。"
    ],
    "freq": "低",
    "explanation": "相同编码对应同类。",
    "id": "l088",
    "type": "locate",
    "prompt": "在哪个入口完成任务？按土地利用类别配色显示分类栅格",
    "answer": "图层属性→符号系统→唯一值",
    "options": [
      "图层属性→符号系统→唯一值",
      "图层属性→符号系统→数量→分级符号",
      "图层属性→符号系统→类别→唯一值"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 7,
    "topic": 89,
    "title": "检查轨迹点的时间顺序",
    "steps": [
      "检查 Data_Time 的类型和格式",
      "启用时间并指定时间字段",
      "按时间范围和间隔设置滑块",
      "播放并核对先后"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.4/data.gdb/taxitracks_2015_4_2",
    "tool": "图层属性→时间",
    "params": {
      "操作": "按时间范围和间隔设置滑块",
      "核对": "Data_Time"
    },
    "keyPoints": [
      "图层属性→时间",
      "Data_Time"
    ],
    "pitfalls": [
      "文本时间要先核对格式，避免按普通字符串排序。"
    ],
    "freq": "低",
    "explanation": "实测轨迹图层有 9083 条点记录，可沿时间检查。",
    "id": "p089",
    "type": "choice",
    "prompt": "哪个字段记录时间信息？",
    "answer": "Data_Time",
    "options": [
      "Data_Time",
      "Passenger",
      "Shape"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 7,
    "topic": 89,
    "title": "检查轨迹点的时间顺序",
    "steps": [
      "检查 Data_Time 的类型和格式",
      "启用时间并指定时间字段",
      "按时间范围和间隔设置滑块",
      "播放并核对先后"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.4/data.gdb/taxitracks_2015_4_2",
    "tool": "图层属性→时间",
    "params": {
      "操作": "按时间范围和间隔设置滑块",
      "核对": "Data_Time"
    },
    "keyPoints": [
      "图层属性→时间",
      "Data_Time"
    ],
    "pitfalls": [
      "文本时间要先核对格式，避免按普通字符串排序。"
    ],
    "freq": "低",
    "explanation": "实测轨迹图层有 9083 条点记录，可沿时间检查。",
    "id": "s089",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。检查轨迹点的时间顺序",
    "answer": [
      "检查 Data_Time 的类型和格式",
      "启用时间并指定时间字段",
      "按时间范围和间隔设置滑块",
      "播放并核对先后"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 8,
    "topic": 90,
    "title": "Ex1 综合坡度、居民点和既有学校做学校选址",
    "steps": [
      "由 dem 计算坡度",
      "分别对 rec_sites 和 school 求距离",
      "按缓坡、近居民、远学校得高分重分类",
      "按 0.4、0.3、0.3 加权叠加"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/Ex1/Schoolsite.mdb/dem",
    "tool": "Spatial Analyst 工具→重分类→重分类",
    "params": {
      "操作": "按缓坡、近居民、远学校得高分重分类",
      "核对": "高分"
    },
    "keyPoints": [
      "Spatial Analyst 工具→重分类→重分类",
      "高分"
    ],
    "pitfalls": [
      "核查空间参考与捕捉栅格，避免距离单位错误。"
    ],
    "freq": "低",
    "explanation": "所有指标要先统一为越适宜分越高。",
    "id": "p090",
    "type": "choice",
    "prompt": "为避免重复建校，离已有学校更远如何赋分？",
    "answer": "高分",
    "options": [
      "高分",
      "低分",
      "一律零分"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 90,
    "title": "Ex1 综合坡度、居民点和既有学校做学校选址",
    "steps": [
      "由 dem 计算坡度",
      "分别对 rec_sites 和 school 求距离",
      "按缓坡、近居民、远学校得高分重分类",
      "按 0.4、0.3、0.3 加权叠加"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/Ex1/Schoolsite.mdb/dem",
    "tool": "Spatial Analyst 工具→重分类→重分类",
    "params": {
      "操作": "按缓坡、近居民、远学校得高分重分类",
      "核对": "高分"
    },
    "keyPoints": [
      "Spatial Analyst 工具→重分类→重分类",
      "高分"
    ],
    "pitfalls": [
      "核查空间参考与捕捉栅格，避免距离单位错误。"
    ],
    "freq": "低",
    "explanation": "所有指标要先统一为越适宜分越高。",
    "id": "s090",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex1 综合坡度、居民点和既有学校做学校选址",
    "answer": [
      "由 dem 计算坡度",
      "分别对 rec_sites 和 school 求距离",
      "按缓坡、近居民、远学校得高分重分类",
      "按 0.4、0.3、0.3 加权叠加"
    ],
    "difficulty": 2,
    "stage": 5
  },
  {
    "chapter": 9,
    "topic": 91,
    "title": "Ex1 计算 3×3 邻域局部起伏度",
    "steps": [
      "载入 5 米 DEM",
      "选矩形 3×3 像元",
      "统计类型取 RANGE",
      "比较坡地与平地"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex1/dem",
    "tool": "Spatial Analyst 工具→邻域分析→焦点统计",
    "params": {
      "操作": "统计类型取 RANGE",
      "核对": "20"
    },
    "keyPoints": [
      "Spatial Analyst 工具→邻域分析→焦点统计",
      "20"
    ],
    "pitfalls": [
      "不同窗口尺度的起伏度不能直接比较。"
    ],
    "freq": "低",
    "explanation": "极差即最大值减最小值。",
    "id": "p091",
    "type": "choice",
    "prompt": "窗口内最高 150 最低 130，起伏度多少？",
    "answer": "20",
    "options": [
      "20",
      "140",
      "280"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 91,
    "title": "Ex1 计算 3×3 邻域局部起伏度",
    "steps": [
      "载入 5 米 DEM",
      "选矩形 3×3 像元",
      "统计类型取 RANGE",
      "比较坡地与平地"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex1/dem",
    "tool": "Spatial Analyst 工具→邻域分析→焦点统计",
    "params": {
      "操作": "统计类型取 RANGE",
      "核对": "20"
    },
    "keyPoints": [
      "Spatial Analyst 工具→邻域分析→焦点统计",
      "20"
    ],
    "pitfalls": [
      "不同窗口尺度的起伏度不能直接比较。"
    ],
    "freq": "低",
    "explanation": "极差即最大值减最小值。",
    "id": "l091",
    "type": "locate",
    "prompt": "在哪个入口完成任务？Ex1 计算 3×3 邻域局部起伏度",
    "answer": "Spatial Analyst 工具→邻域分析→焦点统计",
    "options": [
      "Spatial Analyst 工具→邻域分析→焦点统计",
      "3D Analyst 工具→功能性表面→形状插值",
      "3D Analyst 工具→栅格表面→山体阴影"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 9,
    "topic": 92,
    "title": "Ex2 用地形和水文辅助识别山谷线",
    "steps": [
      "对 dem 生成晕渲参照",
      "对填洼结果求流向",
      "计算累积量并阈值提取候选线",
      "叠加晕渲核查谷线和分水岭"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex2/dem",
    "tool": "Spatial Analyst 工具→水文分析→流量",
    "params": {
      "操作": "计算累积量并阈值提取候选线",
      "核对": "谷地排水线"
    },
    "keyPoints": [
      "Spatial Analyst 工具→水文分析→流量",
      "谷地排水线"
    ],
    "pitfalls": [
      "不能把单一阈值提取结果直接当作精确地貌线。"
    ],
    "freq": "低",
    "explanation": "汇水趋向低处，山脊可结合流域边界判读。",
    "id": "p092",
    "type": "choice",
    "prompt": "高汇流累积区更可能对应什么？",
    "answer": "谷地排水线",
    "options": [
      "谷地排水线",
      "分水岭顶线",
      "所有山峰"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 92,
    "title": "Ex2 用地形和水文辅助识别山谷线",
    "steps": [
      "对 dem 生成晕渲参照",
      "对填洼结果求流向",
      "计算累积量并阈值提取候选线",
      "叠加晕渲核查谷线和分水岭"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex2/dem",
    "tool": "Spatial Analyst 工具→水文分析→流量",
    "params": {
      "操作": "计算累积量并阈值提取候选线",
      "核对": "谷地排水线"
    },
    "keyPoints": [
      "Spatial Analyst 工具→水文分析→流量",
      "谷地排水线"
    ],
    "pitfalls": [
      "不能把单一阈值提取结果直接当作精确地貌线。"
    ],
    "freq": "低",
    "explanation": "汇水趋向低处，山脊可结合流域边界判读。",
    "id": "s092",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex2 用地形和水文辅助识别山谷线",
    "answer": [
      "对 dem 生成晕渲参照",
      "对填洼结果求流向",
      "计算累积量并阈值提取候选线",
      "叠加晕渲核查谷线和分水岭"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 9,
    "topic": 93,
    "title": "Ex3 用等高线建立场景地形并叠加道路",
    "steps": [
      "核实 Arc_Clip 的坐标和高程单位",
      "按 ELEVATION 导入等高线作断裂线",
      "建立 TIN 并在 ArcScene 加载",
      "将 Arc_Clip_road 以 TIN 为基底显示"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex3/Arc_Clip.shp",
    "tool": "3D Analyst 工具→数据管理→TIN→创建 TIN",
    "params": {
      "操作": "建立 TIN 并在 ArcScene 加载",
      "核对": "ELEVATION"
    },
    "keyPoints": [
      "3D Analyst 工具→数据管理→TIN→创建 TIN",
      "ELEVATION"
    ],
    "pitfalls": [
      "先核实未知的空间参考。"
    ],
    "freq": "低",
    "explanation": "该线层含 760 条记录，高程属性提供 Z。",
    "id": "p093",
    "type": "choice",
    "prompt": "等高线的高程字段是哪一列？",
    "answer": "ELEVATION",
    "options": [
      "ELEVATION",
      "FNODE_",
      "CODE"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 93,
    "title": "Ex3 用等高线建立场景地形并叠加道路",
    "steps": [
      "核实 Arc_Clip 的坐标和高程单位",
      "按 ELEVATION 导入等高线作断裂线",
      "建立 TIN 并在 ArcScene 加载",
      "将 Arc_Clip_road 以 TIN 为基底显示"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex3/Arc_Clip.shp",
    "tool": "3D Analyst 工具→数据管理→TIN→创建 TIN",
    "params": {
      "操作": "建立 TIN 并在 ArcScene 加载",
      "核对": "ELEVATION"
    },
    "keyPoints": [
      "3D Analyst 工具→数据管理→TIN→创建 TIN",
      "ELEVATION"
    ],
    "pitfalls": [
      "先核实未知的空间参考。"
    ],
    "freq": "低",
    "explanation": "该线层含 760 条记录，高程属性提供 Z。",
    "id": "s093",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex3 用等高线建立场景地形并叠加道路",
    "answer": [
      "核实 Arc_Clip 的坐标和高程单位",
      "按 ELEVATION 导入等高线作断裂线",
      "建立 TIN 并在 ArcScene 加载",
      "将 Arc_Clip_road 以 TIN 为基底显示"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 9,
    "topic": 94,
    "title": "Ex4 检查三维建筑物是否适合实体运算",
    "steps": [
      "复制 CityModel 到个人工作库",
      "检查 MultiPatch 和 Z",
      "运行 Is Closed 3D",
      "检查闭合标识后再分析"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex4/CityModel.shp",
    "tool": "3D Analyst 工具→3D 要素→是否为闭合 3D",
    "params": {
      "操作": "运行 Is Closed 3D",
      "核对": "MultiPatch"
    },
    "keyPoints": [
      "3D Analyst 工具→3D 要素→是否为闭合 3D",
      "MultiPatch"
    ],
    "pitfalls": [
      "检查工具可能新增字段，只在副本使用。"
    ],
    "freq": "低",
    "explanation": "多面体表示三维表面，实体运算还要求闭合。",
    "id": "p094",
    "type": "choice",
    "prompt": "本例 56 条建筑的几何是哪种？",
    "answer": "MultiPatch",
    "options": [
      "MultiPatch",
      "Polyline",
      "Point"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 94,
    "title": "Ex4 检查三维建筑物是否适合实体运算",
    "steps": [
      "复制 CityModel 到个人工作库",
      "检查 MultiPatch 和 Z",
      "运行 Is Closed 3D",
      "检查闭合标识后再分析"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/Ex4/CityModel.shp",
    "tool": "3D Analyst 工具→3D 要素→是否为闭合 3D",
    "params": {
      "操作": "运行 Is Closed 3D",
      "核对": "MultiPatch"
    },
    "keyPoints": [
      "3D Analyst 工具→3D 要素→是否为闭合 3D",
      "MultiPatch"
    ],
    "pitfalls": [
      "检查工具可能新增字段，只在副本使用。"
    ],
    "freq": "低",
    "explanation": "多面体表示三维表面，实体运算还要求闭合。",
    "id": "l094",
    "type": "locate",
    "prompt": "在哪个入口完成任务？Ex4 检查三维建筑物是否适合实体运算",
    "answer": "3D Analyst 工具→3D 要素→是否为闭合 3D",
    "options": [
      "3D Analyst 工具→3D 要素→是否为闭合 3D",
      "3D Analyst 工具→数据管理→TIN→创建 TIN",
      "3D Analyst 工具→栅格表面→视点分析"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 11,
    "topic": 95,
    "title": "tutor5 按地块属性批量组织输出",
    "steps": [
      "检查 Town 中 parcels_region_poly 的 STNAME",
      "筛选非空街道名",
      "按街道选择并把结果接到导出工具",
      "用唯一输出名写入工作库"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor5/Maplex/Parcels.gdb/Town/parcels_region_poly",
    "tool": "目录→工具箱右键→编辑模型",
    "params": {
      "操作": "按街道选择并把结果接到导出工具",
      "核对": "STNAME"
    },
    "keyPoints": [
      "目录→工具箱右键→编辑模型",
      "STNAME"
    ],
    "pitfalls": [
      "输出名中的标点和空格需规范化。"
    ],
    "freq": "低",
    "explanation": "街道名在多条宗地间可重复。",
    "id": "p095",
    "type": "choice",
    "prompt": "哪个字段适合按街道名分组？",
    "answer": "STNAME",
    "options": [
      "STNAME",
      "Shape_Area",
      "OBJECTID"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 95,
    "title": "tutor5 按地块属性批量组织输出",
    "steps": [
      "检查 Town 中 parcels_region_poly 的 STNAME",
      "筛选非空街道名",
      "按街道选择并把结果接到导出工具",
      "用唯一输出名写入工作库"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor5/Maplex/Parcels.gdb/Town/parcels_region_poly",
    "tool": "目录→工具箱右键→编辑模型",
    "params": {
      "操作": "按街道选择并把结果接到导出工具",
      "核对": "STNAME"
    },
    "keyPoints": [
      "目录→工具箱右键→编辑模型",
      "STNAME"
    ],
    "pitfalls": [
      "输出名中的标点和空格需规范化。"
    ],
    "freq": "低",
    "explanation": "街道名在多条宗地间可重复。",
    "id": "s095",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。tutor5 按地块属性批量组织输出",
    "answer": [
      "检查 Town 中 parcels_region_poly 的 STNAME",
      "筛选非空街道名",
      "按街道选择并把结果接到导出工具",
      "用唯一输出名写入工作库"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 11,
    "topic": 96,
    "title": "tutor6 在模型内计算动态缓冲半径",
    "steps": [
      "建立数值变量",
      "用计算值表达式将公里数乘 1000",
      "返回双精度值",
      "连接到使用米制投影的下游过程"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor6/工具箱/工具箱.tbx",
    "tool": "ModelBuilder→插入→仅模型工具→计算值",
    "params": {
      "操作": "返回双精度值",
      "核对": "2500"
    },
    "keyPoints": [
      "ModelBuilder→插入→仅模型工具→计算值",
      "2500"
    ],
    "pitfalls": [
      "检查返回类型和下游单位。"
    ],
    "freq": "低",
    "explanation": "在模型内计算参数可减少重复换算。",
    "id": "p096",
    "type": "choice",
    "prompt": "输入 2.5 千米，换算成米后返回？",
    "answer": "2500",
    "options": [
      "2500",
      "25",
      "0.0025"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 96,
    "title": "tutor6 在模型内计算动态缓冲半径",
    "steps": [
      "建立数值变量",
      "用计算值表达式将公里数乘 1000",
      "返回双精度值",
      "连接到使用米制投影的下游过程"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor6/工具箱/工具箱.tbx",
    "tool": "ModelBuilder→插入→仅模型工具→计算值",
    "params": {
      "操作": "返回双精度值",
      "核对": "2500"
    },
    "keyPoints": [
      "ModelBuilder→插入→仅模型工具→计算值",
      "2500"
    ],
    "pitfalls": [
      "检查返回类型和下游单位。"
    ],
    "freq": "低",
    "explanation": "在模型内计算参数可减少重复换算。",
    "id": "l096",
    "type": "locate",
    "prompt": "在哪个入口完成任务？tutor6 在模型内计算动态缓冲半径",
    "answer": "ModelBuilder→插入→仅模型工具→计算值",
    "options": [
      "ModelBuilder→插入→仅模型工具→计算值",
      "ArcToolbox→分析工具→提取分析→裁剪右键→批处理",
      "Spatial Analyst 工具→提取分析→按掩膜提取"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 11,
    "topic": 97,
    "title": "tutor8 按用地描述迭代选择",
    "steps": [
      "输入 landuse_region_poly",
      "以 DESC_ 分组",
      "把选择结果接到复制要素",
      "检查每组输出命名"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor8/data/Parcels.gdb/landuse_region_poly",
    "tool": "ModelBuilder→插入→迭代器→迭代要素选择",
    "params": {
      "操作": "把选择结果接到复制要素",
      "核对": "要素选择"
    },
    "keyPoints": [
      "ModelBuilder→插入→迭代器→迭代要素选择",
      "要素选择"
    ],
    "pitfalls": [
      "不设置分组字段会改变迭代粒度。"
    ],
    "freq": "低",
    "explanation": "按字段分组的选择可让每一轮处理一个组。",
    "id": "p097",
    "type": "choice",
    "prompt": "需要同一属性值的记录成组输出，迭代什么？",
    "answer": "要素选择",
    "options": [
      "要素选择",
      "工作空间",
      "栅格"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 97,
    "title": "tutor8 按用地描述迭代选择",
    "steps": [
      "输入 landuse_region_poly",
      "以 DESC_ 分组",
      "把选择结果接到复制要素",
      "检查每组输出命名"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor8/data/Parcels.gdb/landuse_region_poly",
    "tool": "ModelBuilder→插入→迭代器→迭代要素选择",
    "params": {
      "操作": "把选择结果接到复制要素",
      "核对": "要素选择"
    },
    "keyPoints": [
      "ModelBuilder→插入→迭代器→迭代要素选择",
      "要素选择"
    ],
    "pitfalls": [
      "不设置分组字段会改变迭代粒度。"
    ],
    "freq": "低",
    "explanation": "按字段分组的选择可让每一轮处理一个组。",
    "id": "s097",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。tutor8 按用地描述迭代选择",
    "answer": [
      "输入 landuse_region_poly",
      "以 DESC_ 分组",
      "把选择结果接到复制要素",
      "检查每组输出命名"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 11,
    "topic": 98,
    "title": "tutor9 从输入路径中单独取要素类名称",
    "steps": [
      "连接地理数据库要素类",
      "选择名称解析类型",
      "将结果变量用于输出文件名",
      "验证路径无重复目录"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor9/data/Parcels.gdb/landuse_region_poly",
    "tool": "ModelBuilder→插入→仅模型工具→解析路径",
    "params": {
      "操作": "将结果变量用于输出文件名",
      "核对": "NAME"
    },
    "keyPoints": [
      "ModelBuilder→插入→仅模型工具→解析路径",
      "NAME"
    ],
    "pitfalls": [
      "把完整路径插到新的文件名中会引入目录分隔符。"
    ],
    "freq": "低",
    "explanation": "解析结果能用于构造新路径。",
    "id": "p098",
    "type": "choice",
    "prompt": "希望仅得到末级名称，解析类型选？",
    "answer": "NAME",
    "options": [
      "NAME",
      "PATH",
      "EXTENSION"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 98,
    "title": "tutor9 从输入路径中单独取要素类名称",
    "steps": [
      "连接地理数据库要素类",
      "选择名称解析类型",
      "将结果变量用于输出文件名",
      "验证路径无重复目录"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor9/data/Parcels.gdb/landuse_region_poly",
    "tool": "ModelBuilder→插入→仅模型工具→解析路径",
    "params": {
      "操作": "将结果变量用于输出文件名",
      "核对": "NAME"
    },
    "keyPoints": [
      "ModelBuilder→插入→仅模型工具→解析路径",
      "NAME"
    ],
    "pitfalls": [
      "把完整路径插到新的文件名中会引入目录分隔符。"
    ],
    "freq": "低",
    "explanation": "解析结果能用于构造新路径。",
    "id": "l098",
    "type": "locate",
    "prompt": "在哪个入口完成任务？tutor9 从输入路径中单独取要素类名称",
    "answer": "ModelBuilder→插入→仅模型工具→解析路径",
    "options": [
      "ModelBuilder→插入→仅模型工具→解析路径",
      "ModelBuilder→插入→迭代器→迭代工作空间",
      "ModelBuilder→插入→仅模型工具→计算值"
    ],
    "difficulty": 1,
    "stage": 4
  },
  {
    "chapter": 4,
    "topic": 99,
    "title": "为未定位地形图做一阶多项式地理配准",
    "steps": [
      "加载 topographic.png 和已知控制点坐标",
      "按报告用四个分布均匀的角点建立源到目标链接",
      "选择一阶多项式并核查残差",
      "校正输出为新栅格"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.3/topographic.png",
    "tool": "地理配准工具条→地理配准→校正",
    "params": {
      "操作": "选择一阶多项式并核查残差",
      "核对": "不够，还须建立像素与地面坐标的联系"
    },
    "keyPoints": [
      "地理配准工具条→地理配准→校正",
      "不够，还须建立像素与地面坐标的联系"
    ],
    "pitfalls": [
      "检查角点顺序和独立核验点，避免只看总体残差。"
    ],
    "freq": "低",
    "explanation": "实测原图宽 8228、高 6839，配准通过控制点估计位置关系。",
    "id": "p099",
    "type": "choice",
    "prompt": "此扫描图显示 Unknown，只执行定义投影够吗？",
    "answer": "不够，还须建立像素与地面坐标的联系",
    "options": [
      "不够，还须建立像素与地面坐标的联系",
      "足够，默认已按米定位",
      "只需改文件名"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 4,
    "topic": 99,
    "title": "为未定位地形图做一阶多项式地理配准",
    "steps": [
      "加载 topographic.png 和已知控制点坐标",
      "按报告用四个分布均匀的角点建立源到目标链接",
      "选择一阶多项式并核查残差",
      "校正输出为新栅格"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.1/4.1.3/topographic.png",
    "tool": "地理配准工具条→地理配准→校正",
    "params": {
      "操作": "选择一阶多项式并核查残差",
      "核对": "不够，还须建立像素与地面坐标的联系"
    },
    "keyPoints": [
      "地理配准工具条→地理配准→校正",
      "不够，还须建立像素与地面坐标的联系"
    ],
    "pitfalls": [
      "检查角点顺序和独立核验点，避免只看总体残差。"
    ],
    "freq": "低",
    "explanation": "实测原图宽 8228、高 6839，配准通过控制点估计位置关系。",
    "id": "s099",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。为未定位地形图做一阶多项式地理配准",
    "answer": [
      "加载 topographic.png 和已知控制点坐标",
      "按报告用四个分布均匀的角点建立源到目标链接",
      "选择一阶多项式并核查残差",
      "校正输出为新栅格"
    ],
    "difficulty": 2,
    "stage": 3
  },
  {
    "chapter": 5,
    "topic": 100,
    "title": "把同景 Landsat ETM+ 的三个单波段文件组合成多波段影像",
    "steps": [
      "检查 B1、B2、B3 的投影及行列",
      "按波段顺序加入并输出合成影像",
      "在 RGB 渲染中设红 B3、绿 B2、蓝 B1 得自然色",
      "调整拉伸检查显示"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.2/遥感/LE07_L1TP_118038_20030927_20170124_01_T1_B1.TIF",
    "tool": "数据管理工具→栅格→栅格处理→合成波段",
    "params": {
      "操作": "在 RGB 渲染中设红 B3、绿 B2、蓝 B1 得自然色",
      "核对": "7931×7171"
    },
    "keyPoints": [
      "数据管理工具→栅格→栅格处理→合成波段",
      "7931×7171"
    ],
    "pitfalls": [
      "记录合成时的输入次序，波段编号和显示通道不一定同序。"
    ],
    "freq": "低",
    "explanation": "三幅影像均为 WGS84 UTM 51N，可按同一格网组合。",
    "id": "p100",
    "type": "choice",
    "prompt": "三个波段文件共同的列数×行数为？",
    "answer": "7931×7171",
    "options": [
      "7931×7171",
      "7171×7931",
      "1290×1271"
    ],
    "difficulty": 1,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 5,
    "topic": 100,
    "title": "把同景 Landsat ETM+ 的三个单波段文件组合成多波段影像",
    "steps": [
      "检查 B1、B2、B3 的投影及行列",
      "按波段顺序加入并输出合成影像",
      "在 RGB 渲染中设红 B3、绿 B2、蓝 B1 得自然色",
      "调整拉伸检查显示"
    ],
    "dataPath": "workspace/data/Chp5data/data/Chapter5.1.2/遥感/LE07_L1TP_118038_20030927_20170124_01_T1_B1.TIF",
    "tool": "数据管理工具→栅格→栅格处理→合成波段",
    "params": {
      "操作": "在 RGB 渲染中设红 B3、绿 B2、蓝 B1 得自然色",
      "核对": "7931×7171"
    },
    "keyPoints": [
      "数据管理工具→栅格→栅格处理→合成波段",
      "7931×7171"
    ],
    "pitfalls": [
      "记录合成时的输入次序，波段编号和显示通道不一定同序。"
    ],
    "freq": "低",
    "explanation": "三幅影像均为 WGS84 UTM 51N，可按同一格网组合。",
    "id": "l100",
    "type": "locate",
    "prompt": "在哪个入口完成任务？把同景 Landsat ETM+ 的三个单波段文件组合成多波段影像",
    "answer": "数据管理工具→栅格→栅格处理→合成波段",
    "options": [
      "数据管理工具→栅格→栅格处理→合成波段",
      "图层属性→符号系统→数量→分级符号",
      "标注工具条→标注→使用 Maplex 标注引擎"
    ],
    "difficulty": 1,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 101,
    "title": "按建筑轮廓提取 City.tif 影像",
    "steps": [
      "检查 City.tif 和 RSProcess.gdb 中的 Buildings",
      "设置捕捉栅格为原影像",
      "以 Buildings 为掩膜运行提取",
      "叠加查看边界"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.8/data/City.tif",
    "tool": "Spatial Analyst 工具→提取分析→按掩膜提取",
    "params": {
      "操作": "以 Buildings 为掩膜运行提取",
      "核对": "580"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按掩膜提取",
      "580"
    ],
    "pitfalls": [
      "细小建筑可能因像元中心未落入而丢失。"
    ],
    "freq": "低",
    "explanation": "两者均为 NAD83 UTM 11N，建筑面可作掩膜。",
    "id": "p101",
    "type": "choice",
    "prompt": "Buildings 有多少个面要素？",
    "answer": "580",
    "options": [
      "580",
      "219",
      "56"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 8,
    "topic": 101,
    "title": "按建筑轮廓提取 City.tif 影像",
    "steps": [
      "检查 City.tif 和 RSProcess.gdb 中的 Buildings",
      "设置捕捉栅格为原影像",
      "以 Buildings 为掩膜运行提取",
      "叠加查看边界"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.8/data/City.tif",
    "tool": "Spatial Analyst 工具→提取分析→按掩膜提取",
    "params": {
      "操作": "以 Buildings 为掩膜运行提取",
      "核对": "580"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按掩膜提取",
      "580"
    ],
    "pitfalls": [
      "细小建筑可能因像元中心未落入而丢失。"
    ],
    "freq": "低",
    "explanation": "两者均为 NAD83 UTM 11N，建筑面可作掩膜。",
    "id": "s101",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。按建筑轮廓提取 City.tif 影像",
    "answer": [
      "检查 City.tif 和 RSProcess.gdb 中的 Buildings",
      "设置捕捉栅格为原影像",
      "以 Buildings 为掩膜运行提取",
      "叠加查看边界"
    ],
    "difficulty": 2,
    "stage": 5
  },
  {
    "chapter": 8,
    "topic": 102,
    "title": "Ex2 根据坡度与水系计算低成本道路",
    "steps": [
      "对 dem 提取坡度并重分类为正成本",
      "依据河道限制组合 river 成本",
      "从 startPot 生成成本距离及回溯链接",
      "以 endPot 求成本路径"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/Ex2/Road.mdb/dem",
    "tool": "Spatial Analyst 工具→距离分析→成本路径",
    "params": {
      "操作": "从 startPot 生成成本距离及回溯链接",
      "核对": "6.25"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→成本路径",
      "6.25"
    ],
    "pitfalls": [
      "两者空间参考为 Unknown，单位未经确认。"
    ],
    "freq": "低",
    "explanation": "两栅格均为 621 列 475 行、像元 6.25。",
    "id": "p102",
    "type": "choice",
    "prompt": "同库 dem 和 river 的像元大小是多少？",
    "answer": "6.25",
    "options": [
      "6.25",
      "25",
      "1000"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 102,
    "title": "Ex2 根据坡度与水系计算低成本道路",
    "steps": [
      "对 dem 提取坡度并重分类为正成本",
      "依据河道限制组合 river 成本",
      "从 startPot 生成成本距离及回溯链接",
      "以 endPot 求成本路径"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/Ex2/Road.mdb/dem",
    "tool": "Spatial Analyst 工具→距离分析→成本路径",
    "params": {
      "操作": "从 startPot 生成成本距离及回溯链接",
      "核对": "6.25"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→成本路径",
      "6.25"
    ],
    "pitfalls": [
      "两者空间参考为 Unknown，单位未经确认。"
    ],
    "freq": "低",
    "explanation": "两栅格均为 621 列 475 行、像元 6.25。",
    "id": "s102",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。Ex2 根据坡度与水系计算低成本道路",
    "answer": [
      "对 dem 提取坡度并重分类为正成本",
      "依据河道限制组合 river 成本",
      "从 startPot 生成成本距离及回溯链接",
      "以 endPot 求成本路径"
    ],
    "difficulty": 2,
    "stage": 5
  },
  {
    "chapter": 8,
    "topic": 103,
    "title": "Ex3 按最近足迹划分栅格影响区",
    "steps": [
      "检查 Xmpoint 的坐标范围",
      "选唯一整数源标识并设范围和格网",
      "运行欧氏分配",
      "检查输出编码对应的足迹"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/Ex3/Xmpoint.shp",
    "tool": "Spatial Analyst 工具→距离分析→欧氏分配",
    "params": {
      "操作": "运行欧氏分配",
      "核对": "最近源的标识值"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→欧氏分配",
      "最近源的标识值"
    ],
    "pitfalls": [
      "并列最近和多个点落入同一像元会影响分区。"
    ],
    "freq": "低",
    "explanation": "26 个源点可以按最近关系分配周边位置。",
    "id": "p103",
    "type": "choice",
    "prompt": "每个输出像元主要记录什么？",
    "answer": "最近源的标识值",
    "options": [
      "最近源的标识值",
      "最近源的距离",
      "核密度"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 103,
    "title": "Ex3 按最近足迹划分栅格影响区",
    "steps": [
      "检查 Xmpoint 的坐标范围",
      "选唯一整数源标识并设范围和格网",
      "运行欧氏分配",
      "检查输出编码对应的足迹"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/Ex3/Xmpoint.shp",
    "tool": "Spatial Analyst 工具→距离分析→欧氏分配",
    "params": {
      "操作": "运行欧氏分配",
      "核对": "最近源的标识值"
    },
    "keyPoints": [
      "Spatial Analyst 工具→距离分析→欧氏分配",
      "最近源的标识值"
    ],
    "pitfalls": [
      "并列最近和多个点落入同一像元会影响分区。"
    ],
    "freq": "低",
    "explanation": "26 个源点可以按最近关系分配周边位置。",
    "id": "l103",
    "type": "locate",
    "prompt": "在哪个入口完成任务？Ex3 按最近足迹划分栅格影响区",
    "answer": "Spatial Analyst 工具→距离分析→欧氏分配",
    "options": [
      "Spatial Analyst 工具→距离分析→欧氏分配",
      "地理处理→环境→处理范围→捕捉栅格",
      "Spatial Analyst 工具→密度分析→核密度分析"
    ],
    "difficulty": 1,
    "stage": 5
  },
  {
    "chapter": 8,
    "topic": 104,
    "title": "用 zone 面统计 rainfall 的分区均值",
    "steps": [
      "加载 zone.shp 和 rainfall",
      "以 index 作为分区字段",
      "值栅格选 rainfall，统计量 MEAN",
      "按区号连接结果表"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.7/data/zone.shp",
    "tool": "Spatial Analyst 工具→区域分析→以表格显示分区统计",
    "params": {
      "操作": "值栅格选 rainfall，统计量 MEAN",
      "核对": "index"
    },
    "keyPoints": [
      "Spatial Analyst 工具→区域分析→以表格显示分区统计",
      "index"
    ],
    "pitfalls": [
      "同区号的面会合并统计，先检查唯一性。"
    ],
    "freq": "低",
    "explanation": "44 个分区面和降水栅格均采用 WGS84 UTM 50N。",
    "id": "p104",
    "type": "choice",
    "prompt": "本例区号应选什么字段？",
    "answer": "index",
    "options": [
      "index",
      "Shape",
      "OZONE"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 3
  },
  {
    "chapter": 8,
    "topic": 104,
    "title": "用 zone 面统计 rainfall 的分区均值",
    "steps": [
      "加载 zone.shp 和 rainfall",
      "以 index 作为分区字段",
      "值栅格选 rainfall，统计量 MEAN",
      "按区号连接结果表"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.7/data/zone.shp",
    "tool": "Spatial Analyst 工具→区域分析→以表格显示分区统计",
    "params": {
      "操作": "值栅格选 rainfall，统计量 MEAN",
      "核对": "index"
    },
    "keyPoints": [
      "Spatial Analyst 工具→区域分析→以表格显示分区统计",
      "index"
    ],
    "pitfalls": [
      "同区号的面会合并统计，先检查唯一性。"
    ],
    "freq": "低",
    "explanation": "44 个分区面和降水栅格均采用 WGS84 UTM 50N。",
    "id": "s104",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。用 zone 面统计 rainfall 的分区均值",
    "answer": [
      "加载 zone.shp 和 rainfall",
      "以 index 作为分区字段",
      "值栅格选 rainfall，统计量 MEAN",
      "按区号连接结果表"
    ],
    "difficulty": 2,
    "stage": 5
  },
  {
    "chapter": 9,
    "topic": 105,
    "title": "比较两种点高程插值的误差",
    "steps": [
      "固定留出同一组检查点",
      "用剩余点的 height 分别跑 IDW 和普通克里金",
      "按相同像元与范围提取检查点预测值",
      "计算各自均方根误差"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→克里金法",
    "params": {
      "操作": "按相同像元与范围提取检查点预测值",
      "核对": "用同一组未参与拟合的点"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→克里金法",
      "用同一组未参与拟合的点"
    ],
    "pitfalls": [
      "两种方法都要检查点位分布和搜索邻域。"
    ],
    "freq": "低",
    "explanation": "留出样本可检验未观测位置的预测表现。",
    "id": "p105",
    "type": "choice",
    "prompt": "应如何保证两种方法误差可比？",
    "answer": "用同一组未参与拟合的点",
    "options": [
      "用同一组未参与拟合的点",
      "各用训练点自检",
      "只比较色带平滑度"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 9,
    "topic": 105,
    "title": "比较两种点高程插值的误差",
    "steps": [
      "固定留出同一组检查点",
      "用剩余点的 height 分别跑 IDW 和普通克里金",
      "按相同像元与范围提取检查点预测值",
      "计算各自均方根误差"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→克里金法",
    "params": {
      "操作": "按相同像元与范围提取检查点预测值",
      "核对": "用同一组未参与拟合的点"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→克里金法",
      "用同一组未参与拟合的点"
    ],
    "pitfalls": [
      "两种方法都要检查点位分布和搜索邻域。"
    ],
    "freq": "低",
    "explanation": "留出样本可检验未观测位置的预测表现。",
    "id": "s105",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。比较两种点高程插值的误差",
    "answer": [
      "固定留出同一组检查点",
      "用剩余点的 height 分别跑 IDW 和普通克里金",
      "按相同像元与范围提取检查点预测值",
      "计算各自均方根误差"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 11,
    "topic": 106,
    "title": "tutor3 诊断单点输入的密度模型",
    "steps": [
      "检查 Points.shp 记录数和范围",
      "设置覆盖点周围的非零研究范围",
      "指定正像元大小与搜索半径",
      "运行并检查有效输出"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor3/Points/Points.shp",
    "tool": "Spatial Analyst 工具→密度分析→点密度分析",
    "params": {
      "操作": "指定正像元大小与搜索半径",
      "核对": "只有一个点，包络宽高为零"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→点密度分析",
      "只有一个点，包络宽高为零"
    ],
    "pitfalls": [
      "不能用零宽度除以 150 来确定像元大小。"
    ],
    "freq": "低",
    "explanation": "实测只有 1 个点，已定义 NAD 1927 Albers。",
    "id": "p106",
    "type": "choice",
    "prompt": "直接用这个点集的包络作范围会遇到什么问题？",
    "answer": "只有一个点，包络宽高为零",
    "options": [
      "只有一个点，包络宽高为零",
      "有多个重叠面",
      "投影是经纬度"
    ],
    "difficulty": 2,
    "quick": false,
    "stage": 2
  },
  {
    "chapter": 11,
    "topic": 106,
    "title": "tutor3 诊断单点输入的密度模型",
    "steps": [
      "检查 Points.shp 记录数和范围",
      "设置覆盖点周围的非零研究范围",
      "指定正像元大小与搜索半径",
      "运行并检查有效输出"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/tutor3/Points/Points.shp",
    "tool": "Spatial Analyst 工具→密度分析→点密度分析",
    "params": {
      "操作": "指定正像元大小与搜索半径",
      "核对": "只有一个点，包络宽高为零"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→点密度分析",
      "只有一个点，包络宽高为零"
    ],
    "pitfalls": [
      "不能用零宽度除以 150 来确定像元大小。"
    ],
    "freq": "低",
    "explanation": "实测只有 1 个点，已定义 NAD 1927 Albers。",
    "id": "s106",
    "type": "order",
    "prompt": "按本实验的操作顺序排列步骤。tutor3 诊断单点输入的密度模型",
    "answer": [
      "检查 Points.shp 记录数和范围",
      "设置覆盖点周围的非零研究范围",
      "指定正像元大小与搜索半径",
      "运行并检查有效输出"
    ],
    "difficulty": 2,
    "stage": 4
  },
  {
    "chapter": 7,
    "topic": 33,
    "title": "把站点投影到 WGS 84 UTM 50N，创建泰森多边形",
    "steps": [
      "投影 55 条站点记录至 EPSG 32650",
      "输入 stations.shp，选创建泰森多边形",
      "输出字段选 ALL，写入 near.shp",
      "比较点记录数与分区数并检查重合位置"
    ],
    "dataPath": "workspace/data/Chp7data/ext/Chp7/tutor/7.1/7.1.1/station_point.shp",
    "tool": "分析工具→邻域分析→创建泰森多边形",
    "params": {
      "参数": "输出投影图层 stations.shp，字段选 ALL，保持默认范围，未经县界裁剪。"
    },
    "keyPoints": [
      "分析工具→邻域分析→创建泰森多边形",
      "ALL"
    ],
    "pitfalls": [
      "7.1.2 的 point 坐标异常，先排查再计算。"
    ],
    "freq": "高",
    "explanation": "默认范围下，55 行站点中投影后 4 行为空几何，51 个有效点对应 51 个泰森面。ALL 将站点属性传给对应分区。",
    "id": "q17",
    "type": "practice",
    "prompt": "把站点投影到 WGS 84 UTM 50N，创建泰森多边形。输出投影图层 stations.shp，字段选 ALL，保持默认范围，未经县界裁剪。输出到 workspace/q17/，成果名为 stations.shp、near.shp",
    "answer": [
      "stations.shp",
      "near.shp"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 4,
    "check": {
      "stations.shp": {
        "emptyGeometry": 4,
        "XMin": 637580.1173611822,
        "YMin": 3515681.7131602913,
        "count": 55,
        "kind": "ShapeFile",
        "YMax": 3561365.167599346,
        "area": 0,
        "geometry": "Point",
        "fields": [
          "kind",
          "name",
          "等级"
        ],
        "length": 0,
        "points": [
          [
            637580.117,
            3548509.181
          ],
          [
            637590.288,
            3548518.859
          ],
          [
            639280.697,
            3528200.672
          ],
          [
            639290.955,
            3528197.708
          ],
          [
            645476.394,
            3515686.105
          ],
          [
            645486.885,
            3515681.713
          ],
          [
            648204.581,
            3555119.451
          ],
          [
            648208.399,
            3555123.609
          ],
          [
            651058.842,
            3540268.483
          ],
          [
            651109.05,
            3540324.234
          ],
          [
            654984.409,
            3560452.525
          ],
          [
            654990.577,
            3560455.054
          ],
          [
            657014.877,
            3548118.143
          ],
          [
            657025.524,
            3548137.489
          ],
          [
            657533.87,
            3535792.568
          ],
          [
            657836.295,
            3535704.415
          ],
          [
            658524.664,
            3534620.249
          ],
          [
            658529.996,
            3534594.713
          ],
          [
            666681.651,
            3528194.029
          ],
          [
            666698.996,
            3528203.961
          ],
          [
            670499.887,
            3527787.24
          ],
          [
            670510.754,
            3527822.353
          ],
          [
            670696.286,
            3539863.256
          ],
          [
            670720.706,
            3539821.076
          ],
          [
            672415.219,
            3528251.191
          ],
          [
            672417.884,
            3528278.962
          ],
          [
            672608.801,
            3561365.168
          ],
          [
            674178.22,
            3557381.088
          ],
          [
            674248.462,
            3557389.39
          ],
          [
            675511.303,
            3518286.07
          ],
          [
            675518.291,
            3518291.739
          ],
          [
            676035.021,
            3532808.303
          ],
          [
            676051.714,
            3532790.295
          ],
          [
            676482.948,
            3534090.587
          ],
          [
            676485.566,
            3538356.766
          ],
          [
            676488.209,
            3534245.723
          ],
          [
            676504.142,
            3538365.071
          ],
          [
            678005.342,
            3517466.215
          ],
          [
            678011.516,
            3517475.634
          ],
          [
            678449.969,
            3554149.392
          ],
          [
            678457.602,
            3554144.755
          ],
          [
            678529.915,
            3515900.093
          ],
          [
            678544.24,
            3515909.983
          ],
          [
            679959.345,
            3549322.321
          ],
          [
            679965.903,
            3549263.327
          ],
          [
            682039.202,
            3547087.37
          ],
          [
            682039.535,
            3547068.74
          ],
          [
            685546.19,
            3526858.184
          ],
          [
            685554.039,
            3526863.317
          ],
          [
            694597.953,
            3549138.002
          ],
          [
            694611.286,
            3549135.702
          ]
        ],
        "XMax": 694611.2861017897,
        "sr": "WGS_1984_UTM_Zone_50N"
      },
      "near.shp": {
        "XMin": 634731.6956384325,
        "YMin": 3513400.053028333,
        "count": 51,
        "kind": "ShapeFile",
        "YMax": 3563646.8277313043,
        "area": 3151880295.880553,
        "geometry": "Polygon",
        "fields": [
          "id",
          "input_fid",
          "kind",
          "name",
          "等级"
        ],
        "length": 1759329.9822416063,
        "XMax": 697459.7078245394,
        "sr": "WGS_1984_UTM_Zone_50N"
      }
    },
    "minutes": 10
  },
  {
    "chapter": 8,
    "topic": 51,
    "title": "从 8.5 DEM 完成整条水文分析链",
    "steps": [
      "对原始 DEM 填洼得到 fill.tif",
      "据此计算默认 D8 流向 dir.tif",
      "计算无权重浮点流量累积 acc.tif",
      "用 Con 生成 stream.tif，满足条件赋 1，其他为 NoData",
      "用河网和流向生成 link.tif",
      "以 dir 和 link 的 Value 生成 shed.tif"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.5/data/dem",
    "tool": "Spatial Analyst 工具→水文分析→流向",
    "params": {
      "参数": "按原始格网计算 D8 流向，阈值严格大于 200，背景 NoData，按河段划分子流域。"
    },
    "keyPoints": [
      "Spatial Analyst 工具→水文分析→流向",
      "汇流累积量 > 200"
    ],
    "pitfalls": [
      "200 是本次练习参数，换分辨率后要重新判断。"
    ],
    "freq": "高",
    "explanation": "填洼之后才计算 D8 流向。本例最大累计量为 132723。河网背景设为 NoData，链接和分水岭最大编号均为 328。",
    "id": "q18",
    "type": "practice",
    "prompt": "从 8.5 DEM 完成整条水文分析链。按原始格网计算 D8 流向，阈值严格大于 200，背景 NoData，按河段划分子流域。输出到 workspace/q18/，成果名为 link.tif、shed.tif、fill.tif、acc.tif、dir.tif、stream.tif",
    "answer": [
      "link.tif",
      "shed.tif",
      "fill.tif",
      "acc.tif",
      "dir.tif",
      "stream.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 5,
    "check": {
      "link.tif": {
        "std": 95.92270392961959,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 4983,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            247,
            39.34817813765182
          ],
          [
            246,
            32.260162601626014
          ],
          [
            358,
            41.68994413407821
          ],
          [
            368,
            47.546195652173914
          ],
          [
            368,
            117.8288043478261
          ],
          [
            310,
            117.6
          ],
          [
            262,
            120.24045801526718
          ],
          [
            250,
            125.712
          ],
          [
            266,
            202.1203007518797
          ],
          [
            347,
            202.60806916426512
          ],
          [
            378,
            210.06084656084656
          ],
          [
            326,
            191.18098159509202
          ],
          [
            318,
            286.1006289308176
          ],
          [
            330,
            295.1515151515151
          ],
          [
            310,
            290.94193548387096
          ],
          [
            299,
            285.31772575250835
          ]
        ],
        "maximum": 328.0,
        "width": 486,
        "minimum": 1.0,
        "dx": 5.0,
        "positive": 4983,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "S32",
        "mean": 165.06201083684527
      },
      "shed.tif": {
        "std": 97.10901936743633,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 157601,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            9477,
            37.38999683444128
          ],
          [
            10004,
            36.810275889644146
          ],
          [
            9922,
            34.16750655109857
          ],
          [
            9673,
            44.34560115786209
          ],
          [
            10004,
            121.02139144342263
          ],
          [
            10004,
            119.9892043182727
          ],
          [
            9922,
            119.01834307599275
          ],
          [
            9787,
            124.50086849902932
          ],
          [
            9976,
            201.5449077786688
          ],
          [
            10004,
            206.89874050379848
          ],
          [
            9922,
            204.53981052207217
          ],
          [
            9880,
            200.2171052631579
          ],
          [
            9747,
            286.6401969836873
          ],
          [
            9684,
            290.55617513424204
          ],
          [
            9794,
            292.3118235654482
          ],
          [
            9801,
            292.4900520355066
          ]
        ],
        "maximum": 328.0,
        "width": 486,
        "minimum": 1.0,
        "dx": 5.0,
        "positive": 157601,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "U16",
        "mean": 163.23666093489254
      },
      "fill.tif": {
        "std": 38.228729244404875,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 158922,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            10004,
            1021.1825725459328
          ],
          [
            10004,
            1029.9800060566595
          ],
          [
            9922,
            1026.739054443999
          ],
          [
            9922,
            1070.795757125304
          ],
          [
            10004,
            987.9715647005359
          ],
          [
            10004,
            1007.7940291412732
          ],
          [
            9922,
            1034.3017814588557
          ],
          [
            9922,
            1083.2127583370504
          ],
          [
            10004,
            1031.8409488987609
          ],
          [
            10004,
            1011.7565373691832
          ],
          [
            9922,
            1017.3342938383748
          ],
          [
            9922,
            1045.9974427549043
          ],
          [
            9882,
            1040.8640828907573
          ],
          [
            9882,
            1074.661784947389
          ],
          [
            9801,
            1045.5641039212057
          ],
          [
            9801,
            1045.9782039477695
          ]
        ],
        "maximum": 1153.7918701171875,
        "width": 486,
        "minimum": 946.3716430664062,
        "dx": 5.0,
        "positive": 158922,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "F32",
        "mean": 1035.9078581309248
      },
      "acc.tif": {
        "std": 4416.011399459777,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 158922,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            10004,
            51.55447820871651
          ],
          [
            10004,
            38.255497800879645
          ],
          [
            9922,
            187.42390647046966
          ],
          [
            9922,
            73.63646442249546
          ],
          [
            10004,
            1574.4363254698121
          ],
          [
            10004,
            527.1961215513794
          ],
          [
            9922,
            158.91040112880466
          ],
          [
            9922,
            23.140999798427735
          ],
          [
            10004,
            100.84636145541783
          ],
          [
            10004,
            855.5014994002399
          ],
          [
            9922,
            432.77302963112277
          ],
          [
            9922,
            100.70449506147953
          ],
          [
            9882,
            48.07275855090063
          ],
          [
            9882,
            50.59137826350941
          ],
          [
            9801,
            129.56024895418835
          ],
          [
            9801,
            103.63656769717376
          ]
        ],
        "maximum": 132723.0,
        "width": 486,
        "minimum": 0.0,
        "dx": 5.0,
        "positive": 129049,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "F32",
        "mean": 279.6389046198764
      },
      "dir.tif": {
        "std": 38.64139249945401,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 158922,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            10004,
            18.79908036785286
          ],
          [
            10004,
            21.554478208716514
          ],
          [
            9922,
            19.76768796613586
          ],
          [
            9922,
            23.55160249949607
          ],
          [
            10004,
            37.87754898040784
          ],
          [
            10004,
            18.012095161935225
          ],
          [
            9922,
            22.202277766579318
          ],
          [
            9922,
            26.3516428139488
          ],
          [
            10004,
            38.90483806477409
          ],
          [
            10004,
            41.61795281887245
          ],
          [
            9922,
            26.85567425922193
          ],
          [
            9922,
            21.062789760129007
          ],
          [
            9882,
            31.408621736490588
          ],
          [
            9882,
            44.56193078324226
          ],
          [
            9801,
            34.1300887664524
          ],
          [
            9801,
            45.93449647995102
          ]
        ],
        "maximum": 128.0,
        "width": 486,
        "minimum": 1.0,
        "dx": 5.0,
        "positive": 158922,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "U8",
        "mean": 29.51658046085501
      },
      "stream.tif": {
        "std": 0.0,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 4983,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            247,
            1.0
          ],
          [
            246,
            1.0
          ],
          [
            358,
            1.0
          ],
          [
            368,
            1.0
          ],
          [
            368,
            1.0
          ],
          [
            310,
            1.0
          ],
          [
            262,
            1.0
          ],
          [
            250,
            1.0
          ],
          [
            266,
            1.0
          ],
          [
            347,
            1.0
          ],
          [
            378,
            1.0
          ],
          [
            326,
            1.0
          ],
          [
            318,
            1.0
          ],
          [
            330,
            1.0
          ],
          [
            310,
            1.0
          ],
          [
            299,
            1.0
          ]
        ],
        "maximum": 1.0,
        "width": 486,
        "minimum": 1.0,
        "dx": 5.0,
        "positive": 4983,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "U8",
        "mean": 1.0
      }
    },
    "minutes": 20
  },
  {
    "chapter": 8,
    "topic": 46,
    "title": "按臭氧权重制作核密度图",
    "steps": [
      "选择 Ca_Ozone_pts 作为输入",
      "使用 OZONE 加权，选择平面法",
      "按题面尺度计算并输出 kernel.tif",
      "核查输出范围和密度单位"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "Spatial Analyst 工具→密度分析→核密度分析",
    "params": {
      "参数": "人口字段 OZONE，像元 5000，半径 25000，平方千米，平面方法。"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→核密度分析",
      "5000、25000"
    ],
    "pitfalls": [
      "加权密度不是污染物浓度插值。"
    ],
    "freq": "高",
    "explanation": "报告以 OZONE 作权重，半径为五个像元宽度。",
    "id": "q19",
    "type": "practice",
    "prompt": "按臭氧权重制作核密度图。人口字段 OZONE，像元 5000，半径 25000，平方千米，平面方法。输出到 workspace/q19/，成果名为 kernel.tif",
    "answer": [
      "kernel.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 3,
    "check": {
      "kernel.tif": {
        "std": 8.251338585814982e-05,
        "kind": "RasterDataset",
        "YMin": -357671.0182375653,
        "YMax": 782328.9817624347,
        "valid": 23256,
        "bands": 1,
        "XMax": -1793645.0132996994,
        "sr": "USA_Contiguous_Albers_Equal_Area_Conic",
        "dy": 5000.0,
        "tiles": [
          [
            1482,
            1.5054097014793885e-05
          ],
          [
            1482,
            8.719995532359053e-06
          ],
          [
            1425,
            0.0
          ],
          [
            1425,
            0.0
          ],
          [
            1482,
            9.293316012802937e-05
          ],
          [
            1482,
            7.245007948603589e-05
          ],
          [
            1425,
            7.842138232732055e-06
          ],
          [
            1425,
            0.0
          ],
          [
            1482,
            4.820886583595769e-05
          ],
          [
            1482,
            5.55878669513988e-05
          ],
          [
            1425,
            2.210565589581085e-05
          ],
          [
            1425,
            5.420062534138487e-06
          ],
          [
            1482,
            2.554203955609652e-06
          ],
          [
            1482,
            3.305054852289806e-05
          ],
          [
            1425,
            0.00012214838458306034
          ],
          [
            1425,
            3.1628112629715066e-05
          ]
        ],
        "maximum": 0.0008797527989372611,
        "width": 102,
        "minimum": 0.0,
        "dx": 5000.0,
        "positive": 6680,
        "XMin": -2303645.0132996994,
        "height": 228,
        "pixel": "F32",
        "mean": 3.252729926468275e-05
      }
    },
    "minutes": 10
  },
  {
    "chapter": 8,
    "topic": 75,
    "title": "对臭氧站点做等权点密度分析",
    "steps": [
      "选择 Ca_Ozone_pts，人口字段 NONE",
      "圆形邻域切换到地图单位",
      "输入 25000，像元 5000，面积单位平方千米",
      "保存 density.tif 并核实计数方式"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.3/data/Ca_Ozone_pts.shp",
    "tool": "Spatial Analyst 工具→密度分析→点密度分析",
    "params": {
      "参数": "输入 Ca_Ozone_pts，人口字段 NONE，圆形邻域，半径 25000 地图单位，像元 5000，每平方千米。"
    },
    "keyPoints": [
      "Spatial Analyst 工具→密度分析→点密度分析",
      "点密度"
    ],
    "pitfalls": [
      "半径单位为地图单位，不能填 25000 个像元。"
    ],
    "freq": "高",
    "explanation": "核密度通常随距离衰减，点密度按指定邻域汇总。",
    "id": "q20",
    "type": "practice",
    "prompt": "对臭氧站点做等权点密度分析。输入 Ca_Ozone_pts，人口字段 NONE，圆形邻域，半径 25000 地图单位，像元 5000，每平方千米。输出到 workspace/q20/，成果名为 density.tif",
    "answer": [
      "density.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 3,
    "check": {
      "density.tif": {
        "std": 0.0006833532633244384,
        "kind": "RasterDataset",
        "YMin": -357671.0182375653,
        "YMax": 782328.9817624347,
        "valid": 23256,
        "bands": 1,
        "XMax": -1793645.0132996994,
        "sr": "USA_Contiguous_Albers_Equal_Area_Conic",
        "dy": 5000.0,
        "tiles": [
          [
            1482,
            0.00018969723584341555
          ],
          [
            1482,
            0.00011615519257584102
          ],
          [
            1425,
            0.0
          ],
          [
            1425,
            0.0
          ],
          [
            1482,
            0.001115845845696138
          ],
          [
            1482,
            0.0007068971157835623
          ],
          [
            1425,
            9.93573646829055e-05
          ],
          [
            1425,
            0.0
          ],
          [
            1482,
            0.0005306024009307819
          ],
          [
            1482,
            0.0005013917788188256
          ],
          [
            1425,
            0.00020479053405946806
          ],
          [
            1425,
            6.25451038215767e-05
          ],
          [
            1482,
            3.917660239289606e-05
          ],
          [
            1482,
            0.00032440975371888977
          ],
          [
            1425,
            0.0010336024692412793
          ],
          [
            1425,
            0.00026912264297144454
          ]
        ],
        "maximum": 0.005602254066616297,
        "width": 102,
        "minimum": 0.0,
        "dx": 5000.0,
        "positive": 6680,
        "XMin": -2303645.0132996994,
        "height": 228,
        "pixel": "F32",
        "mean": 0.0003268726150470244
      }
    },
    "minutes": 10
  },
  {
    "chapter": 9,
    "topic": 55,
    "title": "从 470 个样点生成 IDW 曲面",
    "steps": [
      "打开 surfacecreation.gdb 中的 point",
      "在反距离权重法中设置 height",
      "像元 3.9，幂 2，其余默认",
      "保存 idw.tif，检查高程范围"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→反距离权重法",
    "params": {
      "参数": "字段 height，像元大小 3.9，幂 2，默认可变搜索半径。"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→反距离权重法",
      "更偏重近邻"
    ],
    "pitfalls": [
      "样点空间参考为 Unknown，距离仅按图上单位理解。"
    ],
    "freq": "高",
    "explanation": "权重与距离幂成反比，近点相对影响增大。",
    "id": "q21",
    "type": "practice",
    "prompt": "从 470 个样点生成 IDW 曲面。字段 height，像元大小 3.9，幂 2，默认可变搜索半径。输出到 workspace/q21/，成果名为 idw.tif",
    "answer": [
      "idw.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 2,
    "check": {
      "idw.tif": {
        "std": 52.17723144852608,
        "kind": "RasterDataset",
        "YMin": 4069921.785043,
        "YMax": 4070900.6850429997,
        "valid": 77057,
        "bands": 1,
        "XMax": 403052.78875099996,
        "sr": "Unknown",
        "dy": 3.899999999999629,
        "tiles": [
          [
            4851,
            1048.9048561940756
          ],
          [
            4851,
            1125.6386531530225
          ],
          [
            4851,
            1098.130881292799
          ],
          [
            4788,
            1189.5889251122599
          ],
          [
            4851,
            1074.8220397785653
          ],
          [
            4851,
            1148.6998101782735
          ],
          [
            4851,
            1165.4918172879948
          ],
          [
            4788,
            1189.2034814463323
          ],
          [
            4851,
            1097.095061469486
          ],
          [
            4851,
            1130.075265243112
          ],
          [
            4851,
            1186.3586937615955
          ],
          [
            4788,
            1187.2503307218242
          ],
          [
            4774,
            1164.0411786581615
          ],
          [
            4774,
            1118.237962547785
          ],
          [
            4774,
            1097.1598451931604
          ],
          [
            4712,
            1167.025037859413
          ]
        ],
        "maximum": 1228.1558837890625,
        "width": 307,
        "minimum": 1023.6361083984375,
        "dx": 3.899999999999962,
        "positive": 77057,
        "XMin": 401855.48875099997,
        "height": 251,
        "pixel": "F32",
        "mean": 1136.5814185950746
      }
    },
    "minutes": 10
  },
  {
    "chapter": 9,
    "topic": 56,
    "title": "从相同高程样点生成普通克里金曲面",
    "steps": [
      "打开 point 的属性表核对 height",
      "普通克里金选择球状模型",
      "设像元 3.9 并采用默认可变邻域",
      "输出 kriging.tif 并核实范围"
    ],
    "dataPath": "workspace/data/Chp9data/ext/Chp9/Chp9/tutor/surfacecreation.gdb/point",
    "tool": "Spatial Analyst 工具→插值分析→克里金法",
    "params": {
      "参数": "字段 height，球状半变异函数，像元大小 3.9，保持默认邻域，其余参数自动。"
    },
    "keyPoints": [
      "Spatial Analyst 工具→插值分析→克里金法",
      "半变异函数"
    ],
    "pitfalls": [
      "平滑的图面不能代替预测精度检验。"
    ],
    "freq": "高",
    "explanation": "半变异函数描述差异随距离变化的规律。以 3.9 为像元，球状模型输出为 307 列、251 行。",
    "id": "q22",
    "type": "practice",
    "prompt": "从相同高程样点生成普通克里金曲面。字段 height，球状半变异函数，像元大小 3.9，保持默认邻域，其余参数自动。输出到 workspace/q22/，成果名为 kriging.tif",
    "answer": [
      "kriging.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 4,
    "check": {
      "kriging.tif": {
        "std": 50.479530694449586,
        "kind": "RasterDataset",
        "YMin": 4069921.785043,
        "YMax": 4070900.6850429997,
        "valid": 77057,
        "bands": 1,
        "XMax": 403052.78875099996,
        "sr": "Unknown",
        "dy": 3.899999999999629,
        "tiles": [
          [
            4851,
            1049.6738841147846
          ],
          [
            4851,
            1125.5254785729987
          ],
          [
            4851,
            1100.3180391637597
          ],
          [
            4788,
            1188.6569329359777
          ],
          [
            4851,
            1075.7049554255889
          ],
          [
            4851,
            1147.9561122877774
          ],
          [
            4851,
            1165.2629517079677
          ],
          [
            4788,
            1189.1047540981767
          ],
          [
            4851,
            1098.6902433484638
          ],
          [
            4851,
            1130.7040822114238
          ],
          [
            4851,
            1184.8471566198093
          ],
          [
            4788,
            1186.269007607112
          ],
          [
            4774,
            1164.1931131632198
          ],
          [
            4774,
            1117.6725263911208
          ],
          [
            4774,
            1098.2623006167848
          ],
          [
            4712,
            1165.964270651644
          ]
        ],
        "maximum": 1222.8211669921875,
        "width": 307,
        "minimum": 1033.819580078125,
        "dx": 3.899999999999962,
        "positive": 77057,
        "XMin": 401855.48875099997,
        "height": 251,
        "pixel": "F32",
        "mean": 1136.6524022512986
      }
    },
    "minutes": 10
  },
  {
    "chapter": 10,
    "topic": 69,
    "title": "求江苏县级点的平均中心",
    "steps": [
      "清除点图层选择",
      "打开平均中心并选江苏县级点",
      "权重和案例字段留空",
      "生成 avg.shp，检查输出点位置"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→平均中心",
    "params": {
      "参数": "对全部县级点计算，无权重、无案例分组。"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→平均中心",
      "不必，是坐标均值"
    ],
    "pitfalls": [
      "填入权重后中心会向高权重点移动。"
    ],
    "freq": "高",
    "explanation": "平均中心按各坐标分量求均值。",
    "id": "q23",
    "type": "practice",
    "prompt": "求江苏县级点的平均中心。对全部县级点计算，无权重、无案例分组。输出到 workspace/q23/，成果名为 avg.shp",
    "answer": [
      "avg.shp"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 1,
    "check": {
      "avg.shp": {
        "emptyGeometry": 0,
        "XMin": 541416.2834010309,
        "YMin": 3626457.5310082473,
        "count": 1,
        "kind": "ShapeFile",
        "YMax": 3626457.5310082473,
        "area": 0,
        "geometry": "Point",
        "fields": [
          "id",
          "xcoord",
          "ycoord"
        ],
        "length": 0,
        "points": [
          [
            541416.283,
            3626457.531
          ]
        ],
        "XMax": 541416.2834010309,
        "sr": "CGCS2000_GK_CM_119E"
      }
    },
    "minutes": 10
  },
  {
    "chapter": 10,
    "topic": 70,
    "title": "确定到其余县级点距离和最小的中心要素",
    "steps": [
      "核验 97 个原点",
      "选择中心要素，距离方法选欧氏",
      "保持无权重且不分组",
      "输出 central.shp 并验证与原要素重合"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→中心要素",
    "params": {
      "参数": "欧氏距离，不设权重、势能和分组字段。"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→中心要素",
      "中心要素"
    ],
    "pitfalls": [
      "存在并列时可能输出多个要素。"
    ],
    "freq": "高",
    "explanation": "中心要素从原记录中寻找距离和最小者。",
    "id": "q24",
    "type": "practice",
    "prompt": "确定到其余县级点距离和最小的中心要素。欧氏距离，不设权重、势能和分组字段。输出到 workspace/q24/，成果名为 central.shp",
    "answer": [
      "central.shp"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 2,
    "check": {
      "central.shp": {
        "emptyGeometry": 0,
        "XMin": 553103.6232000003,
        "YMin": 3590618.6619000006,
        "count": 1,
        "kind": "ShapeFile",
        "YMax": 3590618.6619000006,
        "area": 0,
        "geometry": "Point",
        "fields": [
          "class",
          "name",
          "隶属市",
          "隶属省"
        ],
        "length": 0,
        "points": [
          [
            553103.623,
            3590618.662
          ]
        ],
        "XMax": 553103.6232000003,
        "sr": "CGCS2000_GK_CM_119E"
      }
    },
    "minutes": 10
  },
  {
    "chapter": 10,
    "topic": 71,
    "title": "生成江苏县级点的一倍标准差椭圆",
    "steps": [
      "检查输入坐标与选择状态",
      "选择方向分布工具",
      "椭圆大小设为一倍标准差",
      "保存 ellipse.shp 并核对长轴走向"
    ],
    "dataPath": "workspace/data/Chp11data/ext/Chp11/Ex1/data/县级点.shp",
    "tool": "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
    "params": {
      "参数": "使用全部点，不设权重和案例字段。"
    },
    "keyPoints": [
      "空间统计工具→度量地理分布→方向分布（标准差椭圆）",
      "离散程度较大的方向"
    ],
    "pitfalls": [
      "它不能直接检验热点显著性。"
    ],
    "freq": "高",
    "explanation": "标准差椭圆概括方向性和离散程度。",
    "id": "q25",
    "type": "practice",
    "prompt": "生成江苏县级点的一倍标准差椭圆。使用全部点，不设权重和案例字段。输出到 workspace/q25/，成果名为 ellipse.shp",
    "answer": [
      "ellipse.shp"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 2,
    "check": {
      "ellipse.shp": {
        "XMin": 402160.60888671875,
        "YMin": 3458317.0502929688,
        "count": 1,
        "kind": "ShapeFile",
        "YMax": 3794598.0119018555,
        "area": 56328383807.16131,
        "geometry": "Polygon",
        "fields": [
          "centerx",
          "centery",
          "id",
          "rotation",
          "xstddist",
          "ystddist"
        ],
        "length": 940310.5788490851,
        "XMax": 680671.9581298828,
        "sr": "CGCS2000_GK_CM_119E"
      }
    },
    "minutes": 10
  },
  {
    "chapter": 8,
    "topic": 53,
    "title": "从 8.4 DEM 中提取坡度严格大于 25 度的区域",
    "steps": [
      "由原始 DEM 生成 slope.tif",
      "将坡度作为按属性提取的输入",
      "表达式 VALUE > 25",
      "保存 steep.tif，核查最小值大于 25"
    ],
    "dataPath": "workspace/data/Chp8data/ext/Chp8/8.4/data/dem",
    "tool": "Spatial Analyst 工具→提取分析→按属性提取",
    "params": {
      "参数": "先计算度制平面坡度，Z 因子 1，再按属性提取，保留连续坡度值。"
    },
    "keyPoints": [
      "Spatial Analyst 工具→提取分析→按属性提取",
      "NoData"
    ],
    "pitfalls": [
      "只要二值分类时应另写条件表达式。"
    ],
    "freq": "高",
    "explanation": "按属性提取保留大于 25 的连续坡度值，其他像元变为 NoData。将满足条件的像元统一赋 1 会丢失原始坡度。",
    "id": "q26",
    "type": "practice",
    "prompt": "从 8.4 DEM 中提取坡度严格大于 25 度的区域。先计算度制平面坡度，Z 因子 1，再按属性提取，保留连续坡度值。输出到 workspace/q26/，成果名为 slope.tif、steep.tif",
    "answer": [
      "slope.tif",
      "steep.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 4,
    "check": {
      "slope.tif": {
        "std": 12.15295065909426,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 157300,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            9801,
            35.65297038912919
          ],
          [
            9882,
            30.84536463313862
          ],
          [
            9801,
            34.06144320381447
          ],
          [
            9720,
            34.195890353025234
          ],
          [
            9922,
            33.990694484617684
          ],
          [
            10004,
            35.023815333171456
          ],
          [
            9922,
            32.45242944679219
          ],
          [
            9840,
            34.39611455764228
          ],
          [
            9922,
            36.48472436528441
          ],
          [
            10004,
            36.93341784340079
          ],
          [
            9922,
            33.63701134853589
          ],
          [
            9840,
            37.23776640171806
          ],
          [
            9680,
            35.421686748215116
          ],
          [
            9760,
            36.72251435422461
          ],
          [
            9680,
            36.56301057889157
          ],
          [
            9600,
            35.57391277382597
          ]
        ],
        "maximum": 70.12926483154297,
        "width": 486,
        "minimum": 0.0,
        "dx": 5.0,
        "positive": 157219,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "F32",
        "mean": 34.94555737286322
      },
      "steep.tif": {
        "std": 8.783545068036059,
        "kind": "RasterDataset",
        "YMin": 4161425.3140877,
        "YMax": 4163060.3140877,
        "valid": 125582,
        "bands": 1,
        "XMax": 444619.26993154,
        "sr": "Krasovsky_1940_Transverse_Mercator",
        "dy": 5.0,
        "tiles": [
          [
            8230,
            38.836100393135375
          ],
          [
            7205,
            36.07954261086204
          ],
          [
            7137,
            40.49533348944035
          ],
          [
            7450,
            38.74951446558805
          ],
          [
            7959,
            38.88634962351991
          ],
          [
            8168,
            38.863611354416896
          ],
          [
            7600,
            36.78352135332007
          ],
          [
            8163,
            37.49720030241002
          ],
          [
            8208,
            40.42455740119049
          ],
          [
            8629,
            40.0485264257258
          ],
          [
            7660,
            38.99998342424398
          ],
          [
            8166,
            41.59298687602502
          ],
          [
            7825,
            39.43823234021854
          ],
          [
            8130,
            40.34802911601237
          ],
          [
            7780,
            41.41610713311516
          ],
          [
            7272,
            41.608638735100776
          ]
        ],
        "maximum": 70.12926483154297,
        "width": 486,
        "minimum": 25.00016975402832,
        "dx": 5.0,
        "positive": 125582,
        "XMin": 442189.26993154,
        "height": 327,
        "pixel": "F32",
        "mean": 39.39300867853974
      }
    },
    "minutes": 10
  },
  {
    "chapter": 4,
    "topic": 19,
    "title": "将分类格网转为保留像元边缘的面",
    "steps": [
      "检查 polygon.tif 为整数分类栅格",
      "打开栅格转面工具并指定 Value",
      "关闭简化和多部件选项",
      "保存 classes.shp，放大检查阶梯边界"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.2/polygon.tif",
    "tool": "转换工具→由栅格转出→栅格转面",
    "params": {
      "参数": "字段 Value，关闭简化，关闭多部件，不限每个面顶点数。"
    },
    "keyPoints": [
      "转换工具→由栅格转出→栅格转面",
      "NO_SIMPLIFY"
    ],
    "pitfalls": [
      "浮点 DEM 要先合理分级再转分类面。"
    ],
    "freq": "高",
    "explanation": "关闭简化可沿栅格边界追踪。",
    "id": "q27",
    "type": "practice",
    "prompt": "将分类格网转为保留像元边缘的面。字段 Value，关闭简化，关闭多部件，不限每个面顶点数。输出到 workspace/q27/，成果名为 classes.shp",
    "answer": [
      "classes.shp"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 2,
    "check": {
      "classes.shp": {
        "XMin": 108.97665724154,
        "YMin": 35.006076203822,
        "count": 17,
        "kind": "ShapeFile",
        "YMax": 35.5152428704882,
        "area": 0.5333520833323632,
        "geometry": "Polygon",
        "fields": [
          "gridcode",
          "id"
        ],
        "length": 12.474999999988654,
        "XMax": 110.02415724153904,
        "sr": "GCS_Krasovsky_1940"
      }
    },
    "minutes": 10
  },
  {
    "chapter": 4,
    "topic": 18,
    "title": "按原分类代码将面栅格化",
    "steps": [
      "核对 polygon.shp 的 gridcode",
      "选择面转栅格工具",
      "按像元中心分配，设置像元大小 0.000833",
      "保存 land.tif，检查输出分类编码"
    ],
    "dataPath": "workspace/data/Chp4/Chp4/4.2/4.2.1/polygon.shp",
    "tool": "转换工具→转为栅格→面转栅格",
    "params": {
      "参数": "值字段 gridcode，按像元中心分配，像元大小 0.000833 度，不设优先级。"
    },
    "keyPoints": [
      "转换工具→转为栅格→面转栅格",
      "gridcode"
    ],
    "pitfalls": [
      "经纬度像元大小不能直接填米数。"
    ],
    "freq": "高",
    "explanation": "gridcode 记录主题分类，FID 只标识记录。",
    "id": "q28",
    "type": "practice",
    "prompt": "按原分类代码将面栅格化。值字段 gridcode，按像元中心分配，像元大小 0.000833 度，不设优先级。输出到 workspace/q28/，成果名为 land.tif",
    "answer": [
      "land.tif"
    ],
    "difficulty": 3,
    "quick": false,
    "stage": 3,
    "check": {
      "land.tif": {
        "std": 0.6449469880062623,
        "kind": "RasterDataset",
        "YMin": 35.006076203822,
        "YMax": 35.515039203822,
        "valid": 384319,
        "bands": 1,
        "XMax": 110.02394757487285,
        "sr": "GCS_Krasovsky_1940",
        "dy": 0.0008329999999999906,
        "tiles": [
          [
            24174,
            1.9844460991147514
          ],
          [
            24021,
            2.214395737063403
          ],
          [
            24021,
            2.518171599850131
          ],
          [
            24021,
            2.6686232879563714
          ],
          [
            24174,
            1.6622404235955985
          ],
          [
            24021,
            1.3948211981183132
          ],
          [
            24021,
            1.8344365346988052
          ],
          [
            24021,
            1.909454227550893
          ],
          [
            24174,
            1.7923802432365352
          ],
          [
            24021,
            1.0261854210898798
          ],
          [
            24021,
            1.0151950376753673
          ],
          [
            24021,
            1.009075392365014
          ],
          [
            24016,
            1.423842438374417
          ],
          [
            23864,
            1.0659570901776736
          ],
          [
            23864,
            1.0
          ],
          [
            23864,
            1.0
          ]
        ],
        "maximum": 3.0,
        "width": 629,
        "minimum": 1.0,
        "dx": 0.0008329999999999933,
        "positive": 384319,
        "XMin": 109.49999057487285,
        "height": 611,
        "pixel": "U2",
        "mean": 1.5959164131880026
      }
    },
    "minutes": 10
  }
];
