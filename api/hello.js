export default function handler(req, res) {
  const name = req.query.name || '访客';
  res.status(200).json({
    message: `你好，${name}！这是 Vercel 动态接口`,
    time: new Date().toLocaleString()
  });
}