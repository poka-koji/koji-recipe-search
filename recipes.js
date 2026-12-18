/* =========================================================
   レシピのデータ（ここだけ書きかえればOK）
   ---------------------------------------------------------
   このファイルは4つのまとまりに分かれています。
     ① KOJI_TYPES … 麹の種類（STEP1「麹からえらぶ」に並ぶカード）
     ② DISH_TYPES … 料理の種類（STEP1「料理からえらぶ」に並ぶカード）
     ③ REELS      … リール
     ④ CARDS      … レシピカード
   リールやレシピカードには、
     koji: "どの麹を使うか"   ← ①の name と同じ文字を書く
     dish: "どの料理の種類か" ← ②の name と同じ文字を書く
   の両方を書きます。くわしくは README.md を見てください。

   ・記号（ " , : { } [ ] ）はぜんぶ半角で書きます
   ・{ … } のかたまりのあいだには「,（半角カンマ）」が必要です
   ========================================================= */


/* ---------- ① 麹の種類 ----------
   name  : 麹の名前（③④の koji: にはこれと同じ文字を書きます）
   memo  : ひとこと説明
   image : カードの小さな写真（正方形がおすすめ。なければ color の丸が出ます）
   color : 写真がないときの丸の色
           色見本 #9c7a5b 茶色 / #8a9a6b オリーブ / #c49a6c きなこ
                  #a3826b ミルクティー / #b5a48b 砂色 / #7f6a5d こげ茶
   ※ レシピがまだ1つもない麹は「準備中」と表示されます */
const KOJI_TYPES = [
  { name: "塩麹",     memo: "なんでもやわらか、まろやかに。",     color: "#b5a48b", image: "images/koji-shio.jpg" },
  { name: "醤油麹",   memo: "うまみたっぷり。かけるだけ、和えるだけ。", color: "#9c7a5b", image: "images/koji-shoyu.jpg" },
  { name: "甘麹",     memo: "やさしい甘さで、お砂糖がわりに。",   color: "#c49a6c", image: "images/koji-ama.jpg" },
  { name: "玉ねぎ麹", memo: "コンソメがわりの万能だし。",         color: "#a3826b", image: "images/koji-tamanegi.jpg" },
  { name: "中華麹",   memo: "炒めもの・スープがこれひとつで。",   color: "#8a9a6b", image: "images/koji-chuka.jpg" },
  { name: "トマト麹",   memo: "ケチャップがわりに。洋食の味がすぐ決まる。", color: "#b9795e", image: "images/koji-tomato.jpg" },
  { name: "にんにく麹", memo: "ひとさじで、パンチのある味に。",     color: "#7f6a5d", image: "images/koji-ninniku.jpg" },
  { name: "生姜麹",     memo: "スープや炒めものに。からだがあたたまる味。", color: "#c9a85c", image: "images/koji-shoga.jpg" },
  { name: "青じそ麹",   memo: "さわやかな香りで、さっぱりと。",     color: "#7f9a6a", image: "images/koji-aojiso.jpg" },
  { name: "カレー麹",   memo: "スパイスの香りで、ごはんがすすむ。", color: "#b8913f", image: "images/koji-curry.jpg" },
  { name: "だし麹",     memo: "粉末だしがわりに。和の味のもと。",   color: "#a89a7c", image: "images/koji-dashi.jpg" },
  { name: "そのほかの麹", memo: "マヨ・ケチャップ・みそ・おやつ・お茶など。", color: "#9a9a8e", image: "images/koji-sonota.jpg" },
];


/* ---------- ② 料理の種類 ----------
   name  : 料理の種類（③④の dish: にはこれと同じ文字を書きます）
   memo  : ひとこと説明
   icon  : カードの絵（"bowl" お茶わん / "plate" 小皿 / "cup" カップ）
   color : 絵の色 */
const DISH_TYPES = [
  { name: "おかず・ごはん",   memo: "毎日のメインと、ごはんもの。", icon: "bowl",  color: "#9c7a5b" },
  { name: "副菜",             memo: "あと一品の、野菜のおかず。",   icon: "plate", color: "#8a9a6b" },
  { name: "甘いもの・朝ごはん", memo: "おやつと、朝のひと皿。",     icon: "cup",   color: "#c49a6c" },
];


/* ---------- ③ リール ----------
   タップするとInstagramの投稿が開きます */
const REELS = [
  {
    title: "ひと晩で完成 自家製白みそ",
    url: "https://www.instagram.com/reel/Dg2RchPxx3E/",
    image: "images/reel-shiromiso.jpg",
    koji: "そのほかの麹",
    dish: "",
  },
  {
    title: "みかんで作る 塩麹にんじんラペ",
    url: "https://www.instagram.com/reel/DgkQexsRNEL/",
    image: "images/reel-ninjin-rapee.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "切って和えるだけ 麹のゆず大根",
    url: "https://www.instagram.com/reel/DgSORZGxxeP/",
    image: "images/reel-yuzu-daikon.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "市販品は卒業 自家製キムチ麹",
    url: "https://www.instagram.com/reel/DgAMt7fR_qo/",
    image: "images/reel-kimchi-koji.jpg",
    koji: "そのほかの麹",
    dish: "副菜",
  },
  {
    title: "切って漬けるだけ 柿と大根の塩麹マリネ",
    url: "https://www.instagram.com/reel/DfuLIClx9rS/",
    image: "images/reel-kaki-daikon.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "お砂糖不使用 発酵ケチャップ",
    url: "https://www.instagram.com/reel/DfcJmJDRYIY/",
    image: "images/reel-ketchup.jpg",
    koji: "そのほかの麹",
    dish: "",
  },
  {
    title: "煎るだけ簡単 香ばし麹茶",
    url: "https://www.instagram.com/reel/DfKIFP9RAvZ/",
    image: "images/reel-koji-tea.jpg",
    koji: "そのほかの麹",
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "買うより美味しい グラノーラ",
    url: "https://www.instagram.com/reel/De4Gfl-TPVa/",
    image: "images/reel-granola.jpg",
    koji: "塩麹",
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "ぷるぷるしっとり 無添加とりハム",
    url: "https://www.instagram.com/reel/DemE3icTAWb/",
    image: "images/reel-toriham.jpg",
    koji: ["塩麹", "にんにく麹"],
    dish: "おかず・ごはん",
  },
  {
    title: "市販のだし卒業 だし醤油麹",
    url: "https://www.instagram.com/reel/DeeWhlZzFV9/",
    image: "images/reel-dashi-shoyu-koji.jpg",
    koji: ["醤油麹", "だし麹"],
    dish: "",
  },
  {
    title: "手軽に栄養 発酵やみつき漬け",
    url: "https://www.instagram.com/reel/DeUDUnjzLY8/",
    image: "images/reel-yamitsuki-zuke.jpg",
    koji: "にんにく麹",
    dish: "副菜",
  },
  {
    title: "なめらか チョコ麹",
    url: "https://www.instagram.com/reel/DeMU7X5xgWD/",
    image: "images/reel-choco-koji.jpg",
    koji: "そのほかの麹",
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "ぽかぽか 生姜麹",
    url: "https://www.instagram.com/reel/DeCB1Cpxp-l/",
    image: "images/reel-shoga-koji.jpg",
    koji: "生姜麹",
    dish: "",
  },
  {
    title: "材料２つで濃厚 自家製クリームチーズ",
    url: "https://www.instagram.com/reel/Dd6TVNZRjdO/",
    image: "images/reel-cream-cheese.jpg",
    koji: "塩麹",
    dish: "",
  },
  {
    title: "仕込み５分で半年使える 発酵生姜",
    url: "https://www.instagram.com/reel/DdwALDeT1qk/",
    image: "images/reel-hakko-shoga.jpg",
    koji: "そのほかの麹",
    dish: "",
  },
  {
    title: "味見で消える きのこの塩麹マリネ",
    url: "https://www.instagram.com/reel/DdoR3YrTUwK/",
    image: "images/reel-kinoko-marinade.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "みんな大好きなあの味 無添加のり麹",
    url: "https://www.instagram.com/reel/Ddd-mD9TS5x/",
    image: "images/reel-nori-koji.jpg",
    koji: "そのほかの麹",
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "味付け２つ 発酵麻婆茄子",
    url: "https://www.instagram.com/reel/DdWQP29zDqJ/",
    image: "images/reel-mabo-nasu.jpg",
    koji: "中華麹",
    dish: "おかず・ごはん",
  },
  {
    title: "市販の中華だし卒業 中華麹",
    url: "https://www.instagram.com/reel/DdL9HWVTmqT/",
    image: "images/reel-chuka-koji.jpg",
    koji: "中華麹",
    dish: "",
  },
  {
    title: "簡単にあの味 発酵ツナマヨおにぎり",
    url: "https://www.instagram.com/reel/DdEOqomzWR4/",
    image: "images/reel-tunamayo-onigiri.jpg",
    koji: "そのほかの麹",
    dish: "おかず・ごはん",
  },
  {
    title: "ふわっふわな旨み 豆乳麹マヨ",
    url: "https://www.instagram.com/reel/Dc57dyUzYB2/",
    image: "images/reel-tonyu-mayo.jpg",
    koji: ["塩麹", "醤油麹", "そのほかの麹"],
    dish: "",
  },
  {
    title: "チューブには戻れない にんにく麹",
    url: "https://www.instagram.com/reel/DcyNJtdzD9U/",
    image: "images/reel-ninniku-koji.jpg",
    koji: "にんにく麹",
    dish: "",
  },
  {
    title: "ルウなし煮込み５分 発酵キーマカレー",
    url: "https://www.instagram.com/reel/DcnsZgQvhje/",
    image: "images/reel-keema-curry.jpg",
    koji: "カレー麹",
    dish: "おかず・ごはん",
  },
  {
    title: "市販のだし卒業 無添加だし麹",
    url: "https://www.instagram.com/reel/DcgDXQwPY6q/",
    image: "images/reel-dashi-koji.jpg",
    koji: "だし麹",
    dish: "",
  },
  {
    title: "市販のルウ卒業 カレー麹",
    url: "https://www.instagram.com/reel/DcVx9AdvUS3/",
    image: "images/reel-curry-koji.jpg",
    koji: "カレー麹",
    dish: "",
  },
  {
    title: "コンソメみたいに使える 玉ねぎ麹",
    url: "https://www.instagram.com/reel/DcOA2QuPSjo/",
    image: "images/reel-tamanegi-koji.jpg",
    koji: "玉ねぎ麹",
    dish: "",
  },
  {
    title: "香り長持ち 青じそ麹",
    url: "https://www.instagram.com/reel/DcDvwwPB1_k/",
    image: "images/reel-aojiso-koji.jpg",
    koji: "青じそ麹",
    dish: "",
  },
  {
    title: "材料２つでまったり濃厚 麹アイス",
    url: "https://www.instagram.com/reel/Db8Ai0APEH8/",
    image: "images/reel-koji-ice.jpg",
    koji: "甘麹",
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "濃厚な甘みに癒される 麹あま酒",
    url: "https://www.instagram.com/reel/DbxvKV2P8Xt/",
    image: "images/reel-amazake.jpg",
    koji: "甘麹",
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "旨みが段違い 醤油麹",
    url: "https://www.instagram.com/reel/DbqA-psPGcv/",
    image: "images/reel-shoyu-koji.jpg",
    koji: "醤油麹",
    dish: "",
  },
  {
    title: "もう夕飯に迷わない 塩麹",
    url: "https://www.instagram.com/reel/DbiT06JPMqm/",
    image: "images/reel-shio-koji.jpg",
    koji: "塩麹",
    dish: "",
  },
  // 書き方の例（先頭の // を消して使います）
  // {
  //   title: "リールのタイトル",
  //   url: "https://www.instagram.com/reel/xxxxxxxx/",
  //   image: "images/reel-xxxx.jpg",
  //   koji: "塩麹",
  //   dish: "副菜",
  // },
  // ↑ 新しいリールは、この上に足します
];


/* ---------- ④ レシピカード ----------
   タップするとページの中で大きく見られます */
const CARDS = [
  {
    title: "麹のたくあん",
    image: "images/card-takuan.jpg",
    koji: ["塩麹", "甘麹"],   // 塩麹と麹甘酒（甘麹）
    dish: "副菜",
  },
  {
    title: "ゆず大根",
    image: "images/card-yuzu-daikon.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "にんじんしりしり",
    image: "images/card-ninjin-shirishiri.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "夏のうま塩レモンナムル",
    image: "images/card-lemon-namul.jpg",
    koji: "塩麹",
    dish: "副菜",
  },
  {
    title: "カボチャとクリームチーズのデリ風",
    image: "images/card-kabocha-cream-cheese.jpg",
    koji: "塩麹",   // クリームチーズを塩麹で手作り
    dish: "副菜",
  },
  {
    title: "ニラたま",
    image: "images/card-niratama.jpg",
    koji: ["塩麹", "中華麹"],
    dish: "おかず・ごはん",
  },
  {
    title: "味たま",
    image: "images/card-ajitama.jpg",
    koji: "醤油麹",
    dish: "副菜",
  },
  {
    title: "キャベツとにんじんの胡麻和え",
    image: "images/card-cabbage-gomaae.jpg",
    koji: "醤油麹",
    dish: "副菜",
  },
  {
    title: "焼き肉サラダ",
    image: "images/card-yakiniku-salad.jpg",
    koji: "醤油麹",
    dish: "おかず・ごはん",
  },
  {
    title: "巻かない春巻き",
    image: "images/card-harumaki.jpg",
    koji: "醤油麹",
    dish: "おかず・ごはん",
  },
  {
    title: "マグロと舞茸の竜田揚げ",
    image: "images/card-maguro-tatsuta.jpg",
    koji: "醤油麹",
    dish: "おかず・ごはん",
  },
  {
    title: "里芋のからあげ",
    image: "images/card-satoimo-karaage.jpg",
    koji: "醤油麹",
    dish: "おかず・ごはん",
  },
  {
    title: "野菜のチヂミ",
    image: "images/card-chijimi.jpg",
    koji: ["醤油麹", "だし麹"],
    dish: "おかず・ごはん",
  },
  {
    title: "ビーフジャーキー",
    image: "images/card-beef-jerky.jpg",
    koji: ["醤油麹", "にんにく麹"],
    dish: "おかず・ごはん",
  },
  {
    title: "ぽかぽか春雨スープ",
    image: "images/card-harusame-soup.jpg",
    koji: ["生姜麹", "醤油麹"],   // 朝ごはんにもぴったりなので2つ
    dish: ["おかず・ごはん", "甘いもの・朝ごはん"],
  },
  {
    title: "はちみつキンカン甘酒",
    image: "images/card-kinkan-amazake.jpg",
    koji: "甘麹",   // 米麹で作る甘酒
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "げんこつあめ",
    image: "images/card-genkotsu-ame.jpg",
    koji: "甘麹",   // 麹あま酒を使う
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "柚子はちみつ",
    image: "images/card-yuzu-honey.jpg",
    koji: "",   // 麹は使わないので「料理からえらぶ」にだけ出ます
    dish: "甘いもの・朝ごはん",
  },
  {
    title: "サルサソース",
    image: "images/card-salsa.jpg",
    koji: "玉ねぎ麹",
    dish: "副菜",
  },
  {
    title: "トマト麹の作り方",
    image: "images/card-tomato-koji.jpg",
    koji: "トマト麹",   // 作り方なので料理の種類はなし
    dish: "",
  },
  {
    title: "ナポリタン",
    image: "images/card-napolitan.jpg",
    koji: "トマト麹",
    dish: "おかず・ごはん",
  },
  {
    title: "しそ香る鶏つくね",
    image: "images/card-tsukune.jpg",
    koji: "青じそ麹",
    dish: "おかず・ごはん",
  },
  {
    title: "カレーうどん",
    image: "images/card-curry-udon.jpg",
    koji: ["カレー麹", "だし麹"],
    dish: "おかず・ごはん",
  },
  {
    title: "だし香る天ぷら",
    image: "images/card-tempura.jpg",
    koji: "だし麹",   // 粉末だし麹
    dish: "おかず・ごはん",
  },
  // ↑ 新しいレシピカードは、この上に足します
];
