export type Phrase = {
  id: string;
  thai: string;
  romanization: string;
  japanese: string;
  category: Category;
  nuance?: string;
};

export type Category = "挨拶" | "感情・リアクション" | "依頼・お願い" | "返答・相槌" | "食事・注文" | "移動・場所" | "トラブル対応" | "恋愛・仲良くなる" | "曜日" | "時間・時刻" | "月・暦";

export const categories: Category[] = [
  "挨拶",
  "感情・リアクション",
  "依頼・お願い",
  "返答・相槌",
  "食事・注文",
  "移動・場所",
  "トラブル対応",
  "恋愛・仲良くなる",
  "曜日",
  "時間・時刻",
  "月・暦",
];

export const phrases: Phrase[] = [
  // 挨拶
  { id: "g1", thai: "สวัสดีครับ / ค่ะ", romanization: "Sa-wàt-dee kráp / kâ", japanese: "こんにちは", category: "挨拶", nuance: "男性はครับ、女性はค่ะ。何時でも使える万能の挨拶。" },
  { id: "g2", thai: "เป็นยังไงบ้าง", romanization: "Pen yang-ngai bâang", japanese: "最近どう？", category: "挨拶", nuance: "友達への気軽な「元気？」。" },
  { id: "g3", thai: "ไปไหนมา", romanization: "Bpai nǎi maa", japanese: "どこ行ってたの？", category: "挨拶", nuance: "タイ人の超定番挨拶。「どこ行くの？」の意味でも使う。深い意味はない。" },
  { id: "g4", thai: "กินข้าวยัง", romanization: "Gin kâao yang", japanese: "もうご飯食べた？", category: "挨拶", nuance: "「元気？」の代わりに使う挨拶。食べてなくても「食べた」と答えることも多い。" },
  { id: "g5", thai: "แล้วเจอกัน", romanization: "Láew jer gan", japanese: "またね", category: "挨拶" },
  { id: "g6", thai: "ฝากเนื้อฝากตัวด้วยนะ", romanization: "Fàak néua fàak tua dûay ná", japanese: "よろしくお願いします", category: "挨拶", nuance: "初対面や新しい関係での丁寧な「よろしく」。" },

  // 感情・リアクション
  { id: "e1", thai: "โอ้โห", romanization: "Ô-hǒo", japanese: "わあ！すごい！", category: "感情・リアクション", nuance: "驚き・感動の声。日本語の「おお！」に近い。" },
  { id: "e2", thai: "555", romanization: "Hâa hâa hâa", japanese: "笑笑笑（ハハハ）", category: "感情・リアクション", nuance: "「5」の読み方が「ハー」なのでLINEやSNSで555=笑。" },
  { id: "e3", thai: "เขินอ่ะ", romanization: "Kǒen à", japanese: "恥ずかしい〜", category: "感情・リアクション", nuance: "照れてる時によく使う。" },
  { id: "e4", thai: "เบื่อจัง", romanization: "Bèua jang", japanese: "だる〜、飽きた", category: "感情・リアクション", nuance: "退屈・やる気なしの時の口癖。" },
  { id: "e5", thai: "ตายแล้ว", romanization: "Dtaai láew", japanese: "やばい！（困った時）", category: "感情・リアクション", nuance: "直訳「死んだ」だが「まずい！」「やばい！」のニュアンス。" },
  { id: "e6", thai: "สุดยอด", romanization: "Sùt yôt", japanese: "最高！", category: "感情・リアクション" },
  { id: "e7", thai: "น่ารักมาก", romanization: "Nâa rák mâak", japanese: "めっちゃかわいい！", category: "感情・リアクション" },
  { id: "e8", thai: "เครียดมาก", romanization: "Krîat mâak", japanese: "超ストレス、きつい", category: "感情・リアクション" },

  // 依頼・お願い
  { id: "r1", thai: "ช่วยด้วยนะ", romanization: "Chûay dûay ná", japanese: "助けて / 手伝って", category: "依頼・お願い" },
  { id: "r2", thai: "ลองดูก่อน", romanization: "Long duu gòn", japanese: "ちょっとやってみて", category: "依頼・お願い" },
  { id: "r3", thai: "รอแป๊บนึง", romanization: "Roo páep neung", japanese: "ちょっと待って", category: "依頼・お願い", nuance: "日常で超頻出。「ちょい待ち」のニュアンス。" },
  { id: "r4", thai: "พูดช้าๆ หน่อยได้ไหม", romanization: "Pûut châa châa nòy dâi mǎi", japanese: "ゆっくり話してもらえますか？", category: "依頼・お願い" },
  { id: "r5", thai: "เขียนให้หน่อยได้ไหม", romanization: "Kǐan hâi nòy dâi mǎi", japanese: "書いてもらえますか？", category: "依頼・お願い" },
  { id: "r6", thai: "ลดหน่อยได้ไหม", romanization: "Lót nòy dâi mǎi", japanese: "少し安くなりますか？", category: "依頼・お願い", nuance: "市場や交渉で使える定番フレーズ。" },

  // 返答・相槌
  { id: "a1", thai: "ใช่เลย", romanization: "Châi loei", japanese: "そうそう！まさに！", category: "返答・相槌", nuance: "強い同意。「その通り！」" },
  { id: "a2", thai: "ก็ได้", romanization: "Gôr dâi", japanese: "まあいいよ、どっちでも", category: "返答・相槌", nuance: "こだわりがない時の「いいよ」。日本語の「別に」に近い場合も。" },
  { id: "a3", thai: "ไม่เป็นไร", romanization: "Mâi bpen rai", japanese: "大丈夫、気にしないで", category: "返答・相槌", nuance: "タイの国民的フレーズ。謝られた時の「いいよいいよ」。" },
  { id: "a4", thai: "จริงๆ เหรอ", romanization: "Jing jing rǒo", japanese: "マジで？本当に？", category: "返答・相槌" },
  { id: "a5", thai: "เดี๋ยวก่อน", romanization: "Dǐao gòn", japanese: "ちょっと待って（考える時）", category: "返答・相槌" },
  { id: "a6", thai: "อันนี้แหละ", romanization: "An níi lâe", japanese: "これこれ！これだよ！", category: "返答・相槌", nuance: "「それそれ！」と同意する時に使う。" },

  // 食事・注文
  { id: "f1", thai: "อร่อยมาก", romanization: "A-ròy mâak", japanese: "めっちゃ美味しい！", category: "食事・注文" },
  { id: "f2", thai: "เผ็ดน้อยหน่อยนะ", romanization: "Pèt nóy nòy ná", japanese: "辛さ控えめにして", category: "食事・注文" },
  { id: "f3", thai: "ไม่เผ็ดเลยนะ", romanization: "Mâi pèt loei ná", japanese: "辛くしないでね", category: "食事・注文" },
  { id: "f4", thai: "เก็บเงินด้วยครับ", romanization: "Gèp ngoen dûay kráp", japanese: "お会計お願いします", category: "食事・注文" },
  { id: "f5", thai: "แยกจ่ายได้ไหม", romanization: "Yâek jàai dâi mǎi", japanese: "割り勘できますか？", category: "食事・注文" },
  { id: "f6", thai: "อีกอันนึงนะ", romanization: "Ìik an neung ná", japanese: "もう一個ください", category: "食事・注文" },

  // 移動・場所
  { id: "m1", thai: "ไปที่นี่ได้เลยไหม", romanization: "Bpai tîi nîi dâi loei mǎi", japanese: "ここに行けますか？", category: "移動・場所" },
  { id: "m2", thai: "อีกไกลไหม", romanization: "Ìik glai mǎi", japanese: "まだ遠いですか？", category: "移動・場所" },
  { id: "m3", thai: "จอดตรงนี้เลยครับ", romanization: "Jòt dtrong níi loei kráp", japanese: "ここで止めてください", category: "移動・場所", nuance: "タクシーで使う必須フレーズ。" },
  { id: "m4", thai: "เดินไปได้ไหม", romanization: "Doen bpai dâi mǎi", japanese: "歩いて行けますか？", category: "移動・場所" },

  // トラブル対応
  { id: "t1", thai: "ไม่ใช่อันนี้", romanization: "Mâi châi an níi", japanese: "これじゃないです", category: "トラブル対応" },
  { id: "t2", thai: "แพงไปหน่อย", romanization: "Paaeng bpai nòy", japanese: "ちょっと高すぎる", category: "トラブル対応" },
  { id: "t3", thai: "โดนโกงรึเปล่า", romanization: "Doon góng rúe bplào", japanese: "ぼられてない？", category: "トラブル対応", nuance: "友達との会話で「これ高くない？」的なニュアンス。" },
  { id: "t4", thai: "เรียกตำรวจนะ", romanization: "Rîak dtam-rùat ná", japanese: "警察を呼びますよ", category: "トラブル対応" },

  // 恋愛・仲良くなる
  { id: "l1", thai: "ไปเที่ยวด้วยกันไหม", romanization: "Bpai tîao dûay gan mǎi", japanese: "一緒に遊びに行かない？", category: "恋愛・仲良くなる" },
  { id: "l2", thai: "ชอบนิสัยเธอมาก", romanization: "Chôp ní-sǎi ter mâak", japanese: "あなたの性格が好き", category: "恋愛・仲良くなる" },
  { id: "l3", thai: "ขอเบอร์ได้ไหม", romanization: "Kǒr ber dâi mǎi", japanese: "番号聞いてもいい？", category: "恋愛・仲良くなる" },
  { id: "l4", thai: "ฉันชอบเธอนะ", romanization: "Chǎn chôp ter ná", japanese: "あなたのことが好き", category: "恋愛・仲良くなる" },
  { id: "l5", thai: "คิดถึงนะ", romanization: "Kít tǔeng ná", japanese: "会いたいな、寂しいよ", category: "恋愛・仲良くなる", nuance: "LINEでよく使われる。「恋しい」よりも軽い「会いたい」感覚。" },

  // 曜日
  { id: "w1", thai: "วันจันทร์", romanization: "Wan jan", japanese: "月曜日", category: "曜日" },
  { id: "w2", thai: "วันอังคาร", romanization: "Wan ang-kaan", japanese: "火曜日", category: "曜日" },
  { id: "w3", thai: "วันพุธ", romanization: "Wan pút", japanese: "水曜日", category: "曜日" },
  { id: "w4", thai: "วันพฤหัสบดี", romanization: "Wan pá-réu-hàt", japanese: "木曜日", category: "曜日" },
  { id: "w5", thai: "วันศุกร์", romanization: "Wan sùk", japanese: "金曜日", category: "曜日" },
  { id: "w6", thai: "วันเสาร์", romanization: "Wan sǎo", japanese: "土曜日", category: "曜日" },
  { id: "w7", thai: "วันอาทิตย์", romanization: "Wan aa-tít", japanese: "日曜日", category: "曜日" },
  { id: "w8", thai: "วันนี้", romanization: "Wan níi", japanese: "今日", category: "曜日" },
  { id: "w9", thai: "พรุ่งนี้", romanization: "Prûng níi", japanese: "明日", category: "曜日" },
  { id: "w10", thai: "เมื่อวาน", romanization: "Mêua waan", japanese: "昨日", category: "曜日" },
  { id: "w11", thai: "อาทิตย์หน้า", romanization: "Aa-tít nâa", japanese: "来週", category: "曜日" },
  { id: "w12", thai: "สุดสัปดาห์", romanization: "Sùt sàp-daa", japanese: "週末", category: "曜日" },

  // 時間・時刻
  { id: "t1", thai: "กี่โมงแล้ว", romanization: "Gìi moong láew", japanese: "今何時ですか？", category: "時間・時刻" },
  { id: "t2", thai: "ตอนเช้า", romanization: "Dton cháo", japanese: "朝", category: "時間・時刻" },
  { id: "t3", thai: "ตอนเที่ยง", romanization: "Dton tîang", japanese: "昼（正午）", category: "時間・時刻" },
  { id: "t4", thai: "ตอนบ่าย", romanization: "Dton bàai", japanese: "午後", category: "時間・時刻" },
  { id: "t5", thai: "ตอนเย็น", romanization: "Dton yen", japanese: "夕方", category: "時間・時刻" },
  { id: "t6", thai: "ตอนกลางคืน", romanization: "Dton glaang keun", japanese: "夜", category: "時間・時刻" },
  { id: "t7", thai: "เที่ยงคืน", romanization: "Tîang keun", japanese: "深夜0時", category: "時間・時刻" },
  { id: "t8", thai: "อีกสักครู่", romanization: "Ìik sàk krûu", japanese: "もう少しで、すぐ後で", category: "時間・時刻", nuance: "待ち合わせや返事を遅らせる時によく使う。" },
  { id: "t9", thai: "นาทีนึง", romanization: "Naa-tii neung", japanese: "1分待って", category: "時間・時刻" },
  { id: "t10", thai: "ช้าไป", romanization: "Cháa bpai", japanese: "遅すぎる", category: "時間・時刻" },
  { id: "t11", thai: "เร็วๆ นี้", romanization: "Rew rew níi", japanese: "近いうちに、もうすぐ", category: "時間・時刻" },
  { id: "t12", thai: "ครึ่งชั่วโมง", romanization: "Krêung chûa moong", japanese: "30分", category: "時間・時刻" },

  // 月・暦
  { id: "m1", thai: "มกราคม", romanization: "Mok-ga-raa-kom", japanese: "1月", category: "月・暦" },
  { id: "m2", thai: "กุมภาพันธ์", romanization: "Gum-paa-pan", japanese: "2月", category: "月・暦" },
  { id: "m3", thai: "มีนาคม", romanization: "Mii-naa-kom", japanese: "3月", category: "月・暦" },
  { id: "m4", thai: "เมษายน", romanization: "Mee-sǎa-yon", japanese: "4月", category: "月・暦" },
  { id: "m5", thai: "พฤษภาคม", romanization: "Préut-sà-paa-kom", japanese: "5月", category: "月・暦" },
  { id: "m6", thai: "มิถุนายน", romanization: "Mí-tù-naa-yon", japanese: "6月", category: "月・暦" },
  { id: "m7", thai: "กรกฎาคม", romanization: "Gà-rá-gà-daa-kom", japanese: "7月", category: "月・暦" },
  { id: "m8", thai: "สิงหาคม", romanization: "Sǐng-hǎa-kom", japanese: "8月", category: "月・暦" },
  { id: "m9", thai: "กันยายน", romanization: "Gan-yaa-yon", japanese: "9月", category: "月・暦" },
  { id: "m10", thai: "ตุลาคม", romanization: "Dtù-laa-kom", japanese: "10月", category: "月・暦" },
  { id: "m11", thai: "พฤศจิกายน", romanization: "Préut-sà-jì-gaa-yon", japanese: "11月", category: "月・暦" },
  { id: "m12", thai: "ธันวาคม", romanization: "Tan-waa-kom", japanese: "12月", category: "月・暦" },
  { id: "m13", thai: "เดือนนี้", romanization: "Deuan níi", japanese: "今月", category: "月・暦" },
  { id: "m14", thai: "เดือนหน้า", romanization: "Deuan nâa", japanese: "来月", category: "月・暦" },
  { id: "m15", thai: "ปีนี้", romanization: "Bpii níi", japanese: "今年", category: "月・暦" },
  { id: "m16", thai: "ปีหน้า", romanization: "Bpii nâa", japanese: "来年", category: "月・暦" },
];
