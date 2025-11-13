
新增类别：磁轴键盘（cat: "magnetic"）

当前前端行为：
- 在“类别”选择“磁轴键盘”后，会直接显示所有 cat = "magnetic" 的商品。
- 不区分具体磁轴类型，只按你在数据中填的 name / brand / price 等字段展示。

添加磁轴键盘商品的方法：
- 打开 js/products.js 或 products.json
- 按下面结构新增商品（示例）：

{
  "id": "mx1",
  "name": "你的磁轴键盘型号名称",
  "cat": "magnetic",
  "brand": "Logitech",  // 或 Razer / HyperX / ZOWIE GEAR / ROG
  "price": 18,
  "hot": 90,
  "inStock": true,
  "img": "images/keyboard2.jpg"
}

保存后刷新 devices.html 即可看到。
