/* ============================================================
 * stella_theme.js —— STELLA / JPRoots 知识图谱 共用的配色模块
 * 单一色板来源：COLOR_SCHEMES（按主题名）+ 图谱章群/层级色。
 * 页面只负责引用，视觉样式仍由各自 CSS 决定。
 * ============================================================ */
(function (global) {
  'use strict';

  const COLOR_SCHEMES = {
      "_text_经典之选": {},
      "泡沫之夏": {
        background: "#caf0f8ff",
        node_size1: "#48cae4ff",
        node_size2: "#00b4d8ff",
        node_size3: "#0096c7ff",
        node_size4: "#0077b6ff",
        node_size5: "#023e8aff",
        node_word: "#90e0efff",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#48cae4ff", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "贝海初曦": {
        background: "#94d2bdff",
        node_size1: "#e9d8a6ff",
        node_size2: "#ee9b00ff",
        node_size3: "#ca6702ff",
        node_size4: "#bb3e03ff",
        node_size5: "#ae2012ff",
        node_word: "#0a9396ff",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#e9d8a6ff", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "浮生缱绻": {
        background: "#f0efebff",
        node_size1: "#fad2e1ff",
        node_size2: "#e2ece9ff",
        node_size3: "#bee1e6ff",
        node_size4: "#fde2e4ff",
        node_size5: "#dfe7fdff",
        node_word: "#cddafdff",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#fad2e1ff", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "牧原晓梦": {
        background: "#eefcbc",
        node_size1: "#99d98cff",
        node_size2: "#52b69aff",
        node_size3: "#34a0a4ff",
        node_size4: "#1a759fff",
        node_size5: "#1e6091ff",
        node_word: "#b5e48cff",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#99d98cff", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "玉卵流光": {
        background: "#fff8ab",
        node_size1: "#ffc300ff",
        node_size2: "#ffb700ff",
        node_size3: "#ffa200ff",
        node_size4: "#ff8800ff",
        node_size5: "#ff7b00ff",
        node_word: "#ffaa00ff",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#ffc300ff", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "莓霜浅印": {
        background: "#fff0f3ff",
        node_size1: "#ffb3c1ff",
        node_size2: "#ff8fa3ff",
        node_size3: "#ff4d6dff",
        node_size4: "#c9184aff",
        node_size5: "#800f2fff",
        node_word: "#ff758fff",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#ffb3c1ff", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "_text_七国巡礼": {},
      "断罪皇女": {
        background: "#e2cff4",
        node_word: "#52e24b",
        node_size1: "#9c6ee1",
        preview_color: "#9c6ee1", // 预览色：主色
        node_size2: "#563981",
        node_size3: "#8c6461",
        node_size4: "#684843",
        node_size5: "#472c20",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "兔兔伯爵": {
        background: "#e7ceb0",
        node_size1: "#df8952",
        node_size2: "#91694a",
        node_size3: "#6c412e",
        node_size4: "#4a2519",
        node_size5: "#b03d21",
        node_word: "#ad9288",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#df8952", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "闪耀偶像": {
        background: "#d7e2e2",
        node_size1: "#82cbea",
        preview_color: "#82cbea", // 预览色：主色
        node_size2: "#87766f",
        node_size3: "#775138",
        node_size4: "#515364",
        node_size5: "#322d38",
        node_word: "#b2a5a1",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "星天水镜": {
        background: "#85ccf0",
        node_word: "#3e2e44",
        node_size1: "#504383",
        preview_color: "#504383", // 预览色：主色
        node_size2: "#503147",
        node_size3: "#a8aeb3",
        node_size4: "#948484",
        node_size5: "#a63b44",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "霆霓快雨": {
        background: "#dad5e7",
        node_word: "#bebbd7",
        node_size1: "#918ad0",
        preview_color: "#8373af", // 预览色：主色
        node_size2: "#8373af",
        node_size3: "#6a4b44",
        node_size4: "#44366b",
        node_size5: "#28262a",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "雪霁梅香": {
        background: "#823e2c",
        node_word: "#b07e5b",
        node_size1: "#41271c",
        preview_color: "#41271c", // 预览色：主色
        node_size2: "#ce4c2d",
        node_size3: "#ef9e57",
        node_size4: "#fac86c",
        node_size5: "#fef372",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "琉焰华舞": {
        background: "#f9e0a6",
        node_word: "#e7c498",
        node_size1: "#cb6c49",
        preview_color: "#cb6c49", // 预览色：主色
        node_size2: "#e1a67c",
        node_size3: "#cb6c49",
        node_size4: "#6e585c",
        node_size5: "#412c25",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "一心净土": {
        background: "#3c2e5c",
        node_word: "#3f368d",
        node_size1: "#5b50bd",
        preview_color: "#5b50bd", // 预览色：主色
        node_size2: "#896fd0",
        node_size3: "#b198e0",
        node_size4: "#a4879b",
        node_size5: "#715772",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "真珠之智": {
        background: "#5cd0f1",
        node_word: "#ddbfc5",
        node_size1: "#7d8cd9",
        preview_color: "#7d8cd9", // 预览色：主色
        node_size2: "#28a3e8",
        node_size3: "#aa8f9b",
        node_size4: "#5a75bb",
        node_size5: "#2e3a67",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "白草净华": {
        background: "#d9efda",
        node_word: "#cadbbb",
        node_size1: "#a6c27f",
        preview_color: "#a6c27f", // 预览色：主色
        node_size2: "#7aab8d",
        node_size3: "#6f9865",
        node_size4: "#42785c",
        node_size5: "#224e3f",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "机逐封秘": {
        background: "#e2e7e2",
        node_word: "#abe6e2",
        node_size1: "#7ae2da",
        preview_color: "#7ae2da", // 预览色：主色
        node_size2: "#8bb1b5",
        node_size3: "#aa9984",
        node_size4: "#865f3f",
        node_size5: "#6d7978",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "不休独舞": {
        background: "#8fcff5",
        node_word: "#b7abdc",
        node_size1: "#4f8de3",
        preview_color: "#4f8de3", // 预览色：主色
        node_size2: "#7ca5e7",
        node_size3: "#c8e6f8",
        node_size4: "#3160c1",
        node_size5: "#2d4695",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "鸣雷裁锦": {
        background: "#efce7a",
        node_word: "#975724",
        node_size1: "#db9d3e",
        preview_color: "#db9d3e", // 预览色：主色
        node_size2: "#c67720",
        node_size3: "#975724",
        node_size4: "#6b4a33",
        node_size5: "#4a3127",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "秉烛狝影": {
        background: "#322b5e",
        node_word: "#42379d",
        node_size1: "#6157d6",
        preview_color: "#6157d6", // 预览色：主色
        node_size2: "#6c5d79",
        node_size3: "#8982e7",
        node_size4: "#c3c2f8",
        node_size5: "#ede9fd",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "龙女妙变": {
        background: "#8ec1f1",
        node_word: "#c1d5f3",
        node_size1: "#f1a6ba",
        preview_color: "#f1a6ba", // 预览色：主色
        node_size2: "#f4cde5",
        node_size3: "#debad1",
        node_size4: "#6ca6e2",
        node_size5: "#558ae3",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "白星黑曜": {
        background: "#c2dbff",
        node_word: "#2c337b",
        node_size1: "#828bd3",
        preview_color: "#828bd3", // 预览色：主色
        node_size2: "#576fc3",
        node_size3: "#344abf",
        node_size4: "#c19ac8",
        node_size5: "#725c83",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "翦玉编春": {
        background: "#d4f2ef",
        node_word: "#85a1b3",
        node_size1: "#3da4ab",
        preview_color: "#3da4ab", // 预览色：主色
        node_size2: "#40e7e2",
        node_size3: "#29778b",
        node_size4: "#385763",
        node_size5: "#242f38",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "虚渊暗星": {
        background: "#131741",
        node_word: "#747fab",
        node_size1: "#424fcc",
        preview_color: "#424fcc", // 预览色：主色
        node_size2: "#1f2680",
        node_size3: "#6d82e6",
        node_size4: "#a2b2e8",
        node_size5: "#e1e7f6",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "妙械咣铛": {
        background: "#e7dfeb",
        node_size1: "#74c8fa",
        node_size2: "#e3e9a6",
        node_size3: "#c3ae73",
        node_size4: "#a57fa1",
        node_size5: "#676254",
        node_word: "#eab6eb",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#74c8fa", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "永月祀歌": {
        background: "#e2edf0",
        node_word: "#b0dbdf",
        node_size1: "#7dd8cb",
        preview_color: "#7dd8cb", // 预览色：主色
        node_size2: "#44ada7",
        node_size3: "#69869c",
        node_size4: "#496a83",
        node_size5: "#334a60",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "空月归乡": {
        background: "#e0f0fc",
        node_word: "#b8d6f9",
        node_size1: "#8bb2ef",
        preview_color: "#8bb2ef", // 预览色：主色
        node_size2: "#5d84e5",
        node_size3: "#3c4fa3",
        node_size4: "#7c61b5",
        node_size5: "#20295f",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "不灭之火": {
        background: "#1d0d28",
        node_word: "#32224e",
        node_size1: "#4e1c33",
        preview_color: "#4e1c33", // 预览色：主色
        node_size2: "#4e1c33",
        node_size3: "#c5445c",
        node_size4: "#ac7391",
        node_size5: "#e9c8ca",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "稚梦归心": {
        background: "#dceceb",
        node_word: "#9fa2bc",
        node_size1: "#53e9ee",
        preview_color: "#53e9ee", // 预览色：主色
        node_size2: "#44b1c2",
        node_size3: "#1e8697",
        node_size4: "#686391",
        node_size5: "#353f52",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "喧寂于心": {
        background: "#f6ece3",
        node_word: "#c6c4db",
        node_size1: "#e8bba0",
        preview_color: "#e8bba0", // 预览色：主色
        node_size2: "#df9c77",
        node_size3: "#7b729a",
        node_size4: "#f5853c",
        node_size5: "#36305d",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "_text_胜利女神": {},
     "爱丽丝": {
        background: "#eee1e9",
        node_size1: "#f8abcc",
        node_size2: "#db7699",
        node_size3: "#b55375",
        node_size4: "#907f8b",
        node_size5: "#5b404c",
        node_word: "#c2aebd",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#f8abcc", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      },
      "丽塔": {
        background: "#fff0a9",
        node_size1: "#dbb363",
        node_size2: "#ab9d9c",
        node_size3: "#ae804f",
        node_size4: "#736461",
        node_size5: "#453838",
        node_word: "#e0cdbe",
        highlight_root: "#ffe641",
        highlight_word: "#ffe641",
        text_primary: "#ffffff",
        text_secondary: "#b3e5fc",
        text_light: "#ffffff",
        text_outline: "rgba(255, 255, 255, 0.8)",
        glow_highlight: "rgba(255, 255, 255, 1)",
        preview_color: "#dbb363", // 预览色：主色
        hover_bg: "rgba(0, 0, 0, 0.17)" // 浅色背景用深色悬停
      }
    };

  /* 默认主题 */
  var DEFAULT_SCHEME = '泡沫之夏';

  /* 方案字段 → CSS 变量 */
  var VAR_MAP = {
    background: '--bg-primary',
    node_size1: '--node-size1',
    node_size2: '--node-size2',
    node_size3: '--node-size3',
    node_size4: '--node-size4',
    node_size5: '--node-size5',
    node_word: '--node-word',
    highlight_root: '--highlight-root',
    highlight_word: '--highlight-word',
    text_primary: '--text-primary',
    text_secondary: '--text-secondary',
    text_light: '--text-light',
    text_outline: '--text-outline',
    glow_color: '--glow-color',
    glow_top100: '--glow-top100',
    glow_highlight: '--glow-highlight',
    hover_bg: '--ui-hover-bg',
    glass_bg: '--glass-bg',
    glass_fg: '--glass-fg'
  };

  /* 应用主题：只写 CSS 变量，不碰任何布局/样式 */
  function apply(name, root) {
    var scheme = COLOR_SCHEMES[name] || COLOR_SCHEMES[DEFAULT_SCHEME];
    var el = root || document.documentElement;
    if (!scheme) return null;
    Object.keys(VAR_MAP).forEach(function (k) {
      if (scheme[k] != null) el.style.setProperty(VAR_MAP[k], scheme[k]);
    });
    el.dataset.scheme = name;
    return scheme;
  }

  /* 图谱：章群配色 */
  var GROUP_COLORS = {
    road: '#63b3f0',
    accent: '#f0937f',
    kunyomi: '#4ecfa0',
    onyomi: '#9a8cf0',
    special: '#f0c45c',
    other: '#9db2c0',
    _root: '#5fc8bf'
  };
  var GROUP_FALLBACK = ['#63b3f0', '#f0937f', '#4ecfa0', '#9a8cf0', '#f0c45c', '#5fc8bf', '#e8a06a'];

  /* 图谱：层级配色（球体由深到浅，层级越深越浅） */
  var LEVEL_COLORS = {
    1: '#2f7fc4',
    2: '#4a9fda',
    3: '#7fbde4',
    4: '#a8d2ee'
  };

  /* 图谱：连线 */
  var LINK_COLORS = {
    tree: 'rgba(47, 127, 196, 0.34)',
    ref: 'rgba(214, 140, 58, 0.40)',
    rel: 'rgba(140, 118, 220, 0.34)'
  };

  var api = {
    COLOR_SCHEMES: COLOR_SCHEMES,
    DEFAULT_SCHEME: DEFAULT_SCHEME,
    apply: apply,
    GROUP_COLORS: GROUP_COLORS,
    GROUP_FALLBACK: GROUP_FALLBACK,
    LEVEL_COLORS: LEVEL_COLORS,
    LINK_COLORS: LINK_COLORS
  };

  global.STELLA_THEME = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
