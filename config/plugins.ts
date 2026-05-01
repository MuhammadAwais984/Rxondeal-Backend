export default {
  upload: {
    config: {
      sizeLimit: 250 * 1024 * 1024,
      breakpoints: {}, // ← empty = no resizing = no temp files
    },
  },
};
