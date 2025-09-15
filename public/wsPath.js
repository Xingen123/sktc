const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 1111 }, () => {
  console.log('✅ WebSocket server is running on ws://localhost:1111');
});

const padZero = (num) => (num < 10 ? `0${num}` : num);

function formatTime(date) {
  const year = date.getFullYear();
  const month = padZero(date.getMonth() + 1);
  const day = padZero(date.getDate());
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function generateTargets(count) {
  const targets = [];
  for (let i = 0; i < count; i++) {
    const lat = 38 + Math.random(); // 38~39
    const lon = 106 + Math.random(); // 106~107
    const alt = 10000 + Math.random() * 5000; // 10km~15km
    targets.push({
      alt: alt,
      lon: lon,
      lat: lat,
      id:  i,
      datetime: formatTime(new Date()),
      a: 258.9982,
      e: 15.642,
      r: 1531798.774,
    });
  }
  return targets;
}


let targets = generateTargets(20); // 生成5个目标

// 更新目标位置
function updateTargetPosition(target) {
  const latOffset = (Math.random() - 0.5) * 0.01; // ±0.005°
  const lonOffset = (Math.random() - 0.5) * 0.01; // ±0.005°
  const altOffset = (Math.random() - 0.5) * 100;  // ±50m

  target.lat += latOffset;
  target.lon += lonOffset;
  target.alt = Math.max(0, target.alt + altOffset); // 高度不为负

  target.datetime = formatTime(new Date());

  // // 随机更新其他参数
  // target.va += Math.floor(Math.random() * 10);
  // target.vr += Math.floor(Math.random() * 10);
  // target.v += Math.floor(Math.random() * 10);
  // target.ve += Math.floor(Math.random() * 10);
  // target.rcs += Math.random();
}


// 定时推送数据
setInterval(() => {
  targets.forEach(updateTargetPosition);

  const data = {
    type: "path",
    data: targets
  };

  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });

  console.log('✅ Sent track for', targets, 'targets');
}, 200);



wss.on('connection', ws => {
  console.log('🔗 New client connected');

  // 5秒后断开连接
  // setTimeout(() => {
  //   if(ws.readyState === WebSocket.OPEN){
  //     ws.close(1000, 'Auto disconnect after 5s');
  //     console.log('⏳ Client disconnected after 5 seconds');
  //   }
  // }, 5000);

  ws.on('close', () => {
    console.log('❌ Client disconnected');
  });

  ws.on('message', message => {
    console.log('📨 Received from client:', message);
  });
});
