# ArcGIS 上机通关

适用本机 ArcMap 10.8、ArcInfo 许可和 32 位 Python 2.7。整个项目位于 `E:\deepseek-harness\default-workspace\exam_coach`。游戏、面板均离线可用，不需要账户。教材原件保持原位，下面所有练习都从本目录内的副本开始。

## 从 GitHub 下载后

**只刷题**　解压或克隆后直接打开 `game/index.html`。224 题、29 关和模拟考均可在本机浏览器中加载，不需要 ArcGIS 或 Python。实操需要另备教材数据及 ArcGIS 10.8。

**实操环境**　仓库不分发配套地理数据、个人战绩、会话信息或浏览器缓存。请用自己的合法教材数据，保留原始文件。以下命令均在仓库根目录的 PowerShell 中执行。

1. 在项目上一级放好已解压的 Chp3data、Chp4、Chp5data、Chp7data、Chp8data、Chp9data、Chp11data。目录层级见 [文件清单](文件清单.md)。已有完整 workspace/data 副本的电脑可以跳过复制。
2. 运行 `python -X utf8 work/prepare_data.py`（Python 3），把所需目录复制到 workspace/data，并创建各实操题的结果文件夹。脚本不会覆盖已有的教材副本。
3. 要核实数据库内部路径，可执行 `& 'C:\Python27\ArcGIS10.8\python.exe' work/probe.py`，再运行 `python -X utf8 sync.py`。没有配套数据时，sync.py 仅校验题库结构并重建浏览器缓存。
4. 预打包的插件和工具箱使用上方 E 盘路径。在不同目录使用时，可直接双击“启动教练.bat”。若需要 ArcMap 内的按钮，请调整 `ExamCoach.pyt` 和 `addin/Install/ExamCoach_addin.py` 的 ROOT 并按下文重新打包。
5. 运行教练测试之前需要一份体积样例。完成步骤 2 后，执行 `& 'C:\Python27\ArcGIS10.8\python.exe' -c "from solutions.reference import run; import os; run('q11', os.path.abspath('work/baseline/q11'))"`。仅首次运行，无需提交生成文件。

## 第一次使用

1. 双击 **启动游戏.bat**。如果浏览器未启动，用 Edge 或 Chrome 打开 `game\index.html`。点“进入第 1 关”。每关答对至少 60% 得一星，80% 得两星，全部答对得三星。通过一关解锁下一关。所有知识卡、速查和实操训练随时可用。
2. 看实操题时，点击路径即可全选，复制到 ArcCatalog 定位，或在“目录”窗口连接 `workspace\data`。同组输入若有多个，题面给出主文件，其他文件在同一实验目录。凡涉及编辑字段、几何、定义投影或修改图层结构，先将练习源导出至自己的题目文件夹。请勿在原教材目录练习。
3. 初次可选实操训练中的 **q11**。双击 **启动教练.bat** 并保留面板，无需在教练重复抽题。在 ArcMap 启用 3D Analyst，搜索 Surface Volume。选第 9 章 surfaceanalysis.gdb 下的 dem，方向 ABOVE，高度 0，Z 因子 1，输出 `workspace\q11\volume.txt`。回到游戏点 **ArcPy 检查成果**。通过即记分，未通过可按差异调整并复查。通过游戏按钮提交的结果只记入游戏，在教练内提交的结果只写入教练战绩。两者使用同一套检查规则。未启动教练时可以直接自评，自评不增加实测通过数。
4. 入门用“章节地图”，重点巩固用“错题本”，考前用“考前速查”或各章知识卡。排序题按题库的示范流程依次点击，再点已选步骤可撤回。某些独立操作存在多个可行先后，系统按示范顺序判分。

## 新版训练功能

- 首页的“针对练习”每次选 8 题，优先选择错题和到期题，再按薄弱章节补充未做题。错题 10 分钟后到期，连续答对按 1、3、7、14、30 天安排复习。复习统计从新版开始积累，原进度、星级与错题本沿用。
- “实操训练”支持搜索题号、数据文件和工具，可以筛选章节和实测状态。点题内“复制路径”或“复制目录”，录入 ArcMap 更方便。若需重新制作，请先把之前的成果移出当前题号目录。
- 游戏的实测按钮只在点击时联系本机 127.0.0.1，使用本次服务启动时生成的独立随机路径，仅能检查题库中已有实操题的固定提交目录，不接收文件路径。检查时不要关闭教练服务。教练处于计时模拟考时该入口停用。连接失败时可在教练直接提交，再手动自评。
- “学习报告”可查看最近 8 场模拟考走势、分章准确率与专项重练。点“备份进度”保存 JSON，换浏览器时用“恢复存档”导入并确认。恢复会替换当前游戏进度，请先备份。仅恢复自己保存的文件。存档不含 GIS 成果。
- 作答时可用数字键选择第几个可用选项。页面空白处按回车可确认答案或进入下一题。

## 安装、启用和卸载

- 首选关闭 ArcMap 后双击 **安装插件.bat**。在 Esri 安装器中核实这是本机生成的 ExamCoach.esriaddin 并安装。重新打开 ArcMap，在 Customize → Add-In Manager 检查“上机考试教练”，再从 Customize → Toolbars 勾选同名工具条，点击“抽题与检查成果”。安装包未签名，受管理的机器若禁止加载，直接使用下方工具箱。
- **工具箱无需安装**。打开 ArcToolbox，在根节点右键“添加工具箱”，选本目录的 `ExamCoach.pyt`。双击“01 抽题与模拟考”并确认运行。也可双击“02 单独检查练习成果”，选择题号，在结果窗口查看本题的固定目录判分。02 用于复核，计时、提示和成绩单由 01 的面板负责。
- 也可直接双击 **启动教练.bat**。Python Add-In 的可用组件没有原生 Dockable Window，因此面板在本机浏览器中，可和 ArcMap 并排。它只监听 127.0.0.1 的 49718 端口，随机会话路径，首次检查需加载 ArcPy，可能等待数十秒。页面底部“关闭本机服务”退出进程，闲置 90 分钟也会自动退出。计时按真实时钟继续，重开后恢复或补记超时。若启动失败，检查端口是否占用及 `work\panel-error.log`。单次只使用一个面板标签页。
- 卸载时关闭面板服务，Customize → Add-In Manager 选中插件并删除，重启 ArcMap。在 ArcToolbox 右键移除工具箱引用。无需删除题库、副本和战绩。本地工具条与工具箱按指定 E 盘绝对路径配置，移动项目需同步修改两处 ROOT 并重新运行 `python work\package.py` 打包和安装。
- 运行环境为 `C:\Python27\ArcGIS10.8\python.exe` 和同目录 pythonw.exe。静态游戏直接读取本地脚本，无需服务器。维护题库、打包和部分测试另用 Python 3.12、Pillow、Node 24 及 Edge。

## 训练与考试

- 共 224 题、29 关。第 2、3、4、5、7、8、9、10、11 章分别有 12、14、26、20、29、42、36、17、28 题。合计 106 道参数选择、52 道排序、38 道定位、28 道实操。题库有 56 个不同主输入路径，章节知识卡覆盖各主题，考前速查精选 28 条。高、中、低为练习估计，不代表期末试卷统计。
- 每答对一题得难度 × 10 XP。达到 300、900、1800 XP 依次升为技术员、工程师、总工。提示消耗 1 币，每连续答对 5 题补 1 币。每日目标 10 题，错题答对后移出。点星形按钮收藏。切换其他练习前可回到“继续作答”。关闭浏览器后请用同一浏览器、同一路径重开。隐私模式、清除浏览数据或移动文件都可能使进度不可见。
- 游戏模拟考从每章抽一道选择、一道排序或定位，另抽两题，共 20 个不重复主题，每题 5 分，60 分钟，答题卡可以回看。倒计时结束自动交卷，关闭页面后重开按原截止时刻计算。缺答按错题处理。交卷后展开逐题解析，查看各章错题数。“学习报告”可导出 Markdown，保留最近 30 次成绩和累计章节统计。
- 教练单练可指定题号或随机。普通题限时 10 分钟，q01、q02、q13、q16、q18 为 20 分钟。每次提示消耗 1 币，答对补 1 币。单练未通过可修改再查，放弃会记零分。固定目录保留以前的成果，重做请先自行归档旧结果。
- 教练实操模拟考随机 3 题共 60 分钟，每题一次提交，三题取平均，未交为零。以面板给出的 `workspace\exam_随机编号\qXX` 为准。最后保存同场目录的“成绩单.json”。总战绩保存在 `workspace\coach.json`。游戏、教练分别统计提示币。

## 实操规则

从题目副本开始，清除选择，关闭编辑锁，重置范围、掩膜、像元、输出坐标系等环境。保留默认容差和属性，使用题面指定的名称与扩展名。ArcMap 中搜索英文工具名可避免汉化差别。以下每个结果都从新目录重算并检查过。完整判据见 questions.json 中的 check。

|题号|任务|成果与核验重点|
|---|---|---|
|q01|街区和宗地拓扑|lab.gdb/Land/Quality，err_line 220 条，err_point 与 err_poly 均为空，三类均须导出到库根|
|q02|两批影像镶嵌|lab.gdb/CityMosaic，WGS 84、18 景、3 波段|
|q03|宗地投影|nad83.shp，EPSG 4269、25 面|
|q04|站点缓冲|ring.shp，原站点 1000 Meters，ALL，1 条多部件记录|
|q05|相交|both.shp，23 面|
|q06|擦除|outside.shp，9 面，面积和边界同时检查|
|q07|联合|allzone.shp，50 面|
|q08|坡度|slope.tif，486 列 327 行，最大约 70.13 度|
|q09|坡向|aspect.tif，平坦处 −1|
|q10|晕渲|hill.tif，315°、45°、Z 因子 1，最大亮度 254|
|q11|表面体积|volume.txt，最后一条完整记录的方向、高度、因子、两种面积与体积|
|q12|视域|view.tif，4103 / 56767 个有效像元可见|
|q13|创建 TIN 并转栅格|tin_new 与 height.tif，219 行 249 列，像元约 8.59438|
|q14|ASCII 转栅格|grid.tif，389 列 425 行|
|q15|按掩膜提取|mask.tif，365 列 420 行|
|q16|批量裁剪|lab.gdb 中水系 3 条、行政区划 1 条|
|q17|站点投影与泰森分区|stations.shp 共 55 行，投影后 4 行为空几何，near.shp 为 51 面|
|q18|水文分析链|fill、dir、acc、stream、link、shed 六个 TIFF，流量累积峰值 132723|
|q19|臭氧加权核密度|kernel.tif，102 列 228 行|
|q20|等权点密度|density.tif，圆形半径 25000 地图单位|
|q21|反距离权重插值|idw.tif，307 列 251 行，幂 2|
|q22|普通克里金插值|kriging.tif，球状模型，像元 3.9|
|q23|平均中心|avg.shp，97 个县级点的坐标均值|
|q24|中心要素|central.shp，欧氏距离最小的原点|
|q25|方向分布|ellipse.shp，一倍标准差椭圆|
|q26|提取陡坡|slope.tif 与 steep.tif，严格大于 25 度|
|q27|栅格转面|classes.shp，17 个面|
|q28|面转栅格|land.tif，gridcode，像元中心分配|

检查器读取磁盘成果，不依赖当前 MXD。二元评分只有 0 或 100 分，会列出缺少的文件、期望与实际差异。矢量比对几何类型、记录数、空间参考、必要字段及非空结果的范围与几何总量。栅格按行列、像元、范围、空间参考、像素类型、有效值数、极值和均值等比对。另按 4×4 分区比较有效像元数和均值，并对点要素检查点位和空几何数。统计一致不保证每个像元或顶点一致。拓扑以成员、容差、错误成果核验，镶嵌以源影像名称、景数、波段和空间参考核验。不能由输出证明是否逐步点击了特定工具、是否亲手搭建模型、是否计算了镶嵌统计或是否使用指定脚本。判分和示范结果对应本机 10.8 默认环境。

## 追加题目与修改判分

1. 备份后用 UTF-8 编辑根目录 questions.json 的数组。复制同类型题，设置不重复的字母数字 ID、数字 chapter、stage、topic、title、prompt、type、difficulty、freq、dataPath、tool、steps、params、answer、explanation、keyPoints、pitfalls。topic 给新知识点用不同整数。dataPath 从项目根开始。新增库内要素路径先用 ArcPy 描述，并在 work/probe.tsv 追加一行以该相对数据路径开头的记录（不含 workspace/data/）。真实文件直接按路径检查。
2. choice、locate 的 options 为选项数组，answer 为其中一个字符串。order 的 answer 与 steps 相同。quick 仅给精选选择题设置 true。各关 5 至 10 题，新增关卡按章连续编号。practice 需要 minutes、成果名数组 answer 和 check，在 workspace 创建同名题号目录。
3. check 以相对题目输出目录的成果路径为键，值为期望指标。例如 q04 的 ring.shp 可检查 geometry 为 Polygon、count 为 1、sr 为 GCS_WGS_1984。保留完整判据可减少误判。用新的独立副本运行参考过程后，根据 grading.inspect 的实际输出更新对应指标。数值容差在 grading.difference 中，计数和文本严格匹配，fields 允许增加字段。每个新判分题增加 solutions 下同 ID 的脚本并提供 solve(folder)，可复用 reference.py。
4. 在项目目录运行 `python -X utf8 sync.py` 验证并重建 game/bank.js。游戏的静态缓存由 questions.json 生成，不要直接编辑缓存。重新打开浏览器和教练。不要用 work/make.py 覆盖已经人工修改的题库，该文件只用于最初编制。

## 自测与文件

在本目录的 PowerShell 运行以下命令。参考过程会另建目录，不向练习提交目录写答案。耗时主要来自拓扑验证与镶嵌。

```powershell
python -X utf8 sync.py
node tests/smoke.mjs
$py = 'C:\Python27\ArcGIS10.8\python.exe'
& $py -m py_compile ExamCoach.pyt coach.py panel.py grading.py addin/Install/ExamCoach_addin.py
& $py tests/coach_test.py
& $py tests/checks.py
& $py solutions/q11.py
```

- tests/smoke.mjs 使用独立 Edge 配置，重建学习报告样例。自动通关时实操按自评通过，ArcPy 测试另行运行。
- tests/coach_test.py 检查教练存档、超时、真实工具箱导入、参数和插件包。tests/checks.py 在 work 内新建临时结果目录。tests/verification.json 记录空目录、正确结果与改变预期值三项，tests/wrong_outputs.json 记录三份有误的文件（错误体积、错用坡向、镜像坡度）。要重测面板，先退出在用的教练，运行 `& $py panel.py --test`，在第二个终端运行 `node tests/panel.mjs`。使用隔离的测试存档，结束后自动退出服务。
- solutions/q01.py 到 q28.py 分别可运行，调用 solutions/reference.py 的相应分支，结果写到 workspace/examples 下的新目录。solutions/Clip.py 为可加到工具箱的批裁剪样例，参数依次为输入工作空间、裁剪要素、已建输出工作空间，均作为输入参数。目标使用 workspace/q16/lab.gdb。
- 本地开发环境的 work 下包含核查和测试输出，仓库仅保留准备数据、清点数据和打包的三个脚本。work/probe.tsv 是 ArcPy 数据清单，work/base.log、work/bench2.log、work/extra2.log、work/more.log 记录基准、统计和补充实验。无需运行这些编制脚本。详细路径见 文件清单.md。

## 核实范围和教材差异

依据本机章节报告脚本、配套数据说明、ArcGIS 10.8 本地帮助与 ArcPy 实验编制，未逐页核对完整教材或实际考试题。界面路径和步骤为示范，未在 ArcMap 内逐个点击。第 2 章借用街区、宗地和人口图层，第 10 章借用江苏县级点和臭氧点。工具位置因语言包可能略有不同。

- 第 3 章 Ex2 为 18 景三波段影像，逐景检查有 10 种宽高组合。1290×1271 仅是其中一种。第 11 章 Ex2 为国家级、省级两个库，包含道路与行政边界，适合嵌套迭代。
- 第 7 章交通网络实际是 cd.gdb/cd_dataset/cd_dataset_ND，成本属性为长度与时间。Ex1、Ex2 和 7.2 空间参考未知，选址练习不能直接把图上单位称为米。7.2 的几何坐标量级异常，仅用于演示拓扑叠置。
- 第 8 章 8.6 的 slope 和 landuse.tif 空间参考、分辨率及覆盖区不同，不能直接做实际适宜性评价。8.7 两期为分类编码，比较时使用类别组合。第 9 章 dem 及 dem2 为 Unknown，面积体积的单位按实验米制假设解释。第 11 章 tutor3 只有一个点，应先设非零范围。
- 本机 ArcPy 启动会提示缺少 936 代码页转换表。已验证中文库名、中文要素类和本批判分均可执行，其他中文属性在跨格式转换时仍需核对。没有更改系统环境或安装任何依赖。
