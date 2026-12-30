#!/bin/sh
# Rust 코드를 고친 뒤에만 실행하면 됩니다. 결과물은 public/wasm/ 에 이미 들어 있어요.
# 필요한 것: rustup (https://rustup.rs) 과 node
set -e
cd "$(dirname "$0")"
VER=0.2.100   # Cargo.toml 의 wasm-bindgen 과 같은 버전이어야 합니다

rustup target add wasm32-unknown-unknown
if [ "$(wasm-bindgen --version 2>/dev/null)" != "wasm-bindgen $VER" ]; then
  cargo install wasm-bindgen-cli --version "$VER" --locked
fi

cargo build --release --locked --target wasm32-unknown-unknown
wasm-bindgen target/wasm32-unknown-unknown/release/kopi_order.wasm \
  --target no-modules --no-typescript --out-dir target/pkg
node bundle.js target/pkg ../public/wasm/kopi-order.js
