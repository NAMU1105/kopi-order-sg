//! 코피 주문 로직. 무엇을 골랐는지 기억하고, 그걸로 주문 문장·값·잔 상태를 계산합니다.
//!
//! 화면에 그리는 일은 하나도 하지 않습니다. WASM 은 DOM 을 직접 만질 수 없어서
//! 애니메이션을 여기로 옮겨도 결국 JS 를 거쳐야 하고, 그만큼 느려지기만 합니다.
//! 그래서 "지금 잔이 어떤 상태인가"까지만 답하고, "어떻게 보여줄까"는 JS 에 맡깁니다.

mod menu;

use menu::{Base, Choice, Dabao, Dino, Ice, Info, Milk, Strength, Sugar, Text, EN, KO};
use wasm_bindgen::prelude::*;

/// 칩을 눌렀을 때 무엇이 달라졌는지
#[wasm_bindgen]
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Change {
    /// 이미 골라져 있던 것
    None,
    /// 선택만 바뀜
    Selection,
    /// 밀로를 오가서 보여줄 선택지 줄 자체가 바뀜
    Groups,
}

#[wasm_bindgen]
pub struct Order {
    base: Base,
    milk: Milk,
    dino: Dino,
    sugar: Sugar,
    strength: Strength,
    ice: Ice,
    dabao: Dabao,
}

#[wasm_bindgen]
impl Order {
    /// 뜨거운 코피 한 잔, 자리에서
    #[wasm_bindgen(constructor)]
    #[allow(clippy::new_without_default)]
    pub fn new() -> Order {
        Order {
            base: Base::Kopi,
            milk: Milk::Condensed,
            dino: Dino::No,
            sugar: Sugar::Normal,
            strength: Strength::Normal,
            ice: Ice::Hot,
            dabao: Dabao::Here,
        }
    }

    /* ---------- 고르기 ---------- */

    /// 지금 보여줄 선택지 줄. 밀로에는 우유·단맛·농도가 없습니다
    pub fn groups(&self) -> Vec<String> {
        let g: &[&str] = if self.is_milo() {
            &["base", "dino", "ice", "dabao"]
        } else {
            &["base", "milk", "sugar", "strength", "ice", "dabao"]
        };
        g.iter().map(|s| s.to_string()).collect()
    }

    /// 한 줄에 놓일 칩들의 id
    pub fn options(&self, group: &str) -> Vec<String> {
        fn ids<C: Choice>() -> Vec<String> {
            C::ALL.iter().map(|c| c.info().id.to_string()).collect()
        }
        match group {
            "base" => ids::<Base>(),
            "milk" => ids::<Milk>(),
            "dino" => ids::<Dino>(),
            "sugar" => ids::<Sugar>(),
            "strength" => ids::<Strength>(),
            "ice" => ids::<Ice>(),
            "dabao" => ids::<Dabao>(),
            _ => Vec::new(),
        }
    }

    pub fn selected(&self, group: &str) -> String {
        match group {
            "base" => self.base.info().id,
            "milk" => self.milk.info().id,
            "dino" => self.dino.info().id,
            "sugar" => self.sugar.info().id,
            "strength" => self.strength.info().id,
            "ice" => self.ice.info().id,
            "dabao" => self.dabao.info().id,
            _ => "",
        }
        .to_string()
    }

    /// 모르는 이름이 들어오면 아무것도 바꾸지 않습니다
    pub fn choose(&mut self, group: &str, id: &str) -> Change {
        fn set<C: Choice>(slot: &mut C, id: &str) -> Change {
            match C::from_id(id) {
                Some(next) if next != *slot => {
                    *slot = next;
                    Change::Selection
                }
                _ => Change::None,
            }
        }
        let was_milo = self.is_milo();
        let change = match group {
            "base" => set(&mut self.base, id),
            "milk" => set(&mut self.milk, id),
            "dino" => set(&mut self.dino, id),
            "sugar" => set(&mut self.sugar, id),
            "strength" => set(&mut self.strength, id),
            "ice" => set(&mut self.ice, id),
            "dabao" => set(&mut self.dabao, id),
            _ => Change::None,
        };
        if self.is_milo() != was_milo { Change::Groups } else { change }
    }

    /* ---------- 주문 문장과 값 ---------- */

    /// "Kopi C Siu Dai Peng"
    pub fn phrase(&self) -> String {
        self.spoken().map(|i| i.word).collect::<Vec<_>>().join(" ")
    }

    /// 단어별 한글 발음
    pub fn says(&self) -> Vec<String> {
        self.spoken().map(|i| i.say.to_string()).collect()
    }

    /// 단어별 영어식 발음 표기. TTS 에도 이걸 읽힙니다
    pub fn tts(&self) -> Vec<String> {
        self.spoken().map(|i| i.tts.to_string()).collect()
    }

    #[wasm_bindgen(js_name = priceCents)]
    pub fn price_cents(&self) -> u32 {
        self.picks().map(|i| i.cents).sum()
    }

    pub fn meaning(&self, lang: &str) -> String {
        let t = text(lang);
        let mut out = vec![(t.base)(self.base)];
        if self.is_milo() {
            if self.dino == Dino::Yes {
                out.push(t.dino);
            }
        } else {
            out.push((t.milk)(self.milk));
            out.push((t.sugar)(self.sugar));
            out.push((t.strength)(self.strength));
        }
        if self.ice == Ice::Peng {
            out.push(t.ice);
        }
        out.push(match self.dabao {
            Dabao::Here => t.here,
            Dabao::Dabao => t.dabao,
        });
        out.retain(|s| !s.is_empty());
        out.join(", ") + "."
    }

    /// 잔 아래 한 줄. 여러 개가 해당되면 위에 있는 것이 이깁니다
    pub fn tip(&self, lang: &str) -> String {
        let t = text(lang);
        let milo = self.is_milo();
        let soy = self.is_soy();
        let tip = if !milo && self.milk == Milk::Condensed && self.sugar == Sugar::None {
            t.tip_kosong
        }            
        else if soy {
            t.tip_soy
        } else if !milo && self.strength == Strength::DiLo {
            t.tip_dilo
        } 
        else if milo && self.dino == Dino::Yes {
            t.tip_dino
        } else if self.ice == Ice::Peng && self.dabao == Dabao::Dabao {
            t.tip_bag
        } else if self.base == Base::Yuan {
            t.tip_yuan
        } else if !milo && self.milk == Milk::Evap {
            t.tip_evap
        } else {
            ""
        };
        tip.to_string()
    }

    /* ---------- 잔 상태 ---------- */

    /// 포장이면 얼음이 있든 없든 봉지입니다
    pub fn vessel(&self) -> String {
        match (self.dabao, self.ice) {
            (Dabao::Dabao, _) => "bag",
            (Dabao::Here, Ice::Peng) => "glass",
            (Dabao::Here, Ice::Hot) => "mug",
        }
        .to_string()
    }

    /// 우유 띠의 두께
    #[wasm_bindgen(js_name = milkLevel)]
    pub fn milk_level(&self) -> u32 {
        self.mix().0
    }

    /// 연유는 그 자체로 달아서, 연유가 들어가면 각설탕을 따로 보여주지 않습니다
    #[wasm_bindgen(js_name = sugarCubes)]
    pub fn sugar_cubes(&self) -> u32 {
        if self.is_milo() || self.milk == Milk::Condensed {
            return 0;
        }
        match self.mix().1 {
            0 => 0,
            1..=39 => 1,
            40..=67 => 2,
            _ => 3,
        }
    }

    #[wasm_bindgen(js_name = iceCubes)]
    pub fn ice_cubes(&self) -> u32 {
        if self.ice == Ice::Peng { 4 } else { 0 }
    }

    #[wasm_bindgen(js_name = isHot)]
    pub fn is_hot(&self) -> bool {
        self.ice == Ice::Hot
    }

    /// 잔 안에 든 것을 숫자 하나로 접은 값. 이게 달라졌을 때만 새로 붓습니다.
    /// 온도와 포장은 부을 게 없는 선택이라 들어가지 않습니다
    pub fn contents(&self) -> u32 {
        [self.base as u32, self.milk as u32, self.sugar as u32, self.strength as u32, self.dino as u32]
            .iter()
            .fold(0, |acc, n| acc << 2 | n)
    }
}

/* JS 에 내보내지 않는 것들 */
impl Order {
    fn is_milo(&self) -> bool {
        self.base == Base::Milo
    }

    fn is_soy(&self) -> bool {
       !self.is_milo() && self.milk == Milk::Soy
    }

    /// 주문에 들어가는 선택들을, 말하는 순서대로
    fn picks(&self) -> impl Iterator<Item = Info> {
        let middle = if self.is_milo() {
            vec![self.dino.info()]
        } else {
            vec![self.milk.info(), self.sugar.info(), self.strength.info()]
        };
        std::iter::once(self.base.info())
            .chain(middle)
            .chain([self.ice.info(), self.dabao.info()])
    }

    /// 그중 실제로 입 밖에 내는 것. 기본값은 말하지 않습니다
    fn spoken(&self) -> impl Iterator<Item = Info> {
        self.picks().filter(|i| !i.word.is_empty())
    }

    /// (우유, 단맛) 비율
    fn mix(&self) -> (u32, u32) {
        if self.is_milo() {
            return (60, 55);
        }
        match (self.milk, self.sugar) {
            (Milk::Condensed, Sugar::Normal) => (55, 55),
            (Milk::Condensed, Sugar::Less) => (32, 32),
            (Milk::Condensed, Sugar::More) => (80, 80),
            (Milk::Condensed, Sugar::None) => (0, 0),
            (Milk::Evap, Sugar::Normal) => (58, 50),
            (Milk::Evap, Sugar::Less) => (58, 28),
            (Milk::Evap, Sugar::More) => (58, 78),
            (Milk::Evap, Sugar::None) => (58, 0),
            (Milk::None, Sugar::Normal) => (0, 50),
            (Milk::None, Sugar::Less) => (0, 28),
            (Milk::None, Sugar::More) => (0, 78),
            (Milk::None, Sugar::None) => (0, 0),
            (Milk::Soy, Sugar::Normal) => (58, 50),
            (Milk::Soy, Sugar::Less) => (58, 28),
            (Milk::Soy, Sugar::More) => (58, 78),
            (Milk::Soy, Sugar::None) => (58, 0),
        }
    }
}

fn text(lang: &str) -> &'static Text {
    if lang == "ko" { &KO } else { &EN }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn order(picks: &[(&str, &str)]) -> Order {
        let mut o = Order::new();
        for (g, id) in picks {
            assert_ne!(o.choose(g, id), Change::None, "{g}={id}");
        }
        o
    }

    #[test]
    fn starts_as_plain_hot_kopi() {
        let o = Order::new();
        assert_eq!(o.phrase(), "Kopi");
        assert_eq!(o.price_cents(), 140);
        assert_eq!(o.vessel(), "mug");
        assert_eq!(o.meaning("ko"), "커피, 달달한 연유를 넣고, 자리에서 마시게.");
    }

    #[test]
    fn words_come_out_in_ordering_order() {
        // 누른 순서와 상관없이 말하는 순서는 정해져 있습니다
        let o = order(&[("dabao", "dabao"), ("ice", "peng"), ("sugar", "less"), ("milk", "evap")]);
        assert_eq!(o.phrase(), "Kopi C Siu Dai Peng Dabao");
        assert_eq!(o.says(), ["코피", "씨", "시우 다이", "펭", "다바오"]);
        assert_eq!(o.price_cents(), 200);
        assert_eq!(o.vessel(), "bag");
    }

    #[test]
    fn milo_hides_milk_and_remembers_it() {
        let mut o = order(&[("milk", "evap"), ("sugar", "less")]);
        assert_eq!(o.choose("base", "milo"), Change::Groups);
        assert_eq!(o.phrase(), "Milo");
        assert_eq!(o.sugar_cubes(), 0);
        assert_eq!(o.groups(), ["base", "dino", "ice", "dabao"]);
        assert_eq!(o.choose("base", "kopi"), Change::Groups);
        assert_eq!(o.phrase(), "Kopi C Siu Dai");
    }

    #[test]
    fn milo_never_shows_tips_for_hidden_choices() {
        // 농도는 밀로에서 숨겨질 뿐 기억은 남아 있어서, 팁이 새어 나온 적이 있습니다
        let mut o = order(&[("strength", "dilo"), ("base", "milo")]);
        assert_eq!(o.tip("ko"), "");
        o.choose("dino", "yes");
        assert_eq!(o.tip("ko"), KO.tip_dino);
        o.choose("base", "kopi");
        assert_eq!(o.tip("ko"), KO.tip_dilo);
    }

    #[test]
    fn only_contents_trigger_a_pour() {
        let mut o = Order::new();
        let before = o.contents();
        o.choose("ice", "peng");
        o.choose("dabao", "dabao");
        assert_eq!(o.contents(), before);
        o.choose("strength", "gao");
        assert_ne!(o.contents(), before);
    }

    #[test]
    fn unknown_names_change_nothing() {
        let mut o = Order::new();
        assert_eq!(o.choose("milk", "oat"), Change::None);
        assert_eq!(o.choose("size", "large"), Change::None);
        assert_eq!(o.choose("milk", "condensed"), Change::None);
        assert_eq!(o.phrase(), "Kopi");
    }
}
