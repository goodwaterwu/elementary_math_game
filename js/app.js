/*************************************************************************
 * 1. 全站國字右側直式注音符號引擎（符合台灣國小課本標準）
 *************************************************************************/
const ZhuyinEngine = {
  PHRASE_DICT: {
    '數學': ['ㄕㄨˋ', 'ㄒㄩㄝˊ'],
    '數一數': ['ㄕㄨˇ', 'ㄧ', 'ㄕㄨˇ'],
    '數格子': ['ㄕㄨˇ', 'ㄍㄜˊ', 'ㄗ˙'],
    '數數看': ['ㄕㄨˇ', 'ㄕㄨˇ', 'ㄎㄢˋ'],
    '點數': ['ㄉㄧㄢˇ', 'ㄕㄨˇ'],
    '往後數': ['ㄨㄤˇ', 'ㄏㄡˋ', 'ㄕㄨˇ'],
    '往右數': ['ㄨㄤˇ', 'ㄧㄡˋ', 'ㄕㄨˇ'],
    '數來': ['ㄕㄨˇ', 'ㄌㄞˊ'],
    '分數': ['ㄈㄣ', 'ㄕㄨˋ'],
    '分鐘': ['ㄈㄣ', 'ㄓㄨㄥ'],
    '公分': ['ㄍㄨㄥ', 'ㄈㄣ'],
    '平方公分': ['ㄆㄧㄥˊ', 'ㄈㄤ', 'ㄍㄨㄥ', 'ㄈㄣ'],
    '立方公分': ['ㄌㄧˋ', 'ㄈㄤ', 'ㄍㄨㄥ', 'ㄈㄣ'],
    '平分': ['ㄆㄧㄥˊ', 'ㄈㄣ'],
    '等分': ['ㄉㄥˇ', 'ㄈㄣ'],
    '分成': ['ㄈㄣ', 'ㄔㄥˊ'],
    '分針': ['ㄈㄣ', 'ㄓㄣ'],
    '幾分': ['ㄐㄧˇ', 'ㄈㄣ'],
    '分裝': ['ㄈㄣ', 'ㄓㄨㄤ'],
    '分速': ['ㄈㄣ', 'ㄙㄨˋ'],
    '分解': ['ㄈㄣ', 'ㄐㄧㄝˇ'],
    '分類': ['ㄈㄣ', 'ㄌㄟˋ'],
    '分別': ['ㄈㄣ', 'ㄅㄧㄝˊ'],
    '分配律': ['ㄈㄣ', 'ㄆㄟˋ', 'ㄌㄩˋ'],
    '分母': ['ㄈㄣ', 'ㄇㄨˇ'],
    '分子': ['ㄈㄣ', 'ㄗˇ'],
    '百分率': ['ㄅㄞˇ', 'ㄈㄣ', 'ㄌㄩˋ'],
    '部分': ['ㄅㄨˋ', 'ㄈㄣˋ'],
    '長度': ['ㄔㄤˊ', 'ㄉㄨˋ'],
    '長短': ['ㄔㄤˊ', 'ㄉㄨㄢˇ'],
    '長方形': ['ㄔㄤˊ', 'ㄈㄤ', 'ㄒㄧㄥˊ'],
    '長方體': ['ㄔㄤˊ', 'ㄈㄤ', 'ㄊㄧˇ'],
    '長條圖': ['ㄔㄤˊ', 'ㄊㄧㄠˊ', 'ㄊㄨˊ'],
    '邊長': ['ㄅㄧㄢ', 'ㄔㄤˊ'],
    '周長': ['ㄓㄡ', 'ㄔㄤˊ'],
    '弧長': ['ㄏㄨˊ', 'ㄔㄤˊ'],
    '一樣長': ['ㄧˊ', 'ㄧㄤˋ', 'ㄔㄤˊ'],
    '比較長': ['ㄅㄧˇ', 'ㄐㄧㄠˋ', 'ㄔㄤˊ'],
    '圓周長': ['ㄩㄢˊ', 'ㄓㄡ', 'ㄔㄤˊ'],
    '重量': ['ㄓㄨㄥˋ', 'ㄌㄧㄤˋ'],
    '一樣重': ['ㄧˊ', 'ㄧㄤˋ', 'ㄓㄨㄥˋ'],
    '重新': ['ㄔㄨㄥˊ', 'ㄒㄧㄣ'],
    '重複': ['ㄔㄨㄥˊ', 'ㄈㄨˋ'],
    '重置': ['ㄔㄨㄥˊ', 'ㄓˋ'],
    '重玩': ['ㄔㄨㄥˊ', 'ㄨㄢˊ'],
    '重合': ['ㄔㄨㄥˊ', 'ㄏㄜˊ'],
    '挑戰': ['ㄊㄧㄠˇ', 'ㄓㄢˋ'],
    '還剩': ['ㄏㄞˊ', 'ㄕㄥˋ'],
    '還是': ['ㄏㄞˊ', 'ㄕˋ'],
    '還有': ['ㄏㄞˊ', 'ㄧㄡˇ'],
    '一個': ['ㄧˊ', 'ㄍㄜ˙'],
    '幾個': ['ㄐㄧˇ', 'ㄍㄜ˙'],
    '每個': ['ㄇㄟˇ', 'ㄍㄜ˙'],
    '這個': ['ㄓㄜˋ', 'ㄍㄜ˙'],
    '那個': ['ㄋㄚˋ', 'ㄍㄜ˙'],
    '哪一個': ['ㄋㄚˇ', 'ㄧˊ', 'ㄍㄜ˙'],
    '另一個': ['ㄌㄧㄥˋ', 'ㄧˊ', 'ㄍㄜ˙'],
    '什麼': ['ㄕㄣˊ', 'ㄇㄜ˙'],
    '怎麼': ['ㄗㄣˇ', 'ㄇㄜ˙'],
    '那麼': ['ㄋㄚˋ', 'ㄇㄜ˙'],
    '平均': ['ㄆㄧㄥˊ', 'ㄐㄩㄣ'],
    '得到': ['ㄉㄜˊ', 'ㄉㄠˋ'],
    '得分': ['ㄉㄜˊ', 'ㄈㄣ'],
    '便宜': ['ㄆㄧㄢˊ', 'ㄧˊ'],
    '比例尺': ['ㄅㄧˇ', 'ㄌㄧˋ', 'ㄔˇ'],
    '比例': ['ㄅㄧˇ', 'ㄌㄧˋ'],
    '比率': ['ㄅㄧˇ', 'ㄌㄩˋ'],
    '比值': ['ㄅㄧˇ', 'ㄓˊ'],
    '比較量': ['ㄅㄧˇ', 'ㄐㄧㄠˋ', 'ㄌㄧㄤˋ'],
    '基準量': ['ㄐㄧ', 'ㄓㄨㄣˇ', 'ㄌㄧㄤˋ'],
    '比較': ['ㄅㄧˇ', 'ㄐㄧㄠˋ'],
    '正方形': ['ㄓㄥˋ', 'ㄈㄤ', 'ㄒㄧㄥˊ'],
    '正方體': ['ㄓㄥˋ', 'ㄈㄤ', 'ㄊㄧˇ'],
    '正三角形': ['ㄓㄥˋ', 'ㄙㄢ', 'ㄐㄧㄠˇ', 'ㄒㄧㄥˊ'],
    '正確': ['ㄓㄥˋ', 'ㄑㄩㄝˋ'],
    '相向': ['ㄒㄧㄤ', 'ㄒㄧㄤˋ'],
    '相同': ['ㄒㄧㄤ', 'ㄊㄨㄥˊ'],
    '相遇': ['ㄒㄧㄤ', 'ㄩˋ'],
    '相差': ['ㄒㄧㄤ', 'ㄔㄚ'],
    '相加': ['ㄒㄧㄤ', 'ㄐㄧㄚ'],
    '相減': ['ㄒㄧㄤ', 'ㄐㄧㄢˇ'],
    '差不變': ['ㄔㄚ', 'ㄅㄨˊ', 'ㄅㄧㄢˋ'],
    '行駛': ['ㄒㄧㄥˊ', 'ㄕˇ'],
    '平行': ['ㄆㄧㄥˊ', 'ㄒㄧㄥˊ'],
    '倒滿': ['ㄉㄠˋ', 'ㄇㄢˇ'],
    '倒數': ['ㄉㄠˋ', 'ㄕㄨˋ'],
    '對折': ['ㄉㄨㄟˋ', 'ㄓㄜˊ'],
    '打折': ['ㄉㄚˇ', 'ㄓㄜˊ'],
    '折線圖': ['ㄓㄜˊ', 'ㄒㄧㄢˋ', 'ㄊㄨˊ'],
    '彈珠': ['ㄉㄢˋ', 'ㄓㄨ'],
    '哪一種': ['ㄋㄚˇ', 'ㄧˋ', 'ㄓㄨㄥˇ'],
    '幾種': ['ㄐㄧˇ', 'ㄓㄨㄥˇ'],
    '種樹': ['ㄓㄨㄥˋ', 'ㄕㄨˋ'],
    '成為': ['ㄔㄥˊ', 'ㄨㄟˊ'],
    '因為': ['ㄧㄣ', 'ㄨㄟˋ'],
    '化為': ['ㄏㄨㄚˋ', 'ㄨㄟˊ'],
    '幾隻': ['ㄐㄧˇ', 'ㄓ'],
    '中午': ['ㄓㄨㄥ', 'ㄨˇ'],
    '中間': ['ㄓㄨㄥ', 'ㄐㄧㄢ'],
    '其中': ['ㄑㄧˊ', 'ㄓㄨㄥ'],
    '圓周率': ['ㄩㄢˊ', 'ㄓㄡ', 'ㄌㄩˋ'],
    '速率': ['ㄙㄨˋ', 'ㄌㄩˋ'],
    '時速': ['ㄕˊ', 'ㄙㄨˋ'],
    '秒速': ['ㄇㄧㄠˇ', 'ㄙㄨˋ'],
    '一樣': ['ㄧˊ', 'ㄧㄤˋ'],
    '一定': ['ㄧˊ', 'ㄉㄧㄥˋ'],
    '一起': ['ㄧˋ', 'ㄑㄧˇ'],
    '一次': ['ㄧˊ', 'ㄘˋ'],
    '一步': ['ㄧˊ', 'ㄅㄨˋ'],
    '一級': ['ㄧˋ', 'ㄐㄧˊ'],
    '一關': ['ㄧˋ', 'ㄍㄨㄢ'],
    '一題': ['ㄧˋ', 'ㄊㄧˊ'],
    '沒有': ['ㄇㄟˊ', 'ㄧㄡˇ'],
    '不會': ['ㄅㄨˊ', 'ㄏㄨㄟˋ'],
    '不要': ['ㄅㄨˊ', 'ㄧㄠˋ'],
    '不是': ['ㄅㄨˊ', 'ㄕˋ'],
    '不能': ['ㄅㄨˋ', 'ㄋㄥˊ'],
    '不夠': ['ㄅㄨˊ', 'ㄍㄡˋ'],
    '不變': ['ㄅㄨˊ', 'ㄅㄧㄢˋ'],
    '不重複': ['ㄅㄨˋ', 'ㄔㄨㄥˊ', 'ㄈㄨˋ'],
    '蘋果': ['ㄆㄧㄥˊ', 'ㄍㄨㄛˇ'],
    '葡萄': ['ㄆㄨˊ', 'ㄊㄠˊ'],
    '香蕉': ['ㄒㄧㄤ', 'ㄐㄧㄠ'],
    '西瓜': ['ㄒㄧ', 'ㄍㄨㄚ'],
    '橘子': ['ㄐㄩˊ', 'ㄗ˙'],
    '盒子': ['ㄏㄜˊ', 'ㄗ˙'],
    '盤子': ['ㄆㄢˊ', 'ㄗ˙'],
    '籠子': ['ㄌㄨㄥˊ', 'ㄗ˙'],
    '兔子': ['ㄊㄨˋ', 'ㄗ˙'],
    '格子': ['ㄍㄜˊ', 'ㄗ˙'],
    '衣服': ['ㄧ', 'ㄈㄨˊ'],
    '爸爸': ['ㄅㄚˋ', 'ㄅㄚ˙'],
    '媽媽': ['ㄇㄚ', 'ㄇㄚ˙'],
    '哥哥': ['ㄍㄜ', 'ㄍㄜ˙'],
    '妹妹': ['ㄇㄟˋ', 'ㄇㄟ˙']
  },

  CHAR_DICT: {
    '一':'ㄧ','二':'ㄦˋ','三':'ㄙㄢ','四':'ㄙˋ','五':'ㄨˇ','六':'ㄌㄧㄡˋ','七':'ㄑㄧ','八':'ㄅㄚ','九':'ㄐㄧㄡˇ','十':'ㄕˊ',
    '百':'ㄅㄞˇ','千':'ㄑㄧㄢ','萬':'ㄨㄢˋ','億':'ㄧˋ','零':'ㄌㄧㄥˊ','兩':'ㄌㄧㄤˇ','半':'ㄅㄢˋ','幾':'ㄐㄧˇ','多':'ㄉㄨㄛ','少':'ㄕㄠˇ',
    '數':'ㄕㄨˋ','學':'ㄒㄩㄝˊ','冒':'ㄇㄠˋ','險':'ㄒㄧㄢˇ','島':'ㄉㄠˇ','台':'ㄊㄞˊ','灣':'ㄨㄢ','國':'ㄍㄨㄛˊ','小':'ㄒㄧㄠˇ','闖':'ㄔㄨㄤˇ',
    '關':'ㄍㄨㄢ','地':'ㄉㄧˋ','圖':'ㄊㄨˊ','新':'ㄒㄧㄣ','北':'ㄅㄟˇ','市':'ㄕˋ','板':'ㄅㄢˇ','橋':'ㄑㄧㄠˊ','區':'ㄑㄩ','莒':'ㄐㄩˇ',
    '光':'ㄍㄨㄤ','年':'ㄋㄧㄢˊ','度':'ㄉㄨˋ','級':'ㄐㄧˊ','上':'ㄕㄤˋ','下':'ㄒㄧㄚˋ','期':'ㄑㄧˊ','課':'ㄎㄜˋ','本':'ㄅㄣˇ','順':'ㄕㄨㄣˋ',
    '序':'ㄒㄩˋ','翰':'ㄏㄢˋ','林':'ㄌㄧㄣˊ','康':'ㄎㄤ','軒':'ㄒㄩㄢ','版':'ㄅㄢˇ','總':'ㄗㄨㄥˇ','步':'ㄅㄨˋ','再':'ㄗㄞˋ','升':'ㄕㄥ',
    '積':'ㄐㄧ','分':'ㄈㄣ','音':'ㄧㄣ','效':'ㄒㄧㄠˋ','開':'ㄎㄞ','安':'ㄢ','裝':'ㄓㄨㄤ','到':'ㄉㄠˋ','桌':'ㄓㄨㄛ','面':'ㄇㄧㄢˋ',
    '手':'ㄕㄡˇ','機':'ㄐㄧ','存':'ㄘㄨㄣˊ','檔':'ㄉㄤˇ','管':'ㄍㄨㄢˇ','理':'ㄌㄧˇ','歡':'ㄏㄨㄢ','迎':'ㄧㄥˊ','來':'ㄌㄞˊ','選':'ㄒㄩㄢˇ',
    '擇':'ㄗㄜˊ','你':'ㄋㄧˇ','的':'ㄉㄜ˙','與':'ㄩˇ','始':'ㄕˇ','每':'ㄇㄟˇ','過':'ㄍㄨㄛˋ','前':'ㄑㄧㄢˊ','進':'ㄐㄧㄣˋ','滿':'ㄇㄢˇ',
    '就':'ㄐㄧㄡˋ','能':'ㄋㄥˊ','等':'ㄉㄥˇ','啟':'ㄑㄧˇ','程':'ㄔㄥˊ','字':'ㄗˋ','森':'ㄙㄣ','探':'ㄊㄢˋ','索':'ㄙㄨㄛˇ','乘':'ㄔㄥˊ',
    '法':'ㄈㄚˇ','陽':'ㄧㄤˊ','航':'ㄏㄤˊ','向':'ㄒㄧㄤˋ','珊':'ㄕㄢ','瑚':'ㄏㄨˊ','礁':'ㄐㄧㄠ','攀':'ㄆㄢ','登':'ㄉㄥ','何':'ㄏㄜˊ',
    '雲':'ㄩㄣˊ','端':'ㄉㄨㄢ','山':'ㄕㄢ','解':'ㄐㄧㄝˇ','謎':'ㄇㄧˊ','因':'ㄧㄣ','倍':'ㄅㄟˋ','遺':'ㄧˊ','跡':'ㄐㄧ','稱':'ㄔㄥ',
    '霸':'ㄅㄚˋ','速':'ㄙㄨˋ','率':'ㄌㄩˋ','星':'ㄒㄧㄥ','空':'ㄎㄨㄥ','塔':'ㄊㄚˇ','已':'ㄧˇ','全':'ㄑㄩㄢˊ','破':'ㄆㄛˋ','返':'ㄈㄢˇ',
    '回':'ㄏㄨㄟˊ','首':'ㄕㄡˇ','頁':'ㄧㄝˋ','請':'ㄑㄧㄥˇ','皆':'ㄐㄧㄝ','放':'ㄈㄤˋ','可':'ㄎㄜˇ','自':'ㄗˋ','由':'ㄧㄡˊ','從':'ㄘㄨㄥˊ',
    '共':'ㄍㄨㄥˋ','第':'ㄉㄧˋ','單':'ㄉㄢ','元':'ㄩㄢˊ','主':'ㄓㄨˇ','線':'ㄒㄧㄢˋ','綜':'ㄗㄨㄥ','合':'ㄏㄜˊ','挑':'ㄊㄧㄠˇ','戰':'ㄓㄢˋ',
    '完':'ㄨㄢˊ','成':'ㄔㄥˊ','入':'ㄖㄨˋ','切':'ㄑㄧㄝ','換':'ㄏㄨㄢˋ','點':'ㄉㄧㄢˇ','最':'ㄗㄨㄟˋ','高':'ㄍㄠ','含':'ㄏㄢˊ','次':'ㄘˋ',
    '錯':'ㄘㄨㄛˋ','題':'ㄊㄧˊ','必':'ㄅㄧˋ','考':'ㄎㄠˇ','重':'ㄔㄨㄥˊ','復':'ㄈㄨˋ','仇':'ㄔㄡˊ','尚':'ㄕㄤˋ','未':'ㄨㄟˋ','鎖':'ㄙㄨㄛˇ',
    '先':'ㄒㄧㄢ','通':'ㄊㄨㄥ','才':'ㄘㄞˊ','喔':'ㄛ','答':'ㄉㄚˊ','對':'ㄉㄨㄟˋ','愛':'ㄞˋ','心':'ㄒㄧㄣ','會':'ㄏㄨㄟˋ','練':'ㄌㄧㄢˋ',
    '習':'ㄒㄧˊ','查':'ㄔㄚˊ','看':'ㄎㄢˋ','績':'ㄐㄧ','了':'ㄌㄜ˙','用':'ㄩㄥˋ','正':'ㄓㄥˋ','確':'ㄑㄩㄝˋ','案':'ㄢˋ','析':'ㄒㄧ',
    '太':'ㄊㄞˋ','棒':'ㄅㄤˋ','還':'ㄏㄞˊ','剩':'ㄕㄥˋ','後':'ㄏㄡˋ','顆':'ㄎㄜ','加':'ㄐㄧㄚ','油':'ㄧㄡˊ','恭':'ㄍㄨㄥ','喜':'ㄒㄧˇ',
    '晉':'ㄐㄧㄣˋ','累':'ㄌㄟˇ','計':'ㄐㄧˋ','厲':'ㄌㄧˋ','害':'ㄏㄞˋ','繼':'ㄐㄧˋ','續':'ㄒㄩˋ','吧':'ㄅㄚ˙','以':'ㄧˇ','餘':'ㄩˊ',
    '獲':'ㄏㄨㄛˋ','得':'ㄉㄜˊ','往':'ㄨㄤˇ','神':'ㄕㄣˊ','啦':'ㄌㄚ˙','部':'ㄅㄨˋ','同':'ㄊㄨㄥˊ','時':'ㄕˊ','為':'ㄨㄟˊ','大':'ㄉㄚˋ',
    '師':'ㄕ','凱':'ㄎㄞˇ','旋':'ㄒㄩㄢˊ','畫':'ㄏㄨㄚˋ','失':'ㄕ','敗':'ㄅㄞˋ','別':'ㄅㄧㄝˊ','氣':'ㄑㄧˋ','餒':'ㄋㄟˇ','系':'ㄒㄧˋ',
    '統':'ㄊㄨㄥˇ','記':'ㄐㄧˋ','錄':'ㄌㄨˋ','導':'ㄉㄠˇ','致':'ㄓˋ','道':'ㄉㄠˋ','定':'ㄉㄧㄥˋ','出':'ㄔㄨ','現':'ㄒㄧㄢˋ','其':'ㄑㄧˊ',
    '則':'ㄗㄜˊ','隨':'ㄙㄨㄟˊ','更':'ㄍㄥ','立':'ㄌㄧˋ','即':'ㄐㄧˊ','或':'ㄏㄨㄛˋ','電':'ㄉㄧㄢˋ','腦':'ㄋㄠˇ','擊':'ㄐㄧˊ','網':'ㄨㄤˇ',
    '址':'ㄓˇ','列':'ㄌㄧㄝˋ','右':'ㄧㄡˋ','側':'ㄘㄜˋ','示':'ㄕˋ','角':'ㄐㄧㄠˇ','儲':'ㄔㄨˇ','並':'ㄅㄧㄥˋ','享':'ㄒㄧㄤˇ','應':'ㄧㄥˋ',
    '像':'ㄒㄧㄤˋ','樣':'ㄧㄤˋ','底':'ㄉㄧˇ','滑':'ㄏㄨㄚˊ','增':'ㄗㄥ','我':'ㄨㄛˇ','知':'ㄓ','瀏':'ㄌㄧㄡˊ','覽':'ㄌㄢˇ','器':'ㄑㄧˋ',
    '動':'ㄉㄨㄥˋ','也':'ㄧㄝˇ','製':'ㄓˋ','方':'ㄈㄤ','備':'ㄅㄟˋ','份':'ㄈㄣˋ','碼':'ㄇㄚˇ','貼':'ㄊㄧㄝ','他':'ㄊㄚ','置':'ㄓˋ',
    '遊':'ㄧㄡˊ','玩':'ㄨㄢˊ','匯':'ㄏㄨㄟˋ','原':'ㄩㄢˊ','清':'ㄑㄧㄥ','除':'ㄔㄨˊ','所':'ㄙㄨㄛˇ','有':'ㄧㄡˇ','頭':'ㄊㄡˊ','操':'ㄘㄠ',
    '作':'ㄗㄨㄛˋ','無':'ㄨˊ','認':'ㄖㄣˋ','取':'ㄑㄩˇ','消':'ㄒㄧㄠ','剪':'ㄐㄧㄢˇ','簿':'ㄅㄨˋ','功':'ㄍㄨㄥ','格':'ㄍㄜˊ','式':'ㄕˋ',
    '不':'ㄅㄨˋ','長':'ㄔㄤˊ','短':'ㄉㄨㄢˇ','矮':'ㄞˇ','厚':'ㄏㄡˋ','薄':'ㄅㄠˊ','個':'ㄍㄜ˙','形':'ㄒㄧㄥˊ','狀':'ㄓㄨㄤˋ','堆':'ㄉㄨㄟ',
    '疊':'ㄉㄧㄝˊ','類':'ㄌㄟˋ','算':'ㄙㄨㄢˋ','生':'ㄕㄥ','活':'ㄏㄨㄛˊ','減':'ㄐㄧㄢˇ','係':'ㄒㄧˋ','填':'ㄊㄧㄢˊ','連':'ㄌㄧㄢˊ','比':'ㄅㄧˇ',
    '間':'ㄐㄧㄢ','鐘':'ㄓㄨㄥ','位':'ㄨㄟˋ','退':'ㄊㄨㄟˋ','規':'ㄍㄨㄟ','律':'ㄌㄩˋ','體':'ㄊㄧˇ','錢':'ㄑㄧㄢˊ','幣':'ㄅㄧˋ','找':'ㄓㄠˇ',
    '月':'ㄩㄝˋ','曆':'ㄌㄧˋ','今':'ㄐㄧㄣ','天':'ㄊㄧㄢ','昨':'ㄗㄨㄛˊ','明':'ㄇㄧㄥˊ','整':'ㄓㄥˇ','簡':'ㄐㄧㄢˇ','表':'ㄅㄧㄠˇ','值':'ㄓˊ',
    '直':'ㄓˊ','量':'ㄌㄧㄤˋ','公':'ㄍㄨㄥ','驗':'ㄧㄢˋ','容':'ㄖㄨㄥˊ','平':'ㄆㄧㄥˊ','邊':'ㄅㄧㄢ','頂':'ㄉㄧㄥˇ','界':'ㄐㄧㄝˋ','日':'ㄖˋ',
    '尺':'ㄔˇ','毫':'ㄏㄠˊ','米':'ㄇㄧˇ','銳':'ㄖㄨㄟˋ','鈍':'ㄉㄨㄣˋ','周':'ㄓㄡ','奇':'ㄐㄧ','偶':'ㄡˇ','判':'ㄆㄢˋ','斷':'ㄉㄨㄢˋ',
    '母':'ㄇㄨˇ','尋':'ㄒㄩㄣˊ','斤':'ㄐㄧㄣ','克':'ㄎㄜˋ','圓':'ㄩㄢˊ','徑':'ㄐㄧㄥˋ','秒':'ㄇㄧㄠˇ','報':'ㄅㄠˋ','讀':'ㄉㄨˊ','寫':'ㄒㄧㄝˇ',
    '轉':'ㄓㄨㄢˇ','里':'ㄌㄧˇ','腰':'ㄧㄠ','真':'ㄓㄣ','假':'ㄐㄧㄚˇ','帶':'ㄉㄞˋ','互':'ㄏㄨˋ','條':'ㄊㄧㄠˊ','折':'ㄓㄜˊ','垂':'ㄔㄨㄟˊ',
    '概':'ㄍㄞˋ','捨':'ㄕㄜˇ','結':'ㄐㄧㄝˊ','配':'ㄆㄟˋ','名':'ㄇㄧㄥˊ','括':'ㄍㄨㄚ','號':'ㄏㄠˋ','約':'ㄩㄝ','擴':'ㄎㄨㄛˋ','內':'ㄋㄟˋ',
    '異':'ㄧˋ','軸':'ㄓㄡˊ','梯':'ㄊㄧ','柱':'ㄓㄨˋ','錐':'ㄓㄨㄟ','球':'ㄑㄧㄡˊ','構':'ㄍㄡˋ','素':'ㄙㄨˋ','噸':'ㄉㄨㄣˋ','頃':'ㄑㄧㄥˇ',
    '打':'ㄉㄚˇ','修':'ㄒㄧㄡ','質':'ㄓˊ','隔':'ㄍㄜˊ','植':'ㄓˊ','樹':'ㄕㄨˋ','扇':'ㄕㄢˋ','縮':'ㄙㄨㄛ','例':'ㄌㄧˋ','混':'ㄏㄨㄣˋ',
    '遇':'ㄩˋ','追':'ㄓㄨㄟ','趕':'ㄍㄢˇ','基':'ㄐㄧ','準':'ㄓㄨㄣˇ','較':'ㄐㄧㄠˋ','怎':'ㄗㄣˇ','齡':'ㄌㄧㄥˊ','差':'ㄔㄚ','雞':'ㄐㄧ',
    '兔':'ㄊㄨˋ','籠':'ㄌㄨㄥˊ','均':'ㄐㄩㄣ','畢':'ㄅㄧˋ','業':'ㄧㄝˋ','紅':'ㄏㄨㄥˊ','藍':'ㄌㄢˊ','緞':'ㄉㄨㄢˋ','排':'ㄆㄞˊ','隊':'ㄉㄨㄟˋ',
    '左':'ㄗㄨㄛˇ','朋':'ㄆㄥˊ','友':'ㄧㄡˇ','滾':'ㄍㄨㄣˇ','去':'ㄑㄩˋ','易':'ㄧˋ','皮':'ㄆㄧˊ','尖':'ㄐㄧㄢ','彎':'ㄨㄢ','牙':'ㄧㄚˊ',
    '膏':'ㄍㄠ','盒':'ㄏㄜˊ','常':'ㄔㄤˊ','是':'ㄕˋ','哪':'ㄋㄚˇ','種':'ㄓㄨㄥˇ','特':'ㄊㄜˋ','徵':'ㄓㄥ','盤':'ㄆㄢˊ','子':'ㄗˇ',
    '裡':'ㄌㄧˇ','蘋':'ㄆㄧㄥˊ','果':'ㄍㄨㄛˇ','媽':'ㄇㄚ','又':'ㄧㄡˋ','隻':'ㄓ','鳥':'ㄋㄧㄠˇ','飛':'ㄈㄟ','走':'ㄗㄡˇ','針':'ㄓㄣ',
    '指':'ㄓˇ','在':'ㄗㄞˋ','中':'ㄓㄨㄥ','湊':'ㄘㄡˋ','拿':'ㄋㄚˊ','買':'ㄇㄞˇ','筆':'ㄅㄧˇ','付':'ㄈㄨˋ','硬':'ㄧㄥˋ','鉛':'ㄑㄧㄢ',
    '橡':'ㄒㄧㄤˋ','擦':'ㄘㄚ','迴':'ㄏㄨㄟˊ','紋':'ㄨㄣˊ','接':'ㄐㄧㄝ','起':'ㄑㄧˇ','借':'ㄐㄧㄝˋ','如':'ㄖㄨˊ','那':'ㄋㄚˋ','班':'ㄅㄢ',
    '香':'ㄒㄧㄤ','蕉':'ㄐㄧㄠ','葡':'ㄆㄨˊ','萄':'ㄊㄠˊ','投':'ㄊㄡˊ','票':'ㄆㄧㄠˋ','人':'ㄖㄣˊ','把':'ㄅㄚˇ','瓶':'ㄆㄧㄥˊ','汁':'ㄓ',
    '倒':'ㄉㄠˋ','杯':'ㄅㄟ','橘':'ㄐㄩˊ','彈':'ㄉㄢˋ','珠':'ㄓㄨ','書':'ㄕㄨ','束':'ㄕㄨˋ','蛋':'ㄉㄢˋ','塔':'ㄊㄚˇ','張':'ㄓㄤ',
    '車':'ㄔㄜ','客':'ㄎㄜˋ','枝':'ㄓ','糖':'ㄊㄤˊ','披':'ㄆㄧ','薩':'ㄙㄚˋ','塊':'ㄎㄨㄞˋ','它':'ㄊㄚ','木':'ㄇㄨˋ','甲':'ㄐㄧㄚˇ',
    '乙':'ㄧˇ','溫':'ㄨㄣ','午':'ㄨˇ','衣':'ㄧ','服':'ㄈㄨˊ','售':'ㄕㄡˋ','價':'ㄐㄧㄚˋ','模':'ㄇㄛˊ','需':'ㄒㄩ','要':'ㄧㄠˋ',
    '發':'ㄈㄚ','汽':'ㄑㄧˋ','行':'ㄒㄧㄥˊ','駛':'ㄕˇ','花':'ㄏㄨㄚ','距':'ㄐㄩˋ','離':'ㄌㄧˊ','妹':'ㄇㄟˋ','哥':'ㄍㄜ','貴':'ㄍㄨㄟˋ',
    '包':'ㄅㄠ','佔':'ㄓㄢˋ','項':'ㄒㄧㄤˋ','目':'ㄇㄨˋ','腳':'ㄐㄧㄠˇ','爸':'ㄅㄚˋ','歲':'ㄙㄨㄟˋ','永':'ㄩㄥˇ','遠':'ㄩㄢˇ','棵':'ㄎㄜ',
    '西':'ㄒㄧ','瓜':'ㄍㄨㄚ','掉':'ㄉㄧㄠˋ','鋪':'ㄆㄨ','卡':'ㄎㄚˇ','片':'ㄆㄧㄢˋ','阿':'ㄚ','拉':'ㄌㄚ','伯':'ㄅㄛˊ','只':'ㄓˇ',
    '雙':'ㄕㄨㄤ','早':'ㄗㄠˇ','利':'ㄌㄧˋ','給':'ㄍㄟˇ','誰':'ㄕㄟˊ','若':'ㄖㄨㄛˋ','這':'ㄓㄜˋ','很':'ㄏㄣˇ','好':'ㄏㄠˇ','想':'ㄒㄧㄤˇ',
    '做':'ㄗㄨㄛˋ','說':'ㄕㄨㄛ','話':'ㄏㄨㄚˋ','都':'ㄉㄡ','被':'ㄅㄟˋ','讓':'ㄖㄤˋ','幫':'ㄅㄤ','助':'ㄓㄨˋ','跟':'ㄍㄣ','和':'ㄏㄜˊ',
    '及':'ㄐㄧˊ','但':'ㄉㄢˋ','卻':'ㄑㄩㄝˋ','於':'ㄩˊ','之':'ㄓ','此':'ㄘˇ','該':'ㄍㄞ','各':'ㄍㄜˋ','且':'ㄑㄧㄝˇ','而':'ㄦˊ',
    '將':'ㄐㄧㄤ','經':'ㄐㄧㄥ','剛':'ㄍㄤ','仍':'ㄖㄥˊ','然':'ㄖㄢˊ','非':'ㄈㄟ','極':'ㄐㄧˊ','低':'ㄉㄧ','寬':'ㄎㄨㄢ','窄':'ㄓㄞˇ',
    '深':'ㄕㄣ','淺':'ㄑㄧㄢˇ','輕':'ㄑㄧㄥ','快':'ㄎㄨㄞˋ','慢':'ㄇㄢˋ','晚':'ㄨㄢˇ','舊':'ㄐㄧㄡˋ','外':'ㄨㄞˋ','旁':'ㄆㄤˊ','東':'ㄉㄨㄥ',
    '南':'ㄋㄢˊ','層':'ㄘㄥˊ','室':'ㄕˋ','座':'ㄗㄨㄛˋ','家':'ㄐㄧㄚ','校':'ㄒㄧㄠˋ','園':'ㄩㄢˊ','老':'ㄌㄠˇ','卷':'ㄐㄩㄢˋ','驟':'ㄗㄡˋ',
    '提':'ㄊㄧˊ','誤':'ㄨˋ','勝':'ㄕㄥˋ','獎':'ㄐㄧㄤˇ','勵':'ㄌㄧˋ','送':'ㄙㄨㄥˋ','寶':'ㄅㄠˇ','箱':'ㄒㄧㄤ','金':'ㄐㄧㄣ','王':'ㄨㄤˊ',
    '冠':'ㄍㄨㄢ','皇':'ㄏㄨㄤˊ','勇':'ㄩㄥˇ','士':'ㄕˋ','者':'ㄓㄜˇ','路':'ㄌㄨˋ','海':'ㄏㄞˇ','洋':'ㄧㄤˊ','草':'ㄘㄠˇ','水':'ㄕㄨㄟˇ',
    '餅':'ㄅㄧㄥˇ','乾':'ㄍㄢ','糕':'ㄍㄠ','刷':'ㄕㄨㄚ','紀':'ㄐㄧˋ','改':'ㄍㄞˇ','留':'ㄌㄧㄡˊ','待':'ㄉㄞˋ','欄':'ㄌㄢˊ','標':'ㄅㄧㄠ',
    '層':'ㄘㄥˊ','退':'ㄊㄨㄟˋ','獨':'ㄉㄨˊ','專':'ㄓㄨㄢ','屬':'ㄕㄨˇ','捲':'ㄐㄩㄢˇ','固':'ㄍㄨˋ','按':'ㄢˋ','鈕':'ㄋㄧㄡˇ','判':'ㄆㄢˋ',
    '罐':'ㄍㄨㄢˋ','統':'ㄊㄨㄥˇ','全':'ㄑㄩㄢˊ','採':'ㄘㄞˇ','預':'ㄩˋ','視':'ㄕˋ','窗':'ㄔㄨㄤ','允':'ㄩㄣˇ','許':'ㄒㄩˇ','框':'ㄎㄨㄤ',
    '免':'ㄇㄧㄢˇ','費':'ㄈㄟˋ','傳':'ㄔㄨㄢˊ','靜':'ㄐㄧㄥˋ','態':'ㄊㄞˋ','捷':'ㄐㄧㄝˊ','徑':'ㄐㄧㄥˋ','建':'ㄐㄧㄢˋ','立':'ㄌㄧˋ','直':'ㄓˊ',
    '須':'ㄒㄩ','透':'ㄊㄡˋ','址':'ㄓˇ','空':'ㄎㄨㄥ','上':'ㄕㄤˋ','線':'ㄒㄧㄢˋ','診':'ㄓㄣˇ','斷':'ㄉㄨㄢˋ','環':'ㄏㄨㄢˊ','境':'ㄐㄧㄥˋ',
    '拆':'ㄔㄞ','專':'ㄓㄨㄢ','載':'ㄗㄞˋ','壓':'ㄧㄚ','縮':'ㄙㄨㄛ','資':'ㄗ','源':'ㄩㄢˊ','夾':'ㄐㄧㄚˊ','腳':'ㄐㄧㄠˇ','離':'ㄌㄧˊ','快':'ㄎㄨㄞˋ','樣':'ㄧㄤˋ'
  },

  _sortedPhrases: null,
  _observer: null,
  _isProcessing: false,

  getSortedPhrases() {
    if (!this._sortedPhrases) {
      this._sortedPhrases = Object.keys(this.PHRASE_DICT).sort((a, b) => b.length - a.length);
    }
    return this._sortedPhrases;
  },

  formatCharNode(han, bpmf) {
    if (!bpmf) return document.createTextNode(han);
    const span = document.createElement('span');
    span.className = 'zy-char';

    const hanSpan = document.createElement('span');
    hanSpan.className = 'zy-han';
    hanSpan.textContent = han;
    span.appendChild(hanSpan);

    const box = document.createElement('span');
    box.className = 'zy-bpmf-box';
    box.setAttribute('aria-hidden', 'true');

    const isLight = bpmf.startsWith('˙') || bpmf.endsWith('˙');
    const toneMatch = bpmf.match(/[ˊˇˋ]/);
    const tone = toneMatch ? toneMatch[0] : '';
    const syms = bpmf.replace(/[˙ˊˇˋ]/g, '').split('');

    const col = document.createElement('span');
    col.className = 'zy-col';
    if (isLight) {
      const dot = document.createElement('span');
      dot.className = 'zy-dot';
      dot.textContent = '˙';
      col.appendChild(dot);
    }
    syms.forEach(s => {
      const sym = document.createElement('span');
      sym.className = 'zy-sym';
      sym.textContent = s;
      col.appendChild(sym);
    });
    box.appendChild(col);

    if (tone) {
      const tSpan = document.createElement('span');
      tSpan.className = 'zy-tone';
      tSpan.textContent = tone;
      box.appendChild(tSpan);
    }

    span.appendChild(box);
    return span;
  },

  annotateTextNode(textNode) {
    const text = textNode.nodeValue;
    if (!text || !/[\u4e00-\u9fff]/.test(text)) return;

    const frag = document.createDocumentFragment();
    const phrases = this.getSortedPhrases();
    let i = 0;

    while (i < text.length) {
      const ch = text[i];
      if (/[\u4e00-\u9fff]/.test(ch)) {
        let matched = false;
        for (const p of phrases) {
          if (text.startsWith(p, i)) {
            const readings = this.PHRASE_DICT[p];
            for (let k = 0; k < p.length; k++) {
              frag.appendChild(this.formatCharNode(p[k], readings[k] || this.CHAR_DICT[p[k]] || ''));
            }
            i += p.length;
            matched = true;
            break;
          }
        }
        if (!matched) {
          frag.appendChild(this.formatCharNode(ch, this.CHAR_DICT[ch] || ''));
          i += 1;
        }
      } else {
        let j = i + 1;
        while (j < text.length && !/[\u4e00-\u9fff]/.test(text[j])) j++;
        frag.appendChild(document.createTextNode(text.slice(i, j)));
        i = j;
      }
    }

    if (textNode.parentNode) {
      textNode.parentNode.replaceChild(frag, textNode);
    }
  },

  processElement(root) {
    if (!root || this._isProcessing) return;
    this._isProcessing = true;
    try {
      const skipTags = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'CODE', 'PRE', 'SVG', 'TITLE']);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          if (!node.nodeValue || !/[\u4e00-\u9fff]/.test(node.nodeValue)) {
            return NodeFilter.FILTER_REJECT;
          }
          let p = node.parentElement;
          while (p) {
            if (skipTags.has(p.tagName) || p.classList.contains('zy-char') || p.classList.contains('zy-skip')) {
              return NodeFilter.FILTER_REJECT;
            }
            p = p.parentElement;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const targets = [];
      let curr;
      while ((curr = walker.nextNode())) targets.push(curr);
      targets.forEach(t => this.annotateTextNode(t));
    } finally {
      if (this._observer) this._observer.takeRecords();
      this._isProcessing = false;
    }
  },

  /**
   * @brief Whether Zhuyin phonetic annotations are currently displayed (off by default).
   */
  enabled: false,

  /**
   * @brief LocalStorage key used to persist the Zhuyin display preference.
   */
  STORAGE_KEY: 'math_adventure_zhuyin_enabled_v1',

  /**
   * @brief Load the persisted Zhuyin display preference, defaulting to disabled.
   * @return True when Zhuyin should be shown; false when hidden.
   */
  loadPreference() {
    try {
      const saved = window.localStorage.getItem(this.STORAGE_KEY);
      this.enabled = saved === 'true' || saved === '1';
    } catch (_) {
      this.enabled = false;
    }
    return this.enabled;
  },

  /**
   * @brief Synchronize all Zhuyin toggle buttons with the current enabled state.
   */
  updateToggleButtons() {
    document.querySelectorAll('.js-btn-zhuyin').forEach((btn) => {
      btn.setAttribute('aria-pressed', this.enabled ? 'true' : 'false');
      btn.title = this.enabled ? '切換注音顯示（目前：開啟）' : '切換注音顯示（目前：關閉）';
      btn.classList.toggle('bg-sky-100', this.enabled);
      btn.classList.toggle('hover:bg-sky-200', this.enabled);
      btn.classList.toggle('border-sky-400', this.enabled);
      btn.classList.toggle('text-sky-900', this.enabled);
      btn.classList.toggle('bg-slate-100', !this.enabled);
      btn.classList.toggle('hover:bg-slate-200', !this.enabled);
      btn.classList.toggle('border-slate-300', !this.enabled);
      btn.classList.toggle('text-slate-600', !this.enabled);
      const stateBadge = btn.querySelector ? btn.querySelector('.js-zhuyin-state') : null;
      if (stateBadge) {
        stateBadge.textContent = this.enabled ? '開' : '關';
        stateBadge.classList.toggle('bg-sky-500', this.enabled);
        stateBadge.classList.toggle('text-white', this.enabled);
        stateBadge.classList.toggle('bg-slate-200', !this.enabled);
        stateBadge.classList.toggle('text-slate-600', !this.enabled);
      }
    });
  },

  /**
   * @brief Apply the current Zhuyin visibility state to the document body and toggle controls.
   */
  applyState() {
    if (document.body) {
      document.body.classList.toggle('zhuyin-off', !this.enabled);
    }
    this.updateToggleButtons();
  },

  /**
   * @brief Set whether Zhuyin annotations are displayed across the page.
   * @param enabled Desired visibility state.
   * @param options Optional settings object; set silent=true to skip toast feedback.
   */
  setEnabled(enabled, options = {}) {
    this.enabled = Boolean(enabled);
    try {
      window.localStorage.setItem(this.STORAGE_KEY, this.enabled ? 'true' : 'false');
    } catch (_) {
      // Ignore storage errors in restricted environments.
    }
    this.applyState();
    if (!options.silent && typeof UI !== 'undefined' && UI.showToast) {
      UI.showToast(this.enabled ? '已開啟注音符號' : '已關閉注音符號');
    }
  },

  /**
   * @brief Toggle Zhuyin annotations on or off for all annotated Chinese characters.
   */
  toggle() {
    this.setEnabled(!this.enabled);
  },

  init() {
    this.loadPreference();
    this.applyState();
    this.processElement(document.body);
    if (this._observer) this._observer.disconnect();
    this._observer = new MutationObserver((mutations) => {
      if (this._isProcessing) return;
      for (const m of mutations) {
        if (m.type === 'childList') {
          m.addedNodes.forEach(n => {
            if (n.nodeType === Node.ELEMENT_NODE && !n.classList.contains('zy-char')) {
              this.processElement(n);
            } else if (n.nodeType === Node.TEXT_NODE && n.parentElement && !n.parentElement.classList.contains('zy-char')) {
              this.processElement(n.parentElement);
            }
          });
        }
      }
    });
    this._observer.observe(document.body, { childList: true, subtree: true });
  }
};

/*************************************************************************
 * 2. Web Audio 合成音效引擎（零外部音檔依賴）
 *************************************************************************/
const AudioEngine = {
  ctx: null,
  muted: false,

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  toggleMute() {
    this.muted = !this.muted;
    document.querySelectorAll('.js-btn-sound').forEach(btn => {
      btn.textContent = this.muted ? '🔇' : '🔊';
    });
    UI.showToast(this.muted ? '已關閉音效' : '已開啟音效');
  },

  playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.14, delay = 0) {
    if (this.muted) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  },

  playClick() { this.playTone(540, 0.07, 'triangle', 0.1); },
  playCorrect() {
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.08);
    this.playTone(783.99, 0.2, 'triangle', 0.18, 0.16);
  },
  playWrong() {
    this.playTone(260, 0.16, 'sawtooth', 0.11, 0);
    this.playTone(195, 0.22, 'sawtooth', 0.11, 0.12);
  },
  playStepJump() {
    this.playTone(440, 0.09, 'sine', 0.12, 0);
    this.playTone(660, 0.12, 'sine', 0.14, 0.07);
  },
  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playTone(n, 0.22, 'triangle', 0.18, idx * 0.1));
  },
  playLevelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => this.playTone(n, 0.25, 'sine', 0.2, idx * 0.09));
  }
};

/*************************************************************************
 * 3. PWA 動態安裝管理器（Chrome 手機 / 電腦桌面安裝）
 *    使用 Canvas 產生標準 192x192 與 512x512 PNG 圖示以符合 Chrome 安裝規範
 *************************************************************************/
const PWAManager = {
  deferredPrompt: null,
  isInstalled: false,
  _listenersBound: false,

  isStandalone() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  },

  bindGlobalListeners() {
    if (this._listenersBound) return;
    this._listenersBound = true;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.setInstallButtonsVisible(true);
    });

    window.addEventListener('appinstalled', () => {
      this.isInstalled = true;
      this.deferredPrompt = null;
      this.setInstallButtonsVisible(false);
      if (typeof UI !== 'undefined' && UI.showToast) {
        UI.showToast('🎉 已成功安裝到桌面／手機主畫面！');
      }
    });
  },

  // 使用離屏 Canvas 動態產生符合 Chrome PWA 規範的 PNG 圖示
  createPngIcon(size) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      // 圓角背景漸層
      const r = size * 0.22;
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(1, '#10b981');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(size - r, 0);
      ctx.quadraticCurveTo(size, 0, size, r);
      ctx.lineTo(size, size - r);
      ctx.quadraticCurveTo(size, size, size - r, size);
      ctx.lineTo(r, size);
      ctx.quadraticCurveTo(0, size, 0, size - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.fill();

      // 繪製島嶼 Emoji
      ctx.font = `${Math.round(size * 0.56)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🏝️', size / 2, size * 0.53);

      return canvas.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  },

  setInstallButtonsVisible(visible) {
    document.querySelectorAll('.js-btn-pwa-install').forEach((btn) => {
      btn.classList.toggle('hidden', !visible);
      btn.classList.toggle('flex', visible);
    });
  },

  init() {
    const icon192 = this.createPngIcon(192);
    const icon512 = this.createPngIcon(512);
    const fallbackSvg = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#0ea5e9"/><text x="50%" y="56%" font-size="270" text-anchor="middle" dominant-baseline="middle">🏝️</text></svg>`
    );

    const favicon = document.getElementById('dynamic-favicon');
    const appleIcon = document.getElementById('dynamic-apple-icon');
    if (favicon && !favicon.getAttribute('href')) favicon.href = icon192 || fallbackSvg;
    if (appleIcon && !appleIcon.getAttribute('href')) appleIcon.href = icon192 || fallbackSvg;

    try {
      const manifestLink = document.getElementById('dynamic-manifest');
      const existingManifest = manifestLink ? manifestLink.getAttribute('href') : '';
      if (manifestLink && !existingManifest) {
        const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
        const startUrl = isHttp ? location.href : './';
        const manifest = {
          id: isHttp ? location.pathname || '/' : 'math-adventure-island',
          name: '數學真好玩：台灣國小數學闖關地圖',
          short_name: '數學真好玩',
          description: '台灣國小 115 學年度數學闖關地圖',
          start_url: startUrl,
          display: 'standalone',
          orientation: 'portrait-primary',
          background_color: '#e0f2fe',
          theme_color: '#0ea5e9',
          icons: icon192 && icon512 ? [
            { src: icon192, sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: icon512, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
          ] : [
            { src: fallbackSvg, sizes: '512x512', type: 'image/svg+xml', purpose: 'any' }
          ]
        };
        const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
        manifestLink.href = URL.createObjectURL(blob);
      } else if (
        existingManifest === 'manifest.json' &&
        'serviceWorker' in navigator &&
        (location.protocol === 'https:' ||
          location.hostname === 'localhost' ||
          location.hostname === '127.0.0.1')
      ) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    } catch (e) {}

    this.bindGlobalListeners();
    this.isInstalled = this.isStandalone();

    // 只要尚未以獨立 App 模式開啟，就顯示安裝按鈕（支援一鍵安裝或手動安裝引導）
    this.setInstallButtonsVisible(!this.isInstalled);
  },

  async handleInstallClick() {
    AudioEngine.playClick();
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      const choice = await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      if (choice && choice.outcome === 'accepted') {
        this.setInstallButtonsVisible(false);
      }
      return;
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const guideHtml = isIOS
      ? `
        <ol class="list-decimal pl-5 space-y-2 text-sm text-slate-700 font-bold">
          <li>點擊 Safari 瀏覽器底部的「<strong>分享</strong>」按鈕（方框加向上箭頭）。</li>
          <li>往下滑動並點擊「<strong>加入主畫面</strong>」。</li>
          <li>點擊右上角「<strong>新增</strong>」，即可在主畫面直接開啟！</li>
        </ol>
      `
      : `
        <ol class="list-decimal pl-5 space-y-2 text-sm text-slate-700 font-bold">
          <li><strong>電腦版 Chrome / Edge</strong>：點擊網址列右側的「<strong>安裝 ⊕</strong>」圖示，或按右上角「<strong>⋮ → 投放、儲存及分享 → 安裝網頁應用程式</strong>」。</li>
          <li><strong>手機版 Chrome</strong>：點擊右上角「<strong>⋮</strong>」選單，選擇「<strong>安裝應用程式</strong>」或「<strong>加到主畫面</strong>」。</li>
        </ol>
      `;

    UI.openModal(`
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-black text-emerald-900">📲 安裝到桌面／手機主畫面</h3>
          <button onclick="UI.closeModal()" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 font-black text-slate-600">✕</button>
        </div>
        <p class="text-xs sm:text-sm text-slate-600 font-medium">
          安裝後可以像真正的 App 一樣全螢幕暢玩，並保留本機存檔進度：
        </p>
        <div class="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4">
          ${guideHtml}
        </div>
        <button onclick="UI.closeModal()" class="btn-game w-full py-3 rounded-2xl btn-3d-green text-white font-black text-sm sm:text-base">
          我知道了！
        </button>
      </div>
    `);
  }
};
PWAManager.bindGlobalListeners();

/*************************************************************************
 * 4. 台灣國小 115 學年度 1～6 年級數學課程資料
 *    涵蓋一～六年級上、下學期核心數學單元
 *    每單元切分為 2 關（每關 10 題），每學期 30 關主線 + 每 5 關 1 綜合挑戰 = 36 關（每學年 72 關）
 *************************************************************************/
const GRADE_META = [
  { grade: 1, name: '一年級', subtitle: '啟程數字森林', icon: '🌱', color: 'from-emerald-400 to-teal-500', border: 'border-emerald-300', badgeBg: 'bg-emerald-100 text-emerald-800' },
  { grade: 2, name: '二年級', subtitle: '探索乘法陽光海', icon: '🌻', color: 'from-amber-400 to-orange-500', border: 'border-amber-300', badgeBg: 'bg-amber-100 text-amber-800' },
  { grade: 3, name: '三年級', subtitle: '航向分數珊瑚礁', icon: '🐬', color: 'from-sky-400 to-blue-500', border: 'border-sky-300', badgeBg: 'bg-sky-100 text-sky-800' },
  { grade: 4, name: '四年級', subtitle: '攀登幾何雲端山', icon: '🦅', color: 'from-indigo-400 to-violet-500', border: 'border-indigo-300', badgeBg: 'bg-indigo-100 text-indigo-800' },
  { grade: 5, name: '五年級', subtitle: '解謎因倍數遺跡', icon: '🧭', color: 'from-purple-400 to-fuchsia-500', border: 'border-purple-300', badgeBg: 'bg-purple-100 text-purple-800' },
  { grade: 6, name: '六年級', subtitle: '稱霸速率星空塔', icon: '🚀', color: 'from-rose-400 to-pink-500', border: 'border-rose-300', badgeBg: 'bg-rose-100 text-rose-800' }
];

const RAW_LESSONS = {
  1: {
    1: [
      { title: '10 以內的數：認識 1～10 與 0', topic: 'g1_count10' },
      { title: '比長短、比高矮與比厚薄', topic: 'g1_compare_len' },
      { title: '排順序、比多少（第幾個）', topic: 'g1_order10' },
      { title: '分與合（5 以內分一分、合一合）', topic: 'g1_split5' },
      { title: '分與合（10 的分與合）', topic: 'g1_split10' },
      { title: '方盒、圓罐、球（堆疊與分類）', topic: 'g1_shapes' },
      { title: '30 以內的數（數到 20）', topic: 'g1_num20' },
      { title: '30 以內的數（數到 30 與順序）', topic: 'g1_num30' },
      { title: '10 以內的加法（合起來與 0 的加法）', topic: 'g1_add10' },
      { title: '10 以內的加法（生活應用）', topic: 'g1_add10_word' },
      { title: '10 以內的減法（剩下多少）', topic: 'g1_sub10' },
      { title: '10 以內的減法（多多少、少多少）', topic: 'g1_sub10_word' },
      { title: '幾點鐘：認識整點時刻', topic: 'g1_clock_hr' },
      { title: '幾點鐘：認識幾點半', topic: 'g1_clock_half' },
      { title: '一上 30 以內數、加減與時間總複習', topic: 'g1_sem1_mix' }
    ],
    2: [
      { title: '50 以內的數（數到 50 與跳數）', topic: 'g1_num50' },
      { title: '18 以內的加法（進位基本加法）', topic: 'g1_add20' },
      { title: '圖形與分類（形狀拼排）', topic: 'g1_shapes2' },
      { title: '圖形與分類（分類統計活動）', topic: 'g1_stats' },
      { title: '18 以內的減法（退位基本減法）', topic: 'g1_sub20' },
      { title: '18 以內的加減法規律', topic: 'g1_addsub20_mix' },
      { title: '有多長（長度的比較與加減）', topic: 'g1_len_calc' },
      { title: '100 以內的數（個位與十位）', topic: 'g1_num100' },
      { title: '100 以內的大小比較', topic: 'g1_cmp100' },
      { title: '認識錢幣（1、5、10、50、100 元）', topic: 'g1_money1' },
      { title: '認識錢幣（有多少元與付錢找錢）', topic: 'g1_money2' },
      { title: '二位數的加法（不進位與進位）', topic: 'g1_add2d_yes' },
      { title: '二位數的減法（不退位）', topic: 'g1_sub2d_no' },
      { title: '二位數的減法（退位練習）', topic: 'g1_sub2d_yes' },
      { title: '幾月幾日星期幾（日曆與月曆）', topic: 'g1_calendar' }
    ]
  },
  2: {
    1: [
      { title: '200 以內的數與位值', topic: 'g2_num200' },
      { title: '二位數的直式加法', topic: 'g2_add2d' },
      { title: '二位數的直式減法', topic: 'g2_sub2d' },
      { title: '量長度：認識公分', topic: 'g2_cm' },
      { title: '加減關係與驗算', topic: 'g2_addsub_rel' },
      { title: '面積大小的比較', topic: 'g2_area_cmp' },
      { title: '兩步驟的連加與連減', topic: 'g2_twostep_addsub' },
      { title: '兩步驟的加減混合', topic: 'g2_twostep_mix' },
      { title: '2 和 5 的乘法', topic: 'g2_mul_25' },
      { title: '4 和 8 的乘法', topic: 'g2_mul_48' },
      { title: '幾時幾分與經過時間', topic: 'g2_time_hm' },
      { title: '3 和 6 的乘法', topic: 'g2_mul_36' },
      { title: '9 和 7 的乘法', topic: 'g2_mul_79' },
      { title: '九九乘法綜合應用', topic: 'g2_mul_all' },
      { title: '容量與重量的比較', topic: 'g2_cap_weight' }
    ],
    2: [
      { title: '1000 以內的數與錢幣', topic: 'g2_num1000' },
      { title: '三位數的加法', topic: 'g2_add3d' },
      { title: '三位數的減法', topic: 'g2_sub3d' },
      { title: '平面圖形（邊、角、頂點）', topic: 'g2_plane' },
      { title: '認識周界與正方形長方形', topic: 'g2_perim_intro' },
      { title: '年、月、日與天數換算', topic: 'g2_ymd' },
      { title: '10、1、0 的乘法與關係', topic: 'g2_mul_1010' },
      { title: '兩步驟應用：先乘再加', topic: 'g2_mul_add' },
      { title: '兩步驟應用：先乘再減', topic: 'g2_mul_sub' },
      { title: '公尺和公分的換算', topic: 'g2_m_cm' },
      { title: '公尺和公分的長度計算', topic: 'g2_m_cm_calc' },
      { title: '分類與正方體長方體', topic: 'g2_solid' },
      { title: '分分看（分裝與平分）', topic: 'g2_div_intro' },
      { title: '認識分數（幾分之一）', topic: 'g2_frac_unit' },
      { title: '單位分數的大小比較', topic: 'g2_frac_cmp' }
    ]
  },
  3: {
    1: [
      { title: '10000 以內的數與位值', topic: 'g3_num10000' },
      { title: '四位數的加法', topic: 'g3_add4d' },
      { title: '四位數的減法', topic: 'g3_sub4d' },
      { title: '認識毫米（mm）與公分換算', topic: 'g3_mm' },
      { title: '二位數乘以一位數', topic: 'g3_mul_2x1' },
      { title: '三位數乘以一位數', topic: 'g3_mul_3x1' },
      { title: '認識直角、銳角與鈍角', topic: 'g3_angles' },
      { title: '認識面積與平方公分', topic: 'g3_area_sqcm' },
      { title: '除法的意義（整除）', topic: 'g3_div_exact' },
      { title: '有餘數的除法', topic: 'g3_div_rem' },
      { title: '奇數與偶數的判斷', topic: 'g3_odd_even' },
      { title: '認識公升和毫升', topic: 'g3_l_ml' },
      { title: '容量的加減計算', topic: 'g3_cap_calc' },
      { title: '認識分數（幾分之幾）', topic: 'g3_frac_read' },
      { title: '同分母分數的大小比較', topic: 'g3_frac_cmp' }
    ],
    2: [
      { title: '同分母分數的加法', topic: 'g3_frac_add' },
      { title: '同分母分數的減法', topic: 'g3_frac_sub' },
      { title: '二位數除以一位數', topic: 'g3_div_2by1' },
      { title: '三位數除以一位數', topic: 'g3_div_3by1' },
      { title: '尋找圖形與數字規律', topic: 'g3_pattern' },
      { title: '認識公斤和公克', topic: 'g3_kg_g' },
      { title: '重量的加減計算', topic: 'g3_weight_calc' },
      { title: '認識一位小數與十分位', topic: 'g3_dec1_intro' },
      { title: '一位小數的加減計算', topic: 'g3_dec1_addsub' },
      { title: '認識圓（圓心、半徑、直徑）', topic: 'g3_circle' },
      { title: '乘與除的互逆關係', topic: 'g3_muldiv_rel' },
      { title: '乘除未知數問題', topic: 'g3_unknown_md' },
      { title: '24 時制與時、分、秒換算', topic: 'g3_time_hms' },
      { title: '時與分的加減計算', topic: 'g3_time_calc' },
      { title: '報讀一維與二維統計表', topic: 'g3_table' }
    ]
  },
  4: {
    1: [
      { title: '一億以內的數與大小比較', topic: 'g4_big_num' },
      { title: '大數的加減計算', topic: 'g4_big_addsub' },
      { title: '整數的乘法（乘以二位數）', topic: 'g4_mul_x2' },
      { title: '角度與旋轉角計算', topic: 'g4_angle_calc' },
      { title: '四位數除以一位數', topic: 'g4_div_4by1' },
      { title: '二、三位數除以二位數', topic: 'g4_div_by2' },
      { title: '認識公里與公尺換算', topic: 'g4_km_m' },
      { title: '三角形分類（邊與角）', topic: 'g4_triangle' },
      { title: '認識二位小數與大小比較', topic: 'g4_dec2_intro' },
      { title: '二位小數的加減計算', topic: 'g4_dec2_addsub' },
      { title: '整數四則：先乘除後加減', topic: 'g4_order_ops' },
      { title: '有括號的四則併式計算', topic: 'g4_order_paren' },
      { title: '真分數、假分數與帶分數互換', topic: 'g4_frac_conv' },
      { title: '同分母帶分數加減與整數倍', topic: 'g4_frac_ops' },
      { title: '報讀長條圖與折線圖', topic: 'g4_charts' }
    ],
    2: [
      { title: '多位數乘以三位數', topic: 'g4_mul_big' },
      { title: '多位數除以三位數', topic: 'g4_div_big' },
      { title: '垂直、平行與四邊形性質', topic: 'g4_quad' },
      { title: '概數：無條件進入與捨去', topic: 'g4_round_ud' },
      { title: '概數：四捨五入法', topic: 'g4_round_45' },
      { title: '數量規律與奇偶規律', topic: 'g4_pattern4' },
      { title: '一位與二位小數乘以整數', topic: 'g4_dec_mul_int' },
      { title: '長方形與正方形的周長', topic: 'g4_perim_rect' },
      { title: '長方形與正方形的面積', topic: 'g4_area_rect' },
      { title: '等值分數與簡單異分母比較', topic: 'g4_eq_frac' },
      { title: '分數與小數的互換', topic: 'g4_frac_dec' },
      { title: '加減乘除的簡化計算', topic: 'g4_simplify' },
      { title: '時間單位換算與加減', topic: 'g4_time_calc4' },
      { title: '兩時刻間的時間量', topic: 'g4_time_diff4' },
      { title: '認識體積與立方公分', topic: 'g4_vol_intro' }
    ]
  },
  5: {
    1: [
      { title: '多位小數的認識與加減', topic: 'g5_dec_addsub' },
      { title: '整除、因數與最大公因數', topic: 'g5_gcd' },
      { title: '倍數判別（2、3、5、10）', topic: 'g5_mult_rule' },
      { title: '公倍數與最小公倍數', topic: 'g5_lcm' },
      { title: '擴分、約分與通分', topic: 'g5_frac_reduce' },
      { title: '三角形邊長關係與內角和', topic: 'g5_tri_angle' },
      { title: '多邊形內角和與扇形圓心角', topic: 'g5_poly_sector' },
      { title: '異分母分數的加法', topic: 'g5_frac_add_diff' },
      { title: '異分母分數的減法', topic: 'g5_frac_sub_diff' },
      { title: '線對稱圖形與對稱軸', topic: 'g5_symmetry' },
      { title: '整數四則運算與分配律', topic: 'g5_distrib' },
      { title: '平行四邊形的面積', topic: 'g5_area_para' },
      { title: '三角形的面積', topic: 'g5_area_tri' },
      { title: '梯形的面積', topic: 'g5_area_trap' },
      { title: '柱體、錐體與球的構成要素', topic: 'g5_solid_elem' }
    ],
    2: [
      { title: '長方體與正方體的體積', topic: 'g5_vol_box' },
      { title: '立方公尺與立方公分換算', topic: 'g5_vol_m3' },
      { title: '整數與分數的乘法', topic: 'g5_frac_mul' },
      { title: '分數乘以分數與帶分數乘法', topic: 'g5_frac_mul2' },
      { title: '容積與容量單位換算', topic: 'g5_capacity_vol' },
      { title: '小數乘以整數與小數', topic: 'g5_dec_mul' },
      { title: '億以上的數與十進位結構', topic: 'g5_base10' },
      { title: '整數與小數除以整數', topic: 'g5_dec_div_int' },
      { title: '分數化為小數', topic: 'g5_frac_to_dec' },
      { title: '正方體與長方體的表面積', topic: 'g5_surface_area' },
      { title: '認識比率與百分率', topic: 'g5_percent_intro' },
      { title: '百分率應用（打折與加成）', topic: 'g5_percent_app' },
      { title: '時間的乘法計算', topic: 'g5_time_mul' },
      { title: '時間的除法計算', topic: 'g5_time_div' },
      { title: '生活中的大單位（公噸、公頃）', topic: 'g5_big_unit' }
    ]
  },
  6: {
    1: [
      { title: '質數、合數與質因數分解', topic: 'g6_prime' },
      { title: '最大公因數與互質', topic: 'g6_gcd6' },
      { title: '最小公倍數與生活應用', topic: 'g6_lcm6' },
      { title: '最簡分數與同分母分數除法', topic: 'g6_frac_div1' },
      { title: '異分母與帶分數的除法', topic: 'g6_frac_div2' },
      { title: '數量關係：和差不變與間隔問題', topic: 'g6_interval' },
      { title: '小數除法（除以小數）', topic: 'g6_dec_div' },
      { title: '比、比值與最簡整數比', topic: 'g6_ratio' },
      { title: '相等的比與正比應用', topic: 'g6_prop' },
      { title: '圓周長計算（圓周率 3.14）', topic: 'g6_circum' },
      { title: '扇形弧長與周長', topic: 'g6_sector_perim' },
      { title: '圓面積計算（半徑×半徑×3.14）', topic: 'g6_circle_area' },
      { title: '扇形面積計算', topic: 'g6_sector_area' },
      { title: '認識速率（距離、時間、速率）', topic: 'g6_speed_basic' },
      { title: '放大圖、縮圖與比例尺', topic: 'g6_scale' }
    ],
    2: [
      { title: '小數的四則混合計算', topic: 'g6_dec_mix' },
      { title: '分數的四則混合計算', topic: 'g6_frac_mix' },
      { title: '小數與分數的混合四則', topic: 'g6_fracdec_mix' },
      { title: '速率單位換算（時速、分速、秒速）', topic: 'g6_speed_unit' },
      { title: '平均速率與相遇追趕問題', topic: 'g6_speed_app' },
      { title: '角柱與圓柱的體積', topic: 'g6_prism_vol' },
      { title: '柱體的表面積計算', topic: 'g6_prism_sa' },
      { title: '基準量與比較量（倍數關係）', topic: 'g6_base_cmp' },
      { title: '基準量與比較量（兩量之和）', topic: 'g6_base_sum' },
      { title: '基準量與比較量（兩量之差）', topic: 'g6_base_diff' },
      { title: '怎樣解題：和差問題', topic: 'g6_sum_diff' },
      { title: '怎樣解題：年齡問題', topic: 'g6_age' },
      { title: '怎樣解題：雞兔同籠問題', topic: 'g6_chicken_rabbit' },
      { title: '圓形百分圖與圓形圖報讀', topic: 'g6_pie_chart' },
      { title: '國小六年級數學畢業總複習', topic: 'g6_grad_mix' }
    ]
  }
};

// 建立完整關卡表（每單元切分為上、下 2 關，每關 10 題；每 5 關插入 1 綜合挑戰關卡，每學期 36 關，共 72 關）
const STAGES_PER_SEMESTER = 36;
const STAGES_PER_GRADE = STAGES_PER_SEMESTER * 2;
const CURRICULUM = {};
for (let g = 1; g <= 6; g++) {
  const stages = [];
  for (let sem = 1; sem <= 2; sem++) {
    const list = RAW_LESSONS[g][sem];
    const semPrefix = sem === 1 ? '上學期' : '下學期';
    let normalCount = 0;
    let challengeCount = 0;
    const recentTopics = [];

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      for (let part = 1; part <= 2; part++) {
        normalCount++;
        recentTopics.push(item.topic);
        stages.push({
          index: stages.length,
          semester: sem,
          isChallenge: false,
          label: `${semPrefix}第 ${normalCount} 關`,
          title: `${item.title}（${part === 1 ? '基礎篇' : '進階篇'}）`,
          topics: [item.topic]
        });

        if (normalCount % 5 === 0) {
          challengeCount++;
          stages.push({
            index: stages.length,
            semester: sem,
            isChallenge: true,
            label: `${semPrefix}綜合挑戰 ${challengeCount}`,
            title: `第 ${normalCount - 4}～${normalCount} 關綜合挑戰賽`,
            topics: Array.from(new Set(recentTopics.slice(-5)))
          });
        }
      }
    }
  }
  CURRICULUM[g] = stages;
}

/*************************************************************************
 * 5. 動態不重複數學出題引擎（涵蓋 1～6 年級所有單元主題）
 *************************************************************************/
const MathUtil = {
  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { [a, b] = [b, a % b]; }
    return a || 1;
  },
  lcm(a, b) {
    return Math.abs(a * b) / this.gcd(a, b);
  },
  round2(n) {
    return Math.round(n * 100) / 100;
  },
  makeNumOptions(ans, step = 1, allowNegative = false) {
    const set = new Set([String(ans)]);
    const deltas = [-3, -2, -1, 1, 2, 3, -5, 5, -10, 10];
    let guard = 0;
    while (set.size < 4 && guard < 80) {
      guard++;
      const d = this.pick(deltas) * step;
      const cand = this.round2(ans + d);
      if (!allowNegative && cand < 0) continue;
      if (cand !== ans) set.add(String(cand));
    }
    while (set.size < 4) {
      set.add(String(this.round2(ans + set.size * step + 1)));
    }
    return this.shuffle(Array.from(set));
  },
  /** Compare numeric choices by value so equivalent fractions cannot both be answers. */
  choiceKey(value) {
    const text = String(value).trim();
    const mixed = text.match(/^(\d+)\s*又\s*(\d+)\/(\d+)\s*(.*)$/);
    if (mixed) return `${Number((Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3])).toPrecision(12))}|${mixed[4].replace(/\s/g, '')}`;
    const numeric = text.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+))?\s*(.*)$/);
    if (!numeric) return text.replace(/\s/g, '');
    const number = Number(numeric[1]) / (numeric[2] ? Number(numeric[2]) : 1);
    return `${Number(number.toPrecision(12))}|${numeric[3].replace(/\s/g, '')}`;
  },
  /** Keep exactly four distinct choices, preserving the correct answer and intended mistakes. */
  makeChoiceOptions(answer, proposed) {
    const options = [], seen = new Set();
    const add = value => {
      const text = String(value).trim(), key = this.choiceKey(text);
      if (!seen.has(key) && options.length < 4) {
        seen.add(key);
        options.push(text);
      }
    };
    add(answer);
    proposed.forEach(add);
    const numeric = String(answer).match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+))?\s*(.*)$/);
    if (numeric) {
      for (let offset = 1; options.length < 4; offset++) {
        const value = numeric[2] ? this.makeFracStr(Number(numeric[1]) + offset, Number(numeric[2])) : Number((Number(numeric[1]) + offset).toPrecision(12));
        add(`${value}${numeric[3] ? ` ${numeric[3]}` : ''}`);
      }
    } else {
      ['題目條件互相矛盾', '沒有任何選項正確', '所有選項都正確'].forEach(add);
    }
    return this.shuffle(options);
  },
  makeFracStr(num, den) {
    const g = this.gcd(num, den);
    num /= g; den /= g;
    if (den === 1) return String(num);
    return `${num}/${den}`;
  }
};

function generateQuestionByTopic(topic) {
  const r = MathUtil.randInt.bind(MathUtil);
  const pick = MathUtil.pick.bind(MathUtil);

  const mk = (text, answer, options, explanation, key, tag = '') => ({
    key: key || `${topic}|${text}|${answer}`,
    text,
    answer: String(answer),
    options: MathUtil.makeChoiceOptions(answer, options),
    topic,
    explanation,
    tag
  });

  const mkNum = (text, ans, explanation, step = 1, unit = '', key = '', tag = '') => {
    const rawOpts = MathUtil.makeNumOptions(ans, step);
    const opts = unit ? rawOpts.map(v => `${v} ${unit}`) : rawOpts;
    const ansStr = unit ? `${ans} ${unit}` : String(ans);
    return mk(text, ansStr, opts, explanation, key || `${topic}|${text}`, tag);
  };

  // Prefer original exam templates while retaining basic calculation practice.
  if (Math.random() < 0.65) {
    if (typeof ExamQuestions !== 'undefined') {
      const exam = ExamQuestions.generate(topic, r, pick);
      if (exam) return { ...mk(exam.text, exam.answer, exam.options, exam.explanation, '', exam.tag), lessonSteps: exam.lessonSteps };
    }
    const special = generateSpecialQuestionByTopic(topic, r, pick, mk, mkNum);
    if (special) return special;
  }

  switch (topic) {
    // ==================== 一年級 ====================
    case 'g1_count10': {
      const n = r(1, 10);
      const emoji = pick(['🍎', '⭐', '🎈', '🐥', '🍓', '🚗']);
      return mkNum(`數一數，下面共有幾個圖案？\n${emoji.repeat(n)}`, n, `一個一個點數，總共有 ${n} 個。`);
    }
    case 'g1_compare_len': {
      const a = r(2, 12), b = r(2, 12);
      if (a === b) return generateQuestionByTopic('g1_compare_len');
      const askLong = r(0, 1) === 1;
      const ans = askLong ? (a > b ? '紅緞帶' : '藍緞帶') : (a < b ? '紅緞帶' : '藍緞帶');
      return mk(
        `紅緞帶長 ${a} 格，藍緞帶長 ${b} 格，哪一條比較${askLong ? '長' : '短'}？`,
        ans, ['紅緞帶', '藍緞帶', '一樣長', '無法比較'],
        `${a} 和 ${b} 比較，${ans}比較${askLong ? '長' : '短'}。`
      );
    }
    case 'g1_order10': {
      const total = r(6, 10);
      const pos = r(2, total - 1);
      const fromRight = total - pos + 1;
      return mkNum(`有 ${total} 位小朋友排隊，小明從左邊數來是第 ${pos} 個，那他從右邊數來是第幾個？`, fromRight, `${total} - ${pos} + 1 = ${fromRight}，所以是第 ${fromRight} 個。`, 1, '個');
    }
    case 'g1_split5': {
      const mode = r(0, 2);
      const total = r(2, 5);
      const left = r(0, total);
      const right = total - left;
      if (mode === 0) {
        return mkNum(`${total} 可以分成 ${left} 和多少？`, right, `${left} + ${right} = ${total}，所以是 ${right}。`);
      }
      if (mode === 1) {
        return mkNum(`${left} 和 ${right} 合起來是多少？`, total, `${left} 和 ${right} 合起來是 ${total}。`);
      }
      const item = pick(['顆糖果', '顆蘋果', '張貼紙']);
      return mkNum(`把 ${total} ${item}分成兩堆，一堆有 ${left} 個，另一堆有幾個？`, right, `${total} 可以分成 ${left} 和 ${right}。`);
    }
    case 'g1_split10': {
      const total = r(6, 10);
      const left = r(0, total);
      const right = total - left;
      return mkNum(`${total} 可以分成 ${left} 和多少？`, right, `${left} + ${right} = ${total}，所以答案是 ${right}。`);
    }
    case 'g1_shapes': {
      const bank = [
        ['皮球和彈珠最容易滾來滾去，它們是哪一種形體？', '球體', ['球體', '正方體', '長方體', '圓柱'], '球體表面彎彎的，沒有平平的面，最容易滾動。'],
        ['骰子有 6 個一樣大的正方形面，它是哪一種形體？', '正方體', ['正方體', '圓柱', '球體', '長方體'], '骰子的 6 個面都是正方形，是正方體。'],
        ['牙膏盒和鞋盒通常像哪一種形體？', '長方體', ['長方體', '球體', '圓柱', '正方體'], '牙膏盒平平的、長長的，是長方體。'],
        ['易開罐飲料平放時可以滾動，立起來可以站穩，它是哪一種形體？', '圓柱', ['圓柱', '正方體', '球體', '長方體'], '圓柱上下有兩個圓形平面，側面彎彎的。'],
        ['有 3 條直直的邊和 3 個尖尖的角，這是什麼圖形？', '三角形', ['三角形', '正方形', '圓形', '長方形'], '三角形有 3 條邊和 3 個角。'],
        ['魔術方塊每個面都是一樣大的正方形，它像哪一種形體？', '正方體', ['正方體', '球體', '圓柱', '長方體'], '魔術方塊是正方體。'],
        ['籃球和足球是哪一種形體？', '球體', ['球體', '圓柱', '正方體', '長方體'], '籃球和足球都是球體。'],
        ['衛生紙盒和數學課本像哪一種形體？', '長方體', ['長方體', '球體', '圓柱', '三角形'], '衛生紙盒和課本都是長方體。'],
        ['洋芋片圓筒和水杯通常像哪一種形體？', '圓柱', ['圓柱', '正方體', '長方體', '球體'], '圓筒和水杯像圓柱。'],
        ['下面哪一種形體最難往上疊高？', '球體', ['球體', '正方體', '長方體', '圓柱'], '球體沒有平平的面，最難疊高。'],
        ['下面哪一種形體全部都是平平的面，不容易滾動？', '長方體', ['長方體', '球體', '圓柱', '圓形'], '長方體每個面都是平平的。'],
        ['膠水瓶和電池的形狀像哪一種形體？', '圓柱', ['圓柱', '正方體', '球體', '長方體'], '膠水瓶和電池像圓柱。'],
        ['哪一種圖形沒有直直的邊，也沒有尖尖的角？', '圓形', ['圓形', '三角形', '正方形', '長方形'], '圓形邊緣彎彎的，沒有角。'],
        ['積木中的方盒子可以穩穩地堆疊，因為它有什麼？', '平平的面', ['平平的面', '彎彎的面', '圓圓的頭', '尖尖的角'], '有平平的面才能穩穩堆疊。'],
        ['把圓柱平放推一下，它會怎麼樣？', '會滾動', ['會滾動', '完全不會動', '會飛起來', '會變正方形'], '圓柱側面彎彎的，平放推一下會滾動。'],
        ['把正方體放在桌上輕輕推，它會怎麼樣？', '會滑動', ['會滑動', '會一直滾動', '會彈跳', '會轉圈'], '正方體都是平面，輕輕推會滑動。'],
        ['乒乓球和彈珠放在斜坡上會怎麼樣？', '滾下去', ['滾下去', '黏在上面', '向上爬', '站穩不動'], '球體在斜坡上容易滾下去。'],
        ['紅綠燈的燈面通常是什麼形狀？', '圓形', ['圓形', '三角形', '正方形', '長方形'], '紅綠燈的燈面是圓形。'],
        ['三角板的形狀是什麼圖形？', '三角形', ['三角形', '圓形', '正方形', '長方形'], '三角板有 3 條邊和 3 個角，是三角形。'],
        ['手帕和磁磚四條邊一樣長，是什麼圖形？', '正方形', ['正方形', '圓形', '三角形', '長方形'], '四條邊一樣長且四個角方方的是正方形。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g1_add10': {
      const a = r(1, 9), b = r(0, 10 - a);
      return mkNum(`${a} + ${b} = ？`, a + b, `${a} 往上數 ${b} 個是 ${a + b}。`);
    }
    case 'g1_add10_word': {
      const a = r(2, 7), b = r(1, 10 - a);
      const item = pick(['顆蘋果', '枝鉛筆', '張貼紙', '顆糖果']);
      return mkNum(`盤子裡原有 ${a} ${item}，媽媽又放進 ${b} ${item}，現在共有多少？`, a + b, `${a} + ${b} = ${a + b}。`);
    }
    case 'g1_sub10': {
      const a = r(2, 10), b = r(0, a);
      return mkNum(`${a} - ${b} = ？`, a - b, `${a} 減掉 ${b} 等於 ${a - b}。`);
    }
    case 'g1_sub10_word': {
      const a = r(4, 10), b = r(1, a - 1);
      return mkNum(`樹上有 ${a} 隻小鳥，飛走了 ${b} 隻，樹上還剩幾隻小鳥？`, a - b, `${a} - ${b} = ${a - b} 隻。`, 1, '隻');
    }
    case 'g1_num20': {
      const mode = r(0, 2);
      const n = r(11, 20);
      if (mode === 0) {
        return mkNum(`1 個十和 ${n - 10} 個一合起來是多少？`, n, `10 + ${n - 10} = ${n}。`);
      }
      if (mode === 1) {
        const m = r(11, 19);
        return mkNum(`${m} 往後數 1 個是多少？`, m + 1, `${m} 往後數 1 個是 ${m + 1}。`);
      }
      const m = r(12, 20);
      return mkNum(`${m} 往前數 1 個是多少？`, m - 1, `${m} 往前數 1 個是 ${m - 1}。`);
    }
    case 'g1_num30': {
      const n = r(12, 29);
      const askNext = r(0, 1) === 1;
      return mkNum(`${n} ${askNext ? '往後數 1 個' : '往前數 1 個'}是多少？`, askNext ? n + 1 : n - 1, `${n} ${askNext ? '+ 1' : '- 1'} = ${askNext ? n + 1 : n - 1}。`);
    }
    case 'g1_clock_hr': {
      const h = r(1, 12);
      const mode = r(0, 2);
      if (mode === 0) {
        return mkNum(`時鐘上短針指著 ${h}，長針指著 12，現在是幾點鐘？`, h, `長針指著 12 代表整點，短針指著 ${h} 就是 ${h} 點鐘。`, 1, '點鐘');
      }
      if (mode === 1) {
        const next = h === 12 ? 1 : h + 1;
        return mkNum(`現在是 ${h} 點鐘，再過 1 小時是幾點鐘？`, next, `${h} 點鐘再過 1 小時是 ${next} 點鐘。`, 1, '點鐘');
      }
      return mkNum(`電子鐘顯示 ${h}:00，現在是幾點鐘？`, h, `${h}:00 就是 ${h} 點鐘。`, 1, '點鐘');
    }
    case 'g1_clock_half': {
      const h = r(1, 12);
      const next = h === 12 ? 1 : h + 1;
      const mode = r(0, 1);
      if (mode === 0) {
        return mk(`時鐘上短針指在 ${h} 和 ${next} 中間，長針指著 6，現在是幾點幾分？`, `${h} 點半`, [`${h} 點半`, `${h} 點鐘`, `${next} 點半`, `${next} 點鐘`], `長針指著 6 代表半點（30 分），所以是 ${h} 點半。`);
      }
      return mk(`電子鐘顯示 ${h}:30，現在是幾點幾分？`, `${h} 點半`, [`${h} 點半`, `${h} 點鐘`, `${next} 點半`, `${next} 點鐘`], `30 分就是半點，所以 ${h}:30 是 ${h} 點半。`);
    }
    case 'g1_sem1_mix': {
      return generateQuestionByTopic(pick(['g1_add10', 'g1_sub10', 'g1_num30', 'g1_clock_hr', 'g1_clock_half']));
    }
    case 'g1_num50': {
      const mode = r(0, 1);
      if (mode === 0) {
        const tens = r(2, 4), ones = r(1, 9);
        return mkNum(`${tens} 個十和 ${ones} 個一合起來是多少？`, tens * 10 + ones, `${tens * 10} + ${ones} = ${tens * 10 + ones}。`);
      }
      const step = pick([2, 5, 10]);
      const start = step * r(1, 3);
      return mkNum(`幾個一數，填出下一個數：${start}、${start + step}、${start + step * 2}、（ ）`, start + step * 3, `每次加 ${step}，所以是 ${start + step * 3}。`);
    }
    case 'g1_add20': {
      const a = r(5, 9), b = r(11 - a, 9);
      return mkNum(`${a} + ${b} = ？`, a + b, `先湊十：${a} + ${b} = ${a + b}。`);
    }
    case 'g1_len_calc': {
      const a = r(4, 11), b = r(3, 9);
      const isAdd = r(0, 1) === 1;
      return isAdd
        ? mkNum(`鉛筆長 ${a} 格，橡皮擦長 ${b} 格，接起來共長幾格？`, a + b, `${a} + ${b} = ${a + b} 格。`, 1, '格')
        : mkNum(`紅筆長 ${a + b} 格，藍筆長 ${b} 格，紅筆比藍筆長幾格？`, a, `${a + b} - ${b} = ${a} 格。`, 1, '格');
    }
    case 'g1_sub20': {
      const a = r(11, 18), b = r(a - 9, 9);
      return mkNum(`${a} - ${b} = ？`, a - b, `${a} - ${b} = ${a - b}。`);
    }
    case 'g1_addsub20_mix': {
      return generateQuestionByTopic(pick(['g1_add20', 'g1_sub20']));
    }
    case 'g1_num100': {
      const tens = r(2, 9), ones = r(0, 9);
      return mkNum(`${tens} 個十和 ${ones} 個一合起來是多少？`, tens * 10 + ones, `${tens} 個十是 ${tens * 10}，加上 ${ones} 是 ${tens * 10 + ones}。`);
    }
    case 'g1_cmp100': {
      const a = r(21, 98), b = r(21, 98);
      if (a === b) return generateQuestionByTopic('g1_cmp100');
      const askBig = r(0, 1) === 1;
      const ans = askBig ? Math.max(a, b) : Math.min(a, b);
      return mk(`${a} 和 ${b}，哪一個數比較${askBig ? '大' : '小'}？`, ans, [a, b, Math.abs(a - b), a + 10], `比較十位與個位，${ans} 比較${askBig ? '大' : '小'}。`);
    }
    case 'g1_shapes2': {
      const bank = [
        ['2 個一樣大的正方形並排拼在一起，可以拼成什麼圖形？', '長方形', ['長方形', '圓形', '三角形', '球體'], '2 個相同正方形並排可以拼成長方形。'],
        ['正方形有幾條一樣長的邊？', '4 條', ['4 條', '3 條', '2 條', '5 條'], '正方形有 4 條一樣長的邊。'],
        ['2 個完全一樣的直角三角形，可以拼成哪種圖形？', '長方形', ['長方形', '圓形', '球體', '圓柱'], '2 個相同直角三角形斜邊相接可拼成長方形。'],
        ['把一張正方形色紙對摺再剪開，可以剪成 2 個什麼圖形？', '長方形', ['長方形', '圓形', '五邊形', '球體'], '正方形對邊對摺剪開會得到 2 個長方形。'],
        ['把一張正方形色紙沿著對角線對摺，會變成什麼圖形？', '三角形', ['三角形', '圓形', '長方形', '正方形'], '正方形沿對角線對摺會變成三角形。'],
        ['4 個一樣大的小正方形排成 2 排、每排 2 個，可以拼成什麼圖形？', '大正方形', ['大正方形', '圓形', '三角形', '圓柱'], '2×2 排法可以拼成一個大正方形。'],
        ['長方形有幾個尖尖的角？', '4 個', ['4 個', '3 個', '2 個', '0 個'], '長方形有 4 個角。'],
        ['三角形有幾條直直的邊？', '3 條', ['3 條', '4 條', '5 條', '2 條'], '三角形有 3 條邊。'],
        ['圓形有幾個尖尖的角？', '0 個', ['0 個', '1 個', '3 個', '4 個'], '圓形沒有角，所以是 0 個。'],
        ['2 個一樣大的半圓拼在一起，可以拼成什麼圖形？', '圓形', ['圓形', '正方形', '三角形', '長方形'], '2 個一樣大的半圓可以拼成 1 個圓形。'],
        ['下面哪一個圖形有 4 條邊，而且對面兩條邊一樣長？', '長方形', ['長方形', '三角形', '圓形', '球體'], '長方形有 4 條邊，對邊一樣長。'],
        ['用 3 根一樣長的吸管首尾相接，可以排成什麼圖形？', '三角形', ['三角形', '正方形', '長方形', '圓形'], '3 根吸管可以圍成三角形。'],
        ['用 4 根一樣長的吸管首尾相接，可以排成什麼圖形？', '正方形', ['正方形', '三角形', '圓形', '五邊形'], '4 根一樣長的吸管可以圍成正方形。'],
        ['把 1 張長方形紙對摺剪開，一定剪不出哪種圖形？', '圓形', ['圓形', '長方形', '正方形', '三角形'], '直線剪開無法剪出彎彎的圓形。'],
        ['2 個完全一樣的正方形，最少要幾個才能拼成一個更大的正方形？', '4 個', ['4 個', '2 個', '3 個', '5 個'], '4 個相同正方形排成 2×2 可拼成大正方形。'],
        ['七巧板裡面，數量最多的圖形是哪一種？', '三角形', ['三角形', '正方形', '圓形', '長方形'], '七巧板中有 5 塊三角形。'],
        ['把一張圓形色紙對摺一次，會變成什麼形狀？', '半圓形', ['半圓形', '正方形', '長方形', '三角形'], '圓形對摺一次會變成半圓形。'],
        ['3 個一樣大的正方形排成一排，會拼成什麼圖形？', '長方形', ['長方形', '大正方形', '三角形', '圓形'], '3 個正方形排成一排會變成長方形。'],
        ['教室的黑板和課本封面通常是什麼圖形？', '長方形', ['長方形', '圓形', '三角形', '球體'], '黑板和課本封面都是長方形。'],
        ['10 元硬幣的正面是什麼圖形？', '圓形', ['圓形', '正方形', '三角形', '長方形'], '硬幣正面是圓形。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g1_money1': {
      const c10 = r(1, 5), c5 = r(0, 1), c1 = r(1, 4);
      const total = c10 * 10 + c5 * 5 + c1;
      return mkNum(`${c10} 個 10 元、${c5} 個 5 元和 ${c1} 個 1 元，共有多少元？`, total, `${c10 * 10} + ${c5 * 5} + ${c1} = ${total} 元。`, 1, '元');
    }
    case 'g1_money2': {
      const price = r(12, 48);
      return mkNum(`買一本 ${price} 元的筆記本，付 1 個 50 元硬幣，要找回多少元？`, 50 - price, `50 - ${price} = ${50 - price} 元。`, 1, '元');
    }
    case 'g1_calendar': {
      const days = ['日', '一', '二', '三', '四', '五', '六'];
      const mode = r(0, 2);
      if (mode < 2) {
        const d = r(0, 6);
        const offset = mode === 0 ? 1 : (r(0, 1) === 0 ? 6 : 2);
        const label = offset === 1 ? '明天' : (offset === 6 ? '昨天' : '後天');
        const target = days[(d + offset) % 7];
        return mk(`如果今天是星期${days[d]}，那麼${label}是星期幾？`, `星期${target}`, [`星期${target}`, `星期${days[(d + offset + 1) % 7]}`, `星期${days[(d + offset + 2) % 7]}`, `星期${days[(d + offset + 3) % 7]}`], `從星期${days[d]}推算，${label}是星期${target}。`);
      }
      const m = r(1, 12), day = r(2, 26);
      const askTom = r(0, 1) === 1;
      const ansDay = askTom ? day + 1 : day - 1;
      return mkNum(`今天是 ${m} 月 ${day} 日，${askTom ? '明天' : '昨天'}是 ${m} 月幾日？`, ansDay, `${day} ${askTom ? '+ 1' : '- 1'} = ${ansDay}，所以是 ${m} 月 ${ansDay} 日。`, 1, '日');
    }
    case 'g1_add2d_no': {
      const t1 = r(1, 5), o1 = r(1, 4), t2 = r(1, 4), o2 = r(1, 5 - o1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      return mkNum(`${a} + ${b} = ？`, a + b, `十位加十位、個位加個位：${a} + ${b} = ${a + b}。`);
    }
    case 'g1_add2d_yes': {
      const t1 = r(1, 5), o1 = r(5, 9), t2 = r(1, 3), o2 = r(10 - o1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      return mkNum(`${a} + ${b} = ？`, a + b, `個位滿 10 進 1 到十位：${a} + ${b} = ${a + b}。`);
    }
    case 'g1_sub2d_no': {
      const t1 = r(4, 9), o1 = r(5, 9), t2 = r(1, t1 - 1), o2 = r(1, o1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      return mkNum(`${a} - ${b} = ？`, a - b, `${a} - ${b} = ${a - b}。`);
    }
    case 'g1_sub2d_yes': {
      const t1 = r(4, 9), o1 = r(0, 4), t2 = r(1, t1 - 2), o2 = r(o1 + 1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      return mkNum(`${a} - ${b} = ？`, a - b, `個位不夠減，向十位借 1：${a} - ${b} = ${a - b}。`);
    }
    case 'g1_stats': {
      const a = r(4, 12), b = r(3, 11), c = r(2, 10);
      return mkNum(`班上投票喜歡的水果：蘋果 ${a} 票、香蕉 ${b} 票、葡萄 ${c} 票，全部共有幾人投票？`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c} 人。`, 1, '人');
    }

    // ==================== 二年級 ====================
    case 'g2_num200': {
      const h = 1, t = r(0, 9), o = r(1, 9);
      const n = h * 100 + t * 10 + o;
      return mkNum(`1 個百、${t} 個十和 ${o} 個一合起來是多少？`, n, `100 + ${t * 10} + ${o} = ${n}。`);
    }
    case 'g2_add2d': {
      const a = r(25, 89), b = r(16, 89);
      return mkNum(`${a} + ${b} = ？`, a + b, `${a} + ${b} = ${a + b}。`);
    }
    case 'g2_sub2d': {
      const a = r(45, 99), b = r(15, a - 11);
      return mkNum(`${a} - ${b} = ？`, a - b, `${a} - ${b} = ${a - b}。`);
    }
    case 'g2_cm': {
      const s = r(2, 10), len = r(4, 12);
      return mkNum(`用尺量鉛筆，鉛筆一端對齊刻度 ${s} 公分，另一端對齊 ${s + len} 公分，這枝鉛筆有多長？`, len, `${s + len} - ${s} = ${len} 公分。`, 1, '公分');
    }
    case 'g2_addsub_rel': {
      const a = r(18, 55), b = r(12, 40);
      return mkNum(`（ ）+ ${b} = ${a + b}，括號裡應該填多少？`, a, `用減法驗算：${a + b} - ${b} = ${a}。`);
    }
    case 'g2_area_cmp': {
      const a = r(6, 15), b = r(6, 15);
      if (a === b) return generateQuestionByTopic('g2_area_cmp');
      return mkNum(`甲圖形用 ${a} 張一樣大的正方形卡片鋪滿，乙圖形用 ${b} 張鋪滿，兩圖形相差幾張卡片？`, Math.abs(a - b), `|${a} - ${b}| = ${Math.abs(a - b)} 張。`, 1, '張');
    }
    case 'g2_twostep_addsub': {
      const a = r(20, 45), b = r(10, 25), c = r(5, 20);
      return mkNum(`${a} + ${b} + ${c} = ？`, a + b + c, `先算 ${a} + ${b} = ${a + b}，再加 ${c} 得 ${a + b + c}。`);
    }
    case 'g2_twostep_mix': {
      const a = r(35, 65), b = r(10, 25), c = r(8, 22);
      return mkNum(`公車原有 ${a} 位乘客，到站下車 ${b} 人，又上車 ${c} 人，現在車上有幾人？`, a - b + c, `${a} - ${b} = ${a - b}，${a - b} + ${c} = ${a - b + c} 人。`, 1, '人');
    }
    case 'g2_mul_25': {
      const a = pick([2, 5]), b = r(1, 9);
      if (r(0, 1) === 0) return mkNum(`${a} × ${b} = ？`, a * b, `${a} 的 ${b} 倍是 ${a * b}。`);
      return mkNum(`1 盤有 ${a} 顆水餃，${b} 盤共有幾顆水餃？`, a * b, `${a} × ${b} = ${a * b} 顆。`, 1, '顆');
    }
    case 'g2_mul_48': {
      const a = pick([4, 8]), b = r(1, 9);
      if (r(0, 1) === 0) return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`);
      return mkNum(`1 盒有 ${a} 塊餅乾，買 ${b} 盒共有幾塊餅乾？`, a * b, `${a} × ${b} = ${a * b} 塊。`, 1, '塊');
    }
    case 'g2_time_hm': {
      const h = r(1, 9), addH = r(1, 3), m = pick([10, 15, 20, 30, 45]);
      return mk(`現在是 ${h} 時 ${m} 分，經過 ${addH} 小時後是幾時幾分？`, `${h + addH} 時 ${m} 分`, [`${h + addH} 時 ${m} 分`, `${h + addH + 1} 時 ${m} 分`, `${h + addH} 時 ${m + 5} 分`, `${h} 時 ${m + addH} 分`], `${h} + ${addH} = ${h + addH}，所以是 ${h + addH} 時 ${m} 分。`);
    }
    case 'g2_mul_36': {
      const a = pick([3, 6]), b = r(1, 9);
      if (r(0, 1) === 0) return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`);
      return mkNum(`1 束花有 ${a} 朵，${b} 束花共有幾朵？`, a * b, `${a} × ${b} = ${a * b} 朵。`, 1, '朵');
    }
    case 'g2_mul_79': {
      const a = pick([7, 9]), b = r(1, 9);
      if (r(0, 1) === 0) return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`);
      return mkNum(`1 排有 ${a} 位同學，${b} 排共有幾位同學？`, a * b, `${a} × ${b} = ${a * b} 位。`, 1, '位');
    }
    case 'g2_mul_all': {
      const a = r(2, 9), b = r(2, 9);
      return mkNum(`一盒蛋塔有 ${a} 個，買了 ${b} 盒，共有幾個蛋塔？`, a * b, `${a} × ${b} = ${a * b} 個。`, 1, '個');
    }
    case 'g2_cap_weight': {
      const mode = r(0, 2);
      if (mode === 0) {
        const a = r(2, 7), b = r(2, 6);
        return mkNum(`1 壺果汁可以倒滿 ${a} 杯，${b} 壺果汁可以倒滿幾杯？`, a * b, `${a} × ${b} = ${a * b} 杯。`, 1, '杯');
      }
      if (mode === 1) {
        const a = r(3, 12), b = r(3, 12);
        if (a === b) return generateQuestionByTopic('g2_cap_weight');
        return mk(`甲水壺可裝 ${a} 杯水，乙水壺可裝 ${b} 杯水，哪一個容量比較大？`, a > b ? '甲水壺' : '乙水壺', ['甲水壺', '乙水壺', '一樣大', '無法比較'], `${Math.max(a, b)} 杯 > ${Math.min(a, b)} 杯。`);
      }
      const a = r(2, 9), b = r(2, 9);
      if (a === b) return generateQuestionByTopic('g2_cap_weight');
      return mk(`天平上蘋果和 ${a} 個積木一樣重，橘子和 ${b} 個積木一樣重，哪一個比較重？`, a > b ? '蘋果' : '橘子', ['蘋果', '橘子', '一樣重', '無法比較'], `${Math.max(a, b)} 個積木比 ${Math.min(a, b)} 個積木重。`);
    }
    case 'g2_num1000': {
      const h = r(2, 9), t = r(0, 9), o = r(1, 9);
      return mkNum(`${h} 個百、${t} 個十和 ${o} 個一合起來是多少？`, h * 100 + t * 10 + o, `${h * 100} + ${t * 10} + ${o} = ${h * 100 + t * 10 + o}。`);
    }
    case 'g2_add3d': {
      const a = r(120, 560), b = r(110, 420);
      return mkNum(`${a} + ${b} = ？`, a + b, `${a} + ${b} = ${a + b}。`);
    }
    case 'g2_sub3d': {
      const a = r(420, 950), b = r(125, a - 105);
      return mkNum(`${a} - ${b} = ？`, a - b, `${a} - ${b} = ${a - b}。`);
    }
    case 'g2_plane': {
      const shapes = [
        ['三角形', 3], ['正方形', 4], ['長方形', 4], ['五邊形', 5], ['六邊形', 6], ['七邊形', 7], ['八邊形', 8]
      ];
      const mode = r(0, 2);
      if (mode === 0) {
        const [name, n] = pick(shapes);
        const feat = pick(['邊', '角', '頂點']);
        return mkNum(`${name}共有幾個${feat}？`, n, `${name}有 ${n} 條邊、${n} 個角和 ${n} 個頂點。`, 1, '個');
      }
      const bank = [
        ['正三角形的三條邊長有什麼特徵？', '三條邊一樣長', ['三條邊一樣長', '只有兩條邊一樣長', '三條邊都不一樣長', '有四條邊'], '正三角形的三條邊完全一樣長。'],
        ['正方形的四條邊長有什麼特徵？', '四條邊一樣長', ['四條邊一樣長', '只有兩條邊一樣長', '四條邊都不一樣長', '有三條邊'], '正方形的四條邊都一樣長。'],
        ['長方形的邊長有什麼特徵？', '對邊一樣長', ['對邊一樣長', '四條邊都不一樣長', '只有三條邊', '沒有直邊'], '長方形的上下對邊一樣長、左右對邊一樣長。'],
        ['一個平面圖形有 4 條一樣長的邊和 4 個直角，它是什麼圖形？', '正方形', ['正方形', '三角形', '圓形', '五邊形'], '四邊等長且四個直角是正方形。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g2_perim_intro': {
      if (r(0, 1) === 0) {
        const side = r(2, 20);
        return mkNum(`一個每邊長 ${side} 公分的正方形，它的周長是多少公分？`, side * 4, `${side} × 4 = ${side * 4} 公分。`, 1, '公分');
      }
      const w = r(4, 15), h = r(2, 10);
      return mkNum(`一個長 ${w} 公分、寬 ${h} 公分的長方形，它的周長是多少公分？`, (w + h) * 2, `(${w} + ${h}) × 2 = ${(w + h) * 2} 公分。`, 1, '公分');
    }
    case 'g2_ymd': {
      const mode = r(0, 2);
      if (mode === 0) {
        const y = r(1, 8);
        return mkNum(`1 年有 12 個月，${y} 年共有幾個月？`, y * 12, `12 × ${y} = ${y * 12} 個月。`, 1, '個月');
      }
      if (mode === 1) {
        const w = r(2, 9);
        return mkNum(`1 星期有 7 天，${w} 星期共有幾天？`, w * 7, `7 × ${w} = ${w * 7} 天。`, 1, '天');
      }
      const bigMonths = [1, 3, 5, 7, 8, 10, 12];
      const smallMonths = [4, 6, 9, 11];
      const m = pick([...bigMonths, ...smallMonths]);
      const days = bigMonths.includes(m) ? 31 : 30;
      return mkNum(`${m} 月共有幾天？`, days, `${m} 月是${days === 31 ? '大月，有 31 天' : '小月，有 30 天'}。`, 1, '天');
    }
    case 'g2_mul_1010': {
      const a = r(2, 9);
      const mode = r(0, 2);
      if (mode === 0) return mkNum(`10 × ${a} = ？`, 10 * a, `10 的 ${a} 倍是 ${10 * a}。`, 10);
      if (mode === 1) return mkNum(`${a} × 0 = ？`, 0, `任何數乘以 0 都等於 0。`);
      return mkNum(`${a} × 1 = ？`, a, `任何數乘以 1 還是原來的數 ${a}。`);
    }
    case 'g2_mul_add': {
      const a = r(3, 9), b = r(2, 6), c = r(4, 15);
      return mkNum(`一枝筆 ${a} 元，買 ${b} 枝筆再加一本 ${c} 元的貼紙，共要付多少元？`, a * b + c, `${a} × ${b} = ${a * b}，${a * b} + ${c} = ${a * b + c} 元。`, 1, '元');
    }
    case 'g2_mul_sub': {
      const a = r(4, 9), b = r(3, 7), c = r(2, a * b - 3);
      return mkNum(`有 ${b} 盒糖果，每盒 ${a} 顆，吃掉 ${c} 顆後還剩幾顆？`, a * b - c, `${a} × ${b} = ${a * b}，${a * b} - ${c} = ${a * b - c} 顆。`, 1, '顆');
    }
    case 'g2_m_cm': {
      const m = r(1, 7), cm = r(5, 95);
      return mkNum(`${m} 公尺 ${cm} 公分 = 多少公分？`, m * 100 + cm, `1 公尺 = 100 公分，所以是 ${m * 100 + cm} 公分。`, 10, '公分');
    }
    case 'g2_m_cm_calc': {
      const a = r(2, 6), b = r(1, 5);
      return mkNum(`紅繩長 ${a} 公尺，白繩長 ${b} 公尺，接起來共長多少公分？`, (a + b) * 100, `${a} + ${b} = ${a + b} 公尺 = ${(a + b) * 100} 公分。`, 100, '公分');
    }
    case 'g2_solid': {
      const mode = r(0, 1);
      if (mode === 0) {
        const k = r(2, 6);
        const ask = pick([
          [`${k} 個正方體一共有幾個面？`, k * 6, `1 個正方體有 6 個面，${k} × 6 = ${k * 6} 個面。`, '個面'],
          [`${k} 個正方體一共有幾個頂點？`, k * 8, `1 個正方體有 8 個頂點，${k} × 8 = ${k * 8} 個頂點。`, '個頂點'],
          [`${k} 個長方體一共有幾條邊？`, k * 12, `1 個長方體有 12 條邊，${k} × 12 = ${k * 12} 條邊。`, '條邊']
        ]);
        return mkNum(ask[0], ask[1], ask[2], 1, ask[3]);
      }
      const bank = [
        ['正方體共有幾個面？', '6 個面', ['6 個面', '4 個面', '8 個面', '12 個面'], '正方體有 6 個面、12 條邊、8 個頂點。'],
        ['長方體共有幾條邊？', '12 條邊', ['12 條邊', '6 條邊', '8 條邊', '4 條邊'], '長方體有 12 條邊。'],
        ['正方體共有幾個頂點？', '8 個頂點', ['8 個頂點', '6 個頂點', '12 個頂點', '4 個頂點'], '正方體有 8 個頂點。'],
        ['正方體的 6 個面都是什麼形狀？', '正方形', ['正方形', '三角形', '圓形', '五邊形'], '正方體的 6 個面都是完全一樣的正方形。'],
        ['長方體共有幾個面？', '6 個面', ['6 個面', '4 個面', '8 個面', '10 個面'], '長方體有 6 個面。'],
        ['長方體共有幾個頂點？', '8 個頂點', ['8 個頂點', '6 個頂點', '12 個頂點', '4 個頂點'], '長方體有 8 個頂點。'],
        ['正方體共有幾條邊？', '12 條邊', ['12 條邊', '6 條邊', '8 條邊', '10 條邊'], '正方體有 12 條一樣長的邊。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g2_div_intro': {
      const g = r(2, 6), each = r(2, 8);
      return mkNum(`有 ${g * each} 顆橘子，平分給 ${g} 位小朋友，每人分到幾顆？`, each, `${g * each} 平分成 ${g} 份，每份 ${each} 顆。`, 1, '顆');
    }
    case 'g2_frac_unit': {
      const d = r(2, 12);
      const item = pick(['一個披薩', '一條繩子', '一塊蛋糕', '一條巧克力']);
      return mk(`把${item}平分成 ${d} 份，其中 1 份是幾分之幾？`, `1/${d}`, [`1/${d}`, `${d}/1`, `1/${d + 1}`, `2/${d}`], `平分成 ${d} 份中的 1 份記作 1/${d}。`);
    }
    case 'g2_frac_cmp': {
      const a = r(2, 6), b = r(a + 1, 10);
      return mk(`1/${a} 和 1/${b}，哪一個分數比較大？`, `1/${a}`, [`1/${a}`, `1/${b}`, '一樣大', '無法比較'], `分母越小，每一份越大，所以 1/${a} 比較大。`);
    }

    // ==================== 三年級 ====================
    case 'g3_num10000': {
      const th = r(1, 9), h = r(0, 9), t = r(0, 9), o = r(1, 9);
      return mkNum(`${th} 個千、${h} 個百、${t} 個十和 ${o} 個一合起來是多少？`, th * 1000 + h * 100 + t * 10 + o, `合起來是 ${th * 1000 + h * 100 + t * 10 + o}。`, 10);
    }
    case 'g3_add4d': {
      const a = r(1200, 4800), b = r(1100, 4500);
      return mkNum(`${a} + ${b} = ？`, a + b, `${a} + ${b} = ${a + b}。`, 10);
    }
    case 'g3_sub4d': {
      const a = r(4200, 9600), b = r(1150, a - 1050);
      return mkNum(`${a} - ${b} = ？`, a - b, `${a} - ${b} = ${a - b}。`, 10);
    }
    case 'g3_mm': {
      const cm = r(2, 15), mm = r(1, 9);
      return mkNum(`${cm} 公分 ${mm} 毫米 = 多少毫米？`, cm * 10 + mm, `1 公分 = 10 毫米，所以是 ${cm * 10 + mm} 毫米。`, 1, '毫米');
    }
    case 'g3_mul_2x1': {
      const a = r(14, 89), b = r(2, 9);
      return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`);
    }
    case 'g3_mul_3x1': {
      const a = r(112, 489), b = r(2, 8);
      return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`, 10);
    }
    case 'g3_angles': {
      const deg = r(0, 6) === 0 ? 90 : pick([15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175]);
      const ans = deg < 90 ? '銳角' : (deg === 90 ? '直角' : '鈍角');
      return mk(`一個 ${deg} 度的角是什麼角？`, ans, ['銳角', '直角', '鈍角', '平角'], `小於 90 度是銳角，等於 90 度是直角，大於 90 度小於 180 度是鈍角。`);
    }
    case 'g3_area_sqcm': {
      const w = r(3, 9), h = r(2, 8);
      return mkNum(`長 ${w} 公分、寬 ${h} 公分的長方形，可以鋪滿幾個 1 平方公分的正方形？`, w * h, `${w} × ${h} = ${w * h} 平方公分。`, 1, '平方公分');
    }
    case 'g3_div_exact': {
      const d = r(2, 9), q = r(3, 9);
      return mkNum(`${d * q} ÷ ${d} = ？`, q, `因為 ${d} × ${q} = ${d * q}，所以商是 ${q}。`);
    }
    case 'g3_div_rem': {
      const d = r(3, 8), q = r(3, 9), rem = r(1, d - 1);
      const n = d * q + rem;
      return mk(`${n} ÷ ${d} 的商和餘數是多少？`, `${q} 餘 ${rem}`, [`${q} 餘 ${rem}`, `${q - 1} 餘 ${rem}`, `${q} 餘 ${rem + 1}`, `${q + 1} 餘 ${rem}`], `${d} × ${q} + ${rem} = ${n}，所以是 ${q} 餘 ${rem}。`);
    }
    case 'g3_odd_even': {
      const n = r(11, 99);
      const ans = n % 2 === 0 ? '偶數' : '奇數';
      return mk(`${n} 是奇數還是偶數？`, ans, ['偶數', '奇數', '質數', '分數'], `${n} 除以 2 ${n % 2 === 0 ? '沒有餘數，是偶數' : '餘 1，是奇數'}。`);
    }
    case 'g3_l_ml': {
      const l = r(1, 6), ml = r(10, 95) * 10;
      return mkNum(`${l} 公升 ${ml} 毫升 = 多少毫升？`, l * 1000 + ml, `1 公升 = 1000 毫升，共 ${l * 1000 + ml} 毫升。`, 100, '毫升');
    }
    case 'g3_cap_calc': {
      const a = r(300, 900), b = r(200, 800);
      return mkNum(`紅桶有 ${a} 毫升水，藍桶有 ${b} 毫升水，倒在一起共有多少毫升？`, a + b, `${a} + ${b} = ${a + b} 毫升。`, 50, '毫升');
    }
    case 'g3_frac_read': {
      const d = r(4, 10), n = r(2, d - 1);
      return mk(`一條緞帶平分成 ${d} 段，取其中 ${n} 段，是幾條緞帶？`, `${n}/${d}`, [`${n}/${d}`, `${d}/${n}`, `${n - 1}/${d}`, `${n}/${d + 1}`], `平分成 ${d} 份取 ${n} 份記為 ${n}/${d}。`);
    }
    case 'g3_frac_cmp': {
      const d = r(5, 12), a = r(1, d - 2), b = r(a + 1, d - 1);
      return mk(`${a}/${d} 和 ${b}/${d}，哪一個比較大？`, `${b}/${d}`, [`${b}/${d}`, `${a}/${d}`, '一樣大', '無法比較'], `同分母分數比較分子，${b} > ${a}，所以 ${b}/${d} 比較大。`);
    }
    case 'g3_frac_add': {
      const d = r(5, 12), a = r(1, Math.floor(d / 2)), b = r(1, d - a);
      return mk(`${a}/${d} + ${b}/${d} = ？`, `${a + b}/${d}`, [`${a + b}/${d}`, `${a + b}/${d * 2}`, `${a + b - 1}/${d}`, `${Math.abs(a - b)}/${d}`], `同分母相加，分母不變、分子相加得 ${a + b}/${d}。`);
    }
    case 'g3_frac_sub': {
      const d = r(5, 12), a = r(3, d), b = r(1, a - 1);
      return mk(`${a}/${d} - ${b}/${d} = ？`, `${a - b}/${d}`, [`${a - b}/${d}`, `${a + b}/${d}`, `${a - b}/${d - 1}`, `${a - b + 1}/${d}`], `同分母相減，分子相減得 ${a - b}/${d}。`);
    }
    case 'g3_div_2by1': {
      const d = r(2, 8), q = r(11, 24);
      return mkNum(`${d * q} ÷ ${d} = ？`, q, `${d * q} ÷ ${d} = ${q}。`);
    }
    case 'g3_div_3by1': {
      const d = r(2, 8), q = r(25, 115);
      return mkNum(`${d * q} ÷ ${d} = ？`, q, `${d * q} ÷ ${d} = ${q}。`);
    }
    case 'g3_pattern': {
      const start = r(3, 15), step = r(3, 9);
      return mkNum(`找規律填數字：${start}、${start + step}、${start + step * 2}、${start + step * 3}、（ ）`, start + step * 4, `每次加 ${step}，所以是 ${start + step * 4}。`);
    }
    case 'g3_kg_g': {
      const kg = r(1, 5), g = r(1, 9) * 100;
      return mkNum(`${kg} 公斤 ${g} 公克 = 多少公克？`, kg * 1000 + g, `1 公斤 = 1000 公克，共 ${kg * 1000 + g} 公克。`, 100, '公克');
    }
    case 'g3_weight_calc': {
      const a = r(400, 900), b = r(300, 800);
      return mkNum(`一顆西瓜重 ${a} 公克，一袋橘子重 ${b} 公克，合起來重多少公克？`, a + b, `${a} + ${b} = ${a + b} 公克。`, 50, '公克');
    }
    case 'g3_dec1_intro': {
      const n = r(1, 9), d = r(1, 9);
      return mkNum(`${n} 個 1 和 ${d} 個 0.1 合起來是多少？`, Number(`${n}.${d}`), `${n} + 0.${d} = ${n}.${d}。`, 0.1);
    }
    case 'g3_dec1_addsub': {
      const a = r(12, 65) / 10, b = r(11, 35) / 10;
      const isAdd = r(0, 1) === 1;
      const ans = MathUtil.round2(isAdd ? a + b : Math.max(a, b) - Math.min(a, b));
      return mkNum(isAdd ? `${a.toFixed(1)} + ${b.toFixed(1)} = ？` : `${Math.max(a, b).toFixed(1)} - ${Math.min(a, b).toFixed(1)} = ？`, ans, `小數點對齊計算，答案為 ${ans}。`, 0.1);
    }
    case 'g3_circle': {
      const rad = r(3, 18);
      const askDiam = r(0, 1) === 1;
      return askDiam
        ? mkNum(`一個圓的半徑是 ${rad} 公分，直徑是多少公分？`, rad * 2, `直徑 = 半徑 × 2 = ${rad * 2} 公分。`, 1, '公分')
        : mkNum(`一個圓的直徑是 ${rad * 2} 公分，半徑是多少公分？`, rad, `半徑 = 直徑 ÷ 2 = ${rad} 公分。`, 1, '公分');
    }
    case 'g3_muldiv_rel': {
      const a = r(3, 9), b = r(4, 12);
      return mkNum(`已知 ${a} × ${b} = ${a * b}，那麼 ${a * b} ÷ ${a} = ？`, b, `乘除互逆，所以商是 ${b}。`);
    }
    case 'g3_unknown_md': {
      const a = r(3, 9), b = r(4, 12);
      return mkNum(`（ ）× ${a} = ${a * b}，括號裡應該填多少？`, b, `${a * b} ÷ ${a} = ${b}。`);
    }
    case 'g3_time_hms': {
      const m = r(2, 6), s = r(10, 50);
      return mkNum(`${m} 分 ${s} 秒 = 多少秒？`, m * 60 + s, `1 分 = 60 秒，${m} × 60 + ${s} = ${m * 60 + s} 秒。`, 10, '秒');
    }
    case 'g3_time_calc': {
      const h = r(1, 4), m1 = r(15, 35), m2 = r(10, 20);
      return mkNum(`看書花了 ${m1} 分鐘，寫功課花了 ${m2} 分鐘，總共花了幾分鐘？`, m1 + m2, `${m1} + ${m2} = ${m1 + m2} 分鐘。`, 1, '分鐘');
    }
    case 'g3_table': {
      const boys = r(10, 18), girls = r(10, 18);
      return mkNum(`統計表顯示三年一班男生有 ${boys} 人、女生有 ${girls} 人，全班共有幾人？`, boys + girls, `${boys} + ${girls} = ${boys + girls} 人。`, 1, '人');
    }

    // ==================== 四年級 ====================
    case 'g4_big_num': {
      const m = r(2, 9), k = r(1, 9);
      return mkNum(`${m} 個萬和 ${k} 個千合起來是多少？`, m * 10000 + k * 1000, `${m} 萬 + ${k} 千 = ${m * 10000 + k * 1000}。`, 1000);
    }
    case 'g4_big_addsub': {
      const a = r(15, 65) * 1000, b = r(12, 35) * 1000;
      return mkNum(`${a} + ${b} = ？`, a + b, `${a} + ${b} = ${a + b}。`, 1000);
    }
    case 'g4_mul_x2': {
      const a = r(21, 95), b = r(12, 35);
      return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`, 10);
    }
    case 'g4_angle_calc': {
      const a = r(25, 110), b = r(20, 65);
      return mkNum(`兩個角拼在一起，一個是 ${a} 度，另一個是 ${b} 度，合起來是幾度？`, a + b, `${a} + ${b} = ${a + b} 度。`, 5, '度');
    }
    case 'g4_div_4by1': {
      const d = r(3, 9), q = r(210, 520);
      return mkNum(`${d * q} ÷ ${d} = ？`, q, `${d * q} ÷ ${d} = ${q}。`, 10);
    }
    case 'g4_div_by2': {
      const d = r(12, 28), q = r(8, 25);
      return mkNum(`${d * q} ÷ ${d} = ？`, q, `${d * q} ÷ ${d} = ${q}。`);
    }
    case 'g4_km_m': {
      const km = r(2, 9), m = r(1, 9) * 100;
      return mkNum(`${km} 公里 ${m} 公尺 = 多少公尺？`, km * 1000 + m, `1 公里 = 1000 公尺，共 ${km * 1000 + m} 公尺。`, 100, '公尺');
    }
    case 'g4_triangle': {
      const mode = r(0, 2);
      if (mode === 0) {
        const a = r(30, 80), b = r(30, 80);
        const c = 180 - a - b;
        if (c <= 0) return generateQuestionByTopic('g4_triangle');
        const maxA = Math.max(a, b, c);
        const ans = maxA < 90 ? '銳角三角形' : (maxA === 90 ? '直角三角形' : '鈍角三角形');
        return mk(`一個三角形的三個角分別是 ${a}°、${b}°、${c}°，它是什麼三角形？`, ans, ['銳角三角形', '直角三角形', '鈍角三角形', '正三角形'], `最大的角是 ${maxA}°，所以是${ans}。`);
      }
      if (mode === 1) {
        const s = r(3, 12), d = r(3, 12);
        if (s === d) {
          return mk(`一個三角形的三條邊長都是 ${s} 公分，它是什麼三角形？`, '正三角形', ['正三角形', '直角三角形', '鈍角三角形', '不等邊三角形'], `三條邊一樣長是正三角形。`);
        }
        return mk(`一個三角形的三條邊長是 ${s}、${s}、${d} 公分，它是什麼三角形？`, '等腰三角形', ['等腰三角形', '正三角形', '直角三角形', '梯形'], `有兩條邊一樣長是等腰三角形。`);
      }
      const bank = [
        ['有兩條邊一樣長的三角形叫做什麼？', '等腰三角形', ['等腰三角形', '直角三角形', '鈍角三角形', '平行四邊形'], '有兩條等長邊的三角形是等腰三角形。'],
        ['三個角都小於 90 度的三角形叫做什麼？', '銳角三角形', ['銳角三角形', '鈍角三角形', '直角三角形', '梯形'], '三個角都是銳角即為銳角三角形。'],
        ['有一個角是 90 度的三角形叫做什麼？', '直角三角形', ['直角三角形', '銳角三角形', '鈍角三角形', '正三角形'], '有一個直角的三角形是直角三角形。'],
        ['有一個角大於 90 度的三角形叫做什麼？', '鈍角三角形', ['鈍角三角形', '銳角三角形', '直角三角形', '正三角形'], '有一個鈍角的三角形是鈍角三角形。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g4_dec2_intro': {
      const a = r(1, 9), b = r(1, 9), c = r(1, 9);
      return mkNum(`${a} 個 1、${b} 個 0.1 和 ${c} 個 0.01 合起來是多少？`, Number(`${a}.${b}${c}`), `合起來是 ${a}.${b}${c}。`, 0.01);
    }
    case 'g4_dec2_addsub': {
      const a = r(125, 650) / 100, b = r(110, 340) / 100;
      const ans = MathUtil.round2(a + b);
      return mkNum(`${a.toFixed(2)} + ${b.toFixed(2)} = ？`, ans, `小數點對齊相加得 ${ans}。`, 0.1);
    }
    case 'g4_order_ops': {
      const a = r(10, 35), b = r(3, 9), c = r(2, 8);
      return mkNum(`${a} + ${b} × ${c} = ？`, a + b * c, `先算乘法 ${b} × ${c} = ${b * c}，再加 ${a} 得 ${a + b * c}。`);
    }
    case 'g4_order_paren': {
      const a = r(5, 15), b = r(3, 12), c = r(2, 7);
      return mkNum(`(${a} + ${b}) × ${c} = ？`, (a + b) * c, `先算括號內 ${a} + ${b} = ${a + b}，再乘 ${c} 得 ${(a + b) * c}。`);
    }
    case 'g4_frac_conv': {
      const d = r(3, 8), w = r(1, 4), rem = r(1, d - 1);
      const num = w * d + rem;
      return mk(`把假分數 ${num}/${d} 化成帶分數是多少？`, `${w} 又 ${rem}/${d}`, [`${w} 又 ${rem}/${d}`, `${w + 1} 又 ${rem}/${d}`, `${w} 又 ${rem + 1}/${d}`, `${rem} 又 ${w}/${d}`], `${num} ÷ ${d} = ${w} 餘 ${rem}，所以是 ${w} 又 ${rem}/${d}。`);
    }
    case 'g4_frac_ops': {
      const d = r(4, 9), n = r(1, d - 1), k = r(2, 5);
      return mk(`${n}/${d} × ${k} = ？`, `${n * k}/${d}`, [`${n * k}/${d}`, `${n}/${d * k}`, `${n + k}/${d}`, `${n * k}/${d * k}`], `分數乘整數，分母不變，分子乘整數得 ${n * k}/${d}。`);
    }
    case 'g4_charts': {
      const t1 = r(20, 26), t2 = r(27, 33);
      return mkNum(`折線圖顯示早上氣溫 ${t1} 度，中午上升到 ${t2} 度，氣溫上升了幾度？`, t2 - t1, `${t2} - ${t1} = ${t2 - t1} 度。`, 1, '度');
    }
    case 'g4_mul_big': {
      const a = r(120, 350), b = r(10, 40) * 10;
      return mkNum(`${a} × ${b} = ？`, a * b, `${a} × ${b} = ${a * b}。`, 100);
    }
    case 'g4_div_big': {
      const d = r(12, 35) * 10, q = r(4, 18);
      return mkNum(`${d * q} ÷ ${d} = ？`, q, `${d * q} ÷ ${d} = ${q}。`);
    }
    case 'g4_quad': {
      const bank = [
        ['只有一雙對邊平行的四邊形叫做什麼？', '梯形', ['梯形', '平行四邊形', '長方形', '菱形'], '只有一雙對邊平行的四邊形是梯形。'],
        ['兩雙對邊分別平行且四條邊一樣長、四個角都是直角的四邊形是？', '正方形', ['正方形', '梯形', '平行四邊形', '菱形'], '四邊等長且四個直角為正方形。'],
        ['兩雙對邊分別平行的四邊形叫做什麼？', '平行四邊形', ['平行四邊形', '梯形', '三角形', '五邊形'], '兩雙對邊分別平行的是平行四邊形。'],
        ['四條邊一樣長，但四個角不一定是直角的四邊形叫做什麼？', '菱形', ['菱形', '梯形', '長方形', '三角形'], '四條邊等長的四邊形是菱形。'],
        ['四個角都是直角，且對邊一樣長的四邊形叫做什麼？', '長方形', ['長方形', '梯形', '菱形', '三角形'], '四個角都是直角的四邊形是長方形。'],
        ['兩條直線相交成 90 度直角時，稱這兩條直線互相？', '垂直', ['垂直', '平行', '重疊', '傾斜'], '相交成直角的兩條直線互相垂直。'],
        ['兩條直線同時垂直於同一條直線，這兩條直線互相？', '平行', ['平行', '垂直', '相交', '重疊'], '同時垂直於同一條直線的兩條直線互相平行。'],
        ['兩條平行線之間的距離處處都怎麼樣？', '相等', ['相等', '越來越寬', '越來越窄', '不一定'], '平行線間的垂直距離處處相等。'],
        ['下面哪一種四邊形的四條邊一定一樣長？', '菱形', ['菱形', '梯形', '長方形', '平行四邊形'], '菱形和正方形的四條邊一定一樣長。'],
        ['下面哪一種四邊形只有一雙對邊平行？', '梯形', ['梯形', '長方形', '正方形', '菱形'], '梯形只有一雙對邊平行。'],
        ['平行四邊形的對角大小有什麼關係？', '相等', ['相等', '相差 90 度', '相加 90 度', '沒有關係'], '平行四邊形的兩組對角分別相等。'],
        ['平行四邊形的對邊長度有什麼關係？', '一樣長', ['一樣長', '一定不一樣長', '差 2 倍', '無法判斷'], '平行四邊形的兩雙對邊分別等長。'],
        ['正方形的兩條對角線互相？', '垂直且等長', ['垂直且等長', '平行', '不相交', '不等長'], '正方形的兩條對角線互相垂直、平分且等長。'],
        ['長方形的兩條對角線長度有什麼關係？', '一樣長', ['一樣長', '一長一短', '差 2 倍', '互相平行'], '長方形的兩條對角線等長且互相平分。'],
        ['菱形的兩條對角線互相？', '垂直', ['垂直', '平行', '不相交', '重疊'], '菱形的兩條對角線互相垂直平分。'],
        ['正方形是不是一種特殊的長方形？', '是', ['是', '不是', '只有大正方形才是', '無法判斷'], '正方形四個角都是直角，所以也是一種長方形。'],
        ['正方形是不是一種特殊的菱形？', '是', ['是', '不是', '只有小正方形才是', '無法判斷'], '正方形四條邊一樣長，所以也是一種菱形。'],
        ['長方形是不是一種平行四邊形？', '是', ['是', '不是', '只有寬等於長才是', '無法判斷'], '長方形兩雙對邊分別平行，所以是平行四邊形。'],
        ['梯形是不是平行四邊形？', '不是', ['不是', '是', '只有等腰梯形才是', '無法判斷'], '梯形只有一雙對邊平行，不是平行四邊形。'],
        ['四邊形有幾條對角線？', '2 條', ['2 條', '1 條', '4 條', '3 條'], '任何四邊形都有 2 條對角線。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g4_round_ud': {
      const n = r(121, 889);
      const ans = Math.ceil(n / 100) * 100;
      return mkNum(`把 ${n} 用「無條件進入法」取概數到百位是多少？`, ans, `${n} 進位到百位為 ${ans}。`, 100);
    }
    case 'g4_round_45': {
      const n = r(120, 889);
      const ans = Math.round(n / 100) * 100;
      return mkNum(`把 ${n} 用「四捨五入法」取概數到百位是多少？`, ans, `看十位數字四捨五入到百位得 ${ans}。`, 100);
    }
    case 'g4_pattern4': {
      if (r(0, 1) === 0) {
        const a = r(1, 9), ratio = r(2, 4);
        return mkNum(`找規律：${a}、${a * ratio}、${a * ratio * ratio}、（ ）`, a * ratio * ratio * ratio, `每一項乘以 ${ratio}，得 ${a * ratio * ratio * ratio}。`);
      }
      const start = r(2, 15), step = r(4, 12);
      return mkNum(`找規律：${start}、${start + step}、${start + step * 2}、${start + step * 3}、（ ）`, start + step * 4, `每一項加 ${step}，得 ${start + step * 4}。`);
    }
    case 'g4_dec_mul_int': {
      const a = r(12, 45) / 10, b = r(2, 8);
      const ans = MathUtil.round2(a * b);
      return mkNum(`${a.toFixed(1)} × ${b} = ？`, ans, `${a.toFixed(1)} × ${b} = ${ans}。`, 0.5);
    }
    case 'g4_perim_rect': {
      const w = r(6, 18), h = r(4, 14);
      return mkNum(`長 ${w} 公分、寬 ${h} 公分的長方形，周長是多少公分？`, (w + h) * 2, `(${w} + ${h}) × 2 = ${(w + h) * 2} 公分。`, 2, '公分');
    }
    case 'g4_area_rect': {
      const w = r(6, 18), h = r(4, 14);
      return mkNum(`長 ${w} 公分、寬 ${h} 公分的長方形，面積是多少平方公分？`, w * h, `${w} × ${h} = ${w * h} 平方公分。`, 4, '平方公分');
    }
    case 'g4_eq_frac': {
      const d = r(2, 6), n = r(1, d - 1), k = r(2, 5);
      return mk(`哪一個分數和 ${n}/${d} 等值？`, `${n * k}/${d * k}`, [`${n * k}/${d * k}`, `${n + k}/${d + k}`, `${n * k}/${d}`, `${n}/${d * k}`], `分子與分母同乘 ${k} 得 ${n * k}/${d * k}。`);
    }
    case 'g4_frac_dec': {
      const mode = r(0, 2);
      if (mode === 0) {
        const n = r(1, 9);
        return mkNum(`${n}/10 化成小數是多少？`, Number(`0.${n}`), `${n}/10 = 0.${n}。`, 0.1);
      }
      if (mode === 1) {
        const n = r(1, 99);
        if (n % 10 === 0) return generateQuestionByTopic('g4_frac_dec');
        return mkNum(`${n}/100 化成小數是多少？`, Number((n / 100).toFixed(2)), `${n}/100 = ${(n / 100).toFixed(2)}。`, 0.01);
      }
      const bank = [
        ['1/2 化成小數是多少？', '0.5', ['0.5', '0.2', '0.25', '0.12']],
        ['1/4 化成小數是多少？', '0.25', ['0.25', '0.4', '0.14', '0.5']],
        ['3/4 化成小數是多少？', '0.75', ['0.75', '0.34', '0.6', '0.43']],
        ['1/5 化成小數是多少？', '0.2', ['0.2', '0.15', '0.5', '0.25']],
        ['2/5 化成小數是多少？', '0.4', ['0.4', '0.25', '0.2', '0.5']],
        ['3/5 化成小數是多少？', '0.6', ['0.6', '0.35', '0.53', '0.3']],
        ['4/5 化成小數是多少？', '0.8', ['0.8', '0.45', '0.4', '0.54']]
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], `${q[0].split(' ')[0]} = ${q[1]}。`);
    }
    case 'g4_simplify': {
      const a = r(12, 45), b = r(25, 75), c = 100 - b;
      return mkNum(`${a} + ${b} + ${c} = ？`, a + 100, `先算 ${b} + ${c} = 100，再加 ${a} 得 ${a + 100}。`, 10);
    }
    case 'g4_time_calc4': {
      const d = r(1, 3), h = r(2, 15);
      return mkNum(`${d} 日 ${h} 小時 = 多少小時？`, d * 24 + h, `1 日 = 24 小時，${d} × 24 + ${h} = ${d * 24 + h} 小時。`, 2, '小時');
    }
    case 'g4_time_diff4': {
      const h1 = r(8, 12), h2 = r(h1 + 2, 18);
      return mkNum(`從上午 ${h1} 時到下午（24時制 ${h2} 時），經過了幾小時？`, h2 - h1, `${h2} - ${h1} = ${h2 - h1} 小時。`, 1, '小時');
    }
    case 'g4_vol_intro': {
      const l = r(2, 5), w = r(2, 4), h = r(2, 4);
      return mkNum(`用 1 立方公分積木堆成每層 ${l * w} 個、共 ${h} 層的長方體，體積是多少立方公分？`, l * w * h, `${l * w} × ${h} = ${l * w * h} 立方公分。`, 2, '立方公分');
    }

    // ==================== 五年級 ====================
    case 'g5_dec_addsub': {
      const a = r(125, 650) / 1000, b = r(110, 340) / 1000;
      const ans = Math.round((a + b) * 1000) / 1000;
      return mkNum(`${a.toFixed(3)} + ${b.toFixed(3)} = ？`, ans, `${a.toFixed(3)} + ${b.toFixed(3)} = ${ans}。`, 0.01);
    }
    case 'g5_gcd': {
      const g = pick([4, 6, 8, 9, 12]);
      const a = g * pick([2, 3]), b = g * pick([5, 7]);
      return mkNum(`${a} 和 ${b} 的最大公因數是多少？`, MathUtil.gcd(a, b), `${a} 與 ${b} 的最大公因數是 ${MathUtil.gcd(a, b)}。`);
    }
    case 'g5_mult_rule': {
      const n = r(4, 30) * 5;
      return mk(`${n} 一定是哪一個數的倍數？`, '5', ['5', '4', '7', '9'], `個位數是 0 或 5 的數一定是 5 的倍數。`);
    }
    case 'g5_lcm': {
      const a = pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18]), b = pick([6, 8, 9, 10, 12, 15, 18, 20]);
      if (a === b) return generateQuestionByTopic('g5_lcm');
      return mkNum(`${a} 和 ${b} 的最小公倍數是多少？`, MathUtil.lcm(a, b), `${a} 與 ${b} 的最小公倍數是 ${MathUtil.lcm(a, b)}。`, 2);
    }
    case 'g5_frac_reduce': {
      const g = r(2, 6), n = pick([1, 2, 3, 5]), d = pick([4, 6, 7, 8]);
      if (n >= d || MathUtil.gcd(n, d) !== 1) return generateQuestionByTopic('g5_frac_reduce');
      return mk(`把 ${n * g}/${d * g} 約分成最簡分數是多少？`, `${n}/${d}`, [`${n}/${d}`, `${n + 1}/${d}`, `${n}/${d + 1}`, `${n * 2}/${d}`], `分子分母同除以 ${g} 得 ${n}/${d}。`);
    }
    case 'g5_tri_angle': {
      const a = r(35, 80), b = r(35, 80);
      const c = 180 - a - b;
      return mkNum(`三角形的兩個內角分別是 ${a} 度和 ${b} 度，第三個角是幾度？`, c, `三角形內角和 180 度：180 - ${a} - ${b} = ${c} 度。`, 5, '度');
    }
    case 'g5_poly_sector': {
      if (r(0, 1) === 0) {
        const sides = r(4, 14);
        const ans = (sides - 2) * 180;
        return mkNum(`${sides} 邊形的內角和是多少度？`, ans, `(${sides} - 2) × 180 = ${ans} 度。`, 90, '度');
      }
      const k = pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
      const deg = 360 / k;
      return mkNum(`1/${k} 圓的扇形，圓心角是多少度？`, deg, `360 ÷ ${k} = ${deg} 度。`, 15, '度');
    }
    case 'g5_frac_add_diff': {
      const d1 = pick([2, 3, 4, 5, 6]), d2 = pick([3, 4, 5, 6, 8, 10, 12]);
      if (d1 === d2) return generateQuestionByTopic('g5_frac_add_diff');
      const n1 = r(1, d1 - 1), n2 = r(1, d2 - 1);
      const ans = MathUtil.makeFracStr(n1 * d2 + n2 * d1, d1 * d2);
      const w1 = MathUtil.makeFracStr(n1 + n2, d1 + d2);
      const w2 = MathUtil.makeFracStr(n1 * d2 + n2 * d1 + 1, d1 * d2);
      const w3 = MathUtil.makeFracStr(Math.max(1, n1 * d2 + n2 * d1 - 1), d1 * d2);
      return mk(`${n1}/${d1} + ${n2}/${d2} = ？`, ans, [ans, w1, w2, w3, '1/2', '3/4'], `先通分再相加並約分得 ${ans}。`);
    }
    case 'g5_frac_sub_diff': {
      const d1 = pick([2, 3, 4, 5, 6, 8]), d2 = pick([3, 4, 5, 6, 8, 10, 12]);
      if (d1 === d2) return generateQuestionByTopic('g5_frac_sub_diff');
      const n1 = r(1, d1 - 1), n2 = r(1, d2 - 1);
      const num = n1 * d2 - n2 * d1;
      if (num <= 0) return generateQuestionByTopic('g5_frac_sub_diff');
      const ans = MathUtil.makeFracStr(num, d1 * d2);
      const w1 = MathUtil.makeFracStr(num + 1, d1 * d2);
      const w2 = MathUtil.makeFracStr(Math.max(1, num - 1), d1 * d2);
      const w3 = MathUtil.makeFracStr(n1 + n2, d1 * d2);
      return mk(`${n1}/${d1} - ${n2}/${d2} = ？`, ans, [ans, w1, w2, w3, '1/4', '1/3'], `先通分再相減並約分得 ${ans}。`);
    }
    case 'g5_symmetry': {
      if (r(0, 1) === 0) {
        const n = r(3, 14);
        const names = { 3: '正三角形', 4: '正方形', 5: '正五邊形', 6: '正六邊形', 7: '正七邊形', 8: '正八邊形', 9: '正九邊形', 10: '正十邊形', 11: '正十一邊形', 12: '正十二邊形', 13: '正十三邊形', 14: '正十四邊形' };
        return mkNum(`${names[n]}共有幾條對稱軸？`, n, `正 ${n} 邊形有 ${n} 條對稱軸。`, 1, '條');
      }
      const bank = [
        ['長方形（非正方形）共有幾條對稱軸？', '2 條', ['2 條', '4 條', '1 條', '0 條'], '長方形有橫、直共 2 條對稱軸。'],
        ['等腰三角形（非正三角形）共有幾條對稱軸？', '1 條', ['1 條', '2 條', '3 條', '0 條'], '等腰三角形有 1 條對稱軸。'],
        ['菱形（非正方形）共有幾條對稱軸？', '2 條', ['2 條', '4 條', '1 條', '0 條'], '菱形沿兩條對角線共有 2 條對稱軸。'],
        ['等腰梯形共有幾條對稱軸？', '1 條', ['1 條', '2 條', '4 條', '0 條'], '等腰梯形有 1 條對稱軸。'],
        ['平行四邊形（非長方形、非菱形）共有幾條對稱軸？', '0 條', ['0 條', '1 條', '2 條', '4 條'], '一般平行四邊形不是線對稱圖形，有 0 條對稱軸。'],
        ['圓形共有幾條對稱軸？', '無限多條', ['無限多條', '4 條', '2 條', '1 條'], '通過圓心的每一條直線都是圓的對稱軸。'],
        ['半圓形共有幾條對稱軸？', '1 條', ['1 條', '2 條', '無限多條', '0 條'], '半圓形只有 1 條對稱軸。'],
        ['英文字母「A」有幾條對稱軸？', '1 條', ['1 條', '2 條', '0 條', '3 條'], '字母 A 左右對稱，有 1 條對稱軸。'],
        ['英文字母「H」有幾條對稱軸？', '2 條', ['2 條', '1 條', '4 條', '0 條'], '字母 H 上下與左右皆對稱，有 2 條對稱軸。'],
        ['英文字母「N」有幾條對稱軸？', '0 條', ['0 條', '1 條', '2 條', '4 條'], '字母 N 不是線對稱圖形，有 0 條對稱軸。']
      ];
      const q = pick(bank);
      return mk(q[0], q[1], q[2], q[3]);
    }
    case 'g5_distrib': {
      const k = r(4, 12), a = r(12, 38), b = 50 - a;
      return mkNum(`${a} × ${k} + ${b} × ${k} = ？`, 50 * k, `利用分配律：(${a} + ${b}) × ${k} = 50 × ${k} = ${50 * k}。`, 10);
    }
    case 'g5_area_para': {
      const b = r(5, 16), h = r(4, 12);
      return mkNum(`底 ${b} 公分、高 ${h} 公分的平行四邊形，面積是多少平方公分？`, b * h, `面積 = 底 × 高 = ${b * h} 平方公分。`, 4, '平方公分');
    }
    case 'g5_area_tri': {
      const b = r(4, 16) * 2, h = r(3, 12);
      return mkNum(`底 ${b} 公分、高 ${h} 公分的三角形，面積是多少平方公分？`, (b * h) / 2, `面積 = 底 × 高 ÷ 2 = ${(b * h) / 2} 平方公分。`, 4, '平方公分');
    }
    case 'g5_area_trap': {
      const u = r(4, 10), d = r(u + 2, 16), h = r(2, 8) * 2;
      return mkNum(`上底 ${u} 公分、下底 ${d} 公分、高 ${h} 公分的梯形，面積是多少平方公分？`, ((u + d) * h) / 2, `(${u} + ${d}) × ${h} ÷ 2 = ${((u + d) * h) / 2} 平方公分。`, 4, '平方公分');
    }
    case 'g5_solid_elem': {
      const n = r(3, 10);
      const isPrism = r(0, 1) === 0;
      const ask = r(0, 2);
      if (isPrism) {
        if (ask === 0) return mkNum(`${n} 角柱共有幾個面？`, n + 2, `${n} 角柱有 2 個底面 + ${n} 個側面 = ${n + 2} 個面。`, 1, '個面');
        if (ask === 1) return mkNum(`${n} 角柱共有幾個頂點？`, n * 2, `${n} 角柱上下底面各有 ${n} 個頂點，共 ${n * 2} 個頂點。`, 1, '個頂點');
        return mkNum(`${n} 角柱共有幾條邊？`, n * 3, `${n} 角柱有 ${n} × 3 = ${n * 3} 條邊。`, 1, '條邊');
      }
      if (ask === 0) return mkNum(`${n} 角錐共有幾個面？`, n + 1, `${n} 角錐有 1 個底面 + ${n} 個側面 = ${n + 1} 個面。`, 1, '個面');
      if (ask === 1) return mkNum(`${n} 角錐共有幾個頂點？`, n + 1, `${n} 角錐有底面 ${n} 個頂點 + 1 個尖頂 = ${n + 1} 個頂點。`, 1, '個頂點');
      return mkNum(`${n} 角錐共有幾條邊？`, n * 2, `${n} 角錐有 ${n} × 2 = ${n * 2} 條邊。`, 1, '條邊');
    }
    case 'g5_vol_box': {
      const l = r(4, 10), w = r(3, 8), h = r(2, 7);
      return mkNum(`長 ${l} 公分、寬 ${w} 公分、高 ${h} 公分的長方體，體積是多少立方公分？`, l * w * h, `${l} × ${w} × ${h} = ${l * w * h} 立方公分。`, 10, '立方公分');
    }
    case 'g5_vol_m3': {
      if (r(0, 1) === 0) {
        const m3 = r(1, 15);
        return mkNum(`${m3} 立方公尺 = 多少立方公分？`, m3 * 1000000, `1 立方公尺 = 1000000 立方公分。`, 100000, '立方公分');
      }
      const m3 = r(2, 15);
      return mkNum(`${m3 * 1000000} 立方公分 = 多少立方公尺？`, m3, `${m3 * 1000000} ÷ 1000000 = ${m3} 立方公尺。`, 1, '立方公尺');
    }
    case 'g5_frac_mul': {
      const d = pick([3, 4, 5, 6]), n = r(1, d - 1), w = d * r(2, 5);
      return mkNum(`${w} × ${n}/${d} = ？`, (w * n) / d, `先約分：${w} ÷ ${d} × ${n} = ${(w * n) / d}。`);
    }
    case 'g5_frac_mul2': {
      const d1 = pick([2, 3, 4, 5, 6, 8]), d2 = pick([2, 3, 4, 5, 6, 9]);
      const n1 = r(1, d1 - 1), n2 = r(1, d2 - 1);
      const ans = MathUtil.makeFracStr(n1 * n2, d1 * d2);
      const w1 = MathUtil.makeFracStr(n1 + n2, d1 + d2);
      const w2 = MathUtil.makeFracStr(n1 * n2 + 1, d1 * d2);
      const w3 = MathUtil.makeFracStr(n1 * d2, d1 * n2);
      return mk(`${n1}/${d1} × ${n2}/${d2} = ？`, ans, [ans, w1, w2, w3, '1/2', '1/3'], `分子乘分子、分母乘分母並約分得 ${ans}。`);
    }
    case 'g5_capacity_vol': {
      const mode = r(0, 2);
      if (mode === 0) {
        const l = r(1, 15);
        return mkNum(`內部容積是 ${l * 1000} 立方公分的容器，容量是多少公升？`, l, `1000 立方公分 = 1 公升，所以是 ${l} 公升。`, 1, '公升');
      }
      if (mode === 1) {
        const l = r(2, 12);
        return mkNum(`${l} 公升的水，體積是多少立方公分？`, l * 1000, `1 公升 = 1000 立方公分，所以是 ${l * 1000} 立方公分。`, 500, '立方公分');
      }
      const m3 = r(1, 10);
      return mkNum(`${m3} 立方公尺的水箱，可以裝多少公升的水？`, m3 * 1000, `1 立方公尺 = 1000 公升，所以是 ${m3 * 1000} 公升。`, 500, '公升');
    }
    case 'g5_dec_mul': {
      const a = r(12, 35) / 10, b = r(2, 8) / 10;
      const ans = MathUtil.round2(a * b);
      return mkNum(`${a.toFixed(1)} × ${b.toFixed(1)} = ？`, ans, `${a.toFixed(1)} × ${b.toFixed(1)} = ${ans}。`, 0.1);
    }
    case 'g5_base10': {
      const mode = r(0, 2);
      if (mode === 0) {
        const n = r(1, 12);
        return mkNum(`${n} 億是幾個千萬？`, n * 10, `1 億 = 10 個千萬，所以是 ${n * 10} 個千萬。`, 10, '個千萬');
      }
      if (mode === 1) {
        const n = r(1, 10);
        return mkNum(`${n} 兆是幾個千億？`, n * 10, `1 兆 = 10 個千億，所以是 ${n * 10} 個千億。`, 10, '個千億');
      }
      const n = r(2, 12);
      return mkNum(`${n * 10} 個千萬合起來是幾億？`, n, `10 個千萬 = 1 億，所以是 ${n} 億。`, 1, '億');
    }
    case 'g5_dec_div_int': {
      const d = r(2, 8), q = r(12, 45) / 10;
      const n = MathUtil.round2(d * q);
      return mkNum(`${n} ÷ ${d} = ？`, q, `${n} ÷ ${d} = ${q}。`, 0.2);
    }
    case 'g5_frac_to_dec': {
      const den = pick([4, 5, 8, 10, 20, 25]);
      const num = r(1, den - 1);
      if (MathUtil.gcd(num, den) !== 1) return generateQuestionByTopic('g5_frac_to_dec');
      const val = Number((num / den).toFixed(3));
      return mkNum(`把 ${num}/${den} 化成小數是多少？`, val, `分子除以分母：${num} ÷ ${den} = ${val}。`, 0.05);
    }
    case 'g5_surface_area': {
      if (r(0, 1) === 0) {
        const s = r(2, 12);
        return mkNum(`邊長 ${s} 公分的正方體，表面積是多少平方公分？`, s * s * 6, `${s} × ${s} × 6 = ${s * s * 6} 平方公分。`, 6, '平方公分');
      }
      const l = r(4, 10), w = r(3, 8), h = r(2, 7);
      const sa = 2 * (l * w + w * h + l * h);
      return mkNum(`長 ${l} 公分、寬 ${w} 公分、高 ${h} 公分的長方體，表面積是多少平方公分？`, sa, `(${l}×${w} + ${w}×${h} + ${l}×${h}) × 2 = ${sa} 平方公分。`, 4, '平方公分');
    }
    case 'g5_percent_intro': {
      const p = r(1, 19) * 5;
      if (r(0, 1) === 0) {
        return mk(`小數 ${(p / 100).toFixed(2)} 用百分率表示是多少？`, `${p}%`, [`${p}%`, `${p / 10}%`, `${100 - p}%`, `${p + 5}%`], `乘以 100 加上 % 符號即為 ${p}%。`);
      }
      return mkNum(`百分率 ${p}% 化成小數是多少？`, Number((p / 100).toFixed(2)), `${p}% = ${p} ÷ 100 = ${(p / 100).toFixed(2)}。`, 0.05);
    }
    case 'g5_percent_app': {
      const price = pick([200, 400, 500, 800, 1000]), off = pick([70, 75, 80, 85, 90]);
      const ans = (price * off) / 100;
      return mkNum(`一件原價 ${price} 元的衣服打 ${off / 10} 折（${off}%），售價是多少元？`, ans, `${price} × ${off}% = ${ans} 元。`, 20, '元');
    }
    case 'g5_time_mul': {
      const m = r(10, 25), k = r(2, 5);
      const tot = m * k;
      return mkNum(`組裝一個模型需要 ${m} 分鐘，組裝 ${k} 個共需要幾分鐘？`, tot, `${m} × ${k} = ${tot} 分鐘。`, 5, '分鐘');
    }
    case 'g5_time_div': {
      const k = r(2, 6), each = r(10, 25);
      return mkNum(`跑 ${k} 圈操場共花了 ${k * each} 秒，平均跑 1 圈需要幾秒？`, each, `${k * each} ÷ ${k} = ${each} 秒。`, 2, '秒');
    }
    case 'g5_big_unit': {
      const mode = r(0, 2);
      if (mode === 0) {
        const t = r(1, 15);
        return mkNum(`${t} 公噸 = 多少公斤？`, t * 1000, `1 公噸 = 1000 公斤，所以是 ${t * 1000} 公斤。`, 500, '公斤');
      }
      if (mode === 1) {
        const ha = r(1, 15);
        return mkNum(`${ha} 公頃 = 多少公畝？`, ha * 100, `1 公頃 = 100 公畝，所以是 ${ha * 100} 公畝。`, 50, '公畝');
      }
      const km2 = r(1, 12);
      return mkNum(`${km2} 平方公里 = 多少公頃？`, km2 * 100, `1 平方公里 = 100 公頃，所以是 ${km2 * 100} 公頃。`, 50, '公頃');
    }

    // ==================== 六年級 ====================
    case 'g6_prime': {
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const comps = [9, 12, 14, 15, 18, 21, 22, 25, 27, 28, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 69, 75, 77, 81, 85, 87, 91, 93, 95];
      const mode = r(0, 2);
      if (mode === 0) {
        const p = pick(primes);
        const others = MathUtil.shuffle(comps).slice(0, 3);
        return mk(`下面哪一個數是「質數」？`, p, [p, ...others], `${p} 只有 1 和自己兩個因數，是質數。`, `g6_prime|is_prime|${p}|${others.join(',')}`);
      }
      if (mode === 1) {
        const c = pick(comps);
        const others = MathUtil.shuffle(primes).slice(0, 3);
        return mk(`下面哪一個數是「合數」？`, c, [c, ...others], `${c} 除了 1 和自己以外還有其他因數，是合數。`, `g6_prime|is_comp|${c}|${others.join(',')}`);
      }
      const p1 = pick([2, 3, 5]), p2 = pick([3, 5, 7, 11]);
      if (p1 >= p2) return generateQuestionByTopic('g6_prime');
      const n = p1 * p2;
      return mk(`把 ${n} 做質因數分解，結果是多少？`, `${p1} × ${p2}`, [`${p1} × ${p2}`, `1 × ${n}`, `${p1} × ${p2 + 2}`, `${p1 + 1} × ${p2}`], `${n} = ${p1} × ${p2}，且 ${p1}、${p2} 都是質數。`);
    }
    case 'g6_gcd6': {
      const g = pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18]);
      const pair = pick([[2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [4, 5], [5, 7]]);
      const a = g * pair[0], b = g * pair[1];
      return mkNum(`${a} 和 ${b} 的最大公因數是多少？`, g, `用短除法可得 ${a} 與 ${b} 的最大公因數為 ${g}。`);
    }
    case 'g6_lcm6': {
      const a = pick([4, 6, 8, 9, 10, 12, 14, 15]), b = pick([6, 9, 12, 15, 16, 18, 20, 21]);
      if (a === b) return generateQuestionByTopic('g6_lcm6');
      return mkNum(`${a} 和 ${b} 的最小公倍數是多少？`, MathUtil.lcm(a, b), `${a} 與 ${b} 的最小公倍數是 ${MathUtil.lcm(a, b)}。`, 6);
    }
    case 'g6_frac_div1': {
      const d = pick([5, 7, 8, 9, 10, 11, 12]), b = r(1, 4), k = r(2, 5);
      return mkNum(`${b * k}/${d} ÷ ${b}/${d} = ？`, k, `同分母分數相除，直接分子除以分子：${b * k} ÷ ${b} = ${k}。`);
    }
    case 'g6_frac_div2': {
      const d1 = pick([2, 3, 4, 5, 6, 8]), d2 = pick([2, 3, 4, 5, 6, 8]);
      const n1 = r(1, d1 - 1), n2 = r(1, d2 - 1);
      if (d1 === d2 && n1 === n2) return generateQuestionByTopic('g6_frac_div2');
      const ans = MathUtil.makeFracStr(n1 * d2, d1 * n2);
      const w1 = MathUtil.makeFracStr(n1 * n2, d1 * d2);
      const w2 = MathUtil.makeFracStr(n1 * d2 + 1, d1 * n2);
      const w3 = MathUtil.makeFracStr(d1 * n2, n1 * d2);
      return mk(`${n1}/${d1} ÷ ${n2}/${d2} = ？`, ans, [ans, w1, w2, w3, '1', '2'], `除以分數等於乘以倒數：${n1}/${d1} × ${d2}/${n2} = ${ans}。`);
    }
    case 'g6_interval': {
      const len = pick([30, 40, 50, 60, 80, 90, 100, 120]), gap = pick([5, 10]);
      const mode = r(0, 2);
      const intervals = len / gap;
      if (mode === 0) {
        return mkNum(`長 ${len} 公尺的道路旁種樹，每隔 ${gap} 公尺種 1 棵，頭尾兩端都要種，共種幾棵？`, intervals + 1, `間隔數 ${intervals} + 1 = ${intervals + 1} 棵。`, 1, '棵');
      }
      if (mode === 1) {
        return mkNum(`長 ${len} 公尺的道路旁種樹，每隔 ${gap} 公尺種 1 棵，頭尾兩端都不種，共種幾棵？`, intervals - 1, `間隔數 ${intervals} - 1 = ${intervals - 1} 棵。`, 1, '棵');
      }
      return mkNum(`長 ${len} 公尺的道路旁種樹，每隔 ${gap} 公尺種 1 棵，一端種一端不種，共種幾棵？`, intervals, `一端種一端不種，棵數 = 間隔數 = ${intervals} 棵。`, 1, '棵');
    }
    case 'g6_dec_div': {
      const d = pick([0.2, 0.4, 0.5, 0.8]), q = r(3, 15);
      const n = MathUtil.round2(d * q);
      return mkNum(`${n} ÷ ${d} = ？`, q, `除數與被除數同乘 10 計算得 ${q}。`);
    }
    case 'g6_ratio': {
      const k = r(2, 6), a = pick([2, 3, 4]), b = pick([5, 7, 9]);
      return mk(`${a * k} : ${b * k} 的最簡整數比是多少？`, `${a} : ${b}`, [`${a} : ${b}`, `${b} : ${a}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`], `前項與後項同除以 ${k} 得 ${a} : ${b}。`);
    }
    case 'g6_prop': {
      const a = r(2, 5), b = r(3, 7), k = r(2, 6);
      return mkNum(`如果 ${a} : ${b} = ${a * k} : □，請問 □ 是多少？`, b * k, `前項乘以 ${k}，後項也要乘以 ${k}，${b} × ${k} = ${b * k}。`);
    }
    case 'g6_circum': {
      if (r(0, 1) === 0) {
        const d = r(3, 25);
        const ans = MathUtil.round2(d * 3.14);
        return mkNum(`直徑 ${d} 公分的圓，圓周長大約是多少公分？（圓周率用 3.14）`, ans, `圓周長 = 直徑 × 3.14 = ${ans} 公分。`, 3.14, '公分');
      }
      const rad = r(2, 15);
      const ans = MathUtil.round2(rad * 2 * 3.14);
      return mkNum(`半徑 ${rad} 公分的圓，圓周長大約是多少公分？（圓周率用 3.14）`, ans, `圓周長 = 半徑 × 2 × 3.14 = ${ans} 公分。`, 3.14, '公分');
    }
    case 'g6_sector_perim': {
      const rad = r(2, 15) * 2;
      if (r(0, 1) === 0) {
        const arc = MathUtil.round2(rad * 2 * 3.14 / 4);
        const ans = MathUtil.round2(arc + rad * 2);
        return mkNum(`半徑 ${rad} 公分的 1/4 圓扇形，周長大約是多少公分？（圓周率 3.14）`, ans, `弧長 ${arc} + 兩條半徑 ${rad * 2} = ${ans} 公分。`, 2, '公分');
      }
      const arc = MathUtil.round2(rad * 2 * 3.14 / 2);
      const ans = MathUtil.round2(arc + rad * 2);
      return mkNum(`半徑 ${rad} 公分的半圓（1/2 圓）扇形，周長大約是多少公分？（圓周率 3.14）`, ans, `弧長 ${arc} + 直徑 ${rad * 2} = ${ans} 公分。`, 2, '公分');
    }
    case 'g6_circle_area': {
      const rad = r(2, 22);
      const ans = MathUtil.round2(rad * rad * 3.14);
      return mkNum(`半徑 ${rad} 公分的圓，面積大約是多少平方公分？（圓周率用 3.14）`, ans, `${rad} × ${rad} × 3.14 = ${ans} 平方公分。`, 3.14, '平方公分');
    }
    case 'g6_sector_area': {
      const rad = r(2, 15) * 2;
      if (r(0, 1) === 0) {
        const ans = MathUtil.round2(rad * rad * 3.14 / 2);
        return mkNum(`半徑 ${rad} 公分的半圓（1/2 圓）面積大約是多少平方公分？（圓周率 3.14）`, ans, `${rad} × ${rad} × 3.14 ÷ 2 = ${ans} 平方公分。`, 3.14, '平方公分');
      }
      const ans = MathUtil.round2(rad * rad * 3.14 / 4);
      return mkNum(`半徑 ${rad} 公分的 1/4 圓扇形，面積大約是多少平方公分？（圓周率 3.14）`, ans, `${rad} × ${rad} × 3.14 ÷ 4 = ${ans} 平方公分。`, 3.14, '平方公分');
    }
    case 'g6_speed_basic': {
      const v = r(40, 80), t = r(2, 5);
      return mkNum(`汽車時速 ${v} 公里，行駛 ${t} 小時共走了多少公里？`, v * t, `距離 = 速率 × 時間 = ${v} × ${t} = ${v * t} 公里。`, 10, '公里');
    }
    case 'g6_scale': {
      const cm = r(3, 12), scale = pick([100, 200, 500]);
      const m = (cm * scale) / 100;
      return mkNum(`在 1 : ${scale} 的縮圖上長 ${cm} 公分，實際長度是多少公尺？`, m, `${cm} × ${scale} = ${cm * scale} 公分 = ${m} 公尺。`, 1, '公尺');
    }
    case 'g6_dec_mix': {
      const a = r(2, 6), b = r(2, 5) / 2, c = r(2, 5);
      const ans = MathUtil.round2(a + b * c);
      return mkNum(`${a} + ${b} × ${c} = ？`, ans, `先乘後加：${b} × ${c} = ${b * c}，加 ${a} 得 ${ans}。`, 0.5);
    }
    case 'g6_frac_mix': {
      const a = r(1, 8), d = pick([2, 3, 4, 5]), b = r(2, 7);
      return mkNum(`${a} + 1/${d} × ${b * d} = ？`, a + b, `先算 1/${d} × ${b * d} = ${b}，再加 ${a} 得 ${a + b}。`);
    }
    case 'g6_fracdec_mix': {
      const dec = pick([0.2, 0.25, 0.4, 0.5, 0.75, 0.8]), d = pick([2, 4, 5]), a = r(2, 9);
      const ans = MathUtil.round2(dec + a);
      return mkNum(`${dec} + 1/${d} × ${a * d} = ？`, ans, `1/${d} × ${a * d} = ${a}，加 ${dec} 得 ${ans}。`, 0.25);
    }
    case 'g6_speed_unit': {
      const mode = r(0, 2);
      if (mode === 0) {
        const mps = r(2, 25);
        return mkNum(`秒速 ${mps} 公尺，換算成分速是多少公尺？`, mps * 60, `1 分 = 60 秒，${mps} × 60 = ${mps * 60} 公尺/分。`, 30, '公尺/分');
      }
      if (mode === 1) {
        const mps = r(2, 25);
        const mpm = mps * 60;
        return mkNum(`分速 ${mpm} 公尺，換算成秒速是多少公尺？`, mps, `1 分 = 60 秒，${mpm} ÷ 60 = ${mps} 公尺/秒。`, 1, '公尺/秒');
      }
      const kph = r(1, 12) * 60;
      return mkNum(`時速 ${kph} 公里，換算成分速是多少公里？`, kph / 60, `1 小時 = 60 分鐘，${kph} ÷ 60 = ${kph / 60} 公里/分。`, 1, '公里/分');
    }
    case 'g6_speed_app': {
      const v1 = r(40, 60), v2 = r(50, 70), t = r(2, 4);
      return mkNum(`甲車時速 ${v1} 公里、乙車時速 ${v2} 公里，兩車相向而行 ${t} 小時後相遇，原來相距多少公里？`, (v1 + v2) * t, `(${v1} + ${v2}) × ${t} = ${(v1 + v2) * t} 公里。`, 20, '公里');
    }
    case 'g6_prism_vol': {
      const base = r(15, 45), h = r(4, 12);
      return mkNum(`一個柱體的底面積是 ${base} 平方公分，柱高是 ${h} 公分，體積是多少立方公分？`, base * h, `柱體體積 = 底面積 × 柱高 = ${base * h} 立方公分。`, 10, '立方公分');
    }
    case 'g6_prism_sa': {
      const l = r(4, 8), w = r(3, 6), h = r(2, 5);
      const sa = 2 * (l * w + w * h + l * h);
      return mkNum(`長 ${l}、寬 ${w}、高 ${h} 公分的長方體柱體，表面積是多少平方公分？`, sa, `2 × (${l * w} + ${w * h} + ${l * h}) = ${sa} 平方公分。`, 4, '平方公分');
    }
    case 'g6_base_cmp': {
      const base = r(20, 60), k = r(2, 5);
      return mkNum(`妹妹有 ${base} 元，哥哥的錢是妹妹的 ${k} 倍，哥哥有多少元？`, base * k, `${base} × ${k} = ${base * k} 元。`, 10, '元');
    }
    case 'g6_base_sum': {
      const base = r(20, 50), k = r(2, 4);
      return mkNum(`鉛筆 ${base} 元，書包是鉛筆的 ${k} 倍，兩樣合起來共多少元？`, base * (1 + k), `${base} × (1 + ${k}) = ${base * (1 + k)} 元。`, 10, '元');
    }
    case 'g6_base_diff': {
      const base = r(20, 50), k = r(3, 6);
      return mkNum(`原子筆 ${base} 元，鋼筆是原子筆的 ${k} 倍，鋼筆比原子筆貴多少元？`, base * (k - 1), `${base} × (${k} - 1) = ${base * (k - 1)} 元。`, 10, '元');
    }
    case 'g6_sum_diff': {
      const s = r(15, 40), diff = r(4, 14) * 2;
      const big = s + diff / 2;
      return mkNum(`兩數之和是 ${s * 2}，兩數之差是 ${diff}，比較大的數是多少？`, big, `(${s * 2} + ${diff}) ÷ 2 = ${big}。`);
    }
    case 'g6_age': {
      const child = r(8, 12), dad = child + r(24, 30), yrs = r(3, 10);
      return mkNum(`小明今年 ${child} 歲，爸爸今年 ${dad} 歲，${yrs} 年後爸爸比小明大幾歲？`, dad - child, `年齡差永遠不變：${dad} - ${child} = ${dad - child} 歲。`, 1, '歲');
    }
    case 'g6_chicken_rabbit': {
      const chick = r(3, 9), rabbit = r(3, 8);
      const heads = chick + rabbit, legs = chick * 2 + rabbit * 4;
      return mkNum(`籠子裡有雞和兔子共 ${heads} 隻，全部共有 ${legs} 隻腳，請問兔子有幾隻？`, rabbit, `假設全是雞有 ${heads * 2} 隻腳，多出的 ${legs - heads * 2} 隻腳 ÷ 2 = ${rabbit} 隻兔子。`, 1, '隻');
    }
    case 'g6_pie_chart': {
      const pct = r(1, 19) * 5;
      const deg = (360 * pct) / 100;
      if (r(0, 1) === 0) {
        return mkNum(`圓形百分圖中佔 ${pct}% 的項目，它的圓心角是幾度？`, deg, `360 × ${pct}% = ${deg} 度。`, 18, '度');
      }
      return mk(`圓形圖中圓心角是 ${deg} 度的項目，佔全部的百分之多少？`, `${pct}%`, [`${pct}%`, `${pct + 5}%`, `${Math.max(5, pct - 5)}%`, `${100 - pct}%`], `${deg} ÷ 360 = ${pct}%。`);
    }
    case 'g6_grad_mix': {
      return generateQuestionByTopic(pick(['g6_circum', 'g6_speed_basic', 'g6_chicken_rabbit', 'g6_prop', 'g6_pie_chart']));
    }
    default: {
      const a = r(5, 25), b = r(5, 25);
      return mkNum(`${a} + ${b} = ？`, a + b, `${a} + ${b} = ${a + b}。`);
    }
  }
}

/**
 * Generate a grade-aligned trick question ('trick') or word problem ('word')
 * for supported topics across Grades 1-6 (115th academic year Kang Hsuan).
 *
 * @param {string} topic Topic identifier.
 * @param {Function} r Random integer helper (min, max).
 * @param {Function} pick Random array element picker.
 * @param {Function} mk Generic question builder.
 * @param {Function} mkNum Numeric-option question builder.
 * @returns {Object|null} Question object if a special template exists, else null.
 */
function generateSpecialQuestionByTopic(topic, r, pick, mk, mkNum) {
  switch (topic) {
    // ==================== 一年級陷阱題與應用題 ====================
    case 'g1_order10': {
      if (Math.random() < 0.5) {
        const pos = r(3, 10);
        return mk(
          `排隊買冰淇淋，小明排在第 ${pos} 個，請問他「前面」有幾個人？`,
          `${pos - 1} 人`,
          [`${pos - 1} 人`, `${pos} 人`, `${pos + 1} 人`, `${Math.max(0, pos - 2)} 人`],
          `小心陷阱！排在第 ${pos} 個包含小明自己，所以他前面有 ${pos} - 1 = ${pos - 1} 個人。`,
          '',
          'trick'
        );
      }
      const front = r(2, 5), back = r(2, 5);
      const total = front + back + 1;
      return mk(
        `小朋友排隊，小美前面有 ${front} 人，後面有 ${back} 人，這排「全部」有幾人？`,
        `${total} 人`,
        [`${total} 人`, `${front + back} 人`, `${total + 1} 人`, `${front + back - 1} 人`],
        `小心陷阱！別忘記加上小美自己：${front} + ${back} + 1 = ${total} 人。`,
        '',
        'trick'
      );
    }
    case 'g1_add10':
    case 'g1_add10_word': {
      const a = r(3, 9);
      return mkNum(
        `盤子裡原本有 ${a} 顆草莓，媽媽又放進 0 顆，現在盤子裡共有幾顆草莓？`,
        a,
        `任何數加 0 都還是原來的數：${a} + 0 = ${a} 顆。`,
        1, '顆', '', 'trick'
      );
    }
    case 'g1_sub10':
    case 'g1_sub10_word': {
      const a = r(4, 9), diff = r(1, 3);
      return mkNum(
        `哥哥有 ${a} 顆彈珠，妹妹比哥哥少 ${diff} 顆，妹妹有幾顆彈珠？`,
        a - diff,
        `妹妹比較少，用減法：${a} - ${diff} = ${a - diff} 顆。`,
        1, '顆', '', 'word'
      );
    }
    case 'g1_add20':
    case 'g1_sub20':
    case 'g1_addsub20_mix': {
      if (Math.random() < 0.5) {
        const fromFront = r(4, 9), fromBack = r(4, 9);
        const total = fromFront + fromBack - 1;
        return mk(
          `排隊領點心，從前面數小華是第 ${fromFront} 個，從後面數小華是第 ${fromBack} 個，這排共有幾人？`,
          `${total} 人`,
          [`${total} 人`, `${fromFront + fromBack} 人`, `${total + 2} 人`, `${total - 1} 人`],
          `小心陷阱！小華被重複數了 2 次，要扣掉 1：${fromFront} + ${fromBack} - 1 = ${total} 人。`,
          '',
          'trick'
        );
      }
      const start = r(8, 15), off = r(2, 6), on = r(2, 6);
      return mkNum(
        `公車上原本有 ${start} 人，到站後下車 ${off} 人，又上車 ${on} 人，現在車上有幾人？`,
        start - off + on,
        `先減下車再加車上：${start} - ${off} + ${on} = ${start - off + on} 人。`,
        1, '人', '', 'word'
      );
    }
    case 'g1_money1':
    case 'g1_money2': {
      const price = r(2, 8) * 10 + r(1, 9);
      return mkNum(
        `一本貼紙賣 ${price} 元，小安付了一張 100 元鈔票，老闆要找回幾元？`,
        100 - price,
        `100 - ${price} = ${100 - price} 元。`,
        1, '元', '', 'word'
      );
    }
    case 'g1_calendar': {
      const d = r(5, 22);
      return mk(
        `今天是 5 月 ${d} 日，請問「後天」是 5 月幾日？`,
        `5 月 ${d + 2} 日`,
        [`5 月 ${d + 2} 日`, `5 月 ${d + 1} 日`, `5 月 ${d + 3} 日`, `5 月 ${d - 1} 日`],
        `小心陷阱！明天是 ${d + 1} 日，後天要再加 1 天，是 5 月 ${d + 2} 日。`,
        '',
        'trick'
      );
    }

    // ==================== 二年級陷阱題與應用題 ====================
    case 'g2_add2d':
    case 'g2_sub2d':
    case 'g2_addsub_rel': {
      if (Math.random() < 0.5) {
        const price = r(25, 65), diff = r(10, 25);
        return mkNum(
          `文具店的鉛筆盒賣 ${price} 元，比水壺「便宜」${diff} 元，請問一個水壺賣幾元？`,
          price + diff,
          `小心陷阱！鉛筆盒比水壺便宜，代表水壺比較貴，要用加法：${price} + ${diff} = ${price + diff} 元。`,
          1, '元', '', 'trick'
        );
      }
      const a = r(30, 60), b = r(10, 25);
      return mkNum(
        `小美原本要算「${a} - ${b}」，結果不小心看錯算成「${a} + ${b}」，算出的答案比正確答案多了多少？`,
        b * 2,
        `小心陷阱！少減了 ${b} 又多加了 ${b}，總共多了 ${b} + ${b} = ${b * 2}。`,
        1, '', '', 'trick'
      );
    }
    case 'g2_cm':
    case 'g2_m_cm':
    case 'g2_m_cm_calc': {
      const s = r(2, 6), len = r(4, 11);
      const e = s + len;
      return mk(
        `用斷掉的尺量橡皮擦，起點對齊刻度 ${s} 公分，終點對齊刻度 ${e} 公分，橡皮擦長幾公分？`,
        `${len} 公分`,
        [`${len} 公分`, `${e} 公分`, `${len + 1} 公分`, `${e + s} 公分`],
        `小心陷阱！不是從 0 開始量，要把終點減起點：${e} - ${s} = ${len} 公分。`,
        '',
        'trick'
      );
    }
    case 'g2_mul_25':
    case 'g2_mul_48':
    case 'g2_mul_36':
    case 'g2_mul_79':
    case 'g2_mul_all': {
      const frogs = r(2, 7);
      const legs = frogs * 4 + 2;
      return mk(
        `池塘邊有 ${frogs} 隻青蛙（每隻 4 條腿）和 1 隻小鴨（2 條腿），牠們全部共有幾條腿？`,
        `${legs} 條`,
        [`${legs} 條`, `${frogs * 4} 條`, `${(frogs + 1) * 4} 條`, `${frogs * 4 + 6} 條`],
        `小心陷阱！小鴨只有 2 條腿，不是 4 條：${frogs} × 4 + 2 = ${legs} 條。`,
        '',
        'trick'
      );
    }
    case 'g2_mul_1010': {
      const a = r(4, 9), b = r(2, 8);
      return mk(
        `算算看：${a} × 0 + ${b} = ？`,
        String(b),
        [String(b), String(a + b), '0', String(a * b)],
        `小心陷阱！任何數乘以 0 都是 0，所以 0 + ${b} = ${b}。`,
        '',
        'trick'
      );
    }
    case 'g2_ymd': {
      return mk(
        `一年之中，共有幾個「大月」（有 31 天的月份）？`,
        `7 個`,
        [`7 個`, `6 個`, `5 個`, `8 個`],
        `大月有 1、3、5、7、8、10、12 月，共有 7 個（7 月和 8 月都是大月喔！）。`,
        '',
        'trick'
      );
    }
    case 'g2_frac_unit':
    case 'g2_frac_cmp': {
      const a = r(3, 6), b = r(a + 2, 10);
      return mk(
        `同一個大披薩，小明吃了 1/${a} 個，小華吃了 1/${b} 個，請問誰吃得比較多？`,
        `小明`,
        [`小明`, `小華`, `一樣多`, `無法比較`],
        `小心陷阱！平分的份數越少，每一份就越大，所以 1/${a} > 1/${b}，小明吃得比較多。`,
        '',
        'trick'
      );
    }

    // ==================== 三年級陷阱題與應用題 ====================
    case 'g3_mm': {
      const cm = r(2, 9), mm = r(3, 9);
      const ans = cm * 10 + mm;
      return mk(
        `把長 ${cm} 公分和長 ${mm} 毫米的兩條紙條接在一起（不重疊），總長是多少毫米？`,
        `${ans} 毫米`,
        [`${ans} 毫米`, `${cm + mm} 毫米`, `${cm * 100 + mm} 毫米`, `${ans + 10} 毫米`],
        `小心單位不同！${cm} 公分 = ${cm * 10} 毫米，${cm * 10} + ${mm} = ${ans} 毫米。`,
        '',
        'trick'
      );
    }
    case 'g3_div_rem': {
      const b = r(4, 8), q = r(4, 9), rem = r(1, b - 1);
      const total = b * q + rem;
      return mk(
        `有 ${total} 顆蘋果，每 ${b} 顆裝成 1 袋，如果要「全部裝完」，最少需要幾個袋子？`,
        `${q + 1} 個`,
        [`${q + 1} 個`, `${q} 個`, `${q + 2} 個`, `${q - 1} 個`],
        `小心陷阱！${total} ÷ ${b} = ${q} 袋...餘 ${rem} 顆，剩下的 ${rem} 顆也要再裝 1 袋，所以共需 ${q + 1} 個袋子。`,
        '',
        'trick'
      );
    }
    case 'g3_l_ml':
    case 'g3_cap_calc': {
      const l = r(1, 5), ml = r(2, 9) * 10;
      const ans = l * 1000 + ml;
      return mk(
        `${l} 公升 ${ml} 毫升等於多少毫升？`,
        `${ans} 毫升`,
        [`${ans} 毫升`, `${l * 100 + ml} 毫升`, `${l * 1000 + ml * 10} 毫升`, `${l * 1000 + ml * 100} 毫升`],
        `小心補零！1 公升 = 1000 毫升，${l} 公升 ${ml} 毫升 = ${l * 1000} + ${ml} = ${ans} 毫升。`,
        '',
        'trick'
      );
    }
    case 'g3_kg_g':
    case 'g3_weight_calc': {
      if (Math.random() < 0.5) {
        return mk(
          `1 公斤的鐵塊和 1000 公克的棉花，哪一個比較重？`,
          `一樣重`,
          [`一樣重`, `1 公斤的鐵塊`, `1000 公克的棉花`, `無法比較`],
          `小心陷阱！1 公斤 = 1000 公克，兩者重量完全一樣重。`,
          '',
          'trick'
        );
      }
      const bottle = r(120, 250), water = r(350, 650);
      return mkNum(
        `一個空水壺重 ${bottle} 公克，裝滿水後共重 ${bottle + water} 公克，請問裡面的水重多少公克？`,
        water,
        `總重減去空瓶重：${bottle + water} - ${bottle} = ${water} 公克。`,
        10, '公克', '', 'word'
      );
    }
    case 'g3_circle': {
      const rad = r(4, 15), dia = rad * 2;
      return mk(
        `有一個圓的「直徑」是 ${dia} 公分，請問它的「半徑」是多少公分？`,
        `${rad} 公分`,
        [`${rad} 公分`, `${dia * 2} 公分`, `${dia} 公分`, `${rad + 2} 公分`],
        `小心看清楚題目問的是半徑！半徑 = 直徑 ÷ 2 = ${dia} ÷ 2 = ${rad} 公分。`,
        '',
        'trick'
      );
    }

    // ==================== 四年級陷阱題與應用題 ====================
    case 'g4_km_m': {
      const km = r(2, 8), m = r(3, 9) * 10;
      const ans = km * 1000 + m;
      return mk(
        `${km} 公里 ${m} 公尺等於多少公尺？`,
        `${ans} 公尺`,
        [`${ans} 公尺`, `${km * 100 + m} 公尺`, `${km * 1000 + m * 10} 公尺`, `${km + m} 公尺`],
        `小心補零！1 公里 = 1000 公尺，${km} 公里 ${m} 公尺 = ${km * 1000} + ${m} = ${ans} 公尺。`,
        '',
        'trick'
      );
    }
    case 'g4_order_ops':
    case 'g4_order_paren': {
      const a = r(10, 30), b = r(3, 8), c = r(2, 6);
      const ans = a + b * c;
      const wrong = (a + b) * c;
      return mk(
        `計算：${a} + ${b} × ${c} = ？`,
        String(ans),
        [String(ans), String(wrong), String(a + b + c), String(ans + c)],
        `小心陷阱！四則運算要「先乘除，後加減」：先算 ${b} × ${c} = ${b * c}，再算 ${a} + ${b * c} = ${ans}。`,
        '',
        'trick'
      );
    }
    case 'g4_round_ud':
    case 'g4_round_45': {
      const tens = r(3, 9) * 10;
      const maxVal = tens + 4;
      return mk(
        `有一個整數，用「四捨五入法」取概數到十位後是 ${tens}，請問這個整數「最大」可能是多少？`,
        String(maxVal),
        [String(maxVal), String(tens + 5), String(tens + 9), String(tens - 1)],
        `小心陷阱！個位數要「捨去」最大只能是 4（如果是 5 就會進位成 ${tens + 10}），所以最大是 ${maxVal}。`,
        '',
        'trick'
      );
    }
    case 'g4_perim_rect':
    case 'g4_area_rect': {
      const k = pick([2, 3]);
      return mk(
        `把一個正方形的邊長變成原來的 ${k} 倍，它的「面積」會變成原來的幾倍？`,
        `${k * k} 倍`,
        [`${k * k} 倍`, `${k} 倍`, `${k * k + 2} 倍`, `${k * k * k} 倍`],
        `小心陷阱！正方形面積 = 邊長 × 邊長，邊長變 ${k} 倍，面積會變 ${k} × ${k} = ${k * k} 倍。`,
        '',
        'trick'
      );
    }

    // ==================== 五年級陷阱題與應用題 ====================
    case 'g5_gcd': {
      const g = pick([4, 6, 8, 12]);
      const a = g * 2, b = g * 3;
      return mkNum(
        `老師把 ${a} 顆蘋果和 ${b} 顆橘子平分給小朋友，每個人分到的蘋果一樣多、橘子也一樣多，最多可以分給幾位小朋友？`,
        g,
        `求 ${a} 和 ${b} 的最大公因數，結果是 ${g} 位小朋友。`,
        1, '位', '', 'word'
      );
    }
    case 'g5_lcm': {
      const [a, b] = pick([[4, 6], [6, 8], [6, 9], [8, 12], [5, 6]]);
      const ans = MathUtil.lcm(a, b);
      return mkNum(
        `小明每 ${a} 天去圖書館一次，小華每 ${b} 天去一次，今天兩人一起去圖書館，最快幾天後會再一起去？`,
        ans,
        `求 ${a} 和 ${b} 的最小公倍數，最快 ${ans} 天後會再一起去。`,
        1, '天', '', 'word'
      );
    }
    case 'g5_tri_angle': {
      const a = r(3, 6), b = r(3, 6), badC = a + b;
      return mk(
        `下列哪一組長度的吸管「不能」圍成一個三角形？`,
        `${a}cm、${b}cm、${badC}cm`,
        [
          `${a}cm、${b}cm、${badC}cm`,
          `${a}cm、${b}cm、${badC - 1}cm`,
          `${a + 1}cm、${b + 1}cm、${badC}cm`,
          `${a + 2}cm、${b + 2}cm、${badC}cm`
        ],
        `小心三角形邊長性質！任意兩邊之和必須「大於」第三邊，${a} + ${b} = ${badC} 並沒有大於第三邊，所以圍不成三角形。`,
        '',
        'trick'
      );
    }
    case 'g5_area_tri': {
      const base = r(4, 12) * 2, h = r(3, 10);
      const area = (base * h) / 2;
      return mk(
        `一個三角形的底是 ${base} 公分、高是 ${h} 公分，面積是多少平方公分？`,
        `${area} 平方公分`,
        [`${area} 平方公分`, `${base * h} 平方公分`, `${area + base} 平方公分`, `${base + h} 平方公分`],
        `別忘記三角形面積要除以 2！${base} × ${h} ÷ 2 = ${area} 平方公分。`,
        '',
        'trick'
      );
    }
    case 'g5_percent_intro':
    case 'g5_percent_app': {
      if (Math.random() < 0.5) {
        return mk(
          `一件外套先「漲價 10%」，隔天再「降價 10%」，請問最後的價錢和原價相比如何？`,
          `比原價便宜`,
          [`比原價便宜`, `和原價一樣`, `比原價貴`, `無法判斷`],
          `小心陷阱！假設原價 100 元，漲 10% 變 110 元，再降 10% 是 110 × 0.9 = 99 元，比原價便宜！`,
          '',
          'trick'
        );
      }
      const orig = r(4, 12) * 100;
      const off = orig * 0.2;
      return mk(
        `一雙球鞋原價 ${orig} 元，週年慶「打八折」，請問「便宜了」多少元？`,
        `${off} 元`,
        [`${off} 元`, `${orig - off} 元`, `${orig * 0.3} 元`, `${orig * 0.1} 元`],
        `小心題目問的是「便宜了」多少元！打八折是付 80%，便宜了 20%，${orig} × 0.2 = ${off} 元。`,
        '',
        'trick'
      );
    }

    // ==================== 六年級陷阱題與應用題 ====================
    case 'g6_prime': {
      return mk(
        `關於質數與合數，請問「最小的質數」是哪一個數？`,
        `2`,
        [`2`, `1`, `3`, `0`],
        `小心陷阱！1 既不是質數也不是合數，最小的質數是 2（也是唯一的偶數質數）。`,
        '',
        'trick'
      );
    }
    case 'g6_interval': {
      const gap = pick([5, 10, 20]), segs = r(5, 12);
      const len = gap * segs;
      const both = Math.random() < 0.5;
      const ans = both ? segs + 1 : segs - 1;
      const modeText = both ? '兩端都種' : '兩端都不種';
      return mk(
        `在長 ${len} 公尺的馬路一旁種樹，每隔 ${gap} 公尺種 1 棵，如果「${modeText}」，共種了幾棵樹？`,
        `${ans} 棵`,
        [`${ans} 棵`, `${segs} 棵`, `${both ? segs - 1 : segs + 1} 棵`, `${segs + 2} 棵`],
        `小心植樹問題！間隔數 = ${len} ÷ ${gap} = ${segs}，${modeText}要 ${both ? '加 1' : '減 1'}，共 ${ans} 棵。`,
        '',
        'trick'
      );
    }
    case 'g6_sector_perim': {
      const rad = pick([5, 10, 20]);
      const arc = MathUtil.round2(rad * 3.14);
      const total = MathUtil.round2(arc + rad * 2);
      return mk(
        `一個半徑 ${rad} 公分的「半圓」，它的「周長」大約是多少公分？（圓周率用 3.14）`,
        `${total} 公分`,
        [`${total} 公分`, `${arc} 公分`, `${MathUtil.round2(rad * 2 * 3.14)} 公分`, `${MathUtil.round2(arc + rad)} 公分`],
        `小心陷阱！半圓周長 = 圓周長的一半 + 一條直徑 = ${arc} + ${rad * 2} = ${total} 公分。`,
        '',
        'trick'
      );
    }
    case 'g6_speed_app': {
      // 上山 2 km/h、下山 6 km/h -> 調和平均 3 km/h (非 4 km/h)
      const [v1, v2, avg] = pick([[2, 6, 3], [3, 6, 4], [4, 12, 6], [6, 12, 8]]);
      return mk(
        `登山步道單程長 12 公里，上山時速 ${v1} 公里，原路下山時速 ${v2} 公里，請問往返的「平均時速」是多少公里？`,
        `${avg} 公里/時`,
        [`${avg} 公里/時`, `${(v1 + v2) / 2} 公里/時`, `${v1 + v2} 公里/時`, `${avg - 1} 公里/時`],
        `小心陷阱！平均速率不能直接把兩個速率相加除以 2，必須用「總距離 ÷ 總時間」= 24 ÷ (${12 / v1} + ${12 / v2}) = ${avg} 公里/時。`,
        '',
        'trick'
      );
    }
    case 'g6_base_sum': {
      const mult = r(2, 5), base = r(30, 80) * 10;
      const sum = base * (mult + 1);
      return mkNum(
        `哥哥的存款是弟弟的 ${mult} 倍，兩人共有 ${sum} 元，請問弟弟有多少元？`,
        base,
        `小心陷阱！弟弟是 1 份，哥哥是 ${mult} 份，兩人共有 ${mult + 1} 份：${sum} ÷ (${mult} + 1) = ${base} 元。`,
        10, '元', '', 'word'
      );
    }
    default:
      return null;
  }
}

// 為指定關卡產生 10 題不重複題目（若上次失敗，必含錯題且其餘題目不與上次重複）
function buildStageQuestions(grade, node, retryRecord) {
  const TARGET = 10;
  const questions = [];
  const usedKeys = new Set();
  const prevKeys = new Set(retryRecord && retryRecord.prevKeys ? retryRecord.prevKeys : []);

  // 1. 若有上次導致失敗的題目，優先加入並標記必考
  if (retryRecord && Array.isArray(retryRecord.failedQuestions)) {
    for (const fq of retryRecord.failedQuestions) {
      if (questions.length < TARGET && !usedKeys.has(fq.key)) {
        questions.push({
          ...fq,
          options: MathUtil.makeChoiceOptions(fq.answer, fq.options),
          isRetryMust: true
        });
        usedKeys.add(fq.key);
      }
    }
  }

  // 2. 補齊至 20 題，優先避開上次失敗場次的舊題目
  let attempts = 0;
  while (questions.length < TARGET && attempts < 1200) {
    attempts++;
    const topic = MathUtil.pick(node.topics);
    const q = generateQuestionByTopic(topic);
    if (usedKeys.has(q.key)) continue;
    if (attempts < 700 && prevKeys.has(q.key)) continue;
    usedKeys.add(q.key);
    questions.push({ ...q, isRetryMust: false });
  }

  // 若題型空間極小，從本關主題重新抽題並加上唯一鍵補足 20 題（絕不混入無關題型）
  let padIdx = 0;
  while (questions.length < TARGET) {
    const topic = MathUtil.pick(node.topics);
    const q = generateQuestionByTopic(topic);
    padIdx++;
    const key = `${q.key}_pad_${padIdx}`;
    questions.push({
      ...q,
      key,
      options: MathUtil.shuffle(q.options),
      isRetryMust: false
    });
  }

  return MathUtil.shuffle(questions);
}

/*************************************************************************
 * 6. 遊戲狀態與自動存檔管理器（本地 localStorage + 雲端 CloudStorage）
 *************************************************************************/
const STORAGE_KEY = 'math_adventure_island_v2_juguang';

const State = {
  data: null,

  createDefault() {
    const grades = {};
    for (let g = 1; g <= 6; g++) {
      grades[g] = {
        unlockedIndex: 0,      // 相容舊欄位
        sem1Unlocked: 0,       // 上學期最新解鎖關卡索引 (0~35)
        sem2Unlocked: STAGES_PER_SEMESTER,      // 下學期最新解鎖關卡索引 (36~71)，預設直接解鎖下學期第 1 關！
        cleared: {},           // { stageIdx: { stars, bestScore, clearCount } }
        retries: {}            // { stageIdx: { failedQuestions, prevKeys } }
      };
    }
    return {
      totalSteps: 0,
      totalScore: 0,
      grades
    };
  },

  normalize(raw) {
    const def = this.createDefault();
    if (!raw || typeof raw !== 'object') return def;
    def.totalSteps = Number(raw.totalSteps) || 0;
    def.totalScore = Number(raw.totalScore) || 0;
    for (let g = 1; g <= 6; g++) {
      const src = raw.grades && raw.grades[g];
      if (src) {
        const s1 = typeof src.sem1Unlocked === 'number' ? src.sem1Unlocked : 0;
        const s2 = typeof src.sem2Unlocked === 'number' ? src.sem2Unlocked : STAGES_PER_SEMESTER;
        const sem1Unlocked = Math.min(STAGES_PER_SEMESTER - 1, Math.max(0, s1));
        const sem2Unlocked = Math.min(STAGES_PER_GRADE - 1, Math.max(STAGES_PER_SEMESTER, s2));
        def.grades[g].sem1Unlocked = sem1Unlocked;
        def.grades[g].sem2Unlocked = sem2Unlocked;
        def.grades[g].unlockedIndex = Math.max(sem1Unlocked, sem2Unlocked);

        const isIndexUnlocked = (idx) => {
          if (!Number.isInteger(idx) || idx < 0 || idx >= STAGES_PER_GRADE) return false;
          return idx < STAGES_PER_SEMESTER ? idx <= sem1Unlocked : idx <= sem2Unlocked;
        };

        const filteredCleared = {};
        if (src.cleared && typeof src.cleared === 'object') {
          for (const [key, val] of Object.entries(src.cleared)) {
            const idx = Number(key);
            if (isIndexUnlocked(idx)) filteredCleared[idx] = val;
          }
        }
        const filteredRetries = {};
        if (src.retries && typeof src.retries === 'object') {
          for (const [key, val] of Object.entries(src.retries)) {
            const idx = Number(key);
            if (isIndexUnlocked(idx)) filteredRetries[idx] = val;
          }
        }
        def.grades[g].cleared = filteredCleared;
        def.grades[g].retries = filteredRetries;
      }
    }
    return def;
  },

  loadLocal() {
    let localData = null;
    try {
      const str = localStorage.getItem(STORAGE_KEY);
      if (str) localData = JSON.parse(str);
    } catch (e) {}
    this.data = this.normalize(localData);
  },

  async syncFromCloud() {
    if (!window.CloudStorage) return false;
    try {
      const cloudData = await Promise.race([
        window.CloudStorage.loadProgress(),
        new Promise(resolve => setTimeout(() => resolve(null), 3000))
      ]);
      if (cloudData) {
        const normCloud = this.normalize(cloudData);
        if (normCloud.totalSteps > this.data.totalSteps || normCloud.totalScore > this.data.totalScore) {
          this.data = normCloud;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data)); } catch (e) {}
          return true;
        }
      }
    } catch (e) {}
    return false;
  },

  async save() {
    const statusEl = document.getElementById('nav-save-status');
    if (statusEl) statusEl.textContent = '☁️ 存檔中...';
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {}
    if (window.CloudStorage) {
      try {
        await window.CloudStorage.saveProgress(this.data);
      } catch (e) {}
    }
    if (statusEl) {
      statusEl.textContent = '☁️ 已自動存檔';
      setTimeout(() => {
        if (statusEl) statusEl.textContent = '☁️ 自動存檔';
      }, 2200);
    }
  },

  resetAll() {
    this.data = this.createDefault();
    this.save();
  },

  getSemesterUnlockedIndex(grade, semester) {
    const gs = this.data.grades[grade];
    return semester === 1 ? gs.sem1Unlocked : gs.sem2Unlocked;
  },

  isStageUnlocked(grade, stageIdx) {
    if (!Number.isInteger(stageIdx) || stageIdx < 0 || stageIdx >= STAGES_PER_GRADE) {
      return false;
    }
    if (stageIdx < STAGES_PER_SEMESTER) {
      return stageIdx <= this.getSemesterUnlockedIndex(grade, 1);
    }
    return stageIdx <= this.getSemesterUnlockedIndex(grade, 2);
  },

  getSemesterClearedCount(grade, semester) {
    const gs = this.data.grades[grade];
    const start = semester === 1 ? 0 : STAGES_PER_SEMESTER;
    let count = 0;
    for (let i = start; i < start + STAGES_PER_SEMESTER; i++) {
      if (gs.cleared[i]) count++;
    }
    return count;
  },

  getGradeClearedCount(grade) {
    return Object.keys(this.data.grades[grade].cleared || {}).length;
  },

  getLevel() {
    return Math.floor(this.data.totalSteps / 10) + 1;
  },

  getStepsToNextLevel() {
    return 10 - (this.data.totalSteps % 10);
  }
};

/*************************************************************************
 * 7. 煙火彩紙慶祝 Canvas 特效
 *************************************************************************/
const Confetti = {
  running: false,
  launch(durationMs = 2400) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove('hidden');

    const colors = ['#f59e0b', '#10b981', '#0ea5e9', '#f43f5e', '#a855f7', '#eab308'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 200,
      w: 7 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const startTime = performance.now();
    this.running = true;

    const tick = (now) => {
      if (!this.running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (now - startTime < durationMs) {
        requestAnimationFrame(tick);
      } else {
        this.running = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.add('hidden');
      }
    };
    requestAnimationFrame(tick);
  }
};

/*************************************************************************
 * 8. 主應用程式控制器 (App)
 *************************************************************************/
const App = {
  _started: false,
  view: 'home',          // 'home' | 'semester' | 'map' | 'quiz'
  currentGrade: 1,
  currentSemester: 1,
  selectedStageIdx: 0,
  pendingMoveAnim: null, // { grade, semester, fromIdx, toIdx }
  quiz: null,

  async init() {
    PWAManager.init();
    State.loadLocal();
    UI.updateTopBar();
    UI.renderHome();

    // 背景非同步同步雲端進度，絕不阻塞畫面渲染與按鈕點擊
    const updated = await State.syncFromCloud();
    if (updated) {
      UI.updateTopBar();
      if (this.view === 'home') UI.renderHome();
    }
  },

  goHome() {
    if (typeof MathExplainer !== 'undefined') MathExplainer.stop();
    AudioEngine.playClick();
    this.view = 'home';
    this.quiz = null;
    UI.updateTopBar();
    UI.renderHome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openSemesterSelect(grade) {
    AudioEngine.playClick();
    this.view = 'semester';
    this.currentGrade = grade;
    this.quiz = null;
    UI.updateTopBar();
    UI.renderSemesterSelect(grade);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openGradeMap(grade, semester = 1, playMoveIfPending = false) {
    AudioEngine.playClick();
    this.view = 'map';
    this.currentGrade = grade;
    this.currentSemester = semester;
    this.quiz = null;
    this.selectedStageIdx = State.getSemesterUnlockedIndex(grade, semester);
    UI.updateTopBar();
    UI.renderMap(grade, semester, playMoveIfPending);
  },

  goBack() {
    if (typeof MathExplainer !== 'undefined') MathExplainer.stop();
    AudioEngine.playClick();
    if (this.view === 'quiz') {
      this.openGradeMap(this.currentGrade, this.currentSemester);
    } else if (this.view === 'map') {
      this.openSemesterSelect(this.currentGrade);
    } else if (this.view === 'semester') {
      this.goHome();
    } else {
      this.goHome();
    }
  },

  handleMapNodeClick(stageIdx) {
    AudioEngine.playClick();
    this.selectedStageIdx = stageIdx;
    UI.renderMapInfoPanel(this.currentGrade, stageIdx);

    if (State.isStageUnlocked(this.currentGrade, stageIdx)) {
      this.startStage(this.currentGrade, stageIdx);
    } else {
      UI.showToast('🔒 請先通過前面一關，就能解鎖這關喔！');
    }
  },

  startStage(grade, stageIdx) {
    if (!State.isStageUnlocked(grade, stageIdx)) {
      UI.showToast('🔒 請先通過前面一關，就能解鎖這關喔！');
      return;
    }
    AudioEngine.playClick();
    const node = CURRICULUM[grade][stageIdx];
    const gState = State.data.grades[grade];
    const retryRecord = gState.retries[stageIdx] || null;
    const isReplay = Boolean(gState.cleared[stageIdx]);
    const questions = buildStageQuestions(grade, node, retryRecord);

    this.view = 'quiz';
    this.currentGrade = grade;
    this.currentSemester = node.semester;
    this.quiz = {
      grade,
      stageIdx,
      node,
      questions,
      currentQ: 0,
      hearts: 2,
      correctCount: 0,
      wrongQuestions: [],
      selectedOption: null,
      answered: false,
      lastCorrect: null,
      isReplay,
      hasRetryMust: Boolean(retryRecord && retryRecord.failedQuestions && retryRecord.failedQuestions.length > 0)
    };
    UI.updateTopBar();
    UI.renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  selectOption(optIndex) {
    const qz = this.quiz;
    if (!qz || qz.answered) return;
    AudioEngine.playClick();
    qz.selectedOption = optIndex;
    UI.renderQuiz();
  },

  confirmAnswer() {
    const qz = this.quiz;
    if (!qz || qz.answered || qz.selectedOption === null) return;
    const q = qz.questions[qz.currentQ];
    const chosen = q.options[qz.selectedOption];
    const isCorrect = chosen === q.answer;

    qz.answered = true;
    qz.lastCorrect = isCorrect;

    if (isCorrect) {
      qz.correctCount++;
      AudioEngine.playCorrect();
    } else {
      qz.hearts--;
      qz.wrongQuestions.push(q);
      AudioEngine.playWrong();
    }

    UI.renderQuiz();
  },

  nextQuestion() {
    const qz = this.quiz;
    if (!qz || !qz.answered) return;
    if (typeof MathExplainer !== 'undefined') MathExplainer.stop();
    AudioEngine.playClick();

    // 若 2 顆愛心耗盡（答錯第 2 題）即判定挑戰失敗
    if (qz.hearts <= 0) {
      this.handleStageFail();
      return;
    }

    if (qz.currentQ + 1 >= qz.questions.length) {
      this.handleStageVictory();
      return;
    }

    qz.currentQ++;
    qz.selectedOption = null;
    qz.answered = false;
    qz.lastCorrect = null;
    UI.renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  handleStageFail() {
    const qz = this.quiz;
    const gState = State.data.grades[qz.grade];
    gState.retries[qz.stageIdx] = {
      failedQuestions: qz.wrongQuestions.map(q => ({
        key: q.key,
        text: q.text,
        answer: q.answer,
        options: q.options,
        explanation: q.explanation,
        topic: q.topic,
        tag: q.tag,
        lessonSteps: q.lessonSteps
      })),
      prevKeys: qz.questions.map(q => q.key)
    };
    State.save();
    UI.openFailModal(qz);
  },

  handleStageVictory() {
    const qz = this.quiz;
    const gState = State.data.grades[qz.grade];
    const isFirstClear = !gState.cleared[qz.stageIdx];
    const prevLevel = State.getLevel();

    // 清除該關錯題紀錄
    delete gState.retries[qz.stageIdx];

    // 計算星等與積分（無失誤 3 星，失誤 1 次 2 星）
    const stars = qz.hearts === 2 ? 3 : 2;
    const baseScore = qz.node.isChallenge ? 300 : 200;
    const bonus = qz.hearts === 2 ? 100 : 40;
    const earnedScore = isFirstClear ? (baseScore + bonus) : Math.round((baseScore + bonus) * 0.5);

    const prev = gState.cleared[qz.stageIdx];
    const isNewBest = Boolean(prev && earnedScore > prev.bestScore);
    gState.cleared[qz.stageIdx] = {
      stars: prev ? Math.max(prev.stars, stars) : stars,
      bestScore: prev ? Math.max(prev.bestScore, earnedScore) : earnedScore,
      clearCount: (prev && prev.clearCount ? prev.clearCount : (prev ? 1 : 0)) + 1
    };

    State.data.totalScore += earnedScore;

    let justFinishedSem1 = false;
    let justFinishedSem2 = false;

    if (isFirstClear) {
      State.data.totalSteps += 1;
      const sem = qz.node.semester;
      if (sem === 1) {
        if (qz.stageIdx < STAGES_PER_SEMESTER - 1 && gState.sem1Unlocked <= qz.stageIdx) {
          gState.sem1Unlocked = qz.stageIdx + 1;
          this.pendingMoveAnim = { grade: qz.grade, semester: 1, fromIdx: qz.stageIdx, toIdx: qz.stageIdx + 1 };
        } else if (qz.stageIdx === STAGES_PER_SEMESTER - 1) {
          justFinishedSem1 = true;
        }
      } else {
        if (qz.stageIdx < STAGES_PER_GRADE - 1 && gState.sem2Unlocked <= qz.stageIdx) {
          gState.sem2Unlocked = qz.stageIdx + 1;
          this.pendingMoveAnim = { grade: qz.grade, semester: 2, fromIdx: qz.stageIdx, toIdx: qz.stageIdx + 1 };
        } else if (qz.stageIdx === STAGES_PER_GRADE - 1) {
          justFinishedSem2 = true;
        }
      }
    }

    const newLevel = State.getLevel();
    const leveledUp = newLevel > prevLevel;
    const justFinishedGrade = isFirstClear && State.getGradeClearedCount(qz.grade) === STAGES_PER_GRADE;

    State.save();
    UI.updateTopBar();

    if (leveledUp) {
      AudioEngine.playLevelUp();
    } else {
      AudioEngine.playVictory();
    }
    Confetti.launch(2600);

    if (justFinishedGrade) {
      UI.openGradeCompleteModal(qz, earnedScore, stars, leveledUp);
    } else {
      UI.openVictoryModal(qz, earnedScore, stars, isFirstClear, leveledUp, justFinishedSem1, justFinishedSem2, isNewBest);
    }
  }
};

/*************************************************************************
 * 9. UI 畫面渲染引擎
 *************************************************************************/
const UI = {
  toastTimer: null,

  showToast(msg) {
    const box = document.getElementById('toast-box');
    const msgEl = document.getElementById('toast-msg');
    if (!box || !msgEl) return;
    msgEl.textContent = msg;
    box.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => box.classList.add('hidden'), 2600);
  },

  openModal(html) {
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    if (!overlay || !content) return;
    content.innerHTML = html;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
  },

  closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  },

  updateTopBar() {
    const lvEl = document.getElementById('nav-level');
    const stEl = document.getElementById('nav-steps');
    const nxtEl = document.getElementById('nav-next-lv');
    const scEl = document.getElementById('nav-score');
    const backBtn = document.getElementById('btn-nav-back');
    const backLabel = document.getElementById('btn-nav-back-label');
    const backLabelSm = document.getElementById('btn-nav-back-label-sm');
    const brandText = document.getElementById('nav-brand-text');

    if (lvEl) lvEl.textContent = `Lv.${State.getLevel()}`;
    if (stEl) stEl.textContent = State.data.totalSteps;
    if (nxtEl) nxtEl.textContent = State.getStepsToNextLevel();
    if (scEl) scEl.textContent = State.data.totalScore;

    if (backBtn && backLabel) {
      if (App.view === 'home') {
        backBtn.classList.add('hidden');
        backBtn.classList.remove('inline-flex');
        if (brandText) brandText.classList.remove('hidden', 'sm:block');
      } else {
        backBtn.classList.remove('hidden');
        backBtn.classList.add('inline-flex');
        backLabel.textContent = App.view === 'quiz' ? '返回地圖' : '返回上一層';
        if (backLabelSm) backLabelSm.textContent = App.view === 'quiz' ? '地圖' : '返回';
        // 手機進入子頁有返回按鈕時，隱藏右側標題文字僅留島嶼圖示，徹底避免擠壓或重疊聲音控制按鈕
        if (brandText) {
          brandText.classList.add('hidden', 'sm:block');
        }
      }
    }
  },

  renderHome() {
    const main = document.getElementById('app-main');
    const lv = State.getLevel();
    const curStepInLv = State.data.totalSteps % 10;
    const pct = Math.round((curStepInLv / 10) * 100);

    let cardsHtml = '';
    GRADE_META.forEach(m => {
      const cleared = State.getGradeClearedCount(m.grade);
      const progPct = Math.round((cleared / STAGES_PER_GRADE) * 100);
      cardsHtml += `
        <button onclick="App.openSemesterSelect(${m.grade})"
                class="btn-game text-left bg-white rounded-3xl p-4 sm:p-5 border-4 ${m.border} shadow-md hover:shadow-xl hover:-translate-y-1 transition flex flex-col justify-between gap-3.5 sm:gap-4 h-auto">
          <div class="flex items-start justify-between gap-2.5 sm:gap-3 w-full">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-2xl sm:text-3xl shadow shrink-0">
                ${m.icon}
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <h3 class="text-lg sm:text-xl font-black text-slate-800">${m.name}</h3>
                </div>
                <p class="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">${m.subtitle}</p>
              </div>
            </div>
            ${cleared === STAGES_PER_GRADE ? '<span class="text-2xl shrink-0" title="已全破">👑</span>' : ''}
          </div>

          <div class="w-full space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-slate-600">
              <span>闖關進度：${cleared} / ${STAGES_PER_GRADE} 關</span>
              <span class="text-sky-700">${progPct}%</span>
            </div>
            <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div class="h-full bg-gradient-to-r ${m.color} rounded-full transition-all duration-500" style="width: ${progPct}%"></div>
            </div>
          </div>
        </button>
      `;
    });

    main.innerHTML = `
      <div class="space-y-4 sm:space-y-6 animate-pop">
        <!-- 首頁歡迎橫幅 -->
        <div class="bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 rounded-3xl p-4 sm:p-6 lg:p-7 text-white shadow-xl border-4 border-white/60">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-3.5 sm:gap-5">
            <div class="space-y-1.5">
              <div class="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-black">
                <span>🏫</span><span>台灣國小 115 學年度・全 1～6 年級數學環遊世界</span>
              </div>
              <h2 class="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight">歡迎來到數學真好玩！</h2>
              <p class="text-xs sm:text-sm font-bold text-sky-50 leading-relaxed">
                每過 1 關前進 1 步，每滿 10 步升 1 級！請選擇年級開始你的數學探險吧！
              </p>
            </div>

            <div class="bg-white/20 backdrop-blur rounded-2xl p-3 sm:p-3.5 w-full md:w-64 lg:w-72 space-y-1.5 shrink-0 border border-white/30">
              <div class="flex items-center justify-between text-xs sm:text-sm font-black">
                <span>目前等級：Lv.${lv}</span>
                <span>${curStepInLv} / 10 步</span>
              </div>
              <div class="w-full h-2.5 sm:h-3 bg-black/20 rounded-full overflow-hidden">
                <div class="h-full bg-amber-300 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
              </div>
              <div class="text-[11px] font-bold text-amber-100">每過一關皆會自動存檔 ☁️</div>
            </div>
          </div>
        </div>

        <!-- 1～6 年級選擇卡片（手機 1 欄、平板 2 欄、桌機 3 欄） -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          ${cardsHtml}
        </div>
      </div>
    `;
  },

  renderSemesterSelect(grade) {
    const main = document.getElementById('app-main');
    const meta = GRADE_META.find(m => m.grade === grade);
    const s1Cleared = State.getSemesterClearedCount(grade, 1);
    const s2Cleared = State.getSemesterClearedCount(grade, 2);
    const s1Map = WorldMaps.getMap(grade, 1);
    const s2Map = WorldMaps.getMap(grade, 2);

    main.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-4 sm:space-y-6 animate-pop">
        <div class="flex items-center justify-between flex-wrap gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-2xl shadow shrink-0">${meta.icon}</div>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h2 class="text-xl sm:text-2xl font-black text-slate-800">${meta.name}數學冒險</h2>
              </div>
              <p class="text-xs sm:text-sm font-bold text-slate-500">上、下學期皆已開放，可直接選擇任一學期開始闖關！</p>
            </div>
          </div>
          <button onclick="App.goBack()" class="hidden sm:inline-flex btn-game px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-300 text-slate-700 font-black text-sm">
            ⬅️ 返回上一層
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <!-- 上學期 -->
          <button onclick="App.openGradeMap(${grade}, 1)"
                  class="btn-game text-left bg-gradient-to-br from-emerald-50 to-lime-100 rounded-3xl p-5 sm:p-6 border-4 border-emerald-300 shadow-lg hover:shadow-xl hover:-translate-y-1 transition space-y-3.5 sm:space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-3xl sm:text-4xl">${s1Map.flag}</span>
              <span class="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-black">30 關 + 6 挑戰</span>
            </div>
            <div>
              <h3 class="text-xl sm:text-2xl font-black text-emerald-900">上學期・${s1Map.country}地圖</h3>
              <p class="text-xs sm:text-sm font-bold text-emerald-700 mt-1">第 1～${STAGES_PER_SEMESTER} 關（每關 10 題・環遊${s1Map.country}名勝）</p>
            </div>
            <div class="space-y-1.5">
              <div class="flex justify-between text-xs font-black text-emerald-800">
                <span>已完成 ${s1Cleared} / ${STAGES_PER_SEMESTER} 關</span>
                <span>${Math.round((s1Cleared / STAGES_PER_SEMESTER) * 100)}%</span>
              </div>
              <div class="w-full h-3 bg-white/80 rounded-full overflow-hidden border border-emerald-200">
                <div class="h-full bg-emerald-500 rounded-full" style="width: ${Math.round((s1Cleared / STAGES_PER_SEMESTER) * 100)}%"></div>
              </div>
            </div>
            <div class="pt-1">
              <span class="inline-block w-full text-center py-3 rounded-2xl btn-3d-green text-white font-black text-sm sm:text-base">進入${s1Map.country}地圖 ▶</span>
            </div>
          </button>

          <!-- 下學期 -->
          <button onclick="App.openGradeMap(${grade}, 2)"
                  class="btn-game text-left bg-gradient-to-br from-rose-50 to-amber-100 rounded-3xl p-5 sm:p-6 border-4 border-rose-300 shadow-lg hover:shadow-xl hover:-translate-y-1 transition space-y-3.5 sm:space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-3xl sm:text-4xl">${s2Map.flag}</span>
              <span class="px-2.5 sm:px-3 py-1 rounded-full bg-rose-500 text-white text-xs font-black">可直接挑戰</span>
            </div>
            <div>
              <h3 class="text-xl sm:text-2xl font-black text-rose-900">下學期・${s2Map.country}地圖</h3>
              <p class="text-xs sm:text-sm font-bold text-rose-700 mt-1">第 1～${STAGES_PER_SEMESTER} 關（每關 10 題・環遊${s2Map.country}名勝）</p>
            </div>
            <div class="space-y-1.5">
              <div class="flex justify-between text-xs font-black text-rose-800">
                <span>已完成 ${s2Cleared} / ${STAGES_PER_SEMESTER} 關</span>
                <span>${Math.round((s2Cleared / STAGES_PER_SEMESTER) * 100)}%</span>
              </div>
              <div class="w-full h-3 bg-white/80 rounded-full overflow-hidden border border-rose-200">
                <div class="h-full bg-rose-500 rounded-full" style="width: ${Math.round((s2Cleared / STAGES_PER_SEMESTER) * 100)}%"></div>
              </div>
            </div>
            <div class="pt-1">
              <span class="inline-block w-full text-center py-3 rounded-2xl btn-3d-rose text-white font-black text-sm sm:text-base">進入${s2Map.country}地圖 ▶</span>
            </div>
          </button>
        </div>
      </div>
    `;
  },

  /**
   * @brief Compute map node coordinates on the active country cartoon map.
   * @param {number} localIdx Zero-based stage index within the semester.
   * @param {number} [grade=App.currentGrade] Grade number (1-6).
   * @param {number} [semester=App.currentSemester] Semester number (1 or 2).
   * @return {{x: number, y: number}} Coordinate pair in the 600px-wide map canvas.
   */
  getMapNodeCoords(localIdx, grade = App.currentGrade, semester = App.currentSemester) {
    if (typeof WorldMaps !== 'undefined') {
      return WorldMaps.getNodeCoords(grade || 1, semester || 1, localIdx);
    }
    const xPattern = [180, 340, 460, 320, 150, 280];
    const x = xPattern[localIdx % xPattern.length];
    const y = 95 + localIdx * 128;
    return { x, y };
  },

  /**
   * @brief Current zoom scale factor for the 2D country map canvas.
   */
  mapZoom: 1,

  /**
   * @brief Compute a comfortable default zoom level for phone, tablet, or desktop screens.
   * @return {number} Initial zoom scale factor.
   */
  getDefaultMapZoom() {
    const w = window.innerWidth || 1024;
    if (w < 640) return 0.50;
    if (w < 1024) return 0.65;
    return 0.78;
  },

  /**
   * @brief Apply a zoom level to the active 2D country map while keeping the viewport centered.
   * @param {number} newZoom Desired zoom scale factor (clamped to 0.45..1.15).
   */
  setMapZoom(newZoom) {
    const scroller = document.getElementById('map-scroll-container');
    const holder = document.getElementById('map-zoom-holder');
    const canvas = document.getElementById('map-stage-canvas');
    const label = document.getElementById('map-zoom-label');
    if (!scroller || !holder || !canvas) return;

    const oldZoom = this.mapZoom || 1;
    const clamped = Math.max(0.45, Math.min(1.15, Math.round(newZoom * 100) / 100));
    const baseW = Number(canvas.dataset.baseW) || 1200;
    const baseH = Number(canvas.dataset.baseH) || 1400;

    // Preserve current center point in map coordinates
    const centerX = (scroller.scrollLeft + scroller.clientWidth / 2) / oldZoom;
    const centerY = (scroller.scrollTop + scroller.clientHeight / 2) / oldZoom;

    this.mapZoom = clamped;
    holder.style.width = `${Math.round(baseW * clamped)}px`;
    holder.style.height = `${Math.round(baseH * clamped)}px`;
    canvas.style.transform = `scale(${clamped})`;
    if (label) label.textContent = `${Math.round(clamped * 100)}%`;

    scroller.scrollLeft = Math.max(0, centerX * clamped - scroller.clientWidth / 2);
    scroller.scrollTop = Math.max(0, centerY * clamped - scroller.clientHeight / 2);
  },

  /**
   * @brief Smoothly center the 2D map viewport directly on the adventurer's current stage node.
   */
  centerMapOnCurrent() {
    const scroller = document.getElementById('map-scroll-container');
    if (!scroller) return;
    const currentGlobalIdx = State.getSemesterUnlockedIndex(App.currentGrade, App.currentSemester);
    App.selectedStageIdx = currentGlobalIdx;
    this.renderMapInfoPanel(App.currentGrade, currentGlobalIdx);

    const nodeEl = document.getElementById(`map-node-btn-${currentGlobalIdx}`) || document.getElementById('map-adventurer');
    if (nodeEl) {
      const sRect = scroller.getBoundingClientRect();
      const nRect = nodeEl.getBoundingClientRect();
      const targetLeft = scroller.scrollLeft + (nRect.left + nRect.width / 2) - (sRect.left + sRect.width / 2);
      const targetTop = scroller.scrollTop + (nRect.top + nRect.height / 2) - (sRect.top + sRect.height / 2);
      scroller.scrollTo({
        left: Math.max(0, targetLeft),
        top: Math.max(0, targetTop),
        behavior: 'smooth'
      });
      return;
    }

    const localIdx = currentGlobalIdx % STAGES_PER_SEMESTER;
    const pos = this.getMapNodeCoords(localIdx, App.currentGrade, App.currentSemester);
    const z = this.mapZoom || 1;
    scroller.scrollTo({
      left: Math.max(0, pos.x * z - scroller.clientWidth * 0.5),
      top: Math.max(0, pos.y * z - scroller.clientHeight * 0.48),
      behavior: 'smooth'
    });
  },

  renderMap(grade, semester, playMoveIfPending = false) {
    const main = document.getElementById('app-main');
    const meta = GRADE_META.find(m => m.grade === grade);
    const worldMap = WorldMaps.getMap(grade, semester);
    const gState = State.data.grades[grade];
    const startIdx = semester === 1 ? 0 : STAGES_PER_SEMESTER;
    const semStages = CURRICULUM[grade].slice(startIdx, startIdx + STAGES_PER_SEMESTER);
    const latestUnlocked = State.getSemesterUnlockedIndex(grade, semester);

    const canvasSize = WorldMaps.getCanvasSize(grade, semester);
    const svgW = canvasSize.width;
    const svgH = canvasSize.height;

    // 繪製連接各真實景點的蜿蜒貝茲路徑
    let pathAll = '';
    let pathCleared = '';
    for (let i = 0; i < STAGES_PER_SEMESTER - 1; i++) {
      const p1 = this.getMapNodeCoords(i, grade, semester);
      const p2 = this.getMapNodeCoords(i + 1, grade, semester);
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;
      const seg = `M ${p1.x} ${p1.y} Q ${midX} ${p1.y}, ${midX} ${midY} T ${p2.x} ${p2.y} `;
      pathAll += seg;
      if (startIdx + i < latestUnlocked) {
        pathCleared += seg;
      }
    }

    // 繪製 36 個關卡節點與城市／景點標籤（對應真實國家形狀與地理位置）
    let nodesHtml = '';
    semStages.forEach((node, localIdx) => {
      const globalIdx = startIdx + localIdx;
      const localNum = localIdx + 1;
      const pos = this.getMapNodeCoords(localIdx, grade, semester);
      const landmark = WorldMaps.getStageLandmark(grade, semester, localIdx);
      const labelOnLeft = pos.x > svgW * 0.62;

      const isUnlocked = State.isStageUnlocked(grade, globalIdx);
      const isCleared = isUnlocked && Boolean(gState.cleared[globalIdx]);
      const hasRetry = isUnlocked && Boolean(gState.retries[globalIdx]);
      const isCurrent = globalIdx === latestUnlocked;
      const stars = isCleared ? gState.cleared[globalIdx].stars : 0;

      const shapeClass = node.isChallenge
        ? 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl rotate-3'
        : 'w-11 h-11 sm:w-12 sm:h-12 rounded-full';
      const innerRotate = node.isChallenge ? '-rotate-3' : '';

      let nodeStyle = 'bg-slate-200 border-slate-300 text-slate-400';
      if (isCleared) {
        nodeStyle = node.isChallenge
          ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-600 text-amber-950 shadow-lg'
          : 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-emerald-700 text-white shadow-lg';
      } else if (isCurrent) {
        nodeStyle = node.isChallenge
          ? 'bg-gradient-to-b from-amber-400 to-orange-500 border-white text-white shadow-xl node-current-pulse'
          : 'bg-gradient-to-b from-sky-400 to-blue-600 border-white text-white shadow-xl node-current-pulse';
      } else if (isUnlocked) {
        nodeStyle = 'bg-gradient-to-b from-sky-300 to-sky-500 border-sky-600 text-white shadow-md';
      }

      const dinoVariant = Math.floor(localIdx / 6) % 3;
      const challengeBossHtml = node.isChallenge
        ? `<div class="absolute -top-10 sm:-top-11 left-1/2 -translate-x-1/2 pointer-events-none z-20 ${isCleared ? '' : 'char-idle'}">${this.getChallengeDinoSceneSVG(dinoVariant, isCleared)}</div>`
        : '';

      const labelPosClass = labelOnLeft
        ? 'right-full mr-2 sm:mr-2.5 text-right'
        : 'left-full ml-2 sm:ml-2.5 text-left';

      nodesHtml += `
        <div id="map-node-wrap-${globalIdx}"
             style="left: ${pos.x}px; top: ${pos.y}px; transform: translate(-50%, -50%);"
             class="absolute z-10 flex flex-col items-center">
          ${challengeBossHtml}
          <button id="map-node-btn-${globalIdx}"
                  onclick="App.handleMapNodeClick(${globalIdx})"
                  title="${landmark.name}｜${isCleared ? '已過關，點擊可重複挑戰' : (isUnlocked ? '點擊開始闖關' : '尚未解鎖')}"
                  class="btn-game relative ${shapeClass} border-4 ${nodeStyle} flex items-center justify-center focus:outline-none cursor-pointer ${isUnlocked ? 'hover:scale-110 transition-transform' : ''}">
            <div class="${innerRotate} flex flex-col items-center justify-center leading-none">
              ${node.isChallenge ? '<span class="text-xs -mb-0.5">👑</span>' : ''}
              <span class="text-lg sm:text-xl font-black">${localNum}</span>
            </div>
            ${!isUnlocked ? '<span class="absolute -top-2 -right-2 text-xs bg-white rounded-full w-6 h-6 flex items-center justify-center shadow border border-slate-200">🔒</span>' : ''}
            ${isCleared && !hasRetry ? '<span class="absolute -top-2 -right-2 text-[11px] bg-white text-emerald-600 rounded-full w-6 h-6 flex items-center justify-center shadow border border-emerald-300" title="可重複點選挑戰">🔄</span>' : ''}
            ${hasRetry ? '<span class="absolute -top-2 -left-2 text-xs bg-rose-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow animate-bounce" title="有上次錯題待復仇">🔥</span>' : ''}
          </button>

          <!-- 關卡下方的城市／景點名稱標註（完整顯示不裁切） -->
          <button onclick="WorldMaps.openLandmarkModal(${grade}, ${semester}, ${localIdx})"
                  title="點擊查看「${landmark.name}」真實照片與介紹"
                  class="map-landmark-tag mt-1 bg-white/95 hover:bg-amber-50 border-2 border-slate-800 rounded-lg px-2 py-0.5 shadow-md whitespace-nowrap cursor-pointer transition hover:scale-105">
            <span class="text-[11px] sm:text-xs font-black text-slate-800">📍${landmark.name}</span>
          </button>
          ${isCleared ? `<button onclick="App.handleMapNodeClick(${globalIdx})" class="mt-1 text-xs tracking-tighter bg-white/95 hover:bg-amber-50 px-2 py-0.5 rounded-full shadow-sm border border-amber-200 cursor-pointer transition" title="點擊重複挑戰">${'⭐'.repeat(stars)}</button>` : ''}
        </div>
      `;
    });

    // 決定小冒險家初始站立位置（若有過關動畫則先站在舊節點）
    const hasPendingAnim = Boolean(
      playMoveIfPending &&
      App.pendingMoveAnim &&
      App.pendingMoveAnim.grade === grade &&
      App.pendingMoveAnim.semester === semester
    );
    const charStartGlobalIdx = hasPendingAnim ? App.pendingMoveAnim.fromIdx : latestUnlocked;
    const charPos = this.getMapNodeCoords(charStartGlobalIdx - startIdx, grade, semester);
    this.mapZoom = this.getDefaultMapZoom();
    const initZoom = this.mapZoom;
    const scaledW = Math.round(svgW * initZoom);
    const scaledH = Math.round(svgH * initZoom);

    main.innerHTML = `
      <div class="max-w-4xl mx-auto flex flex-col gap-2.5 sm:gap-3 animate-pop">
        <!-- 頂部學期標題與切換（手機精簡排成兩端對齊） -->
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-2xl sm:text-3xl shrink-0">${worldMap.flag}</span>
            <div class="min-w-0">
              <h2 class="text-base sm:text-xl lg:text-2xl font-black text-slate-800 truncate">
                ${meta.name}・${semester === 1 ? '上學期' : '下學期'}（${worldMap.country}地圖）
              </h2>
              <p class="text-[11px] sm:text-xs font-bold text-slate-500 hidden sm:block">點擊已解鎖關卡開始挑戰，或按「？」查看真實景點照片與介紹</p>
            </div>
          </div>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button id="btn-map-landmark-help"
                    onclick="WorldMaps.openLandmarkModal(${grade}, ${semester}, (App.selectedStageIdx % STAGES_PER_SEMESTER))"
                    title="查看目前關卡真實景點照片與介紹"
                    class="btn-game w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 rounded-full sm:rounded-xl bg-amber-400 hover:bg-amber-500 border-2 border-slate-800 text-slate-900 text-sm font-black shadow flex items-center justify-center gap-1">
              <span class="text-base leading-none">？</span><span class="hidden sm:inline text-xs sm:text-sm">景點介紹</span>
            </button>
            <button onclick="App.openGradeMap(${grade}, ${semester === 1 ? 2 : 1})" class="btn-game px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 border-2 border-sky-300 text-sky-800 text-xs sm:text-sm font-black">
              切換${semester === 1 ? '下學期' : '上學期'} ${WorldMaps.getMap(grade, semester === 1 ? 2 : 1).flag}
            </button>
            <button onclick="App.goBack()" class="hidden sm:inline-flex btn-game px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-300 text-slate-700 text-xs sm:text-sm font-black">
              ⬅️ 返回上一層
            </button>
          </div>
        </div>

        <!-- 固定於地圖正上方的「開始闖關」資訊列（不隨下方地圖捲動） -->
        <div id="map-info-panel" class="bg-white rounded-3xl p-3.5 sm:p-5 border-4 border-sky-300 shadow-md shrink-0"></div>

        <!-- 獨立 2D 捲動的真實比例國家地圖視窗（支援手機／平板雙向拖曳與縮放） -->
        <div class="relative">
          <!-- 浮動縮放與置中工具列（針對手機／平板單手操作最佳化） -->
          <div class="absolute top-2.5 left-2.5 z-30 flex items-center gap-1 bg-white/92 backdrop-blur-sm border-2 border-slate-300 rounded-2xl p-1 shadow-md">
            <button onclick="UI.setMapZoom(UI.mapZoom - 0.15)" class="btn-game w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-sm flex items-center justify-center" title="縮小地圖">➖</button>
            <span id="map-zoom-label" class="px-1.5 text-[11px] font-black text-slate-700 min-w-[40px] text-center">${Math.round(initZoom * 100)}%</span>
            <button onclick="UI.setMapZoom(UI.mapZoom + 0.15)" class="btn-game w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-sm flex items-center justify-center" title="放大地圖">➕</button>
            <button onclick="UI.centerMapOnCurrent()" class="btn-game px-2 h-8 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-black text-xs flex items-center justify-center gap-0.5" title="回到目前關卡">🎯</button>
          </div>

          <div id="map-scroll-container" class="map-scroll-area relative w-full overflow-auto rounded-3xl border-4 border-white shadow-xl" style="background: ${worldMap.seaMid};">
            <div id="map-zoom-holder" class="relative mx-auto" style="width: ${scaledW}px; height: ${scaledH}px;">
              <div id="map-stage-canvas" data-base-w="${svgW}" data-base-h="${svgH}" class="relative origin-top-left" style="width: ${svgW}px; height: ${svgH}px; transform: scale(${initZoom});">
                <!-- 世界各國漫畫版真實形狀國土底圖 -->
                ${WorldMaps.renderCartoonMapSVG(grade, semester, svgW, svgH)}

                <!-- 關卡前進路線 -->
                <svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" class="absolute inset-0 pointer-events-none">
                  <path d="${pathAll}" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="14" stroke-linecap="round" />
                  <path d="${pathAll}" fill="none" stroke="#64748b" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round" />
                  <path d="${pathCleared}" fill="none" stroke="#10b981" stroke-width="7" stroke-linecap="round" />
                </svg>

                <!-- 關卡序號節點 -->
                ${nodesHtml}

                <!-- 可愛Ｑ版小冒險家角色（pointer-events-none 不遮擋點擊） -->
                <div id="map-adventurer"
                     style="left: ${charPos.x}px; top: ${charPos.y - 46}px; transform: translate(-50%, -50%);"
                     class="absolute z-20 pointer-events-none">
                  <div id="map-adventurer-inner" class="char-idle">
                    ${this.getAdventurerSVG()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.renderMapInfoPanel(grade, App.selectedStageIdx);

    // 自動 2D 置中捲動地圖到角色所在位置（依目前縮放比例計算）
    setTimeout(() => {
      const scroller = document.getElementById('map-scroll-container');
      if (scroller) {
        const z = this.mapZoom || 1;
        scroller.scrollLeft = Math.max(0, charPos.x * z - scroller.clientWidth * 0.5);
        scroller.scrollTop = Math.max(0, charPos.y * z - scroller.clientHeight * 0.48);
      }
      if (hasPendingAnim) {
        const anim = App.pendingMoveAnim;
        App.pendingMoveAnim = null;
        this.playCharacterMoveAnimation(anim.fromIdx - startIdx, anim.toIdx - startIdx, anim.toIdx);
      }
    }, 120);
  },

  renderMapInfoPanel(grade, stageIdx) {
    const infoEl = document.getElementById('map-info-panel');
    if (!infoEl) return;
    const node = CURRICULUM[grade][stageIdx];
    const gState = State.data.grades[grade];
    const isUnlocked = State.isStageUnlocked(grade, stageIdx);
    const isCleared = isUnlocked && Boolean(gState.cleared[stageIdx]);
    const hasRetry = isUnlocked && Boolean(gState.retries[stageIdx]);
    const clearCount = isCleared ? (gState.cleared[stageIdx].clearCount || 1) : 0;
    const semester = stageIdx < STAGES_PER_SEMESTER ? 1 : 2;
    const localIdx = stageIdx % STAGES_PER_SEMESTER;
    const localNum = localIdx + 1;
    const worldMap = WorldMaps.getMap(grade, semester);
    const landmark = WorldMaps.getStageLandmark(grade, semester, localIdx);

    infoEl.innerHTML = `
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4">
        <div class="space-y-1 min-w-0 flex-1">
          <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-xl text-[11px] sm:text-xs font-black ${node.isChallenge ? 'bg-amber-500 text-white' : 'bg-sky-500 text-white'}">
              ${node.isChallenge ? '👑 綜合挑戰' : `第 ${localNum} 關`}
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-[11px] sm:text-xs font-black border ${worldMap.badgeBg}">
              ${worldMap.flag} ${landmark.name}
            </span>
            <button onclick="WorldMaps.openLandmarkModal(${grade}, ${semester}, ${localIdx})"
                    title="查看「${landmark.name}」真實照片與介紹"
                    class="w-6 h-6 rounded-full bg-amber-400 hover:bg-amber-500 border-2 border-slate-800 text-slate-900 text-xs font-black inline-flex items-center justify-center shadow-sm transition hover:scale-110">
              ？
            </button>
            ${isCleared ? `<span class="text-[11px] sm:text-xs font-bold text-emerald-700">✅ 過關 ${clearCount} 次（最高 ${gState.cleared[stageIdx].bestScore} 分）</span>` : ''}
            ${hasRetry ? '<span class="text-[11px] sm:text-xs font-bold text-rose-600">🔥 含上次錯題必考</span>' : ''}
          </div>
          <h4 class="text-sm sm:text-lg font-black text-slate-800 leading-snug break-words">${node.title}</h4>
          <p class="text-[11px] sm:text-xs font-bold text-slate-500 hidden sm:block">💡 提示：點擊「？」或地圖上的景點名稱，可以欣賞真實景點照片與介紹喔！</p>
        </div>

        ${isUnlocked
          ? `<button onclick="App.startStage(${grade}, ${stageIdx})" class="btn-game w-full sm:w-auto shrink-0 px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl ${node.isChallenge ? 'btn-3d-amber' : 'btn-3d-blue'} text-white font-black text-sm sm:text-base">
              ${hasRetry ? '🔥 重新挑戰' : (isCleared ? '🔄 再次挑戰' : '開始闖關 ▶')}
            </button>`
          : `<div class="w-full sm:w-auto shrink-0 px-5 py-2.5 rounded-2xl bg-slate-200 text-slate-500 font-bold text-sm text-center">
              🔒 尚未解鎖
            </div>`
        }
      </div>
    `;
  },

  // 過關後沿貝茲曲線跳躍前進動畫
  playCharacterMoveAnimation(fromLocal, toLocal, toGlobalIdx) {
    const charEl = document.getElementById('map-adventurer');
    const innerEl = document.getElementById('map-adventurer-inner');
    const canvasEl = document.getElementById('map-stage-canvas');
    const scroller = document.getElementById('map-scroll-container');
    if (!charEl || !canvasEl) return;

    const p1 = this.getMapNodeCoords(fromLocal, App.currentGrade, App.currentSemester);
    const p2 = this.getMapNodeCoords(toLocal, App.currentGrade, App.currentSemester);
    const midY = (p1.y + p2.y) / 2;
    const facingLeft = p2.x < p1.x;

    setTimeout(() => {
      AudioEngine.playStepJump();
      const duration = 900;
      const start = performance.now();
      let lastSparkle = 0;

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const u = 1 - t;
        // 三次貝茲曲線插值
        const x = (u * u * u) * p1.x + 3 * (u * u) * t * p1.x + 3 * u * (t * t) * p2.x + (t * t * t) * p2.x;
        const y = (u * u * u) * p1.y + 3 * (u * u) * t * midY + 3 * u * (t * t) * midY + (t * t * t) * p2.y;
        const jumpArc = Math.sin(t * Math.PI) * 34;

        charEl.style.left = `${x}px`;
        charEl.style.top = `${y - 46 - jumpArc}px`;
        charEl.style.transform = `translate(-50%, -50%) scaleX(${facingLeft ? -1 : 1})`;

        if (scroller) {
          const z = this.mapZoom || 1;
          scroller.scrollLeft = Math.max(0, x * z - scroller.clientWidth * 0.5);
          scroller.scrollTop = Math.max(0, y * z - scroller.clientHeight * 0.48);
        }

        if (now - lastSparkle > 110 && t < 0.95) {
          lastSparkle = now;
          const sp = document.createElement('span');
          sp.className = 'map-sparkle';
          sp.textContent = Math.random() > 0.5 ? '✨' : '⭐';
          sp.style.left = `${x}px`;
          sp.style.top = `${y - 20}px`;
          canvasEl.appendChild(sp);
          setTimeout(() => sp.remove(), 680);
        }

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          charEl.style.transform = 'translate(-50%, -50%) scaleX(1)';
          if (innerEl) {
            innerEl.classList.remove('char-idle');
            innerEl.classList.add('char-cheer');
            setTimeout(() => {
              innerEl.classList.remove('char-cheer');
              innerEl.classList.add('char-idle');
            }, 760);
          }
          const targetWrap = document.getElementById(`map-node-wrap-${toGlobalIdx}`);
          if (targetWrap) {
            const ripple = document.createElement('div');
            ripple.className = 'node-ripple';
            targetWrap.appendChild(ripple);
            setTimeout(() => ripple.remove(), 950);
          }
          AudioEngine.playCorrect();
        }
      };

      requestAnimationFrame(step);
    }, 350);
  },

  renderQuiz() {
    const main = document.getElementById('app-main');
    const qz = App.quiz;
    if (!qz) return;

    const q = qz.questions[qz.currentQ];
    const total = qz.questions.length;
    const progPct = Math.round(((qz.currentQ + (qz.answered ? 1 : 0)) / total) * 100);
    const labels = ['A', 'B', 'C', 'D'];

    let optionsHtml = '';
    q.options.forEach((opt, idx) => {
      const isSelected = qz.selectedOption === idx;
      const isAns = opt === q.answer;
      let cls = 'bg-white hover:bg-sky-50 border-slate-200 text-slate-800';

      if (!qz.answered) {
        if (isSelected) {
          cls = 'bg-sky-100 border-sky-500 text-sky-950 ring-4 ring-sky-200';
        }
      } else {
        if (isAns) {
          cls = 'bg-emerald-100 border-emerald-500 text-emerald-950';
        } else if (isSelected && !isAns) {
          cls = 'bg-rose-100 border-rose-500 text-rose-900 animate-shake';
        } else {
          cls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
        }
      }

      optionsHtml += `
        <button onclick="App.selectOption(${idx})"
                ${qz.answered ? 'disabled' : ''}
                class="btn-game w-full min-h-[58px] sm:min-h-[68px] text-left p-3.5 sm:p-4 rounded-2xl border-4 ${cls} transition flex items-center gap-3 h-auto whitespace-normal">
          <span class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${isSelected ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-700'} text-sm sm:text-base font-black flex items-center justify-center shrink-0">
            ${labels[idx]}
          </span>
          <span class="text-base sm:text-lg font-black leading-snug break-words flex-1">${opt}</span>
          ${qz.answered && isAns ? '<span class="text-xl shrink-0">✅</span>' : ''}
          ${qz.answered && isSelected && !isAns ? '<span class="text-xl shrink-0">❌</span>' : ''}
        </button>
      `;
    });

    main.innerHTML = `
      <div class="max-w-3xl mx-auto space-y-3.5 sm:space-y-5 animate-pop">
        <!-- 關卡頂部狀態列 -->
        <div class="bg-white rounded-3xl p-3.5 sm:p-4 border-2 border-sky-200 shadow-sm space-y-2.5 sm:space-y-3">
          <div class="flex items-center justify-between gap-2">
            <button onclick="App.goBack()" class="hidden sm:inline-flex btn-game px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs sm:text-sm shrink-0">
              ⬅️ 返回地圖
            </button>
            <div class="text-xs sm:text-sm font-black text-sky-900 sm:text-center flex-1 min-w-0 leading-snug">
              ${qz.node.label}：${qz.node.title}
            </div>
            <div class="flex items-center gap-1 bg-rose-50 border border-rose-200 px-2.5 sm:px-3 py-1 rounded-full shrink-0" title="每關有 1 次答錯機會">
              <span class="text-sm sm:text-base">${'❤️'.repeat(qz.hearts)}${'🤍'.repeat(2 - qz.hearts)}</span>
            </div>
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs font-bold text-slate-500">
              <span>第 ${qz.currentQ + 1} / ${total} 題</span>
              <span>已答對 ${qz.correctCount} 題</span>
            </div>
            <div class="w-full h-2.5 sm:h-3 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-500 rounded-full transition-all duration-300" style="width: ${progPct}%"></div>
            </div>
          </div>
        </div>

        <!-- 題目卡片 -->
        <div class="bg-white rounded-3xl p-4 sm:p-6 md:p-7 border-4 ${q.isRetryMust ? 'border-rose-300' : 'border-sky-200'} shadow-lg space-y-3.5 sm:space-y-4">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span class="px-2.5 sm:px-3 py-1 rounded-full ${qz.node.isChallenge ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'} text-[11px] sm:text-xs font-black">
                ${qz.node.isChallenge ? '👑 綜合挑戰題' : '📝 單元練習題'}
              </span>
              ${q.tag === 'trick' ? '<span class="px-2.5 sm:px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 text-[11px] sm:text-xs font-black">⚡ 小心陷阱題</span>' : ''}
              ${q.tag === 'word' ? '<span class="px-2.5 sm:px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-[11px] sm:text-xs font-black">📖 生活應用題</span>' : ''}
              ${qz.isReplay ? '<span class="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-black">🔄 重複挑戰練習</span>' : ''}
            </div>
            ${q.isRetryMust ? '<span class="px-2.5 sm:px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-[11px] sm:text-xs font-black">🔥 上次錯題必考復仇</span>' : ''}
          </div>

          <div class="text-lg sm:text-2xl md:text-[26px] font-black text-slate-800 leading-relaxed whitespace-pre-line break-words py-1">
            ${q.text}
          </div>

          <!-- 四選一選項（手機 1 欄好點擊，平板／桌機 2 欄） -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-1">
            ${optionsHtml}
          </div>

          <!-- 確定送出按鈕（未作答時顯示） -->
          ${!qz.answered ? `
            <div class="pt-2">
              <button onclick="App.confirmAnswer()"
                      ${qz.selectedOption === null ? 'disabled' : ''}
                      class="btn-game w-full py-3.5 sm:py-4 rounded-2xl font-black text-base sm:text-lg transition ${qz.selectedOption === null ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'btn-3d-blue text-white'}">
                ${qz.selectedOption === null ? '請先點選一個答案' : '確定送出答案 ✅'}
              </button>
            </div>
          ` : `
            <!-- 答題解析與下一題按鈕 -->
            <div class="rounded-2xl p-3.5 sm:p-4 border-2 ${qz.lastCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'} space-y-1.5 sm:space-y-2">
              <div class="font-black text-sm sm:text-lg">
                ${qz.lastCorrect ? '🎉 答對了！太棒了！' : (qz.hearts > 0 ? '💡 答錯囉！還剩最後 1 顆愛心，加油！' : '😢 愛心已用完，本關挑戰失敗')}
              </div>
              ${typeof MathExplainer !== 'undefined' ? MathExplainer.renderContainer(q) : `<p class="text-xs sm:text-sm font-bold leading-relaxed">正確答案：${q.answer}<br/>解析：${q.explanation}</p>`}
            </div>
            <button onclick="App.nextQuestion()" class="btn-game w-full py-3.5 sm:py-4 rounded-2xl ${qz.hearts <= 0 ? 'btn-3d-rose' : 'btn-3d-green'} text-white font-black text-base sm:text-lg">
              ${qz.hearts <= 0 ? '查看挑戰結果 ➔' : (qz.currentQ + 1 >= total ? '完成本關！查看成績 🏆' : '下一題 ➔')}
            </button>
          `}
        </div>
      </div>
    `;
  },

  /**
   * Render a dinosaur standing on a 5-stage challenge node, or the hero
   * holding a bow and arrow defeating the dinosaur when the stage is cleared.
   *
   * @param {number} variant Dinosaur color/species variant (0, 1, or 2).
   * @param {boolean} isCleared Whether the challenge stage has been cleared.
   * @returns {string} Inline SVG markup.
   */
  getChallengeDinoSceneSVG(variant, isCleared) {
    const palettes = [
      { body: '#22c55e', stroke: '#15803d', belly: '#fef08a', spike: '#f59e0b' }, // 綠色暴龍
      { body: '#f97316', stroke: '#9a3412', belly: '#ffedd5', spike: '#ef4444' }, // 橘紅三角龍
      { body: '#a855f7', stroke: '#581c87', belly: '#f3e8ff', spike: '#facc15' }  // 紫色恐龍王
    ];
    const p = palettes[variant % palettes.length];

    if (!isCleared) {
      return `
        <svg width="64" height="60" viewBox="0 0 64 60" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-md">
          <ellipse cx="32" cy="56" rx="18" ry="3.5" fill="rgba(15,23,42,0.2)" />
          <!-- 背鰭尖刺 -->
          <polygon points="36,14 43,11 41,19" fill="${p.spike}" stroke="${p.stroke}" stroke-width="1.5" />
          <polygon points="40,22 48,20 44,28" fill="${p.spike}" stroke="${p.stroke}" stroke-width="1.5" />
          <polygon points="43,31 51,31 46,38" fill="${p.spike}" stroke="${p.stroke}" stroke-width="1.5" />
          <!-- 尾巴 -->
          <path d="M40 40 Q56 42 58 32 Q53 48 39 47 Z" fill="${p.body}" stroke="${p.stroke}" stroke-width="2" stroke-linejoin="round" />
          <!-- 身體與雙腳 -->
          <rect x="22" y="45" width="7" height="10" rx="3" fill="${p.body}" stroke="${p.stroke}" stroke-width="2" />
          <rect x="33" y="45" width="7" height="10" rx="3" fill="${p.body}" stroke="${p.stroke}" stroke-width="2" />
          <ellipse cx="31" cy="36" rx="13" ry="13" fill="${p.body}" stroke="${p.stroke}" stroke-width="2.2" />
          <ellipse cx="26" cy="38" rx="6" ry="8" fill="${p.belly}" />
          <!-- 小手 -->
          <path d="M21 34 L15 37" stroke="${p.stroke}" stroke-width="3" stroke-linecap="round" />
          <!-- 恐龍頭 -->
          <rect x="12" y="10" width="26" height="18" rx="8" fill="${p.body}" stroke="${p.stroke}" stroke-width="2.2" />
          <!-- 牙齒與嘴巴 -->
          <path d="M12 22 L24 22" stroke="${p.stroke}" stroke-width="2" stroke-linecap="round" />
          <polygon points="15,22 17,25 19,22" fill="#ffffff" />
          <polygon points="20,22 22,25 24,22" fill="#ffffff" />
          <!-- 眼睛 -->
          <circle cx="23" cy="16" r="3" fill="#ffffff" />
          <circle cx="22.2" cy="16" r="1.6" fill="#0f172a" />
        </svg>
      `;
    }

    // 破關狀態：主角手持弓箭射中並擊倒恐龍
    return `
      <svg width="112" height="60" viewBox="0 0 112 60" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-md">
        <ellipse cx="24" cy="55" rx="14" ry="3" fill="rgba(15,23,42,0.18)" />
        <ellipse cx="82" cy="55" rx="22" ry="3.5" fill="rgba(15,23,42,0.18)" />

        <!-- 左側：主角拿著弓箭 -->
        <path d="M15 36 C15 31 31 31 31 36 L33 50 C33 52 13 52 13 50 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" />
        <circle cx="23" cy="24" r="9.5" fill="#fde68a" stroke="#92400e" stroke-width="2" />
        <path d="M13.5 22 C14 14 32 14 32.5 22 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8" />
        <circle cx="26" cy="24" r="1.4" fill="#0f172a" />
        <path d="M24 28 Q26 29.5 28 28" stroke="#92400e" stroke-width="1.5" stroke-linecap="round" />
        <!-- 弓與箭 -->
        <path d="M35 20 Q43 33 35 46" stroke="#92400e" stroke-width="2.6" fill="none" stroke-linecap="round" />
        <line x1="35" y1="20" x2="35" y2="46" stroke="#cbd5e1" stroke-width="1.2" />
        <line x1="30" y1="33" x2="66" y2="33" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" />
        <polygon points="68,33 61,29 61,37" fill="#ef4444" />
        <path d="M31 30 L27 33 L31 36" stroke="#ffffff" stroke-width="1.5" fill="none" />

        <!-- 右側：被擊倒的恐龍（橫躺 + 暈眩眼 + 星星） -->
        <g transform="translate(84 42) rotate(88) translate(-30 -32)">
          <ellipse cx="30" cy="36" rx="12" ry="12" fill="${p.body}" stroke="${p.stroke}" stroke-width="2" />
          <ellipse cx="26" cy="38" rx="5.5" ry="7" fill="${p.belly}" />
          <rect x="22" y="45" width="6" height="9" rx="2.5" fill="${p.body}" stroke="${p.stroke}" stroke-width="1.8" />
          <rect x="32" y="45" width="6" height="9" rx="2.5" fill="${p.body}" stroke="${p.stroke}" stroke-width="1.8" />
          <rect x="13" y="12" width="24" height="16" rx="7" fill="${p.body}" stroke="${p.stroke}" stroke-width="2" />
          <!-- 暈眩 X 眼 -->
          <path d="M21 17 L25 21 M25 17 L21 21" stroke="#0f172a" stroke-width="2" stroke-linecap="round" />
        </g>
        <!-- 擊倒暈眩星星 -->
        <text x="72" y="18" font-size="11" fill="#f59e0b" font-weight="bold">★</text>
        <text x="90" y="21" font-size="9" fill="#fbbf24" font-weight="bold">✦</text>
      </svg>
    `;
  },

  getAdventurerSVG() {
    return `
      <svg width="62" height="72" viewBox="0 0 64 74" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-lg">
        <ellipse cx="32" cy="70" rx="16" ry="4" fill="rgba(15,23,42,0.22)" />
        <rect x="11" y="42" width="10" height="16" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2" />
        <path d="M18 46 C18 39 46 39 46 46 L49 62 C49 65 15 65 15 62 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.5" />
        <rect x="21" y="39" width="22" height="6" rx="3" fill="#f43f5e" />
        <ellipse cx="25" cy="65" rx="5.5" ry="3.5" fill="#78350f" />
        <ellipse cx="39" cy="65" rx="5.5" ry="3.5" fill="#78350f" />
        <circle cx="32" cy="27" r="15" fill="#fde68a" stroke="#b45309" stroke-width="2.2" />
        <ellipse cx="22.5" cy="30" rx="3.2" ry="2" fill="#fda4af" opacity="0.85" />
        <ellipse cx="41.5" cy="30" rx="3.2" ry="2" fill="#fda4af" opacity="0.85" />
        <circle cx="26.5" cy="26.5" r="2.7" fill="#1e293b" />
        <circle cx="37.5" cy="26.5" r="2.7" fill="#1e293b" />
        <circle cx="27.3" cy="25.5" r="1" fill="#ffffff" />
        <circle cx="38.3" cy="25.5" r="1" fill="#ffffff" />
        <path d="M28.5 31.5 Q32 35 35.5 31.5" stroke="#92400e" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M13 18 Q32 10 51 18 Q32 22 13 18 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2" />
        <path d="M19 16 C19 6 45 6 45 16 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2" />
        <circle cx="32" cy="11.5" r="3" fill="#fef08a" stroke="#b45309" stroke-width="1.4" />
      </svg>
    `;
  },

  openVictoryModal(qz, earnedScore, stars, isFirstClear, leveledUp, justFinishedSem1 = false, justFinishedSem2 = false, isNewBest = false) {
    const level = State.getLevel();
    this.openModal(`
      <div class="text-center space-y-5">
        <div class="text-5xl animate-float">${stars === 3 ? '🏆' : '🎉'}</div>
        <div class="space-y-1">
          <h3 class="text-2xl sm:text-3xl font-black text-emerald-700">${isFirstClear ? '恭喜過關！' : '再次過關！'}</h3>
          <p class="text-sm font-bold text-slate-600">${qz.node.label}：${qz.node.title}</p>
        </div>

        <div class="text-4xl tracking-widest">${'⭐'.repeat(stars)}</div>

        ${isNewBest ? `
          <div class="bg-sky-50 border-2 border-sky-300 rounded-2xl p-3">
            <div class="text-base font-black text-sky-800">🌟 刷新本關最高分紀錄！</div>
          </div>
        ` : ''}

        ${leveledUp ? `
          <div class="bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-100 border-2 border-amber-400 rounded-2xl p-3.5 animate-bounce">
            <div class="text-lg font-black text-amber-900">🎊 恭喜升級！晉升為 Lv.${level} 🎊</div>
            <p class="text-xs font-bold text-amber-800">累計前進 ${State.data.totalSteps} 步，太厲害了！</p>
          </div>
        ` : ''}

        <div class="grid grid-cols-2 gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-200">
          <div>
            <div class="text-xs font-bold text-slate-500">本關獲得積分</div>
            <div class="text-2xl font-black text-sky-700">+${earnedScore}</div>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-500">剩餘愛心</div>
            <div class="text-2xl font-black text-rose-500">${'❤️'.repeat(qz.hearts)}</div>
          </div>
        </div>

        <div class="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl py-1.5 px-3 inline-block">
          ☁️ 本關進度與積分已自動存檔
        </div>

        <div class="space-y-2.5 pt-1">
          ${justFinishedSem1
            ? `<button onclick="UI.closeModal(); App.openGradeMap(${qz.grade}, 2);" class="btn-game w-full py-3.5 rounded-2xl btn-3d-rose text-white font-black text-base">
                🌸 前往下學期冒險島 ➔
              </button>`
            : (justFinishedSem2
              ? `<button onclick="UI.closeModal(); App.openSemesterSelect(${qz.grade});" class="btn-game w-full py-3.5 rounded-2xl btn-3d-amber text-white font-black text-base">
                  👑 返回學期選單 ➔
                </button>`
              : `<button onclick="UI.closeModal(); App.openGradeMap(${qz.grade}, ${qz.node.semester}, true);" class="btn-game w-full py-3.5 rounded-2xl btn-3d-green text-white font-black text-base">
                  ${isFirstClear ? '前進一步！返回地圖 🗺️' : '返回冒險地圖 🗺️'}
                </button>`)
          }
          <button onclick="UI.closeModal(); App.startStage(${qz.grade}, ${qz.stageIdx});" class="btn-game w-full py-3 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 text-sky-900 font-black text-sm sm:text-base">
            🔄 再挑戰一次本關
          </button>
        </div>
      </div>
    `);
  },

  openGradeCompleteModal(qz, earnedScore, stars, leveledUp) {
    const meta = GRADE_META.find(m => m.grade === qz.grade);
    this.openModal(`
      <div class="text-center space-y-5">
        <div class="text-6xl animate-bounce">👑</div>
        <div class="space-y-1">
          <h3 class="text-2xl sm:text-3xl font-black text-amber-600">${meta.name}全部破關！</h3>
          <p class="text-sm sm:text-base font-bold text-slate-600">你已征服${meta.name}上、下學期共 ${STAGES_PER_GRADE} 關，成為真正的數學大師！</p>
        </div>

        ${leveledUp ? `
          <div class="bg-amber-100 border-2 border-amber-400 rounded-2xl p-3 font-black text-amber-900">
            🎊 同時升級為 Lv.${State.getLevel()} 🎊
          </div>
        ` : ''}

        <div class="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 space-y-1">
          <div class="text-sm font-bold text-sky-800">本關積分 +${earnedScore}（${'⭐'.repeat(stars)}）</div>
          <div class="text-xl font-black text-sky-900">目前總積分：⭐ ${State.data.totalScore}</div>
        </div>

        <button onclick="UI.closeModal(); App.goHome();" class="btn-game w-full py-3.5 rounded-2xl btn-3d-amber text-white font-black text-base">
          凱旋回到主畫面 🏠
        </button>
      </div>
    `);
  },

  openFailModal(qz) {
    this.openModal(`
      <div class="text-center space-y-5">
        <div class="text-5xl">💪</div>
        <div class="space-y-1">
          <h3 class="text-2xl font-black text-rose-600">挑戰失敗，別氣餒！</h3>
          <p class="text-sm font-bold text-slate-600">${qz.node.label}：${qz.node.title}</p>
        </div>

        <div class="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-left space-y-2 text-sm text-rose-900">
          <div class="font-black">🔥 錯題必考機制已啟動：</div>
          <p class="leading-relaxed">
            系統已記錄這一次導致失敗的 <b>${qz.wrongQuestions.length} 道題目</b>。重新挑戰時，這幾題一定會再次出現，其餘題目則會隨機更換新題，過關後就能繼續前進！
          </p>
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5">
          <button onclick="UI.closeModal(); App.startStage(${qz.grade}, ${qz.stageIdx});" class="btn-game flex-1 py-3.5 rounded-2xl btn-3d-rose text-white font-black text-base">
            🔥 立即重新挑戰
          </button>
          <button onclick="UI.closeModal(); App.openGradeMap(${qz.grade}, ${qz.node.semester});" class="btn-game sm:w-36 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">
            返回地圖
          </button>
        </div>
      </div>
    `);
  },

  openSaveModal() {
    // 開啟存檔視窗時即先同步寫入本機存檔
    State.save();
    const exportStr = JSON.stringify(State.data);
    this.openModal(`
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-black text-indigo-900">💾 遊戲存檔管理</h3>
          <button onclick="UI.closeModal()" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 font-black text-slate-600">✕</button>
        </div>

        <p class="text-xs sm:text-sm text-slate-600 font-medium">
          點擊存檔會同步儲存在本機瀏覽器存檔中，下次開啟會自動還原進度；你也可以複製下方備份碼，貼到其他裝置繼續遊玩。
        </p>

        <div class="space-y-2">
          <button onclick="UI.saveToLocal()" class="btn-game w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-black">
            💾 立即儲存到本機存檔
          </button>
        </div>

        <div class="space-y-2 pt-2 border-t border-slate-200">
          <label class="text-xs font-black text-slate-700">匯出備份碼（複製時也會同步存到本機）：</label>
          <textarea id="save-export-box" readonly rows="3" class="w-full p-2.5 text-xs bg-slate-100 border border-slate-300 rounded-xl font-mono">${exportStr}</textarea>
          <button onclick="UI.copySaveData()" class="btn-game w-full py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-black">
            📋 儲存到本機並複製備份碼
          </button>
        </div>

        <div class="space-y-2 pt-2 border-t border-slate-200">
          <label class="text-xs font-black text-slate-700">匯入先前的備份碼：</label>
          <textarea id="save-import-box" rows="2" placeholder="請貼上備份碼..." class="w-full p-2.5 text-xs bg-white border border-slate-300 rounded-xl font-mono"></textarea>
          <button onclick="UI.importSaveData()" class="btn-game w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-black">
            📥 匯入並還原進度
          </button>
        </div>

        <div class="pt-3 border-t border-slate-200">
          <button id="btn-reset-step1" onclick="UI.showResetConfirm()" class="w-full py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-black">
            ⚠️ 清除所有存檔並重頭開始
          </button>
          <div id="reset-confirm-box" class="hidden bg-rose-50 border-2 border-rose-300 rounded-2xl p-3 space-y-2">
            <p class="text-xs font-black text-rose-700 text-center">確定要清除全部 1～6 年級的進度與積分嗎？此操作無法復原！</p>
            <div class="flex gap-2">
              <button onclick="UI.doResetAll()" class="flex-1 py-2 rounded-xl bg-rose-600 text-white text-xs font-black">確認清除</button>
              <button onclick="UI.cancelResetConfirm()" class="flex-1 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-black">取消</button>
            </div>
          </div>
        </div>
      </div>
    `);
  },

  saveToLocal() {
    State.save();
    const box = document.getElementById('save-export-box');
    if (box) box.value = JSON.stringify(State.data);
    this.showToast('💾 已成功儲存到本機存檔！');
  },

  copySaveData() {
    State.save();
    const box = document.getElementById('save-export-box');
    if (!box) return;
    box.value = JSON.stringify(State.data);
    box.select();
    box.setSelectionRange(0, 99999);
    try {
      document.execCommand('copy');
      this.showToast('✅ 已儲存到本機並複製備份碼到剪貼簿！');
    } catch (e) {
      this.showToast('💾 已儲存到本機，請手動全選並複製備份碼');
    }
  },

  importSaveData() {
    const box = document.getElementById('save-import-box');
    if (!box || !box.value.trim()) {
      this.showToast('請先貼上備份碼喔！');
      return;
    }
    try {
      const parsed = JSON.parse(box.value.trim());
      if (!parsed || !parsed.grades || !parsed.grades[1]) {
        throw new Error('invalid');
      }
      State.data = State.normalize(parsed);
      State.save();
      this.closeModal();
      this.updateTopBar();
      App.goHome();
      this.showToast('🎉 已成功還原遊戲進度！');
    } catch (e) {
      this.showToast('❌ 備份碼格式不正確，請重新確認');
    }
  },

  showResetConfirm() {
    document.getElementById('btn-reset-step1')?.classList.add('hidden');
    document.getElementById('reset-confirm-box')?.classList.remove('hidden');
  },

  cancelResetConfirm() {
    document.getElementById('reset-confirm-box')?.classList.add('hidden');
    document.getElementById('btn-reset-step1')?.classList.remove('hidden');
  },

  doResetAll() {
    State.resetAll();
    this.closeModal();
    this.updateTopBar();
    App.goHome();
    this.showToast('已重置所有冒險進度');
  }
};

// 掛載核心物件至全域 window，確保所有按鈕事件正常觸發
window.ZhuyinEngine = ZhuyinEngine;
window.AudioEngine = AudioEngine;
window.PWAManager = PWAManager;
window.State = State;
window.App = App;
window.UI = UI;

// 啟動應用程式與全站直式注音引擎
function bootstrapApp() {
  if (App._started) return;
  App._started = true;
  App.init();
  ZhuyinEngine.init();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
