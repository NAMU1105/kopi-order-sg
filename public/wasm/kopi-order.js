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
  module_or_path: Uint8Array.from(atob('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IAIoAgwhAwJAIARFDQAgBEUNACADIAUgBPwKAAALIAAgBDYCCCAAIAM2AgQgACABNgIACyACQRBqJAAPCyABIAIoAgwQkAEAC84DAQR/IwBBEGsiAiQAAkACQAJAAkACQAJAIAEoAlQiA0ECRg0AAkAgA0EBRw0AAkAgASgCWEUNACABKAJkDQMLIAFCADcCVAsCQCABKAJ8RQ0AIAEoAoABIgMgASgCiAEiBEYNAANAAkAgA0EMaigCAEUNACADKAIADQULIANBJGoiAyAERw0ACyABIAM2AoABCyABQdQAaiIDEGogA0ECNgIACwJAAkAgASgCAEEBRw0AIAEoAgQiBCABKAIIIgVGDQAgASAEQSRsaiEDA0ACQCADQRhqKAIARQ0AIANBDGooAgANAwsgA0EkaiEDIAUgBEEBaiIERw0ACyABIAU2AgQLIABBfzYCAAwECyABIARBAWo2AgQgA0EgaigCACEEIANBHGooAgAhBQwCCyABQQA2AlggASgCbCEEIAEoAmghBQwBCyABIANBJGo2AoABIANBFGooAgAhBCADQRBqKAIAIQULIAJBBGogBEEAQQFBARAsIAIoAgghASACKAIEQQFGDQEgAigCDCEDAkAgBEUNACAERQ0AIAMgBSAE/AoAAAsgACAENgIIIAAgAzYCBCAAIAE2AgALIAJBEGokAA8LIAEgAigCDBCQAQALhQMBBX9BACECAkAgAUFQQQAoAsyhQGtBd3FBfWoiA0FAIANBQEkbIABBECAAQRBLGyIAa08NACAAQRAgAUELakF4cSABQQtJGyIDakEMahACIgFFDQAgAUF4aiECAkACQCAAQX9qIgQgAXENACACIQAMAQsgAUF8aiIFKAIAIgZBeHEgBCABakEAIABrcUF4aiIBQQAgACABIAJrQRBLG2oiACACayIBayEEAkAgBkEDcUUNACAAIAQgACgCBEEBcXJBAnI2AgQgACAEaiIEIAQoAgRBAXI2AgQgBSABIAUoAgBBAXFyQQJyNgIAIAIgAWoiBCAEKAIEQQFyNgIEIAIgARANDAELIAIoAgAhAiAAIAQ2AgQgACACIAFqNgIACwJAIAAoAgQiAUEDcUUNACABQXhxIgIgA0EQak0NACAAIAMgAUEBcXJBAnI2AgQgACADaiIBIAIgA2siA0EDcjYCBCAAIAJqIgIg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IGsiAyQAIANBFGogAiABa0EAQQRBDBAsIAMoAhghBAJAIAMoAhRBAUcNACAEIAMoAhwQkAEACyADQQA2AhAgAyADKAIcNgIMIAMgBDYCCCADQQhqIAEgAhBRIAAgAygCEDYCCCAAIAMpAgg3AgAgA0EgaiQAC3wBAn8jAEEgayIDJAAgA0EUaiACIAFrQQBBBEEMECwgAygCGCEEAkAgAygCFEEBRw0AIAQgAygCHBCQAQALIANBADYCECADIAMoAhw2AgwgAyAENgIIIANBCGogASACEE0gACADKAIQNgIIIAAgAykCCDcCACADQSBqJAALfAECfyMAQSBrIgMkACADQRRqIAIgAWtBAEEEQQwQLCADKAIYIQQCQCADKAIUQQFHDQAgBCADKAIcEJABAAsgA0EANgIQIAMgAygCHDYCDCADIAQ2AgggA0EIaiABIAIQTiAAIAMoAhA2AgggACADKQIINwIAIANBIGokAAt8AQJ/IwBBIGsiAyQAIANBFGogAiABa0EAQQRBDBAsIAMoAhghBAJAIAMoAhRBAUcNACAEIAMoAhwQkAEACyADQQA2AhAgAyADKAIcNgIMIAMgBDYCCCADQQhqIAEgAhBTIAAgAygCEDYCCCAAIAMpAgg3AgAgA0EgaiQAC3wBAn8jAEEgayIDJAAgA0EUaiACIAFrQQBBBEEMECwgAygCGCEEAkAgAygCFEEBRw0AIAQgAygCHBCQAQALIANBADYCECADIAMoAhw2AgwgAyAENgIIIANBCGogASACEFIgACADKAIQNgIIIAAgAykCCDcCACADQSBqJAALdgECfyMAQTBrIgIkACACQRhqIAEQYCACQSRqQcyHwABBnIfAACACKAIYLQAEQQJGIgEbIgMgA0EgQTAgARtqEDkgAkEYahB/IAJBEGogAkEkahBbIAJBCGogAigCECACKAIUEH0gACACKQMINwIAIAJBMGokAAuEAQEDfyMAQRBrIgEkAAJAIAAoAgAiAigCBCIDQQFxRQ0AIAIoAgAhAiABIANBAXY2AgQgASACNgIAIAFBwJrAACAAKAIEIAAoAggiAC0ACCAALQAJEBsACyABQX82AgAgASAANgIMIAFB3JrAACAAKAIEIAAoAggiAC0ACCAALQAJEBsAC3IBBH8jAEEQayIDJAAgAEEIaiEEAkAgAiABa0EDdiIFIAAoAgAgACgCCCIGa00NACAAIAYgBUEEQQwQdCAAKAIIIQYLIAAoAgQhACADIAY2AgggAyAENgIEIAMgADYCDCABIAIgA0EEahAaIANBEGokAAt9AQR/AkAgACgCACICIAAoAgQiA0cNAEH/AQ8LIAEoAgAhBCABKAIEIQUCQAJAA0ACQCAFIAItAAAiAS0AlJhARw0AIAFBAnQoAoSYQCAEIAUQZ0UNAgsgAkEBaiICIANHDQALQf8BIQEMAQsgAkEBaiEDCyAAIAM2AgAgAQt9AQR/AkAgACgCACICIAAoAgQiA0cNAEH/AQ8LIAEoAgAhBCABKAIEIQUCQAJAA0ACQCAFIAItAAAiAS0AzJdARw0AIAFBAnQoAtCXQCAEIAUQZ0UNAgsgAkEBaiICIANHDQALQf8BIQEMAQsgAkEBaiEDCyAAIAM2AgAgAQt9AQR/AkAgACgCACICIAAoAgQiA0cNAEH/AQ8LIAEoAgAhBCABKAIEIQUCQAJAA0ACQCAFIAItAAAiAS0A3JdARw0AIAFBAnQoAuCXQCAEIAUQZ0UNAgsgAkEBaiICIANHDQALQf8BIQEMAQsgAkEBaiEDCyAAIAM2AgAgAQt9AQR/AkAgACgCACICIAAoAgQiA0cNAEH/AQ8LIAEoAgAhBCABKAIEIQUCQAJAA0ACQCAFIAItAAAiAS0A8JdARw0AIAFBAnQoAvSXQCAEIAUQZ0UNAgsgAkEBaiICIANHDQALQf8BIQEMAQsgAkEBaiEDCyAAIAM2AgAgAQtvAQR/IwBBEGsiAyQAIABBCGohBAJAIAIgAWsiBSAAKAIAIAAoAggiBmtNDQAgACAGIAVBBEEMEHQgACgCCCEGCyAAKAIEIQAgAyAGNgIIIAMgBDYCBCADIAA2AgwgASACIANBBGoQHCADQRBqJAALbwEEfyMAQRBrIgMkACAAQQhqIQQCQCACIAFrIgUgACgCACAAKAIIIgZrTQ0AIAAgBiAFQQRBDBB0IAAoAgghBgsgACgCBCEAIAMgBjYCCCADIAQ2AgQgAyAANgIMIAEgAiADQQRqEB8gA0EQaiQAC28BBH8jAEEQayIDJAAgAEEIaiEEAkAgAiABayIFIAAoAgAgACgCCCIGa00NACAAIAYgBUEEQQwQdCAAKAIIIQYLIAAoAgQhACADIAY2AgggAyAENgIEIAMgADYCDCABIAIgA0EEahAdIANBEGokAAtvAQR/IwBBEGsiAyQAIABBCGohBAJAIAIgAWsiBSAAKAIAIAAoAggiBmtNDQAgACAGIAVBBEEMEHQgACgCCCEGCyAAKAIEIQAgAyAGNgIIIAMgBDYCBCADIAA2AgwgASACIANBBGoQICADQRBqJAALbwEEfyMAQRBrIgMkACAAQQhqIQQCQCACIAFrIgUgACgCACAAKAIIIgZrTQ0AIAAgBiAFQQRBDBB0IAAoAgghBgsgACgCBCEAIAMgBjYCCCADIAQ2AgQgAyAANgIMIAEgAiADQQRqEB4gA0EQaiQAC28BBH8jAEEQayIDJAAgAEEIaiEEAkAgAiABayIFIAAoAgAgACgCCCIGa00NACAAIAYgBUEEQQwQdCAAKAIIIQYLIAAoAgQhACADIAY2AgggAyAENgIEIAMgADYCDCABIAIgA0EEahAhIANBEGokAAtvAQR/IwBBEGsiAyQAIABBCGohBAJAIAIgAWsiBSAAKAIAIAAoAggiBmtNDQAgACAGIAVBBEEMEHQgACgCCCEGCyAAKAIEIQAgAyAGNgIIIAMgBDYCBCADIAA2AgwgASACIANBBGoQIiADQRBqJAALbAEEfyMAQRBrIgEkACAAKAIMIgIgACgCBCIDa0EMbiEEAkAgAiADRg0AA0AgA0EBQQEQOiADQQxqIQMgBEF/aiIEDQALCyABIAAoAgA2AgwgASAAKAIINgIIIAFBCGpBBEEMEDogAUEQaiQAC2UBAX8jAEHAAWsiAiQAIAJBHGogARBgIAJBNGogAigCHBADIAJBKGogAkE0ahAkIAJBHGoQfyACQRBqIAJBKGoQWyACQQhqIAIoAhAgAigCFBB9IAAgAikDCDcCACACQcABaiQAC2UBAX8jAEHAAWsiAiQAIAJBHGogARBgIAJBNGogAigCHBADIAJBKGogAkE0ahAjIAJBHGoQfyACQRBqIAJBKGoQWyACQQhqIAIoAhAgAigCFBB9IAAgAikDCDcCACACQcABaiQAC2kBAn8CQAJAAkAgAiABayIDIAAoAgAgACgCCCIEa00NACAAIAQgA0EBQQEQdCAAKAIIIQQMAQsgAiABRg0BCwJAIANFDQAgACgCBCAEaiABIAP8CgAACyAAKAIIIQQLIAAgBCADajYCCAtsAQF/IwBBEGsiAyQAIAMgAjYCBCADIAE2AgAgA0Hug8AANgIMIANB7IPAADYCCEEAIQICQCADQQhqIAMQPEH/AXEiAUECRg0AIAEgAC0AAEH/AXFGDQAgACABOgAAQQEhAgsgA0EQaiQAIAILbAEBfyMAQRBrIgMkACADIAI2AgQgAyABNgIAIANB7oPAADYCDCADQeyDwAA2AghBACECAkAgA0EIaiADED1B/wFxIgFBAkYNACABIAAtAABB/wFxRg0AIAAgAToAAEEBIQILIANBEGokACACC2gBAn8jAEEQayICJAACQAJAIAEoAgAgASgCCCIDTQ0AIAJBCGogASADQQRBBBAZIAIoAggiA0F/Rw0BIAEoAgghAwsgACADNgIEIAAgASgCBDYCACACQRBqJAAPCyADIAIoAgwQkAEAC2gBAn8jAEEQayICJAACQAJAIAEoAgAgASgCCCIDTQ0AIAJBCGogASADQQRBDBAZIAIoAggiA0F/Rw0BIAEoAgghAwsgACADNgIEIAAgASgCBDYCACACQRBqJAAPCyADIAIoAgwQkAEAC2gBAn8jAEEQayICJAACQAJAIAEoAgAgASgCCCIDTQ0AIAJBCGogASADQQFBARAZIAIoAggiA0F/Rw0BIAEoAgghAwsgACADNgIEIAAgASgCBDYCACACQRBqJAAPCyADIAIoAgwQkAEAC3sBAX8CQAJAIAEtAARBAkcNAEE8IQFBNyECDAELIAEtAAUhAgJAAkACQCABLQADDgMAAQIACyACLQDEl0AhASACLQDEl0AhAgwCCyACLQDIl0AhAkE6IQEMAQsgAi0AyJdAIQJBACEBCyAAIAE2AgAgACACQf8BcTYCBAteAQJ/IwBBEGsiASQAQQAhAgJAIAAtAARBAkYNACAALQADQf8BcUUNACABQQhqIAAQXSABKAIMIgBFDQBBASECIABBKEkNAEECQQMgAEHEAEkbIQILIAFBEGokACACC2cBAn8jAEEgayIBIAAtAAA2AhwgASAALQAGNgIYIAEgAC0ABTYCFCABIAAtAAM2AhAgASAALQAENgIMQQAhAEEAIQIDQCABQQxqIABqKAIAIAJBAnRyIQIgAEEEaiIAQRRHDQALIAILYgECfwJAAkACQCABRQ0AIAFBeGoiAiACKAIAQQFqIgM2AgAgA0UNASABKAIAIgNBf0YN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Yy9zcmMvc3RyLnJzAC9ydXN0Yy8yMGRkZDAxNzE2YTg3YzBmY2YwNmFlNDc1MmQ4NWE0YWJjMTViY2RmL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9jYXJnby9yZWdpc3RyeS8yNWNkZDU3ZmFlOWYwNDYyL2RsbWFsbG9jLTAuMi4xNC9zcmMvZGxtYWxsb2MucnMAL3Jvb3QvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9vbmNlX2NlbGwtMS4yMS40L3NyYy9saWIucnMAAABgABAASAAAAMoAAAAWAAAAYXR0ZW1wdCB0byBqb2luIGludG8gY29sbGVjdGlvbiB3aXRoIGxlbiA+IHVzaXplOjpNQVgAAABgABAASAAAALAAAAAKAAAAAAEAAQIDAAECY29mZmVlYmxhY2sgdGVhY2hvY29sYXRlIG1hbHQgZHJpbmtjb2ZmZWUgbWl4ZWQgd2l0aCB0ZWFsZXNzIHN3ZWV0ZXh0cmEgc3dlZXRubyBzdWdhcnN0cm9uZ3dlYWt1bmRpbHV0ZWQgYW5kIHZlcnkgc3Ryb25nd2l0aCBzd2VldGVuZWQgY29uZGVuc2VkIG1pbGt3aXRoIGV2YXBvcmF0ZWQgbWlsa25vIG1pbGvsu6TtlLztmY3ssKjstIjsvZQg66el7JWEIOydjOujjOy7pO2UvOyZgCDtmY3ssKjrpbwg7ISe7J2AIOqyg+uNnCDri6zqsozrjZQg64us6rKM7ISk7YOVIOyXhuydtOynhO2VmOqyjOyXsO2VmOqyjOusvCDsl4bsnbQg7JWE7KO8IOynhO2VmOqyjOuLrOuLrO2VnCDsl7DsnKDrpbwg64Sj6rOg66y06rCA64u5IOyXsOycoOulvCDrhKPqs6DsmrDsnKAg7JeG7J20bWlkID4gbGVuYmFzZW1pbGtkaW5vc3VnYXJzdHJlbmd0aGljZWRhYmFvewMQAAQAAAB/AxAABAAAAIcDEAAFAAAAjAMQAAgAAACUAxAAAwAAAJcDEAAFAAAAewMQAAQAAACDAxAABAAAAJQDEAADAAAAlwMQAAUAAAAgbXVnZ2xhc3NiYWcsIHdpdGggYSBtb3VuZCBvZiBNaWxvIHBvd2RlciBvbiB0b3BvdmVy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'), c => c.charCodeAt(0))
});
