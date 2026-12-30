//! 메뉴판. 고를 수 있는 것들과, 그걸 말로 옮긴 문장이 여기 있습니다.
//!
//! 선택지를 문자열이 아니라 enum 으로 둔 이유: 새 선택지를 추가하고 어딘가에서
//! 처리를 빠뜨리면 `match` 가 컴파일을 막아 줍니다. JS 에서는 `undefined` 가
//! 화면에 찍혀야 알 수 있던 실수입니다.

/// 선택지 하나가 주문 문장과 값에 보태는 것
pub struct Info {
    pub id: &'static str,
    /// 주문할 때 말하는 단어. 기본값은 말하지 않으니 비어 있습니다
    pub word: &'static str,
    pub say: &'static str,
    pub tts: &'static str,
    /// 센트 단위. 1.40 같은 소수를 더하면 오차가 쌓여서 정수로 셉니다
    pub cents: u32,
}

const fn info(
    id: &'static str,
    word: &'static str,
    say: &'static str,
    tts: &'static str,
    cents: u32,
) -> Info {
    Info { id, word, say, tts, cents }
}

pub trait Choice: Copy + PartialEq + 'static {
    /// 화면에 보이는 순서대로
    const ALL: &'static [Self];
    fn info(self) -> Info;

    fn from_id(id: &str) -> Option<Self> {
        Self::ALL.iter().copied().find(|c| c.info().id == id)
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Base { Kopi, Teh, Milo, Yuan }

impl Choice for Base {
    const ALL: &'static [Self] = &[Base::Kopi, Base::Teh, Base::Milo, Base::Yuan];
    fn info(self) -> Info {
        match self {
            Base::Kopi => info("kopi", "Kopi", "코피", "koh pee", 140),
            Base::Teh => info("teh", "Teh", "테", "tay", 140),
            Base::Milo => info("milo", "Milo", "밀로", "my loh", 200),
            Base::Yuan => info("yuan", "Yuan Yang", "유엔양", "yuen yang", 180),
        }
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Milk { Condensed, Evap, None, Soy }

impl Choice for Milk {
    const ALL: &'static [Self] = &[Milk::Condensed, Milk::Evap, Milk::None, Milk::Soy];
    fn info(self) -> Info {
        match self {
            Milk::Condensed => info("condensed", "", "", "", 0),
            Milk::Evap => info("evap", "C", "씨", "see", 0),
            Milk::None => info("none", "O", "오", "oh", 0),
            Milk::Soy => info("soy", "Soy", "소이", "soy", 0),
        }
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Dino { No, Yes }

impl Choice for Dino {
    const ALL: &'static [Self] = &[Dino::No, Dino::Yes];
    fn info(self) -> Info {
        match self {
            Dino::No => info("no", "", "", "", 0),
            Dino::Yes => info("yes", "Dinosaur", "다이노소어", "dye no sore", 120),
        }
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Sugar { Normal, Less, More, None }

impl Choice for Sugar {
    const ALL: &'static [Self] = &[Sugar::Normal, Sugar::Less, Sugar::More, Sugar::None];
    fn info(self) -> Info {
        match self {
            Sugar::Normal => info("normal", "", "", "", 0),
            Sugar::Less => info("less", "Siu Dai", "시우 다이", "syoo dye", 0),
            Sugar::More => info("more", "Gah Dai", "가 다이", "gah dye", 0),
            Sugar::None => info("none", "Kosong", "코송", "koh song", 0),
        }
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Strength { Normal, Gao, Po, DiLo }

impl Choice for Strength {
    const ALL: &'static [Self] = &[Strength::Normal, Strength::Gao, Strength::Po, Strength::DiLo];
    fn info(self) -> Info {
        match self {
            Strength::Normal => info("normal", "", "", "", 0),
            Strength::Gao => info("gao", "Gao", "가우", "gow", 30),
            Strength::Po => info("po", "Po", "포", "poh", 0),
            Strength::DiLo => info("dilo", "Di Lo", "디 로", "dee loh", 50),
        }
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Ice { Hot, Peng }

impl Choice for Ice {
    const ALL: &'static [Self] = &[Ice::Hot, Ice::Peng];
    fn info(self) -> Info {
        match self {
            Ice::Hot => info("hot", "", "", "", 0),
            Ice::Peng => info("peng", "Peng", "펭", "peng", 40),
        }
    }
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Dabao { Here, Dabao }

impl Choice for Dabao {
    const ALL: &'static [Self] = &[Dabao::Here, Dabao::Dabao];
    fn info(self) -> Info {
        match self {
            Dabao::Here => info("here", "", "", "", 0),
            Dabao::Dabao => info("dabao", "Dabao", "다바오", "dah bao", 20),
        }
    }
}

/* ================= 문장 ================= */

/// 주문 뜻풀이에 쓰는 조각들. 빈 문자열은 말할 게 없다는 뜻입니다
pub struct Text {
    pub base: fn(Base) -> &'static str,
    pub milk: fn(Milk) -> &'static str,
    pub sugar: fn(Sugar) -> &'static str,
    pub strength: fn(Strength) -> &'static str,
    pub dino: &'static str,
    pub ice: &'static str,
    pub here: &'static str,
    pub dabao: &'static str,
    pub tip_kosong: &'static str,
    pub tip_dilo: &'static str,
    pub tip_dino: &'static str,
    pub tip_bag: &'static str,
    pub tip_yuan: &'static str,
    pub tip_evap: &'static str,
    pub tip_soy: &'static str,
}

pub static KO: Text = Text {
    base: |b| match b {
        Base::Kopi => "커피",
        Base::Teh => "홍차",
        Base::Milo => "초코 맥아 음료",
        Base::Yuan => "커피와 홍차를 섞은 것",
    },
    milk: |m| match m {
        Milk::Condensed => "달달한 연유를 넣고",
        Milk::Evap => "무가당 연유를 넣고",
        Milk::None => "우유 없이",
        Milk::Soy => "두유를 넣고",
    },
    sugar: |s| match s {
        Sugar::Normal => "",
        Sugar::Less => "덜 달게",
        Sugar::More => "더 달게",
        Sugar::None => "설탕 없이",
    },
    strength: |s| match s {
        Strength::Normal => "",
        Strength::Gao => "진하게",
        Strength::Po => "연하게",
        Strength::DiLo => "물 없이 아주 진하게",
    },
    dino: "밀로 가루를 위에 잔뜩 올려서",
    ice: "얼음 넣어서",
    here: "자리에서 마시게",
    dabao: "봉지에 포장해서",
    tip_kosong: "연유가 이미 달아서, Kosong이라고 하면 보통 우유까지 뺀 걸로 알아들어요. 덜 달게만 원하면 Siu Dai가 안전합니다.",
    tip_dilo: "Di Lo는 물을 거의 안 탄 원액이에요. 오후에 마시면 밤에 깨어 있게 됩니다.",
    tip_dino: "다이노소어는 밀로 위에 가루를 산처럼 부어줍니다. 숟가락을 달라고 하세요.",
    tip_bag: "봉지째 얼음까지 담아 빨대를 꽂아줘요. 손잡이가 없으니 끈을 손가락에 걸고 다니면 됩니다.",
    tip_yuan: "커피와 홍차를 섞은 음료예요. 호커센터마다 비율이 달라서 가게 성격이 드러납니다.",
    tip_evap: "무가당 연유라 우유는 그대로 두고 설탕을 따로 넣습니다.",
    tip_soy: "두유는 야쿤 같은 일부 체인에서만 돼요. 일반 호커센터에는 보통 두유 옵션이 없습니다.",
};

pub static EN: Text = Text {
    base: |b| match b {
        Base::Kopi => "coffee",
        Base::Teh => "black tea",
        Base::Milo => "chocolate malt drink",
        Base::Yuan => "coffee mixed with tea",
    },
    milk: |m| match m {
        Milk::Condensed => "with sweetened condensed milk",
        Milk::Evap => "with evaporated milk",
        Milk::None => "no milk",
        Milk::Soy => "with soy milk",
    },
    sugar: |s| match s {
        Sugar::Normal => "",
        Sugar::Less => "less sweet",
        Sugar::More => "extra sweet",
        Sugar::None => "no sugar",
    },
    strength: |s| match s {
        Strength::Normal => "",
        Strength::Gao => "strong",
        Strength::Po => "weak",
        Strength::DiLo => "undiluted and very strong",
    },
    dino: "with a mound of Milo powder on top",
    ice: "over ice",
    here: "to drink here",
    dabao: "bagged to go",
    tip_kosong: "Condensed milk is already sweet, so Kosong is usually heard as no milk either. If you only want it less sweet, Siu Dai is the safer word.",
    tip_dilo: "Di Lo is barely diluted. Order it in the afternoon and you will meet the ceiling at night.",
    tip_dino: "A Dinosaur gets a mountain of undissolved Milo powder on top. Ask for a spoon.",
    tip_bag: "It comes in a bag with the ice, tied with string and a straw poked in. Hook the string on a finger and walk.",
    tip_yuan: "Coffee and tea in one cup. Every stall mixes it differently, which tells you a lot about the stall.",
    tip_evap: "Evaporated milk is unsweetened, so sugar goes in separately.",
    tip_soy: "Soy is only at some chains such as Ya Kun. Regular hawker stalls usually don't have it.",
};
