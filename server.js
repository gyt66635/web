const express = require('express');
const path = require('path');

const app = express();

// 使用 express.json() 来处理 JSON 格式的请求体
app.use(express.json());

// 静态托管当前目录（用于托管前端页面）
app.use(express.static(path.join(__dirname)));

// 模拟的用户数据存储（实际项目应使用数据库）
let users = [];

// 用户注册接口
app.post('/api/register', (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.json({ code: 1, msg: '邮箱和密码不能为空' });
  }

  // 检查用户是否已经注册
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.json({ code: 2, msg: '该邮箱已注册' });
  }

  // 保存用户信息（这里是简单保存到内存中，实际应用可以存储到数据库）
  users.push({ email, password, name });

  res.json({ code: 0, msg: '注册成功', data: { email, name } });
});

// 用户登录接口
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ code: 1, msg: '邮箱和密码不能为空' });
  }

  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    return res.json({ code: 0, msg: '登录成功', data: { email } });
  }

  return res.json({ code: 2, msg: '邮箱或密码错误' });
});

// 根路径自动跳转首页
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 启动服务器，监听3000端口
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`服务器已启动：http://localhost:${PORT}`);
});
