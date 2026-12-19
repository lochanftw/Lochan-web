const pixelCursors = (() => {
  // The outlines share a 20-unit drawing grid so they can be combined at cursor size.
  const glyphs = {
    shard: [[0, 0], [8, 6], [17, 5], [14, 11], [20, 20], [15, 18], [10, 14], [3, 16], [5, 9]],
    star: [[10, 0], [13, 7], [20, 10], [13, 13], [10, 20], [7, 13], [0, 10], [7, 7]],
    square: [[2, 2], [10, 5], [18, 2], [15, 10], [18, 18], [10, 15], [2, 18], [5, 10]],
    triangle: [[10, 1], [19, 15], [1, 15]],
    cross: [[8, 0], [12, 0], [12, 8], [20, 8], [20, 12], [12, 12], [12, 20],
      [8, 20], [8, 12], [0, 12], [0, 8], [8, 8]],
    needle: [[8, 1], [12, 1], [13, 4], [13, 16], [12, 19], [8, 19], [7, 16], [7, 4]],
    pen: [[0, 0], [5, 2], [20, 16], [16, 20], [2, 5]],
    comet: [[0, 17], [0, 9], [4, 3], [10, 1], [16, 3], [20, 9], [17, 11],
      [14, 7], [10, 5], [6, 7], [3, 11], [3, 17], [5, 20]],
    slash: [[6, 3], [10, 9], [15, 3], [17, 6], [12, 10], [17, 15], [14, 17],
      [10, 12], [5, 17], [3, 14], [8, 10], [3, 5]],
    seal: [[6, 1], [14, 1], [19, 6], [19, 14], [14, 19], [6, 19], [1, 14], [1, 6]],
    pin: [[6, 1], [14, 1], [19, 6], [18, 12], [10, 20], [2, 12], [1, 6]],
    person: [[6, 1], [14, 1], [16, 5], [15, 9], [12, 11], [16, 12], [19, 17],
      [17, 19], [3, 19], [1, 17], [4, 12], [8, 11], [5, 9], [4, 5]]
  };

  // Each part specifies a glyph, its upper-left position, size, and optional rotation.
  const shapes = {
    default: { label: "Default", hot: [4, 3], parts: [["shard", 4, 3, 26]] },
    link: { label: "Link", hot: [4, 3], parts: [["shard", 4, 3, 25], ["star", 20, 2, 9]] },
    help: { label: "Help", hot: [3, 3], parts: [["shard", 3, 3, 22], ["seal", 19, 15, 12]], mark: "?" },
    working: { label: "Working", hot: [3, 3], parts: [["shard", 3, 3, 22], ["star", 20, 15, 11]] },
    busy: { label: "Busy", hot: [16, 16], parts: [["comet", 3, 3, 24], ["star", 18, 16, 12]] },
    text: { label: "Text", hot: [16, 16], parts: [["needle", 3, 3, 26]] },
    pen: { label: "Pen", hot: [4, 4], parts: [["pen", 4, 4, 25]] },
    "v-resize": { label: "Vertical resize", hot: [16, 16], parts: [["star", 10, 2, 12], ["star", 10, 18, 12]] },
    "h-resize": { label: "Horizontal resize", hot: [16, 16], parts: [["star", 2, 10, 12], ["star", 18, 10, 12]] },
    "dl-resize": { label: "Diagonal resize ↙", hot: [16, 16], parts: [["square", 18, 2, 12], ["square", 2, 18, 12]] },
    "dr-resize": { label: "Diagonal resize ↘", hot: [16, 16], parts: [["square", 2, 2, 12], ["square", 18, 18, 12]] },
    move: { label: "Move", hot: [16, 16], parts: [["star", 8, 8, 16], ["triangle", 12, 0, 8],
      ["triangle", 24, 12, 8, 90], ["triangle", 12, 24, 8, 180], ["triangle", 0, 12, 8, -90]] },
    crosshair: { label: "Crosshair", hot: [16, 16], parts: [["cross", 4, 4, 24]] },
    unavailable: { label: "Unavailable", hot: [16, 16], parts: [["seal", 3, 3, 26], ["slash", 6, 6, 20]] },
    alternate: { label: "Alternate select", hot: [16, 16], parts: [["star", 3, 3, 26, 27], ["star", 12, 12, 8]] },
    location: { label: "Location", hot: [3, 3], parts: [["shard", 3, 3, 22], ["pin", 18, 15, 13]], mark: "•" },
    person: { label: "Person", hot: [3, 3], parts: [["shard", 3, 3, 22], ["person", 18, 15, 13]] }
  };

  const palettes = {
    blue: { light: "#ecf4ff", mid: "#77aeff", dark: "#2857b5", outline: "#16366c" },
    red: { light: "#fff0eb", mid: "#f6818f", dark: "#bd304b", outline: "#721d35" }
  };
  const cache = new Map();

  function draw(shape, palette) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext("2d");
    ctx.lineJoin = "round";

    for (const [name, x, y, size, rotation = 0] of shape.parts) {
      const points = glyphs[name];
      ctx.save();
      ctx.translate(x + size / 2, y + size / 2);
      ctx.rotate(rotation * Math.PI / 180);
      ctx.scale(size / 20, size / 20);
      ctx.translate(-10, -10);
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      points.slice(1).forEach(point => ctx.lineTo(...point));
      ctx.closePath();

      const tint = ctx.createLinearGradient(2, 3, 15, 21);
      tint.addColorStop(0, palette.mid);
      tint.addColorStop(0.38, palette.light);
      tint.addColorStop(0.55, palette.mid);
      tint.addColorStop(1, palette.dark);
      ctx.fillStyle = tint;
      ctx.fill();
      ctx.strokeStyle = palette.light;
      ctx.lineWidth = 40 / size;
      ctx.stroke();
      ctx.strokeStyle = palette.outline;
      ctx.lineWidth = 23 / size;
      ctx.stroke();
      ctx.restore();
    }

    if (shape.mark) {
      ctx.fillStyle = palette.outline;
      ctx.font = "bold 10px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(shape.mark, 25, 24);
    }

    return `url("${canvas.toDataURL()}")`;
  }

  function get(name) {
    if (!cache.has(name)) {
      const shape = shapes[name];
      cache.set(name, { hot: shape.hot, blue: draw(shape, palettes.blue), red: draw(shape, palettes.red) });
    }
    return cache.get(name);
  }

  const rotation = ["default", "alternate", "pen", "crosshair", "move"];
  function preference(value) {
    // Keep this tab's choice across the gateway and Niche. Storage is optional.
    try {
      if (value) sessionStorage.setItem("lochan.cursor", value);
      const saved = sessionStorage.getItem("lochan.cursor");
      if (Object.hasOwn(shapes, saved)) return saved;
    } catch {}
    return "auto";
  }

  return {
    get,
    preference,
    options: Object.entries(shapes).map(([name, shape]) => [name, shape.label]),
    rotation
  };
})();
