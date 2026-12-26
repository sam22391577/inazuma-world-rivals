/* Verified screen appearances. A different cast is a separate historical version. */
(() => {
  'use strict';
  const rows=[
    ["winning-logic","勝利邏輯","ウイニングロジック","搶球",["皆帆","真名部"],"遊戲《GO 銀河》","Winning_Logic","皆帆觀察對手的行動習慣，真名部則計算持球者的移動方向與足球軌跡。兩人同時指向所鎖定的目標，對手腳下浮現橘色光點，隨即從不同方向同步切入，聯手奪取足球。","遊戲"],
    ['inazuma-1','閃電一號','イナズマ１号','射門',['圓堂','豪炎寺'],'動畫《閃電十一人》','Inazuma_1gou','圓堂與豪炎寺同時起跳，以倒掛踢擊把兩人的力量集中到同一顆球，形成帶有雷光的射門。'],
    ['inazuma-otoshi','閃電落雷','イナズマ落とし','射門',['壁山','豪炎寺'],'動畫《閃電十一人》','Inazuma_Otoshi','壁山把豪炎寺送上高空，豪炎寺利用高度與旋轉向下踢出強力射門。'],
    ['inazuma-1-otoshi','閃電一號落雷','イナズマ１号落とし','射門',['圓堂','豪炎寺','壁山'],'動畫《閃電十一人》','Inazuma_1gou_Otoshi','壁山協助抬高起跳位置，再由圓堂與豪炎寺合踢；把閃電一號與閃電落雷串成一招。'],
    ['inazuma-break','閃電爆破','イナズマブレイク','射門',['鬼道','圓堂','豪炎寺'],'初代動畫《閃電十一人》第18話','Inazuma_Break','鬼道將足球踢向高空，使雷電纏繞球身；圓堂與豪炎寺從左右兩側躍起，鬼道則從上方落下，三人同時踢擊足球，將雷電能量集中射向球門。'],
    ['inazuma-break-cg','閃電爆破CG','イナズマブレイクＣＧ','射門',['鬼道','圓堂','豪炎寺'],'動畫《獵戶座》','Inazuma_Break_CG','圓堂以超級百萬噸頭槌起球，再與鬼道、豪炎寺會合，用三人同步踢擊完成強化的閃電爆破。'],
    ['twin-boost-teikoku','雙重噴射','ツインブースト','射門',['鬼道','佐久間'],'動畫《閃電十一人》・帝國搭配','Twin_Boost','鬼道把球踢向空中，佐久間用頭槌送回，鬼道再以最後一腳加速射門。'],
    ['twin-boost-raimon','雙重噴射','ツインブースト','射門',['鬼道','一之瀨'],'動畫《閃電十一人》・雷門搭配','Twin_Boost','一之瀨接下鬼道挑起的球並回送，鬼道接續重踢，以兩段配合增加球速與力量。'],
    ['twin-boost-ares','雙重噴射','ツインブースト','射門',['不動','佐久間'],'動畫《阿瑞斯》・帝國搭配','Twin_Boost','佐久間與不動接力處理同一顆球，以空中回傳配合最後踢擊，完成帝國的雙人射門。'],
    ['twin-boost-f','雙重噴射F','ツインブーストＦ','射門',['鬼道','豪炎寺'],'動畫《閃電十一人》','Twin_Boost_F','豪炎寺先踢出烈焰龍捲風，鬼道再迎球追加雙重噴射的踢擊，將火焰射門接續加速。'],
    ['penguin-2-teikoku','皇帝企鵝2號','皇帝ペンギン２号','射門',['鬼道','佐久間','寺門'],'動畫《閃電十一人》・帝國搭配','Koutei_Penguin_2gou','鬼道喚出企鵝並挑球，佐久間與寺門在空中迎球合踢，讓企鵝群隨射門飛向球門。'],
    ['penguin-2-raimon','皇帝企鵝2號','皇帝ペンギン２号','射門',['鬼道','豪炎寺','一之瀨'],'動畫《閃電十一人》・雷門搭配','Koutei_Penguin_2gou','由鬼道發動企鵝群，豪炎寺與一之瀨接應合踢，保留原作雷門版本的三人分工。'],
    ['penguin-2-someoka','皇帝企鵝2號','皇帝ペンギン２号','射門',['鬼道','染岡','一之瀨'],'動畫《閃電十一人》・真帝國戰搭配','Koutei_Penguin_2gou','鬼道起球，染岡與一之瀨一同完成空中合踢；這是對真帝國學園時實際出現的組合。'],
    ['penguin-2-fubuki','皇帝企鵝2號','皇帝ペンギン２号','射門',['鬼道','吹雪','一之瀨'],'動畫《閃電十一人》・畢業賽搭配','Koutei_Penguin_2gou','鬼道召出企鵝群，吹雪與一之瀨負責空中射門，三人以原作畢業賽的搭配進攻。'],
    ['penguin-2-movie','皇帝企鵝2號','皇帝ペンギン２号','射門',['鬼道','風丸','不動'],'電影《GO 究極之絆獅鷲獸》','Koutei_Penguin_2gou','鬼道、風丸與不動合力射出企鵝群；電影中曾以這組搭配破壞囚室，協助救出葵。'],
    ['penguin-2-orion','皇帝企鵝2號','皇帝ペンギン２号','射門',['灰崎','風丸','水神矢'],'動畫《獵戶座》・日本隊搭配','Koutei_Penguin_2gou','灰崎、風丸與水神矢在隊內練習賽使出三人企鵝射門，將後續巨鯊版本的配合先建立起來。'],
    ['penguin-2-shark-japan','皇帝企鵝2號×巨鯊','皇帝ペンギン２号feat.シャーク','射門',['灰崎','風丸','水神矢'],'動畫《獵戶座》・對義大利','Koutei_Penguin_2gou_feat._Shark','灰崎的深海巨鯊與風丸、水神矢的企鵝配合交疊，讓企鵝群環繞鯊魚般的球勢，一起衝向球門。'],
    ['penguin-2-shark-zhao','皇帝企鵝2號×巨鯊','皇帝ペンギン２号feat.シャーク','射門',['灰崎','鬼道','不動'],'動畫《獵戶座》・對獵戶座之影','Koutei_Penguin_2gou_feat._Shark','灰崎與鬼道、不動使用同一招的另一組實際搭配，結合企鵝與巨鯊的連續推進攻門。'],
    ['penguin-3','皇帝企鵝3號','皇帝ペンギン３号','射門',['鬼道','不動','佐久間'],'動畫《閃電十一人》世界大賽篇','Koutei_Penguin_3gou','鬼道、不動與佐久間從不同位置連續處理球，三人的力量與企鵝旋流一同集中後射出。'],
    ['death-zone','死亡三角','デスゾーン','射門',['鬼道','佐久間','寺門'],'動畫《閃電十一人》・帝國搭配','Death_Zone','三人以三角形站位起跳，在空中持續旋轉並同時踢球，形成帶有紫色三角軌跡的射門。'],
    ['death-zone-orion','死亡三角','デスゾーン','射門',['鬼道','不動','灰崎'],'動畫《獵戶座》・日本隊搭配','Death_Zone','鬼道、不動與灰崎在空中形成旋轉三角陣，三人同踢；也作為死亡粉碎領域的組合基礎。'],
    ['death-zone-2','死亡三角2','デスゾーン２','射門',['鬼道','圓堂','土門'],'動畫《閃電十一人》','Death_Zone_2','圓堂、鬼道與土門在空中加速三角旋轉，以三人同步踢擊把力量集中，完成雷門的強化死亡三角。'],
    ['last-death-zone','終極死亡三角','ラスト・デスゾーン','射門',['鬼道','不動','佐久間'],'電影《GO VS 紙箱戰機 W》','Last_Death_Zone','鬼道、不動與佐久間在上升過程中連續形成複數死亡三角，最後三人同步踢擊，將凝聚完成的黑色閃光向下射向球門。'],
    ['death-crusher-zone','死亡粉碎領域','デスクラッシャーゾーン','射門',['冰浦','鬼道','不動','灰崎'],'動畫《獵戶座》・四人覆寫連攜','Death_Crusher_Zone','冰浦先踢出冰之槍，鬼道、不動與灰崎再用死亡三角包覆射門。這招是四人接力，保留完整原作人數。'],
    ['prime-legend','至尊傳說','プライムレジェンド','射門',['鬼道','豪炎寺'],'電影《最強軍團王牙來襲》','Prime_Legend','鬼道與豪炎寺從兩側起跳，合力踢出強烈光芒包覆的射門；電影中曾接續基山的流星刀刃。'],
    ['killer-fields','殺戮領域','キラーフィールズ','進攻',['鬼道','不動'],'動畫《閃電十一人》世界大賽篇','Killer_Fields','鬼道與不動從兩側交互控球，利用旋轉氣流擾亂對手，以雙人配合突破中場封鎖。'],
    ['fire-bird','火焰風向雞','炎の風見鶏','射門',['豪炎寺','風丸'],'動畫《閃電十一人》','Honoo_no_Kazamidori','風丸以速度與旋轉協助起球，豪炎寺接續空中踢擊，把風與火焰結合成向前衝擊的射門。'],
    ['dragon-tornado','翼龍龍捲風','ドラゴントルネード','射門',['豪炎寺','染岡'],'動畫《閃電十一人》','Dragon_Tornado','染岡先以翼龍射門帶球前進，豪炎寺再追加烈焰龍捲風，讓龍形球勢披上火焰。'],
    ['crossfire','交叉火焰','クロスファイア','射門',['豪炎寺','吹雪'],'動畫《閃電十一人》','Crossfire','豪炎寺與吹雪分別注入火焰與冰雪力量，兩人從交錯角度同步踢球，形成冰火合流射門。'],
    ['the-earth','地球之歌','ジ・アース','射門',['圓堂','豪炎寺','吹雪'],'動畫《閃電十一人》','The_Earth','全隊先以傳球凝聚心意，再由圓堂、豪炎寺與吹雪完成三人射門；使用時仍需要其餘隊員配合傳導。'],
    ['jet-stream','噴射氣流','ジェットストリーム','射門',['圓堂','豪炎寺','虎丸'],'動畫《閃電十一人》世界大賽決賽','Jet_Stream','三人圍繞球高速交錯奔跑，匯成強烈氣流，再把力量集中到同一顆球完成終結射門。'],
    ['grand-fire','烈焰爆破','グランドファイア','射門',['豪炎寺','基山','虎丸'],'動畫《閃電十一人》世界大賽篇','Grand_Fire','豪炎寺、基山與虎丸同步重踢，讓球披上猛烈火焰，以三名前鋒的合力正面攻門。'],
    ['tiger-storm','猛虎風暴','タイガーストーム','射門',['豪炎寺','虎丸'],'動畫《閃電十一人》世界大賽篇','Tiger_Storm','豪炎寺的爆熱風暴與虎丸的猛虎驅動互相疊加，讓猛虎般的球勢在火焰旋流中直衝球門。'],
    ['the-birth','創世紀','ザ・バース','射門',['基山','吹雪'],'動畫《閃電十一人》世界大賽篇','The_Birth','基山與吹雪從兩側合踢，把冰與火的力量交疊為螺旋般的球勢，形成雙人強力射門。'],
    ['hurricane','颶風合擊','ザ・ハリケーン','射門',['風丸','吹雪'],'動畫《閃電十一人》世界大賽篇','The_Hurricane','風丸與吹雪以速度同步切入，讓球被強烈旋風包覆，再將風勢集中射向球門。'],
    ['thunder-beast','雷獸射門','サンダービースト','射門',['吹雪','土方'],'動畫《閃電十一人》世界大賽篇','Thunder_Beast','土方的強力起球與吹雪的高速踢擊互相接續，讓雷獸般的球勢向前衝出。原作搭檔是土方。'],
    ['big-bang','宇宙大爆炸','ビッグバン','射門',['基山','吹雪','鬼道'],'動畫《閃電十一人》世界大賽篇','Big_Bang','三人在空中匯集力量，形成巨大的能量球，再以連續踢擊把能量集中成爆發式射門。'],
    ['supernova','超新星','スーパーノヴァ','射門',['基山','八神玲名','維茲'],'動畫《閃電十一人》・創世紀搭配','Supernova','基山以古蘭身分與烏爾碧妲、維茲配合，三人將球送入空中能量場後一同踢出。此為一般合體射門。'],
    ['space-penguin','宇宙企鵝','スペースペンギン','射門',['基山','八神玲名','維茲'],'動畫《閃電十一人》・創世紀搭配','Space_Penguin','烏爾碧妲、基山與維茲在空中接力，讓企鵝群環繞球體形成宇宙般的球勢，再合力射出。'],
    ['cosmic-blaster','宇宙爆破','コズミックブラスター','射門',['基山','吉良'],'動畫《阿瑞斯》・基山達也與吉良廣人','Cosmic_Blaster','基山達也與吉良廣人同步踢擊，把流星刀刃與大爆炸的意象交疊，形成雙人宇宙射門。'],
    ['god-devil','神魔企鵝','ペンギン・ザ・ゴッド＆デビル','射門',['灰崎','吉良'],'動畫《獵戶座》','Penguin_The_God_%26_Devil','灰崎與吉良分別帶出惡魔與神明意象的企鵝，兩種球勢交會後合力踢出。'],
    ['ggg-aria','GGG線上詠嘆調','ＧＧＧ線上のアリア','射門',['阿芙洛蒂','吉良','岩戶'],'動畫《獵戶座》','GGG_Senjou_no_Aria','岩戶建立起跳支點，阿芙洛蒂與吉良接力完成帶有舞台表演感的三人射門，利用獨特節奏進攻。'],
    ['perseus-orb','珀爾修斯之玉','ペルセウスオーブ','射門',['灰崎','一之瀨','可萊里昂'],'動畫《獵戶座》最終戰','Perseus_Orb','灰崎、一之瀨與可萊里昂在空中接力，讓球沿圓弧匯合，再以三人的配合集中攻向球門。'],
    ['last-resort','最終保留','ラストリゾート','射門',['明日人','灰崎','野坂'],'動畫《獵戶座》・三人繼承搭配','Last_Resort_(anime)','三人共同重現豪炎寺傳下的最終保留，依序把力量送入同一顆球。此處保留動畫實際使用的三人版本。'],
    ['last-resort-sigma','最終保留Σ','ラストリゾートΣ','射門',['明日人','灰崎','野坂','一星'],'動畫《獵戶座》・四人完成版','Last_Resort_%CE%A3','一星加入後補上原本三人配合的缺口，四人依序處理球並共同完成最終保留。這招需要四人，並非原創三人技。'],
    ['white-double','白色雙重衝擊','ホワイトダブルインパクト','射門',['吹雪','敦也'],'動畫《阿瑞斯》','White_Double_Impact','吹雪兄弟在空中互相配合，以雙人同踢形成冰雪包覆的射門，保留士郎與敦也的兄弟組合。'],
    ['triple-blizzard','三重暴風雪','トリプルブリザード','射門',['吹雪','敦也','白兔屋奈繪'],'動畫《阿瑞斯》','Triple_Blizzard','吹雪兄弟與奈繪三人合踢，以冰雪與旋轉交織成大型暴風雪，將球送向球門。'],
    ['glacial-gungnir','冰結永恆之槍','氷結のグングニル','射門',['吹雪','敦也'],'動畫《獵戶座》','Hyouketsu_no_Gungnir','士郎引出極光與冰雪，敦也在最後接力重踢，讓球如冰槍般直線貫向球門。'],
    ['polar-bear-2','北極熊2號','ポーラーベア２号','射門',['阿芙洛蒂','明日人','紀香'],'動畫《獵戶座》','Polar_Bear_No._2','三人依序把球送上高空，再同時完成踢擊；巨大的北極熊球勢隨冰雪旋轉衝向球門。'],
    ['wyvern-blizzard','翼龍暴風雪','ワイバーンブリザード','射門',['吹雪','染岡'],'動畫《閃電十一人》','Wyvern_Blizzard','染岡的翼龍球勢與吹雪的永恆暴風雪合流，冰雪環繞龍形射門，形成雙人連攜。'],
    ['tri-pegasus','三重天馬','トライペガサス','射門',['一之瀨','圓堂','土門'],'動畫《閃電十一人》','Tri-Pegasus','一之瀨、圓堂與土門以精準節奏交換位置，三人共同起跳合踢，重現三重天馬的連攜。'],
    ['phoenix-raimon','不死鳥','ザ・フェニックス','射門',['一之瀨','圓堂','土門'],'動畫《閃電十一人》／電影《最強軍團王牙來襲》','The_Phoenix','由一之瀨、圓堂與土門連續交換位置，再將力量集中成火鳥般的射門，是三重天馬延伸的配合。'],
    ['phoenix-reloaded','不死鳥','ザ・フェニックス','射門',['一之瀨','風丸','土門'],'動畫特別篇《Reloaded》','The_Phoenix','一之瀨、風丸與土門以雷門對巴塞隆納之珠時的搭配起跳，合力踢出火鳥球勢。'],
    ['phoenix-orion','不死鳥','ザ・フェニックス','射門',['一之瀨','馬克','土門'],'動畫《獵戶座》・美國隊搭配','The_Phoenix','一之瀨、馬克與土門在空中協作，把三人的力量匯成火鳥般的球勢，保留獵戶座美國隊版本。'],
    ['unicorn-boost','獨角獸增壓','ユニコーンブースト','射門',['馬克','迪蘭'],'動畫《閃電十一人》世界大賽篇','Unicorn_Boost','馬克與迪蘭以同步動作合力起球、射門，讓球帶著獨角獸般的力量向前衝擊。'],
    ['gran-fenrir','巨狼芬里爾','グランフェンリル','射門',['馬克','迪蘭','一之瀨'],'動畫《閃電十一人》世界大賽篇','Gran_Fenrir','一之瀨與迪蘭把球送向空中，馬克再躍起完成最後踢擊，讓巨狼般的力量伴隨球勢前進。'],
    ['icarus','伊卡洛斯','ジ・イカロス','進攻',['土門','馬克'],'動畫《閃電十一人》世界大賽篇','The_Icarus','土門與馬克以雙人空中配合改變行進路線，利用伊卡洛斯般的飛行意象突破對方防守。'],
    ['fire-blizzard','冰火暴風','ファイアブリザード','射門',['潘恩','加塞爾'],'動畫《閃電十一人》・混沌搭配','Fire_Blizzard','潘恩的火焰與加塞爾的冰雪同時注入球中，兩人合踢形成相互交織的冰火射門。'],
    ['omega-attack','最終攻擊','オメガアタック','射門',['阿爾法','貝塔','伽馬'],'動畫《閃電十一人GO 時空之石》・射門指令24','Omega_Attack','阿爾法、貝塔與伽馬從三個方向踢出性質不同的球勢，使三道射線在中央交會，形成歐米伽三人合體射門。'],
    ['chaos-break','混沌炸裂','カオスブレイク','射門',['阿芙洛蒂','潘恩','加塞爾'],'動畫《閃電十一人》・火焰神龍搭配','Chaos_Break','潘恩與加塞爾先完成冰火合流，阿芙洛蒂再從中央加入，三人共同完成混沌炸裂。'],
    ['asura','阿修羅','ザ・アシュラ','防守',['圓堂','西蔭','砂木沼治'],'動畫《獵戶座》亞洲區決賽','The_Asura','圓堂的風神雷神幽靈結合西蔭王家之盾與砂木沼治鑽頭粉碎，形成六臂守門防線；屬一般合體守門技。'],
    ['kamakura-d','鎌倉D','ＫＡＭＡＫＵＲＡ Ｄ','防守',['西蔭','水神矢','基山'],'動畫《獵戶座》・對巴西','KAMAKURA_D','西蔭、水神矢與基山達也在門前配合，組成冰屋般的守門結構，三人一同抵擋強力射門。'],
    ['perfect-tower','完美高塔','パーフェクト・タワー','防守',['綱海','塔子','小暮'],'動畫《閃電十一人》','Perfect_Tower','綱海、塔子與小暮依序疊出高塔般的防守構造，利用三人協作攔下來球。'],
    ['tatsumaki-otoshi','龍捲墜擊','たつまきおとし','射門',['壁山','風丸'],'動畫《閃電十一人》世界大賽篇','Tatsumaki_Otoshi','壁山把風丸送上高空，風丸以高速旋轉匯聚龍捲風，最後從高處把球踢向球門。'],
    ['deep-jungle','深層叢林','ディープジャングル','防守',['風丸','壁山','佐久間'],'電影《GO VS 紙箱戰機 W》','Deep_Jungle','風丸、壁山與佐久間合力構成叢林般的阻擋區域，以三人防線抵擋對方的強力攻擊。'],
    ['joker-rains','小丑之雨','ジョーカーレインズ','射門',['神童','劍城'],'電影《GO 究極之絆獅鷲獸》','Joker_Rains','神童與劍城在空中連續踢擊，讓光線與雨幕般的球勢交會，完成雙人射門。'],
    ['evolution','進化','エボリューション','射門',['天馬','神童','劍城'],'電影《GO 究極之絆獅鷲獸》','Evolution','神童與劍城的小丑之雨加入天馬的音速之風，三人在空中接續踢擊，形成新的三人合體射門。'],
    ['extreme-rabbit','極致之兔','エクストリームラビット','射門',['菲・魯恩','天馬'],'動畫《GO 時空之石》第34話','Extreme_Rabbit','兩人並肩帶球並交錯翻身，天馬抓住菲的雙臂，利用旋轉力量將他甩向空中的足球。菲在滿月前完成倒掛踢，足球分裂成三道藍綠色球影，沿不同方向連續彈跳後射向球門。'],
    ['fire-tornado-dd','烈焰龍捲風DD','ファイアトルネードＤＤ','射門',['豪炎寺','劍城'],'電影《超次元夢幻比賽》・指定搭配','Fire_Tornado_DD','豪炎寺與劍城同時旋轉起跳，以完全同步的烈焰踢擊合射。本站採用電影中兩人實際使用的搭配。'],
    ['fire-tornado-tc','烈焰龍捲風TC','ファイアトルネードＴＣ','射門',['黃名子','天馬','劍城'],'電影《GO VS 紙箱戰機 W》','Fire_Tornado_TC','天馬與劍城同步完成雙人火焰旋踢，黃名子再從另一角度加入重踢，形成三人烈焰射門。'],
    ['zero-magnum','零式麥格農','ゼロマグナム','射門',['白龍','修'],'電影《GO 究極之絆獅鷲獸》','Zero_Magnum','白龍與修在空中同時蓄力，以光與暗交疊的雙人踢擊射門；不使用兩人的融合化身。'],
    ['earth-infinity','地球之歌∞','ジ・アース∞','射門',['天馬','神童','劍城'],'動畫《GO 銀河》最終戰','The_Earth_%E2%88%9E','天馬、神童與劍城承接眾人的心意，三人共同合踢，讓球以無限循環般的能量衝向球門。屬一般合體射門。'],
    ['kattobi-defense','飛躍防守','かっとびディフェンス','防守',['信助','狩屋'],'動畫《GO》第31話','Kattobi_Defense','狩屋協助信助向上彈跳，信助再以全身力量阻擋來球，用兩人的配合擴大攔截高度。'],
    ['black-dawn','黑暗黎明','ブラックドーン','射門',['劍城','瞬木'],'動畫《GO 銀河》第41話','Black_Dawn','劍城在前方以腳跟將球回傳給瞬木，瞬木立即以左腳將球踢回前方；劍城拖著深藍殘影追上，使足球彎曲升空後再從上方凌空踢下。足球化為如日全食般的漆黑能量球，直墜球門。'],
    ['haru-inazuma-break','閃電爆破','イナズマブレイク','射門',['圓堂晴','空宮征','菲迪歐'],'遊戲《英雄們的勝利之路》・本站指定搭配','Inazuma_Break','圓堂晴將足球踢向高空，藍色能量環繞球身，形成高速旋轉的能量漩渦。伴隨強烈落雷，空宮征與菲迪歐分別從左右兩側躍起，圓堂晴則從上方落下，三人同時踢擊足球，將凝聚的能量轉化為耀眼的金色雷電射門。','遊戲']
  ];
  const removedIds=new Set(['inazuma-1','inazuma-1-otoshi','inazuma-break-cg','wyvern-blizzard','tri-pegasus','phoenix-raimon','phoenix-reloaded','phoenix-orion','death-zone-2','the-earth','jet-stream']);
  const officialNames=Object.freeze({
    'white-double':'真白雙重衝擊','kamakura-d':'鐮倉維度','evolution':'進化射球',
    'earth-infinity':'永恆地球'
  });
  const all=rows.filter(([id])=>!removedIds.has(id)).map(([id,name,jp,type,members,work,page,desc,media])=>Object.freeze({id,name:officialNames[id]||name,jp,type,members:Object.freeze(members),work,source:id==='winning-logic'?'https://zukan.inazuma.jp/skill/?page=3':id==='haru-inazuma-break'?'https://zukan.inazuma.jp/skill/?per_page=50&q=hN2cnouamJCNhqCZlpOLmo3dxaTdzt2i092RnpKaoJmWk4uajd3FpN0cfVscfHUcfUUcfGHdooI%3D':'https://inazuma-eleven.fandom.com/wiki/'+page,desc,media:media||(/電影/.test(work)?'電影':'動畫'),group:'原作',origin:'原作'}));
  const esc=s=>String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const forTeam=roster=>all.filter(c=>c.members.some(n=>roster.includes(n)));
  // Endou's active set prioritizes three-person cooperative goalkeeping.
  // Historical source records stay immutable; roster-specific displays use this plan.
  const endouCombos=Object.freeze([
  [
    "endou-royal-ring",
    "神掌王環",
    "防守",
    [
      "圓堂",
      "西蔭",
      "立向居"
    ],
    "神之手",
    "西蔭以王家之盾的紋章穩住兩側，立向居把無限之手的層疊掌影注入中央，圓堂展開神之手。三人同步向前合推，將護盾與掌影連成同一面巨掌，一起承受並收住射門。"
  ],
  [
    "endou-frost-shield",
    "神掌霜盾",
    "防守",
    [
      "圓堂",
      "西蔭",
      "吹雪"
    ],
    "神之手",
    "吹雪將冰晶凝成掌面的稜線，西蔭用王家之盾固定掌根，圓堂展開神之手與兩人同時向前推進。三股力量在同一接球面匯合，冰霜卸去旋轉，王盾分散衝擊，巨掌共同合攏接球。"
  ],
  [
    "endou-frost-arms",
    "魔神霜臂",
    "防守",
    [
      "圓堂",
      "立向居",
      "吹雪"
    ],
    "魔神",
    "吹雪以冰雪狼影包住球路，立向居將魔王之手的掌力送向中央，圓堂展開魔神雙臂。三人在同一拍合攏，讓霜流、掌力與臂影共同壓住來球，避免力量集中在單一守門員身上。"
  ],
  [
    "endou-star-ring",
    "神掌星環",
    "防守",
    [
      "圓堂",
      "西蔭",
      "水神矢"
    ],
    "神之手",
    "水神矢以五芒星領域圈定接球點，西蔭把王家紋章連接星角，圓堂在中央展開神之手。三人同時收緊星環，從五個方向分擔球勢，再以巨掌、王盾和星域共同鎖住來球。"
  ],
  [
    "endou-vacuum-wall",
    "魔神空壁",
    "防守",
    [
      "圓堂",
      "立向居",
      "飛鷹"
    ],
    "魔神",
    "飛鷹以真空魔牽引來球，立向居展開無限之手的層疊掌影，與圓堂的魔神雙臂同時向內合攏。三人的力量集中在同一接球點，以真空降低球勢，層疊掌影與雙臂合力承受殘餘衝擊。"
  ],
  [
    "endou-wind-ring",
    "神掌風輪",
    "防守",
    [
      "圓堂",
      "立向居",
      "風丸"
    ],
    "神之手",
    "風丸捲起疾風環繞球路，立向居把無限之手的掌影鋪在風輪內側，圓堂將神之手推向中央。三人同步收攏，氣流分散側旋，掌影補住邊緣，合力將偏轉球路帶入巨掌接球面。"
  ],
  [
    "endou-star-wall",
    "魔神星壁",
    "防守",
    [
      "圓堂",
      "水神矢",
      "飛鷹"
    ],
    "魔神",
    "水神矢將五芒星領域連成護臂框架，飛鷹以真空魔推動向內的氣流，圓堂展開魔神雙臂。三人共同把射門壓在星形交點，讓星域、真空與臂影同時分擔正面衝擊，合力封住強力直射。"
  ],
  [
    "endou-snow-gale",
    "神掌雪嵐",
    "防守",
    [
      "圓堂",
      "吹雪",
      "風丸"
    ],
    "神之手",
    "吹雪將冰雪繞成球體外環，風丸用疾風固定雪流方向，圓堂展開神之手。三人同步推進，冰雪與風環把球勢導入掌面，最後一同向內收攏，合力處理高速旋轉與變向射門。"
  ],
  [
    "endou-raimon-blast",
    "雷門閃爆",
    "射門",
    [
      "圓堂",
      "鬼道",
      "豪炎寺"
    ],
    "雷門",
    "鬼道以雷門式三角進攻挑球，圓堂前插後只用一次觸球把球回送至中央，豪炎寺沿閃電形跑位注入赤炎。三人在交會點同步合踢，將傳球節奏、火焰推力與雷門全隊向前的氣勢匯成金藍色閃光射門。"
  ],
  [
    "endou-penguin-flare",
    "炎陣企鵝",
    "射門",
    [
      "圓堂",
      "鬼道",
      "豪炎寺"
    ],
    "企鵝與火焰",
    "鬼道召出企鵝群引導球的逆旋，豪炎寺從外側疊上爆熱火焰，圓堂在兩人之間負責空中接力與改變落點。三人追上重新落下的球後同步踢擊，讓企鵝旋流包住炎陣並向球門集中突進。"
  ],
  [
    "endou-triangle-drive",
    "三角爆熱",
    "射門",
    [
      "圓堂",
      "鬼道",
      "豪炎寺"
    ],
    "三角與爆熱",
    "鬼道設計三段三角換位，以連續回傳拉開防線；圓堂只負責中間接應，將球送到豪炎寺的爆熱射線上。豪炎寺先提供火焰推力，三人再從三個方向共同踢擊，使球在門前收緊旋轉並高速急墜。"
  ]
].map(([id,name,type,members,themeElement,desc])=>Object.freeze({id,name,type,members:Object.freeze(members),themeElement,desc,origin:'原創',group:type==='防守'?'守門合體':'主角群',keeperPlan:true,endouSupport:type==='射門'})));
  // Aphrodi's dedicated baseline has one two-person shot per forward and two three-person shots.
  const aphrodiCombos=Object.freeze([
    ['aphrodi-flame-ring','聖翼炎環',['阿芙洛蒂','豪炎寺'],'神光與火焰','阿芙洛蒂以神之真知的光翼圈住球體，豪炎寺將烈焰龍捲風的赤炎注入環內。兩人同步旋身合踢，光環約束火焰的擴散，將炎流收成沿直線推進的雙翼射門。'],
    ['aphrodi-shark-fang','天罰鯊牙',['阿芙洛蒂','灰崎'],'神光與巨鯊','灰崎以深海巨鯊的鯊牙旋流壓住球心，阿芙洛蒂從外側展開金色光翼。兩人交錯起跳後同踢，鯊影沿光翼形成的軌道突進，以明暗交替的球勢攻擊防守接合處。'],
    ['aphrodi-dark-blade','光翼魔刃',['阿芙洛蒂','劍城'],'神光與魔劍','阿芙洛蒂將神之突破的光芒壓成兩片羽翼，劍城以死亡之劍的斬擊把球送入中央。兩人同時出腳，讓光翼穩定暗色劍鋒的方向，將合力集中於狹窄的切入面。'],
    ['aphrodi-dragon-wheel','神龍天輪',['阿芙洛蒂','白龍'],'神光與白龍','白龍以聖龍衝擊波的龍形氣流托起足球，阿芙洛蒂把神之真知的光翼接在龍身兩側。兩人迎球合踢，使龍流繞成天輪後收緊前衝，在門前由弧線轉為集中直射。'],
    ['aphrodi-star-burst','神諭星爆',['阿芙洛蒂','吉良'],'神光與星爆','吉良把大爆炸的星核壓入球心，阿芙洛蒂以光翼包住外層。兩人同步踢出，羽翼先引導球路切向死角，再於接近守門技時收攏，讓星核與神光在同一點爆發。'],
    ['aphrodi-flame-dragon','炎翼聖龍',['阿芙洛蒂','豪炎寺','白龍'],'神光、火焰與白龍','白龍以龍形氣流建立射線，豪炎寺用赤炎包覆龍身，阿芙洛蒂以光翼穩定旋轉。三人同時躍起合踢，把龍流、火焰與神光匯成同一股推力，形成正面突破的炎龍射門。'],
    ['aphrodi-star-blade','星刃神諭',['阿芙洛蒂','吉良','劍城'],'神光、星爆與魔劍','吉良以大爆炸凝聚星核，劍城用死亡之劍的暗刃切出前進軸線，阿芙洛蒂把光翼覆在兩側。三人從不同角度同步合踢，光翼維持方向、劍鋒切入防線，星核在接合處集中爆發。']
  ].map(([id,name,members,themeElement,desc])=>Object.freeze({id,name,type:'射門',members:Object.freeze(members),themeElement,desc,origin:'原創',group:'前鋒群',aphrodiPlan:true})));
  const worldPlanACombos=Object.freeze([
    ['original-celestial-star-airlock','天星鎮空','防守',['圓堂','水神矢','飛鷹'],'星陣與真空牢籠','水神矢預測射門後續的變化，在禁區上方標記五個星形攔截點。飛鷹依序朝五個位置踢出真空斬，讓氣流連接成旋轉的五角牢籠。足球進入牢籠後，被交錯的真空氣流不斷抬升，逐漸失去向前推進的力量；圓堂隨即躍向空中喚出金色巨掌，從上方將足球壓回星陣中央並牢牢接住。'],
    ['original-pentagram-infinite-wall','五芒無限壁','防守',['立向居','水神矢','壁山'],'五芒星、巨壁與無限之手','水神矢在禁區展開五芒星領域，預判射門軌跡並將落點鎖定在星陣中央；壁山隨即升起巨大的岩壁，正面承受第一波衝擊。足球突破岩壁後，五道星光將殘餘力量分散至不同方向，立向居再於中央展開層層巨掌，將球重新壓回星陣並牢牢封住。'],
    ['original-vacuum-colossus-wall','斷空巨神壁','防守',['圓堂','壁山','飛鷹'],'真空、巨壁與雷光巨掌','飛鷹率先踢出交叉真空斬，切開足球外圍的氣流並破壞旋轉；壁山隨後升起巨大的岩壁，以正面碰撞削弱射門力量。足球突破岩壁後被衝擊拋向空中，圓堂躍起喚出雷光巨掌，從上方將球壓回並牢牢接住。'],
    ['original-royal-domain-lock','王域封殺','防守',['西蔭','水神矢','飛鷹'],'戰術鎖定與真空斷流','水神矢以戰術線預測落點，飛鷹用真空斬破壞足球旋轉，西蔭則在終點展開王家之盾。戰術線化為鎖鏈纏住球體，三人合力將來球壓入盾中。'],
    ['original-infinite-guardian-formation','無限守護陣','防守',['立向居','風丸','壁山'],'疾風、巨壁與層疊巨掌','風丸以疾風削弱速度，壁山正面承受衝擊並改變球路。立向居根據前兩次碰撞展開層層增大的掌影，最後以最大的一雙巨掌包住足球。'],
    ['original-royal-giant-shield','王者巨盾','防守',['西蔭','壁山'],'王盾與巨山','壁山先以巨山般的身軀建立第一道牆，將射門導向防守中央。西蔭在後方展開王者之盾，把剩餘衝擊分散到整面盾牌。'],
    ['original-pentagram-vacuum','五角真空','防守',['水神矢','飛鷹'],'五芒星與真空','水神矢以五芒星領域封住持球者的五條出路，只留下預定的突破方向。飛鷹沿唯一球路踢出真空斬，在星形領域閉合的瞬間奪下足球。'],
    ['original-aurora-gale','極光疾風','射門',['吹雪','風丸'],'冰雪與疾風','風丸高速繞行形成青色風道，吹雪讓冰晶沿氣流凝成極光。兩人從相反方向交叉合踢，使足球沿極光風帶急速轉彎攻向遠角。'],
    ['original-emperor-concerto','皇帝協奏曲','射門',['鬼道','神童','灰崎'],'企鵝與音律','鬼道以企鵝群引導逆旋，神童用三段節拍逐步加速，灰崎在最後一拍補上兇猛重踢。球勢如協奏曲般層層增強，於終拍集中貫穿球門。'],
    ['original-royal-shark-fang','王者鯊牙','射門',['野坂','灰崎'],'王者與巨鯊','野坂先以月牙弧線引開守門員重心，灰崎讓深海巨鯊沿弧線內側追上足球。兩人同步補上最後一腳，使王冠般的外旋包覆鯊牙突進。'],
    ['original-royal-dragon-twin-blades','皇極雙刃','射門',['野坂','白龍','劍城'],'王者、純白光芒與漆黑劍氣','野坂踩住足球並將球挑向空中，赤金色王冠陣式隨即展開，鎖定球門中央的突破軸線。白龍與劍城從左右兩側交錯躍起，分別以耀眼白光與漆黑劍氣同時踢中足球，使兩股力量形成環繞球體旋轉的光暗雙刃。野坂最後沿著雙刃中央補上王者之槍，足球化為被白黑刃光包覆的赤金射門，兩道刀光於球門前交叉閉合，集中斬破守門技。'],
    ['original-divine-flame-royal-spear','神焰王槍','射門',['野坂','豪炎寺','阿芙洛蒂'],'王者、神光與爆熱','阿芙洛蒂展開金色光翼，以神聖光環穩定足球；野坂將王者之槍貫穿光環，鎖定門將最難防守的射線。豪炎寺沿著槍軌補上爆熱重踢，使足球化為擁有六片光翼的赤紅巨槍，在球門前收束神光與火焰，集中貫穿指定死角。'],
    ['original-wind-god-mach','風神馬赫','射門',['風丸','天馬'],'雙重疾風','風丸從外側建立高速風道，天馬在中央疊上向上升起的馬赫氣流。雙重旋風帶著足球急速爬升，再於球門前突然下墜。'],
    ['original-stardust-meteor','星塵流星','射門',['一星','基山'],'星塵與流星','一星以星塵標示最難防守的飛行軌道，基山將流星般的力量灌入球心。外圍星光持續修正方向，使射門在門前突然收束成直線。'],
    ['original-divine-star-judgment','神星裁決','射門',['阿芙洛蒂','一星','吉良'],'神光與星爆','一星計算三道星軌的交會點，吉良凝聚星核，阿芙洛蒂由上方展開神聖光翼。三人同踢後，星核沿光翼指引的軌道降下，在球門前集中爆發。'],
    ['original-frozen-star-fall','星凍天隕','射門',['一星','吉良','敦也'],'星核、冰晶隕石與冰熊利爪','一星以星塵標記球門前的三條變化軌道，吉良將爆發能量壓縮成耀眼星核，敦也則從側面注入深藍寒氣與冰熊利爪。三人從不同方向同時踢中足球，使星核外層凝結成巨大的冰晶隕石；射門依照一星計算的路線連續折轉，最後由冰爪撕開防守，在球門前引發星光與寒氣的雙重爆炸。'],
    ['original-stellar-sky-dragon-soar','星穹天翔','射門',['一星','白龍','天馬'],'星圖、純白光核與上升颶風','一星以藍色星塵在空中描繪出螺旋星軌，標示射門的上升路線與最終落點。天馬從下方捲起強烈的上升氣流，將足球沿著星軌送向高空；白龍追上足球，以高速旋轉踢擊注入純白能量，使球心凝聚成耀眼的銀白光核。三人在星軌交會處完成連續踢擊，足球化為被藍色星光與白色颶風包覆的高速光彈，升至最高點後突然轉向，沿一星計算的軌跡俯衝球門。'],
    ['original-celestial-starburst','天界星爆','射門',['吉良','阿芙洛蒂'],'星核與光翼','吉良將爆發力壓縮成星核，阿芙洛蒂以金色光翼包覆球體。兩人交叉起跳並同步合踢，使足球化為帶翼流星，在接近球門時爆發全部力量。'],
    ['original-polar-twin-fangs','極地雙牙','射門',['敦也','灰崎'],'冰熊利爪與深海鯊牙','敦也凝聚冰熊利爪，灰崎從另一側引出深海鯊牙。兩人交錯躍起後同時重踢，冰爪與鯊牙沿球體兩側閉合，以雙重咬擊突破防守。'],
    ['original-explosive-flame-shark','爆炎巨鯊','射門',['灰崎','豪炎寺'],'深海巨鯊與爆熱火焰','灰崎先讓深海巨鯊包住足球，豪炎寺從反方向注入爆熱火焰。兩人追上旋轉中的球同步重踢，使披著烈焰的巨鯊正面撲向球門。'],
    ['original-bipolar-blizzard-spear','雙極暴雪之槍','射門',['吹雪','敦也'],'暴雪與冰雪長槍','吹雪以純白雪流塑造槍身，敦也以深藍寒氣凝結槍尖。兄弟從左右交叉合踢，白藍暴雪融合成巨大的冰雪長槍，集中突破守門技中央。'],
    ['original-blazing-white-hurricane','爆熱白颶風','射門',['豪炎寺','白龍'],'爆熱與白龍','白龍以白色颶風建立龍形主軸，豪炎寺將爆熱火焰纏上龍身。兩人同步合踢，讓赤白炎龍在飛行途中持續加速。'],
    ['original-ice-fang-demon-sword','冰牙魔劍','射門',['吹雪','劍城'],'冰狼與魔劍','吹雪把暴風雪凝成冰狼獠牙，劍城從中央劈入漆黑劍鋒。冰牙先凍結防守表面，魔劍隨即沿裂縫集中突破。'],
    ['original-white-dark-twin-blades','白暗雙刃','射門',['劍城','白龍'],'光與暗雙刃','白龍將颶風壓縮成白色光刃，劍城從反方向斬出暗色劍鋒。兩道刀刃同時切向球心，交錯後合成不斷收窄的直進射門。'],
    ['original-aurora-bear-slash','極光熊斬','射門',['吹雪','敦也','白龍'],'冰雪、熊斬與白龍','吹雪捲起極光暴雪，敦也把冰流切成熊爪，白龍則在中央建立龍形飛行軸。三人同步重踢，極光、冰爪與龍流在門前合而為一。'],
    ['original-obsidian-dawn','黑曜曙光','射門',['黑瀨','豪炎寺'],'黑曜核心與曙光烈焰','黑瀨將足球的旋轉壓縮成黑曜核心，豪炎寺再從外層注入爆發烈焰。兩人交錯合踢後，黑色球核在赤紅曙光中破裂，化為由暗轉明的直進射門。'],
    ['original-obsidian-final-star','黑曜終星','射門',['黑瀨','基山','一星'],'軌道加速與中心貫穿','黑瀨挑起足球，基山與一星從左右踢中球體邊緣，使足球沿橢圓星軌高速運行。黑瀨在最後一圈正面踢穿中心，將環繞力量全部轉為第二段加速。'],
    ['original-triple-severance','三重斷界','防守',['黑瀨','壁山','飛鷹'],'三段接觸卸力','壁山從第一接觸點改變射門高度，飛鷹在第二點以真空斬消除旋轉，黑瀨最後反向踢中球側。射門連續穿過三道黑色斷層，每突破一層便被卸去一部分力量。'],
    ['original-silent-hunting-ground','無聲獵場','防守',['黑瀨','水神矢','風丸'],'假出口與集體換位','黑瀨故意留下中央通道，引導持球者踏入預定區域。水神矢封鎖傳球，風丸切斷退路，黑瀨在所有出口關閉的瞬間完成奪球。'],
    ['original-frozen-ambush','極寒伏獵','防守',['黑瀨','敦也'],'冰面封路與交叉奪球','黑瀨刻意讓出假突破口，敦也從側面衝入並掀起向內收縮的冰層。兩人從足球兩側交叉而過，敦也壓迫重心，黑瀨趁錯身瞬間勾走足球。'],
    ['original-triple-commanders','三重司令塔','進攻',['鬼道','野坂','神童'],'三司令連攜','鬼道設計傳球陷阱，神童控制全隊推進節拍，野坂即時計算防線反應。三人輪流成為進攻核心，使對手始終無法判斷真正的發動點。']
  ].map(([id,name,type,members,themeElement,desc])=>Object.freeze({id,name,type,members:Object.freeze(members),themeElement,group:'原創合體',desc,origin:'原創'})));
  const preferredVersion=Object.freeze({
    world:Object.freeze({'雙重噴射':'twin-boost-world','皇帝企鵝2號':'penguin-2-orion','皇帝企鵝2號×巨鯊':'penguin-2-shark-japan'}),
    rival:Object.freeze({'雙重噴射':'twin-boost-ares','皇帝企鵝2號':'penguin-2-movie','不死鳥':'phoenix-orion'})
  });
  function uniqueMoveNames(items,names){
    const team=names.includes('鬼道')?'world':names.includes('不動')?'rival':null;
    const preferred=team?preferredVersion[team]:{};
    const selected=new Map();
    for(const item of items){
      const current=selected.get(item.name),wanted=preferred[item.name];
      if(!current||item.id===wanted&&current.id!==wanted||current.unresolved?.length&&!item.unresolved?.length)selected.set(item.name,item);
    }
    return items.filter(item=>selected.get(item.name)===item);
  }
  const worldRoster=Object.freeze(['圓堂','西蔭','立向居','吹雪','水神矢','飛鷹','風丸','壁山','皆帆','真名部','野坂','鬼道','神童','天馬','菲・魯恩','雨宮太陽','基山','阿芙洛蒂','一星','黑瀨','豪炎寺','灰崎','劍城','白龍','吉良','敦也']);
  const isWorldRoster=roster=>worldRoster.every(name=>roster.includes(name))&&roster.length===worldRoster.length;
  function worldPlayable(roster){
    const specs=[
      ['winning-logic',null,null,['皆帆','真名部']],
      ['inazuma-break',null,null,['鬼道','風丸','豪炎寺']],
      ['penguin-2-fubuki','penguin-2-world-kidou','皇帝企鵝2號（鬼道版）',['鬼道','灰崎','豪炎寺']],
      ['penguin-2-shark-japan',null,null,['灰崎','風丸','水神矢']],
      ['penguin-3',null,null,['鬼道','野坂','神童']],
      ['last-death-zone',null,null,['鬼道','灰崎','劍城']],
      ['death-crusher-zone',null,null,['水神矢','鬼道','神童','吉良']],
      ['prime-legend',null,null,['鬼道','豪炎寺']],
      ['killer-fields',null,null,['鬼道','野坂']],
      ['crossfire',null,null,['豪炎寺','吹雪']],
      ['grand-fire',null,null,['豪炎寺','基山','敦也']],
      ['the-birth',null,null,['吹雪','基山']],
      ['hurricane',null,null,['吹雪','風丸']],
      ['thunder-beast',null,null,['吹雪','壁山']],
      ['big-bang',null,null,['吹雪','基山','鬼道']],
      ['cosmic-blaster',null,null,['基山','吉良']],
      ['god-devil',null,null,['灰崎','吉良']],
      ['ggg-aria',null,null,['阿芙洛蒂','吉良','壁山']],
      ['perseus-orb',null,null,['灰崎','神童','白龍']],
      ['last-resort-sigma',null,null,['野坂','阿芙洛蒂','白龍','灰崎']],
      ['white-double',null,null,['吹雪','敦也']],
      ['triple-blizzard',null,null,['吹雪','敦也','白龍']],
      ['glacial-gungnir',null,null,['吹雪','敦也']],
      ['polar-bear-2',null,null,['阿芙洛蒂','天馬','敦也']],
      ['chaos-break',null,null,['阿芙洛蒂','豪炎寺','吹雪']],
      ['asura',null,null,['圓堂','壁山','真名部']],
      ['kamakura-d',null,null,['西蔭','水神矢','基山']],
      ['tatsumaki-otoshi',null,null,['壁山','風丸']],
      ['deep-jungle',null,null,['風丸','壁山','飛鷹']],
      ['joker-rains',null,null,['神童','劍城']],
      ['evolution',null,null,['野坂','劍城','雨宮太陽']],
      ['extreme-rabbit',null,null,['菲・魯恩','天馬']],
      ['fire-tornado-dd',null,null,['豪炎寺','劍城']],
      ['fire-tornado-tc',null,null,['豪炎寺','劍城','白龍']],
      ['zero-magnum',null,null,['白龍','劍城']],
      ['earth-infinity',null,null,['吹雪','天馬','灰崎']],
      ['black-dawn',null,null,['灰崎','劍城']]
    ];
    const worldDescriptions={
      'winning-logic':"皆帆觀察對手的行動習慣，真名部則計算持球者的移動方向與足球軌跡。兩人同時指向所鎖定的目標，對手腳下浮現橘色光點，隨即從不同方向同步切入，聯手奪取足球。",
      'inazuma-otoshi':'壁山壓低身體成為起跳支點，將豪炎寺全力送上高空。豪炎寺在空中翻轉身體，挾帶雷光由上往下重踢，讓足球如落雷般直墜球門。',
      'inazuma-break':'鬼道將足球踢向高空，使雷電擊中足球並纏繞球身。足球墜落之際，風丸與豪炎寺分別從左右兩側躍起，鬼道則從上方落下，三人同時踢擊足球，使聚集的雷電能量瞬間爆發，化為猛烈的雷光射門直衝球門。',
      'twin-boost-f':'豪炎寺旋轉躍起，以烈焰龍捲風點燃足球；鬼道在火焰球勢完成前從另一側補上踢擊。兩股力量在球心重疊，使火焰射門再次加速。',
      'penguin-2-world-kidou':'鬼道吹響指哨召來企鵝群，並把足球送向前方。灰崎與豪炎寺從左右兩側衝上，在企鵝群包圍球體時同時躍起合踢，讓企鵝旋流伴隨射門直衝球門。',
      'penguin-2-shark-japan':'風丸與水神矢配合踢擊，使企鵝群伴隨足球向前突進，灰崎再踢出蘊含巨鯊力量的射門。兩股球勢在前方交會，形成企鵝群與巨鯊共同襲向球門的猛烈衝擊。',
      'penguin-3':'鬼道吹響指哨召來企鵝群，鬼道、野坂與神童繞著足球形成圓環，在旋轉中聚集能量。圓環完成後，三人從不同方向同時踢中足球，讓企鵝群與集中完成的能量一同射向球門。',
      'last-death-zone':'鬼道、灰崎與劍城拉開距離，在向上升起的過程中連續形成複數紫黑色死亡三角。三角能量於高空重疊後，三人同時踢擊，將凝聚完成的黑色閃光由上往下射向球門。',
      'death-crusher-zone':'水神矢先踢出覆著冰層的射門，鬼道、神童與吉良從三個方向同時補上踢擊。四股力量合流後形成巨大的黑暗長槍，挾著冰雪氣流貫向球門。',
      'prime-legend':'全隊凝聚的力量化為耀眼的結晶，包覆於足球周圍。鬼道與豪炎寺從左右兩側同步躍起並踢擊足球，將凝聚的力量瞬間釋放，形成強烈的光芒射門。',
      'killer-fields':'鬼道與野坂同時踢擊足球，使球高速旋轉並形成巨大的紫色能量漩渦，藉由漩渦產生的衝擊力將對手震開，趁勢帶球突破防線。',
      'fire-bird':'風丸以高速旋轉捲起氣流並托起足球，豪炎寺沿著旋風躍上高空。火焰在最後一腳纏上風勢，使足球化為燃燒的風向雞直衝球門。',
      'dragon-tornado':'白龍先踢出帶有巨龍球勢的射門，豪炎寺隨即旋轉躍起，以烈焰龍捲風追上前方的足球並追加踢擊。火焰纏上龍形球勢後，射門以更高速度衝向球門。',
      'crossfire':'豪炎寺與吹雪分別從兩側注入烈焰與冰雪，兩道氣流在足球前方交叉。兩人同步合踢後，冰火旋流彼此推擠，以劇烈旋轉突破守門防線。',
      'grand-fire':'豪炎寺、基山與敦也從三個方向同時以強力踢擊命中足球，三人的力量在球心匯合並捲起巨大火焰。燃燒的球勢貼近地面高速前進，以三人合力正面衝向球門。',
      'tiger-storm':'豪炎寺先以爆熱火焰捲起足球，敦也隨即高速切入，從側面加入熊之殺手般兇猛直接的冰雪斬擊。赤紅烈焰與冰藍爪痕在球體周圍交錯收束，化為冰熊般的巨大暴風射門。',
      'the-birth':'吹雪與基山從兩側同步踢中足球，兩股力量交纏成紅藍光帶，形成如DNA雙螺旋般的能量軌跡，凝聚成高速射門直衝球門。',
      'hurricane':'風丸先以速度形成強烈旋風，吹雪沿著氣流注入冰雪。兩人同步切入並合踢，讓暴風雪被壓縮成破壞力集中的巨大颶風。',
      'thunder-beast':'壁山以帶電的跳躍側踢先踢出足球，吹雪追上再以側踢強化。黑色巨狼伴隨冰雪現身，足球同時纏繞雷電與寒氣衝向球門。',
      'big-bang':'吹雪、基山與鬼道在空中完成連續踢擊，足球在三股力量疊加下爆發出宇宙誕生般的強光，形成巨大的宇宙爆炸能量後射向球門。',
      'cosmic-blaster':'基山與吉良躍向空中反覆踢傳足球，使大量宇宙能量不斷匯聚於球心，最後兩人同時重踢足球，引發超新星般的猛烈爆發。',
      'god-devil':'灰崎召喚充滿侵略性的惡魔企鵝，吉良則召喚散發神聖光芒的天使企鵝。兩人分別從上方與下方同時踢擊足球，使神聖與黑暗力量融合，伴隨企鵝群猛烈衝向球門。',
      'ggg-aria':'壁山於中央高速旋轉，阿芙洛蒂與吉良環繞其周圍反覆傳球，形成巨大的旋風。三人隨後乘著旋風躍向高空，同時以倒掛姿勢踢擊足球，使球展開耀眼的光之羽翼飛向球門。',
      'perseus-orb':'灰崎、神童與白龍將力量凝聚於足球，使其化為蘊含神話力量的光之寶玉。三人在空中同時踢擊，召喚英雄珀爾修斯的意象，伴隨足球向球門猛烈突進。',
      'last-resort-sigma':'野坂與阿芙洛蒂分別賦予足球不同方向的旋轉力量，再由白龍與灰崎同時重踢足球。四股力量化為交錯盤旋的巨龍，圍繞足球高速旋轉，最終合流成猛烈的射門。',
      'white-double':'吹雪與敦也以極寒力量將足球凍結，兩人伴隨冰雪龍捲風躍向高空，從不同方向同時踢擊足球，使雙重寒冰力量瞬間爆發，化為純白的暴雪射門。',
      'triple-blizzard':'吹雪與敦也先從兩側踢出帶有極寒氣流的射門，白龍隨即追上球路，以銳利的一腳追加力量。三人的球勢合流後捲起巨大暴風雪，連同足球一起襲向球門。',
      'glacial-gungnir':'吹雪先踢出被暴風雪包覆的射門，敦也追上以必殺・熊之殺手・斬的重擊補上第二腳。兩股力量融合後，足球化為巨大的冰槍貫向球門。',
      'polar-bear-2':'巨大的北極熊現身並吐出猛烈寒氣，使足球被冰雪能量包圍。阿芙洛蒂、天馬與敦也隨後共同躍向空中，同時踢擊足球，讓極寒暴風雪伴隨巨熊的力量襲向球門。',
      'chaos-break':'阿芙洛蒂自上方釋放神聖光輝，豪炎寺與吹雪分別從兩側注入烈焰與寒冰力量。三人同時踢擊足球，使神聖光芒、火焰與冰雪互相交織，最終爆發成猛烈的混沌射門。',
      'asura':'壁山與真名部從左右兩側迎向來球，協力將射門導向圓堂正前方。圓堂召喚風神、雷神與鬼神，將三尊魔神融合為擁有六隻手臂的巨大阿修羅，以六隻巨掌從不同角度封鎖射門，彌補上方的防守死角，最終將足球牢牢接住。',
      'kamakura-d':'水神矢與基山在球門前展開大量冰晶般的盾面，西蔭與兩人共同構築巨大的雪屋結界，使足球在結界內反覆碰撞與折射，逐步削弱射門的威力，最終由西蔭化解射門。',
      'tatsumaki-otoshi':'壁山與風丸共同躍起，壁山以腳部接觸將風丸進一步推向高空。風丸在空中高速翻轉，捲起猛烈的龍捲風，再以倒掛姿勢將足球重重踢向球門。',
      'deep-jungle':'球場上浮現茂密的叢林與藤蔓，風丸、壁山與飛鷹藉由藤蔓擺盪，從三個不同方向同時向持球者發動攔截，以三人的協同攻勢瓦解進攻並奪取足球。',
      'joker-rains':'神童與劍城交替踢傳足球，使球不斷升向高空並累積能量。兩人隨後共同躍起，由上向下同時重踢足球，使凝聚的能量如暴雨般猛烈傾瀉。',
      'evolution':'野坂與劍城躍向空中，同時將凝聚能量的足球向地面踢擊。雨宮太陽從地面加速迎向落球，以猛烈踢擊進一步提升射門威力，使三股力量融合成巨大的螺旋衝擊。',
      'fire-tornado-dd':'豪炎寺與劍城同時旋轉躍起，兩道烈焰龍捲風從相反方向包圍足球。兩人在最高點同步踢擊，雙重火焰壓縮成一道筆直突進的赤紅射門。',
      'fire-tornado-tc':'豪炎寺與劍城從足球兩側進行水平旋轉，白龍從上方以垂直旋轉加入。三人在同一瞬間踢中足球，使三重火焰旋轉合而為一，化為巨大的火焰龍捲直衝球門。',
      'zero-magnum':'白龍與劍城分別被純白光芒與漆黑能量形成的旋風包圍，交錯盤旋升向高空。兩人於空中同時踢擊足球，使光明與黑暗融為一體，化為猛烈的雙色射門。',
      'earth-infinity':'吹雪、天馬與灰崎背靠背形成三角站位，透過與宇宙中無數夥伴的羈絆，將眾人的信念與希望匯聚於足球。三人共同躍起並同時踢擊，釋放如宇宙般浩瀚無盡的能量射門。',
      'black-dawn':'灰崎以腳跟將足球回傳給劍城，劍城隨即將足球踢回前方。灰崎高速追上來球，在宛如日蝕般的景象中猛烈踢擊，使光明與黑暗能量交融，形成強烈的射門。'
    };
    const result=specs.map(([sourceId,id,name,members])=>{
      const source=all.find(move=>move.id===sourceId);
      if(!source)return null;
      const changed=source.members.some((member,index)=>member!==members[index]);
      const replacements=changed?source.members.map((from,index)=>from===members[index]?null:{from,to:members[index],pos:positions[from]}).filter(Boolean):[];
      return Object.freeze({...source,id:id||source.id,name:name||source.name,members:Object.freeze(members),
        ...(changed?{originalMembers:source.members,replacements:Object.freeze(replacements),simulation:true,origin:'原作改編',group:'動畫招式・指定搭配',work:'原作動畫招式・世界代表隊指定搭配'}:{group:source.media==='遊戲'?'遊戲原作':'動畫原作'}),
        ...(sourceId==='inazuma-break'?{work:'初代動畫《閃電十一人》第18話・世界代表隊指定搭配'}:{}),
        desc:worldDescriptions[id||source.id]||assignedDescription(source,members)});
    }).filter(Boolean).filter(move=>move.members.every(name=>roster.includes(name)));
    return Object.freeze(result);
  }
  function reviseAll(items,roster){
    const names=roster||[...new Set(items.flatMap(c=>c.members))];
    let revised=items;
    if(names.includes('圓堂'))revised=revised.filter(c=>!c.members.includes('圓堂')||c.id==='asura')
      .concat(endouCombos.filter(c=>c.members.every(n=>names.includes(n))));
    if(names.includes('阿芙洛蒂'))revised=revised.filter(c=>c.type!=='射門'||!c.members.includes('阿芙洛蒂'))
      .concat(aphrodiCombos.filter(c=>c.members.every(n=>names.includes(n))));
    // Keep the Orion Death Zone; its older same-title version is redundant for Kidou.
    if(names.includes('鬼道'))revised=revised.filter(c=>c.id!=='death-zone');
    // One active entry per move title in each team. Historical variants stay in `all`.
    return uniqueMoveNames(revised,names);
  }
  // Use the site's assigned roles for its players; guests use their original role.
  // Shinsuke is a defender in the GO appearance used by Kattobi Defense.
  const positions=Object.freeze({圓堂:'GK',西蔭:'GK',立向居:'GK',皆帆:'DF',真名部:'DF',吹雪:'DF',水神矢:'DF',飛鷹:'DF',風丸:'DF',野坂:'MF',鬼道:'MF',神童:'MF',天馬:'MF','菲・魯恩':'FW',基山:'MF',阿芙洛蒂:'MF',一星:'MF',黑瀨:'MF',豪炎寺:'FW',灰崎:'FW',劍城:'FW',白龍:'FW',吉良:'FW',敦也:'FW',洛可可:'GK',砂木沼治:'GK',特雷斯:'DF',壁山:'DF',天城:'DF',黃名子:'DF',狩屋:'DF',綱海:'DF',不動:'MF',一之瀨:'MF',崔昌秀:'MF',馬克:'MF',雨宮太陽:'MF',圓堂晴:'FW',空宮征:'FW',菲迪歐:'FW',潘恩:'FW',加塞爾:'FW',虎丸:'FW',雪村:'FW',阿爾法:'FW',貝塔:'FW',伽馬:'FW',佐久間:'FW',寺門:'FW',染岡:'FW',土門:'DF',冰浦:'MF',土方:'DF',八神玲名:'MF',維茲:'FW',岩戶:'DF',可萊里昂:'MF',明日人:'MF',白兔屋奈繪:'FW',迪蘭:'FW',栗松:'DF',塔子:'MF',小暮:'DF',修:'FW',信助:'DF',瞬木:'FW',月影蓮:'MF','星村ナオ':'MF'});
  // These are thematic substitutions for this simulation, not claims that a player
  // used the source move. Required signature elements cannot be supplied at random.
  const themes={
    fire:['豪炎寺','潘恩','圓堂晴','空宮征','劍城'],ice:['吹雪','加塞爾','雪村','馬克'],
    tiger:['虎丸'],dragon:['白龍','崔昌秀'],dark:['劍城','灰崎'],shark:['灰崎'],
    cosmic:['基山','一星','吉良','圓堂晴','馬克','雨宮太陽'],
    light:['阿芙洛蒂','白龍','雨宮太陽'],
    strategy:['鬼道','不動','野坂','神童','一星','一之瀨','崔昌秀','馬克'],
    launcher:['飛鷹','壁山','天城','特雷斯','綱海'],rotation:['風丸','黃名子','綱海'],
    aerial:['天馬','一之瀨','雨宮太陽'],heir:['天馬'],myth:['菲迪歐','虎丸']
  };
  const shotRules={
    'inazuma-otoshi':{壁山:'launcher',豪炎寺:'fire'},
    'inazuma-1-otoshi':{豪炎寺:'fire',壁山:'launcher'},
    'dragon-tornado':{染岡:'dragon',豪炎寺:'fire'},
    'wyvern-blizzard':{染岡:'dragon',吹雪:'ice'},
    'crossfire':{豪炎寺:'fire',吹雪:'ice'},
    'twin-boost-f':{豪炎寺:'fire',鬼道:'strategy'},
    'grand-fire':{豪炎寺:'fire',基山:'cosmic',虎丸:'fire'},
    'tiger-storm':{豪炎寺:'fire',虎丸:'tiger'},
    'white-double':{吹雪:'ice',敦也:'ice'},
    'triple-blizzard':{吹雪:'ice',敦也:'ice',白兔屋奈繪:'ice'},
    'glacial-gungnir':{吹雪:'ice',敦也:'ice'},
    'death-crusher-zone':{冰浦:'ice',鬼道:'strategy',不動:'strategy'},
    'penguin-2-shark-zhao':{灰崎:'shark',鬼道:'strategy',不動:'strategy'},
    'supernova':{八神玲名:'cosmic',維茲:'cosmic'},
    'space-penguin':{八神玲名:'cosmic',維茲:'cosmic'},
    'chaos-break':{阿芙洛蒂:'light',潘恩:'fire',加塞爾:'ice'},
    'fire-blizzard':{潘恩:'fire',加塞爾:'ice'},
    'zero-magnum':{白龍:'light',修:'dark'},
    'black-dawn':{劍城:'aerial',瞬木:'dark'},
    'thunder-beast':{土方:'launcher'},
    'tatsumaki-otoshi':{壁山:'launcher',風丸:'rotation'},
    'fire-tornado-tc':{黃名子:'rotation',天馬:'aerial',劍城:'fire'},
    'last-resort':{明日人:'heir'},'last-resort-sigma':{明日人:'heir'},
    'unicorn-boost':{迪蘭:'myth'},'gran-fenrir':{迪蘭:'myth'},
    'perseus-orb':{一之瀨:'strategy',可萊里昂:'strategy'}
  };
  function partnerOptions(c,name,roster,used){
    const theme=shotRules[c.id]?.[name]||(c.type==='射門'&&['鬼道','不動'].includes(name)?'strategy':null);
    return roster.filter(n=>positions[n]===positions[name]&&!used.has(n)
      &&(!theme||themes[theme].includes(n))
      // Aphrodi's shots use the explicit seven-move plan, never a random cameo.
      &&!(c.type==='射門'&&n==='阿芙洛蒂'&&roster.includes('阿芙洛蒂')));
  }
  const seedKey='inazuma-canon-partner-seed-v1',cache=new Map();
  let seed;
  function getSeed(){
    if(seed!==undefined)return seed;
    try{seed=localStorage.getItem(seedKey)}catch(_){}
    if(typeof seed!=='string'||!seed||seed.length>128){
      seed=String(Math.floor(Math.random()*4294967296));
      try{localStorage.setItem(seedKey,seed)}catch(_){}
    }
    return seed;
  }
  function randomFor(key){
    let value=2166136261;
    for(const char of getSeed()+'|'+key)value=Math.imul(value^char.charCodeAt(0),16777619)>>>0;
    return ()=>{value^=value<<13;value^=value>>>17;value^=value<<5;return (value>>>0)/4294967296};
  }
  function assignedDescription(c,members){
    if(c.id==='asura'&&members.includes('立向居'))return '圓堂居中接應，西蔭展開環形護盾，立向居以層疊掌影分散衝擊。三人同步封住正面與兩側，以多層防線收住強力射門。';
    if(c.id==='haru-inazuma-break')return c.members.every((name,index)=>name===members[index])?c.desc:members.join('、')+'同步合踢，將雷電般的力量集中在球心，完成新世代閃電爆破。';
    if(c.members.some((n,i)=>n!==members[i])){
      const [a,b,d,e]=members;
      const fire=n=>({豪炎寺:'爆熱風暴的赤炎',潘恩:'原子烈焰的火流',圓堂晴:'隕星烈焰龍捲風的炎流',劍城:'烈焰旋踢的火流'}[n]||'火焰推力');
      const ice=n=>({吹雪:'永恆暴風雪的冰流',加塞爾:'北方衝擊的寒氣',雪村:'豹牙暴風雪的霜流',馬克:'豹牙暴風雪的霜流'}[n]||'冰雪旋流');
      const dark=n=>n==='劍城'?'死亡之劍的暗刃':'深海巨鯊的暗色旋流';
      const adapted={
        'tiger-storm':()=>a+'以'+fire(a)+'包覆球體，'+b+'以猛虎驅動的虎形球勢接力。兩人同步踢出，讓火焰與猛虎交疊，在旋流中集中攻向球門。',
        'dragon-tornado':()=>b+'以聖龍衝擊波的龍形氣流帶球，'+a+'再注入'+fire(a)+'。兩人迎球合踢，使龍流披上火焰，在同一條射線持續推進。',
        'wyvern-blizzard':()=>b+'將聖龍衝擊波的龍形氣流送向前方，'+a+'把'+ice(a)+'纏上龍身。兩人同步出腳，以龍流維持方向、冰雪加強旋轉，合力完成冰龍射門。',
        'white-double':()=>a+'與'+b+'分別注入'+ice(a)+'、'+ice(b)+'。兩人交錯起跳後同步合踢，讓兩層寒流匯成同一股冰雪球勢。',
        'triple-blizzard':()=>a+'、'+b+'與'+d+'從三個方向接力注入冰雪旋流，再同時踢向中央。三股寒流相互牽引，形成包住球體的大型暴風雪後直攻球門。',
        'glacial-gungnir':()=>a+'先將'+ice(a)+'凝在球上，'+b+'再用'+ice(b)+'接力重踢。兩股寒流沿同一軸線收束，形成冰槍般直線貫出的雙人射門。',
        'death-crusher-zone':()=>a+'先以'+ice(a)+'送出冰雪射門，'+[b,d,e].join('、')+'再以旋轉三角陣包覆來球。四人接續踢擊，將寒流與三角球勢疊在同一射線上攻門。',
        'supernova':()=>a+'凝聚流星般的球核，'+b+'穩住星軌節奏，'+d+'注入星爆推力。三人同步躍起合踢，將天體意象匯成同一能量場，壓縮後集中射出。',
        'space-penguin':()=>a+'引出宇宙企鵝般的旋流，'+b+'引導星軌，'+d+'把爆發力送入球心。三人接力起跳合踢，讓企鵝群與星光沿同一軸線前進。',
        'chaos-break':()=>b+'以'+fire(b)+'與'+d+'的'+ice(d)+'先完成冰火合流，'+a+'再從上方注入'+(a==='雨宮太陽'?'日光':'神光')+'。三人同步合踢，以光芒收束冷熱旋流並集中攻門。',
        'zero-magnum':()=>a+'以白龍的光芒托住球體，'+b+'將'+dark(b)+'壓入另一側。兩人同時出腳，讓光與暗交疊成雙重球勢，以一般合體射門向前推進。',
        'black-dawn':()=>a+'以空中踢擊拉出明亮的上升軌跡，'+b+'用'+dark(b)+'從另一側合流。兩人同步踢出，明暗球勢在同一落點匯合，形成急速前衝的射門。',
        'fire-tornado-tc':()=>b+'與'+d+'先以同步旋踢帶起火焰球勢，'+a+'從側上方加入迴旋踢擊。三人在同一拍合踢，側向旋轉協助收束炎流，合力把射門集中向前推進。',
        'thunder-beast':()=>b+'以強力起球建立高空支點，'+a+'沿球路高速起跳。兩人接續重踢，把起球的衝力與狼影般的突進匯合，讓球以雷獸般的輪廓向前衝出。'
      };
      if(adapted[c.id])return adapted[c.id]();
    }
    let desc=c.desc.replace(/原作搭檔是[^。]*。/g,'')
      .replace('保留原作雷門版本的三人分工','三人從不同方向集中踢力')
      .replace('三人以原作畢業賽的搭配進攻','三人以空中連攜集中進攻')
      .replace(/；電影中[^。]*。/g,'。').replace(/，電影中[^。]*。/g,'。')
      .replace('保留完整原作人數','以連續加速疊加力量')
      .replace('本站採用電影中兩人實際使用的搭配。','')
      .replace('；這裡保留動畫的天馬搭配','');
    if(c.id==='penguin-2-movie')desc+='企鵝群以交錯球路前進，再將踢力集中到同一目標。';
    const mapping=Object.fromEntries(c.members.map((name,i)=>[name,members[i]]));
    const names=[...c.members].sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    return desc.replace(new RegExp(names.join('|'),'g'),name=>mapping[name]);
  }
  function resolve(roster){
    const key=roster.join('|');if(cache.has(key))return cache.get(key);
    if(isWorldRoster(roster)){
      const result=worldPlayable(roster);cache.set(key,result);return result;
    }
    const result=forTeam(roster).map(c=>{
      const used=new Set(c.members.filter(n=>roster.includes(n))),replacements=[],unresolved=[],random=randomFor(key+'|'+c.id);
      const members=c.members.map(name=>{
        if(roster.includes(name))return name;
        const pos=positions[name],pool=partnerOptions(c,name,roster,used);
        if(!pool.length){
          const hasRole=roster.some(n=>positions[n]===pos&&!used.has(n));
          unresolved.push({name,pos,reason:hasRole?'element':'position'});return name;
        }
        const selected=pool[Math.floor(random()*pool.length)];used.add(selected);replacements.push({from:name,to:selected,pos});return selected;
      });
      if(!replacements.length&&!unresolved.length)return Object.freeze({...c,desc:assignedDescription(c,members)});
      return Object.freeze({...c,members:Object.freeze(members),originalMembers:c.members,originalDesc:c.desc,replacements:Object.freeze(replacements),unresolved:Object.freeze(unresolved),simulation:true,origin:'原作改編',desc:assignedDescription(c,members)});
    });
    cache.set(key,Object.freeze(reviseAll(result,roster)));return cache.get(key);
  }
  const playable=roster=>resolve(roster).filter(c=>!c.unresolved?.length&&c.members.every(n=>roster.includes(n)));
  const note=()=>'';
  function render(roster,lines,player,teamData){
    const items=playable(roster).filter(c=>!player||c.members.includes(player)).map(move=>isWorldRoster(roster)?move:{...move,desc:window.OpponentTechniqueDetails?.describe(move)||move.desc}),field=new Set(lines.flat());
    const content=items.map(c=>{
      const bench=c.members.filter(n=>roster.includes(n)&&!field.has(n)),unresolved=c.unresolved||[];
      const status=unresolved.length?'同位置人數不足：'+unresolved.map(r=>window.ComboNames.shortName(r.name,teamData||roster)+'（'+(r.pos||'位置待確認')+'）').join('、'):bench.length?'待上場：'+window.ComboNames.members(bench,teamData||roster,'、'):'成員齊備，可使用';
      const origin=c.themeElement?'本隊原創・'+c.themeElement+'系':c.simulation?'原作招式・本隊模擬搭配':'原作'+esc(c.media);
      const body='<p class="technique-meta">'+origin+' · '+c.members.length+'人 · '+esc(window.ComboNames.members(c.members,teamData||roster))+'</p>'+note(c)+(c.jp?'<p class="technique-meta" lang="ja">'+esc(c.jp)+'</p>':'')+(c.work?'<p class="technique-meta">'+esc(c.work)+'</p>':'')+'<p class="technique-desc">'+esc(window.ComboNames.description(c,teamData||roster))+'</p><p class="technique-status '+(unresolved.length||bench.length?'unavailable':'available')+'">'+esc(status)+'</p>'+(c.source?'<a class="technique-source" href="'+esc(c.source)+'" target="_blank" rel="noopener noreferrer">出場資料 ↗</a>':'');
      const kind=window.LabelColors?.moveType(c,teamData||{roster:roster.map(name=>[name,positions[name]])})||c.type;
      const heading='<strong>'+esc(c.name)+'</strong><span class="'+(player?'skill-kind ':'technique-kind ')+esc(kind)+'" data-label-kind="'+esc(kind)+'">'+esc(kind)+'</span>';
      return '<article class="technique-item" data-canon-id="'+esc(c.id)+'">'+(player?'<details class="skill-move"><summary>'+heading+'</summary><div class="skill-move-content">'+body+'</div></details>':'<div class="technique-head">'+heading+'</div>'+body)+'</article>';
    }).join('');
    const uncovered=player?[]:roster.filter(n=>!all.some(c=>c.members.includes(n)&&c.media!=='遊戲'));
    const incompatible=player?[]:resolve(roster).filter(c=>c.unresolved?.some(r=>r.reason==='element'));
    const strict=isWorldRoster(roster);
    return (items.length?content:'<p class="skill-card-empty">'+(strict?'目前沒有符合條件的原作合體技。':'目前沒有分配到這位球員的原作改編搭配；仍可使用本隊原創合體技。')+'</p>')
      +(incompatible.length?'<p class="reference-note">招式元素缺少合適的同位置搭檔，未列入本隊可用技：'+esc(incompatible.map(c=>c.name).join('、'))+'。</p>':'')
      +(uncovered.length?'<p class="reference-note">'+esc(window.ComboNames.members(uncovered,teamData||roster,'、'))+'：'+(strict?'目前未查得本人於動畫／電影使用、且現有隊員能完整組成的合體技。':'目前未查得本人於動畫／電影使用的合規一般合體技；仍可參與本隊模擬與原創搭配。'+(roster.includes('圓堂晴')?'圓堂晴的遊戲合體另有標示。':''))+'</p>':'');
  }
  window.CanonCombos=Object.freeze({all:Object.freeze(all),positions,forTeam,resolve,playable,worldPlayable,worldPlanACombos,isWorldRoster,endouCombos,aphrodiCombos,reviseAll,note,render});
})();
