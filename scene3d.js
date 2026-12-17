(() => {
  const vertexSource = `
    attribute vec3 position;
    attribute vec3 normal;
    uniform mat4 mvp;
    uniform mat4 model;
    uniform mat4 view;
    varying float shade;
    varying float fogFactor;
    void main() {
      vec3 n = normalize(mat3(model) * normal);
      shade = .52 + .48 * max(dot(n, normalize(vec3(-.35, -.55, .82))), 0.0);
      vec4 worldPosition = model * vec4(position, 1.0);
      vec4 viewPosition = view * worldPosition;
      fogFactor = clamp((length(viewPosition.xyz) - 20.0) / 45.0, 0.0, 0.55);
      gl_Position = mvp * vec4(position, 1.0);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform vec4 color;
    varying float shade;
    varying float fogFactor;
    void main() {
      vec3 litColor = color.rgb * shade;
      gl_FragColor = vec4(mix(litColor, vec3(.73,.72,.59), fogFactor), color.a);
    }
  `;
  const meshData = {};
  const palette = {
    zhaoyun: { armor:"#c7d4d0", cloth:"#9b3933", trim:"#d2b564", skin:"#c99270", hair:"#eef1e8", weapon:"#d9e3dd" },
    zhugeliang: { armor:"#e4dfcb", cloth:"#586761", trim:"#cbb77d", skin:"#c99270", hair:"#252a2a", weapon:"#eee2bb" },
    guanyu: { armor:"#607d60", cloth:"#244b3d", trim:"#cfb46b", skin:"#ad4938", hair:"#1b2020", weapon:"#ccc08a" },
    zhangfei: { armor:"#494d49", cloth:"#563d35", trim:"#b99b63", skin:"#ad805e", hair:"#171b1b", weapon:"#d5d0bd" },
    liubei: { armor:"#a28c59", cloth:"#7b3731", trim:"#d7bb72", skin:"#c99270", hair:"#292a27", weapon:"#d6dfd8" }
  };
  let canvas, gl, program, locations, enabled = true, width = 0, height = 0, button;
  let cameraX = 0, lastCameraTime = 0, sceneView = identity();

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const error = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`WebGL shader compilation failed: ${error}`);
    }
    return shader;
  }

  function createProgram() {
    const vertex = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fragment = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    const linked = gl.createProgram();
    gl.attachShader(linked, vertex);
    gl.attachShader(linked, fragment);
    gl.linkProgram(linked);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(linked, gl.LINK_STATUS)) {
      throw new Error(`WebGL program linking failed: ${gl.getProgramInfoLog(linked)}`);
    }
    return linked;
  }

  function makeMesh(positions, indices) {
    const normals = [];
    for (let i = 0; i < positions.length; i += 3) {
      const length = Math.hypot(positions[i], positions[i + 1], positions[i + 2]) || 1;
      normals.push(positions[i] / length, positions[i + 1] / length, positions[i + 2] / length);
    }
    const mesh = {
      position: gl.createBuffer(),
      normal: gl.createBuffer(),
      index: gl.createBuffer(),
      count: indices.length
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.position);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normal);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normals), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    return mesh;
  }

  function sphereMesh(rows, columns) {
    const positions = [], indices = [];
    for (let row = 0; row <= rows; row++) {
      const v = row / rows, phi = v * Math.PI;
      for (let column = 0; column <= columns; column++) {
        const u = column / columns, theta = u * Math.PI * 2;
        positions.push(-Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi));
      }
    }
    for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
      const a = row * (columns + 1) + column, b = a + columns + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
    return makeMesh(positions, indices);
  }

  function boxMesh() {
    const positions = [
      -1,-1,1, 1,-1,1, 1,1,1, -1,1,1,
      1,-1,-1, -1,-1,-1, -1,1,-1, 1,1,-1,
      -1,1,1, 1,1,1, 1,1,-1, -1,1,-1,
      -1,-1,-1, 1,-1,-1, 1,-1,1, -1,-1,1,
      1,-1,1, 1,-1,-1, 1,1,-1, 1,1,1,
      -1,-1,-1, -1,-1,1, -1,1,1, -1,1,-1
    ];
    const indices = [];
    for (let face = 0; face < 6; face++) {
      const i = face * 4;
      indices.push(i,i+1,i+2,i,i+2,i+3);
    }
    return makeMesh(positions, indices);
  }

  function cylinderMesh(segments, pointed) {
    const positions = [], indices = [];
    for (let i = 0; i <= segments; i++) {
      const angle = i / segments * Math.PI * 2, x = Math.cos(angle), y = Math.sin(angle);
      positions.push(x,y,-1, x,y,1);
    }
    for (let i = 0; i < segments; i++) {
      const a = i * 2;
      indices.push(a,a+2,a+1,a+1,a+2,a+3);
    }
    if (pointed) {
      const top = positions.length / 3;
      positions.push(0,0,1.8);
      for (let i = 0; i < segments; i++) {
        const a = i * 2 + 1, b = ((i + 1) % segments) * 2 + 1;
        indices.push(a,b,top);
      }
    }
    return makeMesh(positions, indices);
  }

  function initializeMeshes() {
    meshData.sphere = sphereMesh(12, 16);
    meshData.lowSphere = sphereMesh(7, 10);
    meshData.box = boxMesh();
    meshData.cylinder = cylinderMesh(12, false);
    meshData.cone = cylinderMesh(12, true);
  }

  function identity() {
    return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
  }

  function multiply(a, b) {
    const out = new Float32Array(16);
    for (let column = 0; column < 4; column++) for (let row = 0; row < 4; row++) {
      out[column * 4 + row] =
        a[row] * b[column * 4] + a[4 + row] * b[column * 4 + 1] +
        a[8 + row] * b[column * 4 + 2] + a[12 + row] * b[column * 4 + 3];
    }
    return out;
  }

  function translate(x, y, z) {
    const out = identity();
    out[12] = x; out[13] = y; out[14] = z;
    return out;
  }

  function scale(x, y, z) {
    const out = identity();
    out[0] = x; out[5] = y; out[10] = z;
    return out;
  }

  function rotateZ(angle) {
    const out = identity(), c = Math.cos(angle), s = Math.sin(angle);
    out[0] = c; out[1] = s; out[4] = -s; out[5] = c;
    return out;
  }

  function normalize(vector) {
    const length = Math.hypot(vector[0], vector[1], vector[2]) || 1;
    return vector.map(value => value / length);
  }

  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }

  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  function lookAt(eye, target, up) {
    const z = normalize([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]]);
    const x = normalize(cross(up, z)), y = cross(z, x);
    return new Float32Array([
      x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0,
      -dot(x,eye),-dot(y,eye),-dot(z,eye),1
    ]);
  }

  function perspective(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([
      f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0
    ]);
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const nextWidth = Math.max(1, Math.round(bounds.width * ratio));
    const nextHeight = Math.max(1, Math.round(bounds.height * ratio));
    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth; canvas.height = nextHeight;
      gl.viewport(0, 0, nextWidth, nextHeight);
    }
    width = bounds.width; height = bounds.height;
  }

  function hexColor(value, alpha) {
    const color = value.replace("#", "");
    return [
      parseInt(color.slice(0,2),16) / 255,
      parseInt(color.slice(2,4),16) / 255,
      parseInt(color.slice(4,6),16) / 255,
      alpha === undefined ? 1 : alpha
    ];
  }

  function draw(mesh, world, color, viewProjection) {
    const mvp = multiply(viewProjection, world);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.position);
    gl.vertexAttribPointer(locations.position, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normal);
    gl.vertexAttribPointer(locations.normal, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.index);
    gl.uniformMatrix4fv(locations.mvp, false, mvp);
    gl.uniformMatrix4fv(locations.model, false, world);
    gl.uniform4fv(locations.color, color);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  function part(mesh, root, position, dimensions, color, rotation) {
    let local = translate(position[0], position[1], position[2]);
    if (rotation) local = multiply(local, rotateZ(rotation));
    local = multiply(local, scale(dimensions[0], dimensions[1], dimensions[2]));
    return { mesh, world: multiply(root, local), color: hexColor(color) };
  }

  function capsule(mesh, root, start, end, radius, color) {
    const middle = [(start[0]+end[0])/2, (start[1]+end[1])/2, (start[2]+end[2])/2];
    const dx = end[0]-start[0], dy=end[1]-start[1], dz=end[2]-start[2];
    const length = Math.hypot(dx,dy,dz);
    const axis = normalize([dx,dy,dz]);
    const reference = Math.abs(axis[2]) < .92 ? [0,0,1] : [0,1,0];
    const x = normalize(cross(reference,axis)), y = cross(axis,x), halfLength = length/2+radius;
    const world = multiply(root,new Float32Array([
      x[0]*radius,x[1]*radius,x[2]*radius,0,
      y[0]*radius,y[1]*radius,y[2]*radius,0,
      axis[0]*halfLength,axis[1]*halfLength,axis[2]*halfLength,0,
      middle[0],middle[1],middle[2],1
    ]));
    return { mesh, world, color: hexColor(color) };
  }

  function actorPosition(actor) {
    const kindOffset = actor.kind === "player" ? 11 : actor.kind === "ally" ? 7 : 5;
    return [
      (Math.max(0, Math.min(100, actor.x + kindOffset)) - 50) * .2,
      Math.max(-2, Math.min(10, (actor.y - 70) * .055)),
      0
    ];
  }

  function drawMountedWarrior(list, root, actor, colors, time) {
    root = multiply(root,scale(1.42,1.42,1.42));
    const stride = actor.moving ? Math.sin(time * .016) : 0;
    const horse = "#d5d9d1", shadow = "#69736e", mane = "#f4f0dc";
    list.push(part(meshData.sphere, root, [0,.03,.77], [.94,.42,.4], horse));
    list.push(part(meshData.sphere, root, [.62,.02,1.1], [.28,.34,.62], horse, -.34));
    list.push(part(meshData.sphere, root, [.9,-.03,1.48], [.34,.27,.25], horse));
    list.push(part(meshData.cone, root, [.82,.16,1.69], [.2,.09,.16], mane, -.25));
    list.push(part(meshData.cone, root, [.82,-.15,1.69], [.2,.09,.16], mane, -.25));
    list.push(part(meshData.sphere, root, [-.88,0,.72], [.31,.13,.14], mane, -.3));
    list.push(part(meshData.box, root, [0,-.01,1.02], [.72,.49,.08], "#713731"));
    list.push(part(meshData.box, root, [0,-.02,1.1], [.28,.51,.07], "#c3a45d"));
    const legs = [
      [[-.53,-.2,.65],[-.61,-.2,.12],[-.52,-.2,.06]],
      [[-.2,.22,.64],[-.23,.22,.12],[-.14,.22,.06]],
      [[.44,-.2,.68],[.57,-.2,.15],[.66,-.2,.08]],
      [[.62,.21,.71],[.68,.21,.17],[.78,.21,.08]]
    ];
    legs.forEach((leg, index) => {
      const phase = stride * (index % 2 ? -1 : 1);
      const knee = [leg[1][0] + phase * .12, leg[1][1], leg[1][2] + Math.max(0, phase) * .13];
      list.push(capsule(meshData.cylinder, root, leg[0], knee, .085, index % 2 ? horse : shadow));
      list.push(capsule(meshData.cylinder, root, knee, leg[2], .065, horse));
      list.push(part(meshData.box, root, [leg[2][0],leg[2][1],.035], [.12,.09,.055], "#303735"));
    });
    const rider = multiply(root, translate(-.04,-.01,1.43));
    list.push(part(meshData.cone, rider, [0,0,.2], [.4,.31,.48], colors.cloth));
    list.push(part(meshData.sphere, rider, [0,0,.57], [.36,.32,.27], colors.armor));
    list.push(part(meshData.box, rider, [0,0,.6], [.31,.33,.2], colors.armor));
    list.push(part(meshData.sphere, rider, [0,0,.95], [.21,.2,.26], colors.skin));
    list.push(part(meshData.cone, rider, [0,0,1.13], [.24,.22,.3], colors.armor));
    list.push(part(meshData.sphere, rider, [0,0,1.17], [.22,.2,.1], colors.trim));
    list.push(capsule(meshData.cylinder, rider, [.15,-.12,.52],[.32,-.13,.12],.06,colors.armor));
    list.push(capsule(meshData.cylinder, rider, [-.15,-.12,.52],[-.28,-.12,.18],.06,colors.armor));
    list.push(capsule(meshData.cylinder, rider, [-.02,-.02,.92],[.7,-.02,2.1],.035,"#49392d"));
    list.push(part(meshData.cone, rider, [.72,-.02,2.13], [.1,.09,.2], colors.weapon, -.08));
  }

  function drawWarrior(list, root, actor, colors, time) {
    if (actor.heroId === "zhaoyun") {
      drawMountedWarrior(list, root, actor, colors, time);
      return;
    }
    root = multiply(root,scale(1.38,1.38,1.38));
    const stride = actor.moving ? Math.sin(time * .012) * .14 : 0;
    const swing = actor.attacking ? Math.sin(time * .05) * .28 : 0;
    list.push(part(meshData.cone, root, [0,0,.69], [.43,.33,.7], colors.cloth));
    list.push(part(meshData.sphere, root, [0,0,1.15], [.4,.3,.38], colors.armor));
    list.push(part(meshData.box, root, [0,0,1.16], [.34,.32,.34], colors.armor));
    list.push(part(meshData.sphere, root, [0,0,1.7], [.25,.24,.3], colors.skin));
    list.push(part(meshData.cone, root, [0,0,1.96], [.3,.28,.28], colors.armor));
    list.push(part(meshData.box, root, [0,0,1.91], [.31,.29,.12], colors.trim));
    list.push(part(meshData.sphere, root, [0,-.16,.83], [.23,.12,.19], colors.trim));
    list.push(capsule(meshData.cylinder, root, [-.24,0,1.4],[-.45,0,1.03+stride],.085,colors.armor));
    list.push(capsule(meshData.cylinder, root, [.24,0,1.4],[.44+swing,0,1.03-stride],.085,colors.armor));
    list.push(part(meshData.sphere, root, [-.45,0,1.02+stride], [.11,.1,.11], colors.skin));
    list.push(part(meshData.sphere, root, [.44+swing,0,1.02-stride], [.11,.1,.11], colors.skin));
    list.push(capsule(meshData.cylinder, root, [-.13,0,.58],[-.16,0,.12+stride],.095,colors.cloth));
    list.push(capsule(meshData.cylinder, root, [.13,0,.58],[.16,0,.12-stride],.095,colors.cloth));
    list.push(part(meshData.box, root, [-.16,-.02,.07], [.16,.24,.08], "#332d27"));
    list.push(part(meshData.box, root, [.16,-.02,.07], [.16,.24,.08], "#332d27"));
    if (actor.heroId === "guanyu" || actor.heroId === "zhangfei") {
      list.push(part(meshData.cone, root, [0,-.03,1.25], [.16,.14,.62], colors.hair, Math.PI));
    }
    if (actor.heroId === "zhugeliang") {
      list.push(part(meshData.box, root, [.46,-.02,.9], [.06,.04,.48], "#eee2bb", -.12));
      list.push(part(meshData.cone, root, [.46,-.02,1.21], [.14,.04,.26], "#eee2bb", -.12));
    } else {
      const weapon = actor.heroId === "guanyu" ? colors.weapon : actor.heroId === "zhangfei" ? "#4c382a" : "#6e5635";
      list.push(capsule(meshData.cylinder, root, [.42+swing,-.01,.92],[.62+swing,-.01,2.18],.045,weapon));
      list.push(part(meshData.cone, root, [.64+swing,-.01,2.25], [.17,.12,.29], colors.weapon, -.1));
    }
  }

  function drawEnemy(list, root, actor, time) {
    const commander = actor.role === "commander" || actor.boss;
    const colors = {
      armor: commander ? "#8f623b" : actor.role === "shield" ? "#596653" : actor.strong ? "#78513d" : "#9b5b43",
      cloth: commander ? "#542d2c" : actor.role === "shield" ? "#314b40" : "#713b31",
      trim: commander ? "#e1bd62" : actor.role === "shield" ? "#c1a05b" : "#9c7945",
      skin: "#bd8b68",
      hair: "#332d29",
      weapon: "#c5c6b8"
    };
    const stride = actor.moving ? Math.sin(time * .012) * .12 : 0;
    const size = commander ? 1.56 : actor.strong ? 1.42 : 1.24;
    const model = multiply(root, scale(size,size,size));
    list.push(part(meshData.cone, model, [0,0,.65], [.39,.3,.62], colors.cloth));
    list.push(part(meshData.sphere, model, [0,0,1.12], [.37,.29,.37], colors.armor));
    list.push(part(meshData.box, model, [0,0,1.14], [.33,.31,.3], colors.armor));
    list.push(part(meshData.sphere, model, [0,0,1.62], [.23,.21,.27], colors.skin));
    list.push(part(meshData.cone, model, [0,0,1.86], [.29,.25,.23], colors.armor));
    list.push(part(meshData.box, model, [0,-.205,1.12], [.31,.035,.2], colors.armor));
    for (let row=0;row<4;row++) {
      const z=1.28-row*.085, width=.27-row*.018;
      list.push(part(meshData.box,model,[0,-.255,z],[width,.026,.037],row%2?colors.armor:colors.trim));
      list.push(part(meshData.box,model,[0,-.212,.72-row*.075],[.33-row*.025,.035,.055],colors.armor));
    }
    list.push(part(meshData.sphere,model,[-.3,0,1.37],[.18,.25,.16],colors.armor));
    list.push(part(meshData.sphere,model,[.3,0,1.37],[.18,.25,.16],colors.armor));
    list.push(part(meshData.sphere,model,[-.095,-.198,1.65],[.032,.018,.025],colors.hair));
    list.push(part(meshData.sphere,model,[.095,-.198,1.65],[.032,.018,.025],colors.hair));
    list.push(part(meshData.sphere,model,[0,-.211,1.59],[.035,.035,.05],colors.skin));
    list.push(part(meshData.cone,model,[0,-.205,1.49],[.08,.045,.12],colors.hair,Math.PI));
    list.push(capsule(meshData.cylinder, model, [-.23,0,1.35],[-.41,0,1.01+stride],.08,colors.armor));
    list.push(capsule(meshData.cylinder, model, [.23,0,1.35],[.4,0,1.01-stride],.08,colors.armor));
    list.push(capsule(meshData.cylinder, model, [-.12,0,.55],[-.16,0,.1+stride],.09,colors.cloth));
    list.push(capsule(meshData.cylinder, model, [.12,0,.55],[.16,0,.1-stride],.09,colors.cloth));
    list.push(capsule(meshData.cylinder, model, [.39,-.01,.98],[.62,-.01,1.95],.04,"#49392d"));
    list.push(part(meshData.cone, model, [.64,-.01,2.03], [.13,.11,.24], colors.weapon));
    list.push(part(meshData.box,model,[.53,-.01,1.56],[.19,.04,.055],commander?"#a43d31":"#a43d31"));
    if (actor.role === "shield") {
      list.push(part(meshData.sphere,model,[-.48,-.2,.98],[.29,.1,.38],colors.cloth));
      list.push(part(meshData.sphere,model,[-.48,-.258,.98],[.19,.025,.26],colors.trim));
      list.push(part(meshData.cone,model,[-.48,-.29,.98],[.11,.025,.14],colors.armor));
    }
    if (actor.role === "elite" || commander) {
      list.push(part(meshData.cone,model,[0,0,2.13],[.12,.12,.34],commander?"#a83a30":"#a13a2e",-.08));
      list.push(part(meshData.cone,model,[-.31,0,1.5],[.09,.11,.24],colors.trim,.38));
      list.push(part(meshData.cone,model,[.31,0,1.5],[.09,.11,.24],colors.trim,-.38));
    }
    if (commander) {
      list.push(part(meshData.box,model,[0,.12,.7],[.46,.06,.42],"#7f302b",-.1));
      list.push(part(meshData.cone,model,[.76,-.01,1.83],[.27,.12,.24],colors.trim,.2));
      list.push(part(meshData.box,model,[.61,-.01,1.84],[.2,.1,.045],colors.trim));
    }
  }

  function sceneMatrices(aspect) {
    const projection = perspective(Math.PI / 3.05, aspect, .1, 110);
    const view = lookAt([cameraX,-19,14], [cameraX,.5,1.1], [0,0,1]);
    return { view, viewProjection:multiply(projection, view) };
  }

  function renderScene(actors, enemies, time) {
    if (!gl || !enabled || !width || !height) return;
    const aspect = width / height;
    const player = actors.find(actor => actor.kind === "player");
    const playerPosition = player ? actorPosition(player) : null;
    const desiredCameraX = playerPosition ? playerPosition[0] + 2.4 : 0;
    const elapsed = time - lastCameraTime;
    const cameraBlend = lastCameraTime === 0 || elapsed < 0
      ? 1
      : 1 - Math.exp(-Math.min(elapsed, 60) / 220);
    cameraX += (desiredCameraX - cameraX) * cameraBlend;
    lastCameraTime = time;
    const matrices = sceneMatrices(aspect);
    sceneView = matrices.view;
    const vp = matrices.viewProjection;
    gl.clearColor(.73,.72,.59,1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(program);
    gl.uniformMatrix4fv(locations.view,false,sceneView);
    const list = [];
    const ground = translate(0,-3,-.18);
    list.push({mesh:meshData.box,world:multiply(ground,scale(18,18,.18)),color:hexColor("#8b825b")});
    list.push({mesh:meshData.box,world:multiply(translate(0,-2.5,.012),scale(1.45,16,.025)),color:hexColor("#a49268")});
    list.push({mesh:meshData.box,world:multiply(translate(0,10.3,-.05),scale(18,.3,.32)),color:hexColor("#64705a")});
    list.push(part(meshData.sphere,identity(),[7,13,7.4],[1.05,.34,1.05],"#e3c77d"));
    for(let i=0;i<4;i++) {
      const x=-10+i*6.2, y=12.4+(i%2)*1.3, z=5.4+(i%3)*.35;
      list.push(part(meshData.sphere,identity(),[x,y,z],[1.25,.48,.42],"#d4d0b1"));
      list.push(part(meshData.sphere,identity(),[x+.82,y+.12,z+.08],[.9,.38,.38],"#ded9bd"));
      list.push(part(meshData.sphere,identity(),[x-.72,y+.1,z-.04],[.82,.36,.33],"#c8c6ad"));
    }
    for (let i=0;i<8;i++) {
      const x=-14+i*4;
      const mountain = multiply(translate(x,11.8+(i%2)*.6,.15),multiply(rotateZ((i%2?1:-1)*.23),scale(2.2,.58,.82+(i%3)*.16)));
      list.push({mesh:meshData.cone,world:mountain,color:hexColor(i%2?"#78806a":"#85846a")});
    }
    for(let i=0;i<40;i++) {
      const x=((i*37)%300-150)/10, y=-15+(i*19)%240/10;
      list.push(part(meshData.lowSphere,identity(),[x,y,.018],[.03+(i%3)*.01,.03,.018],i%3?"#c2af7b":"#aaa174"));
    }
    for(let i=0;i<4;i++) {
      const x=-10+i*6.6;
      list.push(part(meshData.cone,identity(),[x,6.65,.48],[.78,.53,.72],i%2?"#a58a5d":"#b59a68"));
      list.push(part(meshData.box,identity(),[x,6.15,.22],[.48,.08,.28],"#503a2c"));
      list.push(part(meshData.cylinder,identity(),[x+.52,6.45,.62],[.035,.035,.8],"#59432f"));
      list.push(part(meshData.box,identity(),[x+.75,6.45,.91],[.27,.03,.17],i%2?"#963f32":"#b39a5d"));
    }
    for(let i=0;i<7;i++) {
      const side=i%2?-1:1, y=5+i*.9, x=side*(10.2+(i%3)*.35);
      list.push(part(meshData.cylinder,identity(),[x,y,.5],[.12,.12,.52],"#574631"));
      list.push(part(meshData.cone,identity(),[x,y,1.1],[.7,.58,.68],i%2?"#4a5a3d":"#586348"));
      list.push(part(meshData.cone,identity(),[x,y,1.68],[.5,.42,.55],i%2?"#3e5138":"#4d5b41"));
    }
    actors.forEach(actor => {
      const position = actorPosition(actor);
      const root = multiply(translate(position[0],position[1],position[2]),rotateZ(actor.facingLeft ? Math.PI : 0));
      drawWarrior(list,root,actor,palette[actor.heroId]||palette.liubei,time);
      list.push({mesh:meshData.lowSphere,world:multiply(translate(position[0],position[1],.025),scale(actor.heroId==="zhaoyun"?1.3:.68,.5,.018)),color:hexColor("#171a16",.16)});
      list.push({mesh:meshData.lowSphere,world:multiply(translate(position[0],position[1],.03),scale(actor.heroId==="zhaoyun"?.88:.44,.31,.012)),color:hexColor("#171a16",.19)});
    });
    enemies.forEach(enemy => {
      const position = actorPosition(enemy);
      const root = translate(position[0],position[1],0);
      drawEnemy(list,root,enemy,time);
      list.push({mesh:meshData.lowSphere,world:multiply(translate(position[0],position[1],.025),scale(enemy.boss?.86:.55,.34,.018)),color:hexColor("#171a16",.17)});
      list.push({mesh:meshData.lowSphere,world:multiply(translate(position[0],position[1],.03),scale(enemy.boss?.56:.36,.22,.012)),color:hexColor("#171a16",.2)});
    });
    list.forEach(item => draw(item.mesh,item.world,item.color,vp));
  }

  function updateButton() {
    if (!button) return;
    button.textContent = enabled ? "3D 视角" : "2D 视角";
    button.setAttribute("aria-pressed", String(enabled));
    button.title = enabled ? "切换到经典 2D 战场" : "切换到低多边形 3D 战场";
    canvas.hidden = !enabled;
    canvas.parentElement.classList.toggle("render-3d", enabled);
  }

  function initialize(arena) {
    canvas = document.createElement("canvas");
    canvas.className = "battle-scene-3d";
    canvas.setAttribute("aria-label", "低多边形三国战场");
    arena.prepend(canvas);
    try {
      gl = canvas.getContext("webgl", { alpha:false, antialias:true, powerPreference:"low-power" });
      if (!gl) {
        enabled = false;
        return false;
      }
      program = createProgram();
      locations = {
        position:gl.getAttribLocation(program,"position"),
        normal:gl.getAttribLocation(program,"normal"),
        mvp:gl.getUniformLocation(program,"mvp"),
        model:gl.getUniformLocation(program,"model"),
        view:gl.getUniformLocation(program,"view"),
        color:gl.getUniformLocation(program,"color")
      };
      gl.enableVertexAttribArray(locations.position);
      gl.enableVertexAttribArray(locations.normal);
      initializeMeshes();
      resize();
      window.addEventListener("resize",resize);
      updateButton();
      return true;
    } catch (error) {
      canvas.remove();
      canvas = null;
      gl = null;
      throw error;
    }
  }

  function configureToggle(toggleButton) {
    button = toggleButton;
    updateButton();
    button.addEventListener("click", () => {
      enabled = !enabled;
      updateButton();
    });
  }

  window.Sanguo3D = {
    initialize,
    configureToggle,
    resize() {
      if (gl && canvas) resize();
    },
    render(actors, enemies, time) {
      if (enabled && canvas && width && height) renderScene(actors,enemies,time);
    },
    isEnabled() { return enabled; }
  };
})();
