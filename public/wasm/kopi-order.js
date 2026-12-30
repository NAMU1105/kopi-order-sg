/* 자동 생성 파일입니다. 고치려면 wasm/src 를 고치고 npm run build:wasm 을 실행하세요 */
let wasm_bindgen;
(function() {
    const __exports = {};
    let script_src;
    if (typeof document !== 'undefined' && document.currentScript !== null) {
        script_src = new URL(document.currentScript.src, location.href).toString();
    }
    let wasm = undefined;

    const cachedTextDecoder = (typeof TextDecoder !== 'undefined' ? new TextDecoder('utf-8', { ignoreBOM: true, fatal: true }) : { decode: () => { throw Error('TextDecoder not available') } } );

    if (typeof TextDecoder !== 'undefined') { cachedTextDecoder.decode(); };

    let cachedUint8ArrayMemory0 = null;

    function getUint8ArrayMemory0() {
        if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
            cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
        }
        return cachedUint8ArrayMemory0;
    }

    function getStringFromWasm0(ptr, len) {
        ptr = ptr >>> 0;
        return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
    }

    const heap = new Array(128).fill(undefined);

    heap.push(undefined, null, true, false);

    let heap_next = heap.length;

    function addHeapObject(obj) {
        if (heap_next === heap.length) heap.push(heap.length + 1);
        const idx = heap_next;
        heap_next = heap[idx];

        heap[idx] = obj;
        return idx;
    }

    let WASM_VECTOR_LEN = 0;

    const cachedTextEncoder = (typeof TextEncoder !== 'undefined' ? new TextEncoder('utf-8') : { encode: () => { throw Error('TextEncoder not available') } } );

    const encodeString = (typeof cachedTextEncoder.encodeInto === 'function'
        ? function (arg, view) {
        return cachedTextEncoder.encodeInto(arg, view);
    }
        : function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    });

    function passStringToWasm0(arg, malloc, realloc) {

        if (realloc === undefined) {
            const buf = cachedTextEncoder.encode(arg);
            const ptr = malloc(buf.length, 1) >>> 0;
            getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
            WASM_VECTOR_LEN = buf.length;
            return ptr;
        }

        let len = arg.length;
        let ptr = malloc(len, 1) >>> 0;

        const mem = getUint8ArrayMemory0();

        let offset = 0;

        for (; offset < len; offset++) {
            const code = arg.charCodeAt(offset);
            if (code > 0x7F) break;
            mem[ptr + offset] = code;
        }

        if (offset !== len) {
            if (offset !== 0) {
                arg = arg.slice(offset);
            }
            ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
            const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
            const ret = encodeString(arg, view);

            offset += ret.written;
            ptr = realloc(ptr, len, offset, 1) >>> 0;
        }

        WASM_VECTOR_LEN = offset;
        return ptr;
    }

    let cachedDataViewMemory0 = null;

    function getDataViewMemory0() {
        if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
            cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
        }
        return cachedDataViewMemory0;
    }

    function getObject(idx) { return heap[idx]; }

    function dropObject(idx) {
        if (idx < 132) return;
        heap[idx] = heap_next;
        heap_next = idx;
    }

    function takeObject(idx) {
        const ret = getObject(idx);
        dropObject(idx);
        return ret;
    }

    function getArrayJsValueFromWasm0(ptr, len) {
        ptr = ptr >>> 0;
        const mem = getDataViewMemory0();
        const result = [];
        for (let i = ptr; i < ptr + 4 * len; i += 4) {
            result.push(takeObject(mem.getUint32(i, true)));
        }
        return result;
    }
    /**
     * 칩을 눌렀을 때 무엇이 달라졌는지
     * @enum {0 | 1 | 2}
     */
    __exports.Change = Object.freeze({
        /**
         * 이미 골라져 있던 것
         */
        None: 0, "0": "None",
        /**
         * 선택만 바뀜
         */
        Selection: 1, "1": "Selection",
        /**
         * 밀로를 오가서 보여줄 선택지 줄 자체가 바뀜
         */
        Groups: 2, "2": "Groups",
    });

    const OrderFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_order_free(ptr >>> 0, 1));

    class Order {

        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            OrderFinalization.unregister(this);
            return ptr;
        }

        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_order_free(ptr, 0);
        }
        /**
         * 우유 띠의 두께
         * @returns {number}
         */
        milkLevel() {
            const ret = wasm.order_milkLevel(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * @returns {number}
         */
        priceCents() {
            const ret = wasm.order_priceCents(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * 연유는 그 자체로 달아서, 연유가 들어가면 각설탕을 따로 보여주지 않습니다
         * @returns {number}
         */
        sugarCubes() {
            const ret = wasm.order_sugarCubes(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * 뜨거운 코피 한 잔, 자리에서
         */
        constructor() {
            const ret = wasm.order_new();
            this.__wbg_ptr = ret >>> 0;
            OrderFinalization.register(this, this.__wbg_ptr, this);
            return this;
        }
        /**
         * 잔 아래 한 줄. 여러 개가 해당되면 위에 있는 것이 이깁니다
         * @param {string} lang
         * @returns {string}
         */
        tip(lang) {
            let deferred2_0;
            let deferred2_1;
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                const ptr0 = passStringToWasm0(lang, wasm.__wbindgen_export_0, wasm.__wbindgen_export_1);
                const len0 = WASM_VECTOR_LEN;
                wasm.order_tip(retptr, this.__wbg_ptr, ptr0, len0);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                deferred2_0 = r0;
                deferred2_1 = r1;
                return getStringFromWasm0(r0, r1);
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
                wasm.__wbindgen_export_2(deferred2_0, deferred2_1, 1);
            }
        }
        /**
         * 단어별 영어식 발음 표기. TTS 에도 이걸 읽힙니다
         * @returns {string[]}
         */
        tts() {
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                wasm.order_tts(retptr, this.__wbg_ptr);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                var v1 = getArrayJsValueFromWasm0(r0, r1).slice();
                wasm.__wbindgen_export_2(r0, r1 * 4, 4);
                return v1;
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
            }
        }
        /**
         * 단어별 한글 발음
         * @returns {string[]}
         */
        says() {
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                wasm.order_says(retptr, this.__wbg_ptr);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                var v1 = getArrayJsValueFromWasm0(r0, r1).slice();
                wasm.__wbindgen_export_2(r0, r1 * 4, 4);
                return v1;
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
            }
        }
        /**
         * 모르는 이름이 들어오면 아무것도 바꾸지 않습니다
         * @param {string} group
         * @param {string} id
         * @returns {Change}
         */
        choose(group, id) {
            const ptr0 = passStringToWasm0(group, wasm.__wbindgen_export_0, wasm.__wbindgen_export_1);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(id, wasm.__wbindgen_export_0, wasm.__wbindgen_export_1);
            const len1 = WASM_VECTOR_LEN;
            const ret = wasm.order_choose(this.__wbg_ptr, ptr0, len0, ptr1, len1);
            return ret;
        }
        /**
         * 지금 보여줄 선택지 줄. 밀로에는 우유·단맛·농도가 없습니다
         * @returns {string[]}
         */
        groups() {
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                wasm.order_groups(retptr, this.__wbg_ptr);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                var v1 = getArrayJsValueFromWasm0(r0, r1).slice();
                wasm.__wbindgen_export_2(r0, r1 * 4, 4);
                return v1;
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
            }
        }
        /**
         * @returns {boolean}
         */
        isHot() {
            const ret = wasm.order_isHot(this.__wbg_ptr);
            return ret !== 0;
        }
        /**
         * "Kopi C Siu Dai Peng"
         * @returns {string}
         */
        phrase() {
            let deferred1_0;
            let deferred1_1;
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                wasm.order_phrase(retptr, this.__wbg_ptr);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                deferred1_0 = r0;
                deferred1_1 = r1;
                return getStringFromWasm0(r0, r1);
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
                wasm.__wbindgen_export_2(deferred1_0, deferred1_1, 1);
            }
        }
        /**
         * 포장이면 얼음이 있든 없든 봉지입니다
         * @returns {string}
         */
        vessel() {
            let deferred1_0;
            let deferred1_1;
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                wasm.order_vessel(retptr, this.__wbg_ptr);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                deferred1_0 = r0;
                deferred1_1 = r1;
                return getStringFromWasm0(r0, r1);
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
                wasm.__wbindgen_export_2(deferred1_0, deferred1_1, 1);
            }
        }
        /**
         * @param {string} lang
         * @returns {string}
         */
        meaning(lang) {
            let deferred2_0;
            let deferred2_1;
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                const ptr0 = passStringToWasm0(lang, wasm.__wbindgen_export_0, wasm.__wbindgen_export_1);
                const len0 = WASM_VECTOR_LEN;
                wasm.order_meaning(retptr, this.__wbg_ptr, ptr0, len0);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                deferred2_0 = r0;
                deferred2_1 = r1;
                return getStringFromWasm0(r0, r1);
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
                wasm.__wbindgen_export_2(deferred2_0, deferred2_1, 1);
            }
        }
        /**
         * 한 줄에 놓일 칩들의 id
         * @param {string} group
         * @returns {string[]}
         */
        options(group) {
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                const ptr0 = passStringToWasm0(group, wasm.__wbindgen_export_0, wasm.__wbindgen_export_1);
                const len0 = WASM_VECTOR_LEN;
                wasm.order_options(retptr, this.__wbg_ptr, ptr0, len0);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                var v2 = getArrayJsValueFromWasm0(r0, r1).slice();
                wasm.__wbindgen_export_2(r0, r1 * 4, 4);
                return v2;
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
            }
        }
        /**
         * 잔 안에 든 것을 숫자 하나로 접은 값. 이게 달라졌을 때만 새로 붓습니다.
         * 온도와 포장은 부을 게 없는 선택이라 들어가지 않습니다
         * @returns {number}
         */
        contents() {
            const ret = wasm.order_contents(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * @param {string} group
         * @returns {string}
         */
        selected(group) {
            let deferred2_0;
            let deferred2_1;
            try {
                const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
                const ptr0 = passStringToWasm0(group, wasm.__wbindgen_export_0, wasm.__wbindgen_export_1);
                const len0 = WASM_VECTOR_LEN;
                wasm.order_selected(retptr, this.__wbg_ptr, ptr0, len0);
                var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
                var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
                deferred2_0 = r0;
                deferred2_1 = r1;
                return getStringFromWasm0(r0, r1);
            } finally {
                wasm.__wbindgen_add_to_stack_pointer(16);
                wasm.__wbindgen_export_2(deferred2_0, deferred2_1, 1);
            }
        }
        /**
         * @returns {number}
         */
        iceCubes() {
            const ret = wasm.order_iceCubes(this.__wbg_ptr);
            return ret >>> 0;
        }
    }
    __exports.Order = Order;

    async function __wbg_load(module, imports) {
        if (typeof Response === 'function' && module instanceof Response) {
            if (typeof WebAssembly.instantiateStreaming === 'function') {
                try {
                    return await WebAssembly.instantiateStreaming(module, imports);

                } catch (e) {
                    if (module.headers.get('Content-Type') != 'application/wasm') {
                        console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                    } else {
                        throw e;
                    }
                }
            }

            const bytes = await module.arrayBuffer();
            return await WebAssembly.instantiate(bytes, imports);

        } else {
            const instance = await WebAssembly.instantiate(module, imports);

            if (instance instanceof WebAssembly.Instance) {
                return { instance, module };

            } else {
                return instance;
            }
        }
    }

    function __wbg_get_imports() {
        const imports = {};
        imports.wbg = {};
        imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
            const ret = getStringFromWasm0(arg0, arg1);
            return addHeapObject(ret);
        };
        imports.wbg.__wbindgen_throw = function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        };

        return imports;
    }

    function __wbg_init_memory(imports, memory) {

    }

    function __wbg_finalize_init(instance, module) {
        wasm = instance.exports;
        __wbg_init.__wbindgen_wasm_module = module;
        cachedDataViewMemory0 = null;
        cachedUint8ArrayMemory0 = null;



        return wasm;
    }

    function initSync(module) {
        if (wasm !== undefined) return wasm;


        if (typeof module !== 'undefined') {
            if (Object.getPrototypeOf(module) === Object.prototype) {
                ({module} = module)
            } else {
                console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
            }
        }

        const imports = __wbg_get_imports();

        __wbg_init_memory(imports);

        if (!(module instanceof WebAssembly.Module)) {
            module = new WebAssembly.Module(module);
        }

        const instance = new WebAssembly.Instance(module, imports);

        return __wbg_finalize_init(instance, module);
    }

    async function __wbg_init(module_or_path) {
        if (wasm !== undefined) return wasm;


        if (typeof module_or_path !== 'undefined') {
            if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
                ({module_or_path} = module_or_path)
            } else {
                console.warn('using deprecated parameters for the initialization function; pass a single object instead')
            }
        }

        if (typeof module_or_path === 'undefined' && typeof script_src !== 'undefined') {
            module_or_path = script_src.replace(/\.js$/, '_bg.wasm');
        }
        const imports = __wbg_get_imports();

        if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
            module_or_path = fetch(module_or_path);
        }

        __wbg_init_memory(imports);

        const { instance, module } = await __wbg_load(await module_or_path, imports);

        return __wbg_finalize_init(instance, module);
    }

    wasm_bindgen = Object.assign(__wbg_init, { initSync }, __exports);

})();

wasm_bindgen.ready = wasm_bindgen({
  module_or_path: Uint8Array.from(atob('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QRRqIAIgAWtBAEEEQQwQLSADKAIYIQQCQCADKAIUQQFHDQAgBCADKAIcEIQBAAsgA0EANgIQIAMgAygCHDYCDCADIAQ2AgggA0EIaiABIAIQHSAAIAMoAhA2AgggACADKQIINwIAIANBIGokAAt8AQJ/IwBBIGsiAyQAIANBFGogAiABa0EAQQRBDBAtIAMoAhghBAJAIAMoAhRBAUcNACAEIAMoAhwQhAEACyADQQA2AhAgAyADKAIcNgIMIAMgBDYCCCADQQhqIAEgAhAgIAAgAygCEDYCCCAAIAMpAgg3AgAgA0EgaiQAC3wBAn8jAEEgayIDJAAgA0EUaiACIAFrQQBBBEEMEC0gAygCGCEEAkAgAygCFEEBRw0AIAQgAygCHBCEAQALIANBADYCECADIAMoAhw2AgwgAyAENgIIIANBCGogASACEB8gACADKAIQNgIIIAAgAykCCDcCACADQSBqJAALdgECfyMAQTBrIgIkACACQRhqIAEQUSACQSRqQeyHwABBvIfAACACKAIYLQADQQJGIgEbIgMgA0EgQTAgARtqEDggAkEYahBzIAJBEGogAkEkahBJIAJBCGogAigCECACKAIUEHEgACACKQMINwIAIAJBMGokAAuEAQEDfyMAQRBrIgEkAAJAIAAoAgAiAigCBCIDQQFxRQ0AIAIoAgAhAiABIANBAXY2AgQgASACNgIAIAFB0JzAACAAKAIEIAAoAggiAC0ACCAALQAJECMACyABQX82AgAgASAANgIMIAFB7JzAACAAKAIEIAAoAggiAC0ACCAALQAJECMAC2wBBH8jAEEQayIBJAAgACgCDCICIAAoAgQiA2tBDG4hBAJAIAIgA0YNAANAIANBAUEBEDkgA0EMaiEDIARBf2oiBA0ACwsgASAAKAIANgIMIAEgACgCCDYCCCABQQhqQQRBDBA5IAFBEGokAAtlAQF/IwBBwAFrIgIkACACQRxqIAEQUSACQTRqIAIoAhwQAyACQShqIAJBNGoQJSACQRxqEHMgAkEQaiACQShqEEkgAkEIaiACKAIQIAIoAhQQcSAAIAIpAwg3AgAgAkHAAWokAAtlAQF/IwBBwAFrIgIkACACQRxqIAEQUSACQTRqIAIoAhwQAyACQShqIAJBNGoQJCACQRxqEHMgAkEQaiACQShqEEkgAkEIaiACKAIQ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QAJAAkACQCABQf8BcSIBDgQDAAECAwtBkobAACECQQkhAQwCC0GbhsAAIQJBCSEBDAELQaSGwAAhAkEbIQELIAAgATYCBCAAIAI2AgALUgECf0EAIQFBAEEAKAL0o0AiAkEBajYC9KNAAkAgAkEASA0AQQEhAUEALQCApEANAEEAIAA6AICkQEEAQQAoAvyjQEEBajYC/KNAQQIhAQsgAQs/AQF/IwBBEGsiBSQAIAVBCGogACABIAIgAyAEECgCQCAFKAIIIgRBf0YNACAEIAUoAgwQhAEACyAFQRBqJAALPQEBfyMAQaABayIBJAAgAUEIaiAAEFEgAUEUaiABKAIIEAMgAUEUahAWIQAgAUEIahBzIAFBoAFqJAAgAAs/AQF/IwBBIGsiAyQAIAMgAjYCHCADIAE2AhggAyACNgIUIANBCGogA0EUahBKIAAgAykDCDcDACADQSBqJAALSgECfyABKAIEIQIgASgCACEDEKIBAkBBCEEEEJUBIgENAEEEQQgQnAEACyABIAI2AgQgASADNgIAIABB5J7AADYCBCAAIAE2AgALOQEBfyMAQSBrIgEkACABQRRqIAAQUSABQQhqIAEoAhQQSyABKAIIIQAgAUEUahBzIAFBIGokACAACzsBAX8jAEEgayIDJAAgAyABNgIQIAMgADYCDCADQQE7ARwgAyACNgIYIAMgA0EMajYCFCADQRRqEHoACzkBAX8jAEEQayIDJAAgAyABNgIEIAMgADYCACADQRqtQiCGIAOthDcDCEGAgMAAIANBCGogAhBsAAs1AQF/IwBBEGsiASQAIAFBBGogABBRIAEoAgQtAAEhACABQQRqEHMgAUEQaiQAQQRBACAAGws2AAJAIAFpQQFHDQAgAEGAgICAeCABa0sNAAJAIABFDQAQogEgACABEJUBIgFFDQELIAEPCwALMwEBfyMAQRBrIgEkACABQQRqIAAQUSABKAIELQABIQAgAUEEahBzIAFBEGokACAAQQFzCzcBAX8jAEEQayIDJAAgA0EIaiABIAIQVCADKAIMIQIgACADKAIINgIAIAAgAjYCBCADQRBqJAALPQACQCAAKAIAQX9GDQAgASAAKAIEIAAoAggQigEPCyABKAIAIAEoAgQgACgCDCgCACIAKAIAIAAoAgQQCgs4AQF/IAAoAgQiASABKAIAQX9qNgIAIAAoAggiASABKAIAQX9qIgE2AgACQCABDQAgAEEIahB5Cws+AQF/EKIBAkBBFEEEEJUBIgENAEEEQRQQnAEACyABQoGAgIAQNwIAIAEgACkCADcCCCABIAAoAgg2AhAgAQsvAQF/IwBBEGsiASQAIAFBBGogABBRIAEoAgQQUCEAIAFBBGoQcyABQRBqJAAgAAsvAQF/IwBBEGsiASQAIAFBBGogABBRIAEoAgQQTCEAIAFBBGoQcyABQRBqJAAgAAsvAAJAIANpQQFHDQAgAUGAgICAeCADa0sNACAAIAEgAyACEIsBIgNFDQAgAw8LAAstAQJ/IwBBEGsiACQAIABBADYAByAAQgA3AwAgABB0IQEgAEEQaiQAIAFBCGoLLwEBfwJAIAAoAgAiAEF/Rg0AIAAgACgCBEF/aiIBNgIEIAENACAAQRRBBBCPAQsLLQIBfwF+IwBBEGsiASQAIAApAgAhAiABIAA2AgwgASACNwIEIAFBBGoQngEACyQBAX8jAEEQayICJAAgAiABNgIMIAIgADYCCCACQQhqEJ0BAAsjACAAIAFB/wFxIgEtANCZQDYCBCAAIAFBAnQoAtSZQDYCAAsjACAAIAFB/wFxIgEtAOSZQDYCBCAAIAFBAnQoAuiZQDYCAAsjACAAIAFB/wFxIgEtAPiZQDYCBCAAIAFBAnQoAvyZQDYCAAsjACAAIAFB/wFxIgEtAIyaQDYCBCAAIAFBAnQoApCaQDYCAAsfAQF/AkAgACgCACIBQQFIDQAgACgCBCABQQEQjwELCx4AIAAoAgAgACgCBEEAKALwo0AiAEEKIAAbEQQAAAsdAQF/AkAgACgCACIBRQ0AIAAoAgQgAUEBEI8BCwsXAAJAIAFBCUkNACABIAAQEg8LIAAQAgsWAAJAIABFDQAgACABEJwBAAsQkgEACxwAIABBADYCECAAQgA3AgggAEKAgICAwAA3AgALEQAgACABQQF0QQFyIAIQbAALEwACQCABRQ0AIAAgASACEI8BCwsaACAAQQApAqCdQDcCCCAAQQApApidQDcCAAsaACAAQQApApCdQDcCCCAAQQApAoidQDcCAAsWACAAKAIAIAEgAiAAKAIEKAIMEQcACw0AIAAgASACIAMQBQ8LEwAgAEHknsAANgIEIAAgATYCAAsRACABIAAoAgAgACgCBBCKAQsQACABIAAoAgAgACgCBBAJCwsAIAAgASACEFMPCwsAIAAgARChARoACw8AIABBuJzAACABIAIQCgsRAEG8n8AAQSNB0J/AABBsAAsOAEHgn8AAQTMgABBsAAsLACAAIwBqJAAjAAsKACAAIAEQgwEPCwkAIAAgARBZDwsJACAAIAEQAQALDQBBzJvAAEEbEJcBAAsOAEHnm8AAQc8AEJcBAAsJACABIAAQewALDAAgACABKQIANwMACwoAIAEgABCaAQALCAAgABCBAQALBwAgABBDAAsLAEEAQQE6APijQAsJACAAQQA2AgALBgAQowEACwMADwsDAAALC/QjAgBBgIDAAAv5H8AAL3J1c3RjLzRmZTgzZDgzN2Q0ZmI2M2YwYzQ5ZTliZjVjNzRlYTA3Y2I4Y2VkMjUvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAC9ydXN0Yy80ZmU4M2Q4MzdkNGZiNjNmMGM0OWU5YmY1Yzc0ZWEwN2NiOGNlZDI1L2xpYnJhcnkvYWxsb2Mvc3JjL3N0ci5ycwAvcnVzdGMvNGZlODNkODM3ZDRmYjYzZjBjNDllOWJmNWM3NGVhMDdjYjhjZWQyNS9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvY2FyZ28vcmVnaXN0cnkvMjVjZGQ1N2ZhZTlmMDQ2Mi9kbG1hbGxvYy0wLjIuMTQvc3JjL2RsbWFsbG9jLnJzAC9Vc2Vycy9hMS8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL29uY2VfY2VsbC0xLjIxLjQvc3JjL2xpYi5ycwAAAGAAEABIAAAAzwAAABIAAABhdHRlbXB0IHRvIGpvaW4gaW50byBjb2xsZWN0aW9uIHdpdGggbGVuID4gdXNpemU6Ok1BWAAAAGAAEABIAAAAsQAAAAoAAAAAAQABAgNjb2ZmZWVibGFjayB0ZWFjaG9jb2xhdGUgbWFsdCBkcmlua2NvZmZlZSBtaXhlZCB3aXRoIHRlYWxlc3Mgc3dlZXRleHRyYSBzd2VldG5vIHN1Z2Fyc3Ryb25nd2Vha3VuZGlsdXRlZCBhbmQgdmVyeSBzdHJvbmd3aXRoIHN3ZWV0ZW5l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'), c => c.charCodeAt(0))
});
