/* Portrait identities are locked to named entries in LEVEL5's official Inagle. */
(() => {
  'use strict';
  const records = [
  {
    "label": "霧野蘭丸",
    "officialName": "霧野 蘭丸",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/-/q/-qqyycnc_bu.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Mz92igg%3D%3D",
    "officialId": "1/k/-/q/-qqyycnc_bu"
  },
  {
    "label": "三國太一",
    "officialName": "三国 太一",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/t/vt4mmg0wnsm.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Oz92igg%3D%3D",
    "officialId": "1/k/v/t/vt4mmg0wnsm"
  },
  {
    "label": "車田剛一",
    "officialName": "車田 剛一",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/c/pcbtf9b4sy8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Nz92igg%3D%3D",
    "officialId": "1/k/p/c/pcbtf9b4sy8"
  },
  {
    "label": "濱野海士",
    "officialName": "浜野 海士",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/m/tm_6i5mcium.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Jz92igg%3D%3D",
    "officialId": "1/k/t/m/tm_6i5mcium"
  },
  {
    "label": "速水鶴正",
    "officialName": "速水 鶴正",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/c/k/ckobpgampnk.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Iz92igg%3D%3D",
    "officialId": "1/k/c/k/ckobpgampnk"
  },
  {
    "label": "倉間典人",
    "officialName": "倉間 典人",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/g/m/gmqokkknj0s.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Oz92igg%3D%3D",
    "officialId": "1/k/g/m/gmqokkknj0s"
  },
  {
    "label": "影山輝",
    "officialName": "影山 輝",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/1/v/1vczns-bhbe.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Iz92igg%3D%3D",
    "officialId": "1/k/1/v/1vczns-bhbe"
  },
  {
    "label": "水森龍也",
    "officialName": "水森 竜也",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/m/j/mjj73x_f8uc.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Nz92igg%3D%3D",
    "officialId": "1/k/m/j/mjj73x_f8uc"
  },
  {
    "label": "小坂元成",
    "officialName": "小坂 元成",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/a/va_g0xltuh0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Lz92igg%3D%3D",
    "officialId": "1/k/v/a/va_g0xltuh0"
  },
  {
    "label": "青山俊介",
    "officialName": "青山 俊介",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/n/m/nmr8wxfg8te.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz83Jz92igg%3D%3D",
    "officialId": "1/k/n/m/nmr8wxfg8te"
  },
  {
    "label": "一乃七助",
    "officialName": "一乃 七助",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/5/m/5mukn8gcbss.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz83Gz92igg%3D%3D",
    "officialId": "1/k/5/m/5mukn8gcbss"
  },
  {
    "label": "南澤篤志",
    "officialName": "南沢 篤志",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/x/h/xh4aaoz_rn0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Mz92igg%3D%3D",
    "officialId": "1/k/x/h/xh4aaoz_rn0"
  },
  {
    "label": "喜多一番",
    "officialName": "喜多 一番",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/c/pcdbsxig6tc.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8fGz92igg%3D%3D",
    "officialId": "1/k/p/c/pcdbsxig6tc"
  },
  {
    "label": "浪川蓮助",
    "officialName": "浪川 蓮助",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/p/vpvq32j6zwk.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzsrPz92igg%3D%3D",
    "officialId": "1/k/v/p/vpvq32j6zwk"
  },
  {
    "label": "真狩銀次郎",
    "officialName": "真狩 銀次郎",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/m/tmhex6-xexm.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc_Kz92igg%3D%3D",
    "officialId": "1/k/t/m/tmhex6-xexm"
  },
  {
    "label": "貴志部大河",
    "officialName": "貴志部 大河",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/z/j/zjpvbirnixc.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Gz92igg%3D%3D",
    "officialId": "1/k/z/j/zjpvbirnixc"
  },
  {
    "label": "真帆路正",
    "officialName": "真帆路 正",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/l/f/lfcz4mrkoom.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzcvGz92igg%3D%3D",
    "officialId": "1/k/l/f/lfcz4mrkoom"
  },
  {
    "label": "黑裂真命",
    "officialName": "黒裂 真命",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/y/2/y2htra4tske.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzM_Hz92igg%3D%3D",
    "officialId": "1/k/y/2/y2htra4tske"
  },
  {
    "label": "千宮路大和",
    "officialName": "千宮路 大和",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/_/v/_vaot5sbd5m.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzM3Oz92igg%3D%3D",
    "officialId": "1/k/_/v/_vaot5sbd5m"
  },
  {
    "label": "護卷徹郎",
    "officialName": "護巻 徹郎",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/f/6/f657-kzt2z8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzM3Nz92igg%3D%3D",
    "officialId": "1/k/f/6/f657-kzt2z8"
  },
  {
    "label": "雅野麗一",
    "officialName": "雅野 麗一",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/f/6/f6bflnb-qa8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzs3Oz92igg%3D%3D",
    "officialId": "1/k/f/6/f6bflnb-qa8"
  },
  {
    "label": "龍崎皇兒",
    "officialName": "龍崎 皇児",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/_/v/_viwy602l6m.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzs3Nz92igg%3D%3D",
    "officialId": "1/k/_/v/_viwy602l6m"
  },
  {
    "label": "飛鳥寺朔也",
    "officialName": "飛鳥寺 朔也",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/d/b/dbgzl-tsvc8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzs3Jz92igg%3D%3D",
    "officialId": "1/k/d/b/dbgzl-tsvc8"
  },
  {
    "label": "蒲田太留彥",
    "officialName": "蒲田 太留彦",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/y/z/yzig5m2kfq8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzs3Hz92igg%3D%3D",
    "officialId": "1/k/y/z/yzig5m2kfq8"
  },
  {
    "label": "佐佐鬼嚴",
    "officialName": "佐々鬼 厳",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/x/px5buzqwyju.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzs3Gz92igg%3D%3D",
    "officialId": "1/k/p/x/px5buzqwyju"
  },
  {
    "label": "逸見久仁彥",
    "officialName": "逸見 久仁彦",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/h/z/hzimoyz5tp0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzszPz92igg%3D%3D",
    "officialId": "1/k/h/z/hzimoyz5tp0"
  },
  {
    "label": "硬山強",
    "officialName": "硬山 強",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/c/vc3re26pqi0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Oz92igg%3D%3D",
    "officialId": "1/k/v/c/vc3re26pqi0"
  },
  {
    "label": "大磯川太郎",
    "officialName": "大磯川 太郎",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/t/ptuenrphfoe.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Nz92igg%3D%3D",
    "officialId": "1/k/p/t/ptuenrphfoe"
  },
  {
    "label": "山裂虎太郎",
    "officialName": "山裂 虎太郎",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/8/k/8kijon733ds.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Lz92igg%3D%3D",
    "officialId": "1/k/8/k/8kijon733ds"
  },
  {
    "label": "清水柳人",
    "officialName": "清水 柳人",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/j/tjw3wvofvo0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Jz92igg%3D%3D",
    "officialId": "1/k/t/j/tjw3wvofvo0"
  },
  {
    "label": "和泉奏秋",
    "officialName": "和泉 奏秋",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/c/l/clbwdqo_c9c.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Iz92igg%3D%3D",
    "officialId": "1/k/c/l/clbwdqo_c9c"
  },
  {
    "label": "跳澤真波",
    "officialName": "跳沢 真波",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/o/h/oh-osdndlc0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc3Hz92igg%3D%3D",
    "officialId": "1/k/o/h/oh-osdndlc0"
  },
  {
    "label": "瀧總介",
    "officialName": "滝 総介",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/3/h/3huibjiupd8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzczPz92igg%3D%3D",
    "officialId": "1/k/3/h/3huibjiupd8"
  },
  {
    "label": "御門春馬",
    "officialName": "御門 春馬",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/2/x/2xttjn_d-8c.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzszOz92igg%3D%3D",
    "officialId": "1/k/2/x/2xttjn_d-8c"
  },
  {
    "label": "瀧快彥",
    "officialName": "滝 快彦",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/x/o/xo3xi-xmc9m.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzczMz92igg%3D%3D",
    "officialId": "1/k/x/o/xo3xi-xmc9m"
  },
  {
    "label": "阿魯貝嘉・葛登",
    "officialName": "アルベガ・ゴードン",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/b/c/bcuybbrfods.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_MzsfOz92igg%3D%3D",
    "officialId": "1/k/b/c/bcuybbrfods"
  },
  {
    "label": "巴爾加・塞克斯",
    "officialName": "バルガ・ザックス",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/2/k/2kf8i_utu7c.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_MzsrNz92igg%3D%3D",
    "officialId": "1/k/2/k/2kf8i_utu7c"
  },
  {
    "label": "克傑魯馬・悟阿古",
    "officialName": "カゼルマ・ウォーグ",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/m/n/mnccwuronik.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_MzsvIz92igg%3D%3D",
    "officialId": "1/k/m/n/mnccwuronik"
  },
  {
    "label": "波外・裘蕾莉",
    "officialName": "ポワイ・ピチョリ",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/9/g/9geo6ehahi0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_MzsnKz92igg%3D%3D",
    "officialId": "1/k/9/g/9geo6ehahi0"
  },
  {
    "label": "希拉麗・弗蕾露",
    "officialName": "ヒラリ・フレイル",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/w/k/wkr683nrkcu.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_MzsjNz92igg%3D%3D",
    "officialId": "1/k/w/k/wkr683nrkcu"
  },
  {
    "label": "羅丹・加斯古斯",
    "officialName": "ロダン・ガスグス",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/s/m/smff62aqvf8.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_MzsbNz92igg%3D%3D",
    "officialId": "1/k/s/m/smff62aqvf8"
  },
  {
    "label": "琉喀爾・巴藍",
    "officialName": "リュゲル・バラン",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/0/k/0kqiqimfqvm.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_Mzc7Nz92igg%3D%3D",
    "officialId": "1/k/0/k/0kqiqimfqvm"
  },
  {
    "label": "剛達雷斯・巴藍",
    "officialName": "ガンダレス・バラン",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/f/m/fmbp9dq_9ck.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_Mzc7Mz92igg%3D%3D",
    "officialId": "1/k/f/m/fmbp9dq_9ck"
  },
  {
    "label": "班達・克洛古 Jr.",
    "officialName": "バンダ・コローギュＪｒ．",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/h/t/htc1te4t4ak.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_Mzc7Lz92igg%3D%3D",
    "officialId": "1/k/h/t/htc1te4t4ak"
  },
  {
    "label": "瞬木隼人",
    "officialName": "瞬木 隼人",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/g/pgc9ollbn5e.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zHz83P3aKC",
    "officialId": "1/k/p/g/pgc9ollbn5e"
  },
  {
    "label": "市川座名九郎",
    "officialName": "市川 座名九郎",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/u/l/ulxd28hgdm8.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPzs3P3aKC",
    "officialId": "1/k/u/l/ulxd28hgdm8"
  },
  {
    "label": "野咲櫻",
    "officialName": "野咲 さくら",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/u/m/um2jotedw_e.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPz8jP3aKC",
    "officialId": "1/k/u/m/um2jotedw_e"
  },
  {
    "label": "九坂隆二",
    "officialName": "九坂 隆二",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/f/o/fohcjs45dms.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPz8nP3aKC",
    "officialId": "1/k/f/o/fohcjs45dms"
  },
  {
    "label": "鐵角真",
    "officialName": "鉄角 真",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/_/h/_hk3wpnxosc.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPz8rP3aKC",
    "officialId": "1/k/_/h/_hk3wpnxosc"
  },
  {
    "label": "森村好葉",
    "officialName": "森村 好葉",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/9/a/9ajrewfdtqc.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPz83P3aKC",
    "officialId": "1/k/9/a/9ajrewfdtqc"
  },
  {
    "label": "井吹宗正",
    "officialName": "井吹 宗正",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/d/v/dvaenlqvyks.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPz87P3aKC",
    "officialId": "1/k/d/v/dvaenlqvyks"
  },
  {
    "label": "西園信助",
    "officialName": "西園 信助",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/n/j/njcpxktux08.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Kz92igg%3D%3D",
    "officialId": "1/k/n/j/njcpxktux08"
  },
  {
    "label": "皆帆",
    "officialName": "皆帆 和人",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/m/o/moskzp5naz0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_Mz8_Mz92igg%3D%3D",
    "officialId": "1/k/m/o/moskzp5naz0"
  },
  {
    "label": "真名部",
    "officialName": "真名部 陣一郎",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/o/j/ojvwdwrlff0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyc_Mz8_Lz92igg%3D%3D",
    "officialId": "1/k/o/j/ojvwdwrlff0"
  },
  {
    "label": "圓堂",
    "officialName": "円堂 守",
    "file": "assets/portraits/endou-mamoru.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM7Oz8_Nz92igg%3D%3D",
    "officialId": "k/j/d/jdjpa1mcn1m"
  },
  {
    "label": "西蔭",
    "officialName": "西蔭 政也",
    "file": "assets/portraits/nishikage-seiya.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Mz8_Nz92igg%3D%3D",
    "officialId": "k/g/r/graq5qx3ije"
  },
  {
    "label": "立向居",
    "officialName": "立向居 勇気",
    "file": "assets/portraits/tachimukai-yuuki.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzc_NzMfOz92igg%3D%3D",
    "officialId": "k/o/y/oy1sibyz7wc"
  },
  {
    "label": "吹雪",
    "officialName": "吹雪 士郎",
    "file": "assets/portraits/fubuki-shirou.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Gz8_Oz92igg%3D%3D",
    "officialId": "k/g/1/g1zm_1kbai8"
  },
  {
    "label": "敦也",
    "officialName": "吹雪 アツヤ",
    "file": "assets/portraits/fubuki-atsuya.png",
    "source": "https://zukan.inazuma.jp/chara_param/?page=84",
    "officialId": "k/m/a/maq5sorjvom"
  },
  {
    "label": "水神矢",
    "officialName": "水神矢 成龍",
    "file": "assets/portraits/mizukamiya-seiryuu.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Nz8_Iz92igg%3D%3D",
    "officialId": "k/p/o/poj0tfsggps"
  },
  {
    "label": "飛鷹",
    "officialName": "飛鷹 征矢",
    "file": "assets/portraits/tobitaka-seiya.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mz8_Nz92igg%3D%3D",
    "officialId": "k/p/7/p7cdsgjrbs0"
  },
  {
    "label": "風丸",
    "officialName": "風丸 一郎太",
    "file": "assets/portraits/kazemaru-ichirouta.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Iz87Nz92igg%3D%3D",
    "officialId": "k/6/l/6lz2zb_50q0"
  },
  {
    "label": "野坂",
    "officialName": "野坂 悠馬",
    "file": "assets/portraits/nosaka-yuuma.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Mz8_Oz92igg%3D%3D",
    "officialId": "k/m/-/m-5fq3i_xp0"
  },
  {
    "label": "鬼道",
    "officialName": "鬼道 有人",
    "file": "assets/portraits/kidou-yuuto.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Nz87Nz92igg%3D%3D",
    "officialId": "k/t/f/tfourotltau"
  },
  {
    "label": "神童",
    "officialName": "神童 拓人",
    "file": "assets/portraits/shindou-takuto.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Gz92igg%3D%3D",
    "officialId": "k/z/m/zmait0l-frk"
  },
  {
    "label": "天馬",
    "officialName": "松風 天馬",
    "file": "assets/portraits/matsukaze-tenma.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz8_Hz92igg%3D%3D",
    "officialId": "k/o/o/ooxd-ldeoym"
  },
  {
    "label": "菲・魯恩",
    "officialName": "フェイ・ルーン",
    "file": "assets/portraits/fei-rune.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPys_Nz87Oz92igg%3D%3D",
    "officialId": "k/3/f/3fu1s2p-6ic"
  },
  {
    "label": "基山",
    "officialName": "基山 タツヤ",
    "file": "assets/portraits/kiyama-tatsuya.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM7Pz8_Oz92igg%3D%3D",
    "officialId": "k/_/z/_zskpmplngm"
  },
  {
    "label": "阿芙洛蒂",
    "officialName": "亜風炉 照美",
    "file": "assets/portraits/afuro-terumi.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Hz8_Oz92igg%3D%3D",
    "officialId": "k/6/q/6q1af7euf9m"
  },
  {
    "label": "一星",
    "officialName": "一星 光",
    "file": "assets/portraits/ichihoshi-hikaru.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx8_Oz8_Nz92igg%3D%3D",
    "officialId": "k/p/j/pjw-aty8hpc"
  },
  {
    "label": "豪炎寺",
    "officialName": "豪炎寺 修也",
    "file": "assets/portraits/gouenji-shuuya.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Kz8_Oz92igg%3D%3D",
    "officialId": "k/5/h/5h_rz2fvtjm"
  },
  {
    "label": "灰崎",
    "officialName": "灰崎 凌兵",
    "file": "assets/portraits/haizaki-ryouhei.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM_Nz8_Oz92igg%3D%3D",
    "officialId": "k/a/h/ah_jq5yqice"
  },
  {
    "label": "劍城",
    "officialName": "剣城 京介",
    "file": "assets/portraits/tsurugi-kyousuke.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Pz92igg%3D%3D",
    "officialId": "k/3/o/3obvj1s3khe"
  },
  {
    "label": "白龍",
    "officialName": "白竜",
    "file": "assets/portraits/hakuryuu.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzMrPz92igg%3D%3D",
    "officialId": "k/1/g/1g0broofgtu"
  },
  {
    "label": "吉良",
    "officialName": "吉良 ヒロト",
    "file": "assets/portraits/kira-hiroto.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM7Pz8_Nz92igg%3D%3D",
    "officialId": "k/f/c/fcp_67ctsa8"
  },
  {
    "label": "洛可可",
    "officialName": "ロココ・ウルパ",
    "file": "assets/portraits/rococo-ulpa.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mzc3Oz92igg%3D%3D",
    "officialId": "k/v/7/v7w7tryajw8"
  },
  {
    "label": "砂木沼治",
    "officialName": "砂木沼 治",
    "file": "assets/portraits/saginuma-osamu.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM7Pz8_Lz92igg%3D%3D",
    "officialId": "k/s/v/sv5c5do761u"
  },
  {
    "label": "特雷斯",
    "officialName": "テレス・トルーエ",
    "file": "assets/portraits/teres-tolue.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mzs3Nz92igg%3D%3D",
    "officialId": "k/_/s/_slgrn8fske"
  },
  {
    "label": "壁山",
    "officialName": "壁山 塀吾郎",
    "file": "assets/portraits/kabeyama-heigorou.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzs_Pz8_Mz92igg%3D%3D",
    "officialId": "k/m/r/mrvaa0xojh8"
  },
  {
    "label": "天城",
    "officialName": "天城 大地",
    "file": "assets/portraits/amagi-daichi.png",
    "source": "https://zukan.inazuma.jp/chara_param/?page=47",
    "officialId": "k/8/l/8ltucb1u6hu"
  },
  {
    "label": "黃名子",
    "officialName": "菜花 黄名子",
    "file": "assets/portraits/nanobana-kinako.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPys_Nz87Lz92igg%3D%3D",
    "officialId": "k/k/5/k579cnognde"
  },
  {
    "label": "狩屋",
    "officialName": "狩屋 マサキ",
    "file": "assets/portraits/kariya-masaki.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Kz92igg%3D%3D",
    "officialId": "k/k/o/koonzotp5sc"
  },
  {
    "label": "綱海",
    "officialName": "綱海 条介",
    "file": "assets/portraits/tsunami-jousuke.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzc_Ny8_Lz92igg%3D%3D",
    "officialId": "k/i/0/i0spbukph8c"
  },
  {
    "label": "不動",
    "officialName": "不動 明王",
    "file": "assets/portraits/fudou-akio.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mz8_Kz92igg%3D%3D",
    "officialId": "k/n/a/nabfc5b9eq0"
  },
  {
    "label": "一之瀨",
    "officialName": "一之瀬 一哉",
    "file": "assets/portraits/ichinose-kazuya.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzs_Oz8bOz92igg%3D%3D",
    "officialId": "k/e/4/e4qtt3lwf_m"
  },
  {
    "label": "崔昌秀",
    "officialName": "チェ・チャンスウ",
    "file": "assets/portraits/choi-chang-soo.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mz8jPz92igg%3D%3D",
    "officialId": "k/l/h/lhrjdsednmc"
  },
  {
    "label": "弗洛伊",
    "officialName": "フロイ・ギリカナン",
    "file": "assets/portraits/froy-girikanan.png",
    "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Hz8bPz87P3aKC",
    "officialId": "k/u/c/ucrwn3pl3vk"
  },
  {
    "label": "李昊",
    "officialName": "リ・ハオ",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/c/h/chnxfr7_llm.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx8_Jz8_Gz92igg%3D%3D",
    "officialId": "1/k/c/h/chnxfr7_llm"
  },
  {
    "label": "克拉里奧",
    "officialName": "クラリオ・オーヴァン",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/j/e/jexmco4teku.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPyM7Mz8_Oz92igg%3D%3D",
    "officialId": "1/k/j/e/jexmco4teku"
  },
  {
    "label": "中田",
    "officialName": "ヒデ・ナカタ／中田 英寿",
    "file": "assets/portraits/hide-nakata.png",
    "source": "https://www.inside-games.jp/article/2010/04/27/41811.html",
    "officialId": "inside-games/hide-nakata"
  },
  {
    "label": "錦龍馬",
    "officialName": "錦 龍馬",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/e/h/ehtsktyhmys.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pz87Jz92igg%3D%3D",
    "officialId": "1/k/e/h/ehtsktyhmys"
  },
  {
    "label": "雨宮太陽",
    "officialName": "雨宮 太陽",
    "file": "assets/portraits/amemiya-taiyou.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_PzcbPz92igg%3D%3D",
    "officialId": "k/b/b/bbdhqusqicm"
  },
  {
    "label": "圓堂晴",
    "officialName": "円堂 ハル",
    "file": "assets/portraits/endou-haru.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Oz92igg%3D%3D",
    "officialId": "k/m/v/mvcdbwn4zks"
  },
  {
    "label": "空宮征",
    "officialName": "空宮 征",
    "file": "assets/portraits/soramiya-sei.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Mz8_Oz92igg%3D%3D",
    "officialId": "k/a/k/akavhydxg_c"
  },
  {
    "label": "艾德卡",
    "officialName": "エドガー・バルチナス",
    "file": "https://dxi4wb638ujep.cloudfront.net/1/k/h/n/hnfcftjmsh0.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mz8bPz92igg%3D%3D",
    "officialId": "k/h/n/hnfcftjmsh0"
  },
  {
    "label": "菲迪歐",
    "officialName": "フィディオ・アルデナ",
    "file": "assets/portraits/fidio-aldena.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_MzsjPz92igg%3D%3D",
    "officialId": "k/1/2/128gwjivkxk"
  },
  {
    "label": "潘恩",
    "officialName": "バーン",
    "file": "assets/portraits/burn.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzc_Nz8bPz92igg%3D%3D",
    "officialId": "k/m/d/mdglyf7jc3c"
  },
  {
    "label": "加塞爾",
    "officialName": "ガゼル",
    "file": "assets/portraits/gazel.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzc_Nz8fGz92igg%3D%3D",
    "officialId": "k/i/r/ir7gceyqjb8"
  },
  {
    "label": "虎丸",
    "officialName": "宇都宮 虎丸",
    "file": "assets/portraits/utsunomiya-toramaru.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPzM_Mz8_Oz92igg%3D%3D",
    "officialId": "k/v/u/vu_2_98zume"
  },
  {
    "label": "雪村",
    "officialName": "雪村 豹牙",
    "file": "assets/portraits/yukimura-hyouga.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPy8_Pzc7Pz92igg%3D%3D",
    "officialId": "k/x/h/xhakvrbs3k0"
  },
  {
    "label": "阿爾法",
    "officialName": "アルファ",
    "file": "assets/portraits/alpha.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPys_Nz8rPz92igg%3D%3D",
    "officialId": "k/0/h/0hgoyfw7p9s"
  },
  {
    "label": "貝塔",
    "officialName": "ベータ",
    "file": "assets/portraits/beta.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzsbPys_Kz92igg%3D%3D",
    "officialId": "k/i/j/ijgn8lthcc8"
  },
  {
    "label": "伽馬",
    "officialName": "ガンマ",
    "file": "assets/portraits/gamma.png",
    "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPys_Nz8fPz92igg%3D%3D",
    "officialId": "k/5/g/5gofomcbgls"
  },
{
  "label": "李忠允",
  "officialName": "リ・チュンユン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/3/a/3a6nfsrtlz8.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPys_P3aKC",
  "officialId": "1/k/3/a/3a6nfsrtlz8"
},
{
  "label": "裴正浩",
  "officialName": "ペ・ジョンホ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/-/-/--lq-lgy-fs.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPy8zP3aKC",
  "officialId": "1/k/-/-/--lq-lgy-fs"
},
{
  "label": "南到賢",
  "officialName": "ナム・ドヒョン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/5/v5zeahzqmm0.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPy87P3aKC",
  "officialId": "1/k/v/5/v5zeahzqmm0"
},
{
  "label": "科爾・拉爾傑",
  "officialName": "コール・ラルーゼ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/i/a/iaengkni3_8.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPycfP3aKC",
  "officialId": "1/k/i/a/iaengkni3_8"
},
{
  "label": "歐加・巴斯芬",
  "officialName": "オクタ・パースン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/m/y/myfqclurwtc.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPyM7P3aKC",
  "officialId": "1/k/m/y/myfqclurwtc"
},
{
  "label": "賽義德・阿什拉夫",
  "officialName": "サイード・アシュラフ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/2/t2g03bfqknc.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPxs_P3aKC",
  "officialId": "1/k/t/2/t2g03bfqknc"
},
{
  "label": "蘇丹・卡拉姆",
  "officialName": "スルタン・カラム",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/l/v/lvd9yohtnyu.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zPx87P3aKC",
  "officialId": "1/k/l/v/lvd9yohtnyu"
},
{
  "label": "太姆剛・挾",
  "officialName": "タムガン・ジャー",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/k/z/kz_twucafd0.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzs7P3aKC",
  "officialId": "1/k/k/z/kz_twucafd0"
},
{
  "label": "納帕・拉達姆",
  "officialName": "ナパ・ラダーム",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/c/_/c__vamvvpom.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOz8zP3aKC",
  "officialId": "1/k/c/_/c__vamvvpom"
},
{
  "label": "亞姆・布拉訪",
  "officialName": "ヤム・ポアパン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/x/txootzjvebk.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOz83P3aKC",
  "officialId": "1/k/t/x/txootzjvebk"
},
{
  "label": "由德姆・卡恰依",
  "officialName": "ウドム・ゲウチャイ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/n/4/n4t7-e8nx7u.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOz87P3aKC",
  "officialId": "1/k/n/4/n4t7-e8nx7u"
},
{
  "label": "馬克西姆・阿杜洛夫",
  "officialName": "マクシム・アドロフ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/b/z/bzb5vyovn70.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzcbP3aKC",
  "officialId": "1/k/b/z/bzb5vyovn70"
},
{
  "label": "多米特利・瑟比洛夫",
  "officialName": "ドミトリー・ソビロフ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/1/b/1ba0pzhcsxu.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzM_P3aKC",
  "officialId": "1/k/1/b/1ba0pzhcsxu"
},
{
  "label": "羅蘭・拉扎列夫",
  "officialName": "ロラン・ラザレフ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/z/vz-hkvn3qec.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzcnP3aKC",
  "officialId": "1/k/v/z/vz-hkvn3qec"
},
{
  "label": "米莎・埃雷明",
  "officialName": "ミーチャ・エレミン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/8/_/8_rp0ump3re.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzczP3aKC",
  "officialId": "1/k/8/_/8_rp0ump3re"
},
{
  "label": "塞爾蓋・切爾諾夫",
  "officialName": "セルゲイ・チェルノフ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/n/x/nxaizrqtais.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzc3P3aKC",
  "officialId": "1/k/n/x/nxaizrqtais"
},
{
  "label": "阿列克謝・卡爾諾夫",
  "officialName": "アレクセイ・カルノフ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/4/t459kmfbvcc.png",
  "source": "https://zukan.inazuma.jp/chara_model_view/?q=hN2cl56NnpyLmo2glpvdxaTdnM_Jz8zOzc7P3aKC",
  "officialId": "1/k/t/4/t459kmfbvcc"
},
{
  "label": "白錫宇",
  "officialName": "ペク・シウ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/_/7/_7oni-8crj0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=86",
  "officialId": "1/k/_/7/_7oni-8crj0"
},
{
  "label": "石敏宇",
  "officialName": "ソク・ミンウ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/s/d/sdbvyf9cm2s.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=86",
  "officialId": "1/k/s/d/sdbvyf9cm2s"
},
{
  "label": "李東赫",
  "officialName": "イ・ドンヒョク",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/f/u/futsxjjkkde.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=86",
  "officialId": "1/k/f/u/futsxjjkkde"
},
{
  "label": "申來沅",
  "officialName": "シン・レウォン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/w/w/wwcpkuc__fu.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=86",
  "officialId": "1/k/w/w/wwcpkuc__fu"
},
{
  "label": "撒旦・高盧",
  "officialName": "サタン・ゴール",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/e/y/eyjdj13wsze.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/e/y/eyjdj13wsze"
},
{
  "label": "帕祖祖・查珩",
  "officialName": "パズズ・ザハム",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/q/v/qvazwa4qgwk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=86",
  "officialId": "1/k/q/v/qvazwa4qgwk"
},
{
  "label": "多斯特・蓋爾斯",
  "officialName": "ダスト・ゲイルス",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/j/j/jjab5v_v7ls.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/j/j/jjab5v_v7ls"
},
{
  "label": "阿列克・阿克巴",
  "officialName": "アレク・アクバー",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/g/c/gcipr_bovdm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/g/c/gcipr_bovdm"
},
{
  "label": "安德烈亞斯・比博",
  "officialName": "アンドレアス・ベボ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/1/w/1wcxdbf6kqc.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/1/w/1wcxdbf6kqc"
},
{
  "label": "佩克卡・雷阿姆",
  "officialName": "ペッカ・レアム",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/n/a/nacrvto1slk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/n/a/nacrvto1slk"
},
{
  "label": "法爾罕・阿里",
  "officialName": "ファルコン・アリ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/c/d/cdo_rx7hk28.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/c/d/cdo_rx7hk28"
},
{
  "label": "趙星",
  "officialName": "チャウ・シン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/j/tj82yudfmwk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/t/j/tj82yudfmwk"
},
{
  "label": "彌英熙",
  "officialName": "ミン・インチー",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/5/m/5mgbqerv0j8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/5/m/5mgbqerv0j8"
},
{
  "label": "昆福奇",
  "officialName": "クン・フーチェ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/q/q/qq1ta_qxpck.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=87",
  "officialId": "1/k/q/q/qq1ta_qxpck"
},
{
  "label": "路德・凡達姆",
  "officialName": "ルーサー・ファンダム",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/y/d/ydfy8krhczm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=85",
  "officialId": "1/k/y/d/ydfy8krhczm"
},
{
  "label": "貝加莫・雷格爾",
  "officialName": "ベルガモ・レグルト",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/r/pr0tr1nbxqk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=85",
  "officialId": "1/k/p/r/pr0tr1nbxqk"
},
{
  "label": "多梅哥・多明古斯",
  "officialName": "ドメルゴ・ドミンゲス",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/l/8/l8f45xkiec8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/l/8/l8f45xkiec8"
},
{
  "label": "魯菲諾・阿瓦羅斯",
  "officialName": "ルフィノ・アバロス",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/0/7/07xsh136gpk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/0/7/07xsh136gpk"
},
{
  "label": "阿隆索・斐濟安諾",
  "officialName": "アロンソ・フィビアーノ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/g/p/gpfoqcguqs0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=85",
  "officialId": "1/k/g/p/gpfoqcguqs0"
},
{
  "label": "馬克・庫卡",
  "officialName": "マーク・クルーガー",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/9/z/9z0conpzfm8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=90",
  "officialId": "1/k/9/z/9z0conpzfm8"
},
{
  "label": "土門飛鳥",
  "officialName": "土門 飛鳥",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/d/q/dqp0nyty5gm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=85",
  "officialId": "1/k/d/q/dqp0nyty5gm"
},
{
  "label": "寇布拉",
  "officialName": "コブラ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/9/-/9-gdk4dyskm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/9/-/9-gdk4dyskm"
},
{
  "label": "比格曼",
  "officialName": "ビッグマン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/2/7/27wcfwebykc.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/2/7/27wcfwebykc"
},
{
  "label": "馬利克・庫瓦貝爾",
  "officialName": "マリク・クアベル",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/o/q/oq0jyczkd3c.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/o/q/oq0jyczkd3c"
},
{
  "label": "魯斯・卡西姆",
  "officialName": "ルース・カシム",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/z/c/zcfc1j_wwe0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/z/c/zcfc1j_wwe0"
},
{
  "label": "尤里・羅迪納",
  "officialName": "ユーリ・ロディナ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/d/a/dahxev1b2x8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/d/a/dahxev1b2x8"
},
{
  "label": "歌藍・費西利亞",
  "officialName": "ゴラン・ヴェシリア",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/k/k/kkqkly-utrs.png",
  "source": "https://zukan.inazuma.jp/chara_param/?page=88",
  "officialId": "1/k/k/k/kkqkly-utrs"
},
{
  "label": "阿爾吐魯",
  "officialName": "アルトゥール",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/6/g/6g-ri84_l_m.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Pz8_Nz92igg%3D%3D",
  "officialId": "1/k/6/g/6g-ri84_l_m"
},
{
  "label": "盧西恩",
  "officialName": "ルシアン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/g/pgrzyh5hwqu.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Pz8_Iz92igg%3D%3D",
  "officialId": "1/k/p/g/pgrzyh5hwqu"
},
{
  "label": "馬基羅",
  "officialName": "マセロ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/z/i/zipmzlzkq5c.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Pz87Oz92igg%3D%3D",
  "officialId": "1/k/z/i/zipmzlzkq5c"
},
{
  "label": "佩特羅尼奧・帕蒂",
  "officialName": "ペトロニオ・パッティ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/m/2/m2byhv3yhqm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Oz8_Oz92igg%3D%3D",
  "officialId": "1/k/m/2/m2byhv3yhqm"
},
{
  "label": "馬特奧・多米尼科",
  "officialName": "マッテオ・ドメニコ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/g/z/gz4hyycquk8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Oz8_Nz92igg%3D%3D",
  "officialId": "1/k/g/z/gz4hyycquk8"
},
{
  "label": "魯卡・魯索",
  "officialName": "ルカ・ルッソ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/3/x/3xjmfnkq55u.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Oz8_Mz92igg%3D%3D",
  "officialId": "1/k/3/x/3xjmfnkq55u"
},
{
  "label": "皮克羅・莫爾斯科",
  "officialName": "ピエトロ・モレスコ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/e/4/e4_bcrq8rm8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Oz8_Kz92igg%3D%3D",
  "officialId": "1/k/e/4/e4_bcrq8rm8"
},
{
  "label": "加布里埃拉・阿瑪蒂",
  "officialName": "ガブリエラ・アマティ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/9/p9jajfjlpms.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Oz87Oz92igg%3D%3D",
  "officialId": "1/k/p/9/p9jajfjlpms"
},
{
  "label": "雷克瑞・索斯帕",
  "officialName": "ラケリト・スプト",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/s/vsqvay8t6sc.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Oz87Nz92igg%3D%3D",
  "officialId": "1/k/v/s/vsqvay8t6sc"
},
{
  "label": "由利加・貝歐魯",
  "officialName": "ユリカ・ベオル",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/w/u/wudrz8tm3gk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Nz8_Nz92igg%3D%3D",
  "officialId": "1/k/w/u/wudrz8tm3gk"
},
{
  "label": "普羅基翁",
  "officialName": "プロキオン",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/5/k/5ky2ilytsm0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzPx87Nz87Oz92igg%3D%3D",
  "officialId": "1/k/5/k/5ky2ilytsm0"
},
{
  "label": "櫻咲丈二",
  "officialName": "桜咲 丈二",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/w/n/wneajfdgpae.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Oz8_Nz92igg%3D%3D",
  "officialId": "1/k/w/n/wneajfdgpae"
},
{
  "label": "木曾路兵太",
  "officialName": "木曽路 兵太",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/y/s/ysdgncrqkge.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Oz8_Kz92igg%3D%3D",
  "officialId": "1/k/y/s/ysdgncrqkge"
},
{
  "label": "忍原來夏",
  "officialName": "忍原 来夏",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/s/d/sdgzebki_m0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Oz8_Jz92igg%3D%3D",
  "officialId": "1/k/s/d/sdgzebki_m0"
},
{
  "label": "古道飼龜雄",
  "officialName": "古道飼 亀雄",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/j/r/jrrsz-cysvc.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Oz8_Iz92igg%3D%3D",
  "officialId": "1/k/j/r/jrrsz-cysvc"
},
{
  "label": "四川堂我流",
  "officialName": "四川堂 我流",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/b/l/bl17o6l8izs.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Oz8_Mz92igg%3D%3D",
  "officialId": "1/k/b/l/bl17o6l8izs"
},
{
  "label": "柳生駿河",
  "officialName": "柳生 駿河",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/d/e/deyngj3qn1s.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Oz8_Lz92igg%3D%3D",
  "officialId": "1/k/d/e/deyngj3qn1s"
},
{
  "label": "暖冬屋哉太",
  "officialName": "暖冬屋 哉太",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/e/b/eb4qmsacpsc.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Kz92igg%3D%3D",
  "officialId": "1/k/e/b/eb4qmsacpsc"
},
{
  "label": "紫雨雄介",
  "officialName": "紫雨 雄介",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/k/0/k0bf1p1ucms.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Jz92igg%3D%3D",
  "officialId": "1/k/k/0/k0bf1p1ucms"
},
{
  "label": "天宮寺嶺",
  "officialName": "天宮寺 嶺",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/c/vcq-ywtux_e.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Iz92igg%3D%3D",
  "officialId": "1/k/v/c/vcq-ywtux_e"
},
{
  "label": "遠野善彌",
  "officialName": "遠野 善弥",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/3/s/3soxl00kbz0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Mz92igg%3D%3D",
  "officialId": "1/k/3/s/3soxl00kbz0"
},
{
  "label": "赤袖茉莉",
  "officialName": "赤袖 茉莉",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/1/z/1zjlltmmef0.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Lz92igg%3D%3D",
  "officialId": "1/k/1/z/1zjlltmmef0"
},
{
  "label": "鬼門悟",
  "officialName": "鬼門 悟",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/v/x/vxteghsncm8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Nz92igg%3D%3D",
  "officialId": "1/k/v/x/vxteghsncm8"
},
{
  "label": "嵐大佑",
  "officialName": "嵐 大佑",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/-/2/-2_ked__afk.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Pz92igg%3D%3D",
  "officialId": "1/k/-/2/-2_ked__afk"
},
{
  "label": "星村菜緒",
  "officialName": "星村 ナオ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/h/2/h2vmp9qmwas.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Hz92igg%3D%3D",
  "officialId": "1/k/h/2/h2vmp9qmwas"
},
{
  "label": "月影蓮",
  "officialName": "月影 蓮",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/g/6/g6_2ilswsqc.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Nz92igg%3D%3D",
  "officialId": "1/k/g/6/g6_2ilswsqc"
},
{
  "label": "野神有",
  "officialName": "野神 有",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/q/e/qekhec227ze.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz8_Gz92igg%3D%3D",
  "officialId": "1/k/q/e/qekhec227ze"
},
{
  "label": "海老原夏生",
  "officialName": "海老原 夏生",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/e/z/ezc_nek3v_u.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Mz92igg%3D%3D",
  "officialId": "1/k/e/z/ezc_nek3v_u"
},
{
  "label": "春日玲央",
  "officialName": "春日 玲央",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/n/_/n_j3dllpyqm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Jz92igg%3D%3D",
  "officialId": "1/k/n/_/n_j3dllpyqm"
},
{
  "label": "安福道哉",
  "officialName": "安福 みちや",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/t/q/tqqco4-hhk8.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Kz92igg%3D%3D",
  "officialId": "1/k/t/q/tqqco4-hhk8"
},
{
  "label": "梅雨咲多惠",
  "officialName": "梅雨咲 多恵",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/c/4/c4bjjhybq5u.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Lz92igg%3D%3D",
  "officialId": "1/k/c/4/c4bjjhybq5u"
},
{
  "label": "西古德媽媽",
  "officialName": "シグドママ",
  "file": "https://dxi4wb638ujep.cloudfront.net/1/k/p/e/peorz8zf3sm.png",
  "source": "https://zukan.inazuma.jp/chara_param/?q=hN2ZlpOLmo2gnJeejZ6glpugjIuN3cWk3ZzOzs_Nz87Oz92igg%3D%3D",
  "officialId": "1/k/p/e/peorz8zf3sm"
}
];
    const byName = new Map(records.map(record => [record.label, record]));
  const escapeHtml = value => String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  function html(name) {
    const record = byName.get(name);
    if (!record) {
      const value=String(name).trim(),latin=value.split(/\s+/).map(part=>part.replace(/[^A-Za-z0-9]/g,'').slice(0,1)).filter(Boolean).slice(0,2).join('').toUpperCase();
      const initials=latin||[...value.replace(/[\s・]/g,'')].slice(0,2).join('')||'•';
      return '<span class="player-avatar original-player-avatar" title="'+escapeHtml(name+'｜原創選手')+'" data-portrait-name="'+escapeHtml(name)+'" aria-label="'+escapeHtml(name+' 原創選手識別圖示')+'">'+escapeHtml(initials)+'</span>';
    }
    const src=/^https?:\/\//.test(record.file)?record.file:'./'+record.file;
    return '<span class="player-avatar" title="' + escapeHtml(record.label + '｜' + record.officialName) + '" data-portrait-name="' + escapeHtml(name) + '" data-official-id="' + escapeHtml(record.officialId) + '"><img class="player-avatar-img" src="' + escapeHtml(src) + '" width="46" height="46" alt="" decoding="async"></span>';
  }
  window.PlayerPortraits = Object.freeze({html, get: name => byName.get(name)});
  // Keep the player's name on screen if a local asset fails; never substitute another face.
  document.addEventListener('error', event => {
    const img = event.target;
    if (img.classList && img.classList.contains('player-avatar-img')) {
      img.hidden = true;
      img.parentElement.classList.add('portrait-unavailable');
      img.parentElement.setAttribute('aria-label', '頭像暫時無法顯示');
      img.parentElement.textContent = '·';
    }
  }, true);
  function addSources() {
    const app = document.querySelector('.app');
    if (!app) return;
    const path = window.location.pathname;
    const teamKeys = path.endsWith('/opponent.html') ? ['rival'] : path.endsWith('/match.html') ? ['world','rival'] : ['world'];
    const rosterNames = new Set(path.endsWith('/unselected.html')
      ? (window.UNSELECTED_PLAYER_DATA?.roster || []).map(row => row[0])
      : teamKeys.flatMap(key => (window.TEAM_DATA?.[key]?.roster || []).map(row => row[0])));
    const pageRecords = records.filter(record => rosterNames.has(record.label));
    app.insertAdjacentHTML('beforeend', '<details class="portrait-credits"><summary>角色頭像來源與姓名核對</summary><p>非官方同人戰術工具。角色圖像來源：LEVEL5 官方選手圖鑑 Inagle 與官方角色素材；角色與圖像著作權歸原權利人所有。圖片依完整姓名與角色ID一對一配對，不使用生成替代頭像。</p><div class="portrait-source-links">' + pageRecords.map(record => '<a href="' + escapeHtml(record.source) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(record.label + '｜' + record.officialName) + '</a>').join('') + '</div></details>');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addSources, {once:true});
  else addSources();
})();

