/* DeliCoffee: dữ liệu minh họa, không phải giao dịch thực. */
const path = require('path');
const crypto = require('crypto');
require('dotenv').config({path: path.resolve(__dirname, '../.env')});
const mongoose = require('mongoose');
const models = Object.fromEntries(['Product','User','Order','PromoCode','Processing','Purchase','Blog','Review'].map(n => [n, require('../models/'+n)]));
const apply = process.argv.includes('--apply');
const id = key => new mongoose.Types.ObjectId(crypto.createHash('sha256').update('delicoffee-demo-v1:'+key).digest('hex').slice(0,24));
const day = 86400000;
const now = new Date();
const plans = [];
function add(model, key, data, marker) { plans.push({model, key, data, marker}); }
async function main() {
  if (!process.env.MONGO_URI) throw Error('Thiếu MONGO_URI');
  await mongoose.connect(process.env.MONGO_URI);
  if (mongoose.connection.name !== 'DeliCoffee') throw Error('Dừng: database không phải DeliCoffee');
  const codes = Array.from({length:12},(_,i)=>'CF'+String(i+1).padStart(3,'0'));
  const products = await models.Product.find({productCode:{$in:codes}}).lean();
  if (products.length !== 12) throw Error('Cần đủ 12 sản phẩm CF001–CF012 trước khi chạy.');
  const p = codes.map(c=>products.find(x=>x.productCode===c));
  if(p.some(x=>!x)) throw Error('Thiếu mã sản phẩm hoặc trùng mã.');
  const promos = [ ['DELI20','percentage',20,300000,100000], ['WELCOME50','fixed',50000,200000,null], ['DELI30K','fixed',30000,150000,null] ];
  for (const [code,discountType,discountValue,minOrderAmount,maxDiscountAmount] of promos) add('PromoCode',{code},{code,description:`[DEMO] ${code} – ưu đãi cho đơn từ ${minOrderAmount.toLocaleString('vi-VN')}đ`,discountType,discountValue,minOrderAmount,maxDiscountAmount,startDate:new Date(now-day),endDate:new Date(now.getTime()+365*day),usageLimit:1000,usedCount:0,isActive:true,applicableUsers:[]});
  for(let i=1;i<=4;i++) {const email=`deli-demo-${i}@example.invalid`; add('User',{_id:id('user'+i)},{name:`Khách DEMO ${i}`,email,phone:'0000000000',provider:'local',role:'user',password:crypto.randomBytes(32).toString('hex')}, {email});}
  const methods=['Rang hạt Robusta','Rang hạt Arabica','Rang phối trộn','Xay pha phin','Xay pha máy','Đóng gói túi 250g','Đóng gói túi 500g','Gia công cà phê theo mẫu'];
  methods.slice(0,6).forEach((name,i)=>add('Processing',{_id:id('processing'+i)},{name:'[DEMO] '+name,method:`${(15000+i*5000).toLocaleString('vi-VN')}đ/kg`,description:'Dịch vụ và mức giá minh họa phục vụ kiểm thử.'},{name:'[DEMO] '+name}));
  const raw=['Robusta','Arabica','Moka','Culi','Robusta chọn lọc','Arabica chọn lọc','Cà phê phối trộn','Cà phê nhân'];
  raw.slice(0,6).forEach((name,i)=>add('Purchase',{_id:id('purchase'+i)},{name:'[DEMO] '+name,type:i%2?'khô':'tươi',weight:i%2?'100-500':'50-200',price:(i%2?85000:18000)+i*2000,quality:['loại 1','loại 2','đặc biệt'][i%3]},{name:'[DEMO] '+name}));
  const articles=[['Cách pha cà phê phin tại nhà','huong-dan','Tráng phin bằng nước nóng, cho cà phê xay vào phin, thêm một ít nước để ủ rồi rót nước nóng từ từ. Điều chỉnh lượng nước theo khẩu vị.'],['Robusta và Arabica khác nhau thế nào?','kinh-nghiem','Robusta thường có vị đậm và hàm lượng caffeine cao hơn. Arabica thường có hương thơm đa dạng và độ chua nhẹ. Hãy thử cả hai để tìm khẩu vị phù hợp.'],['Công thức cà phê sữa đá','cong-thuc','Pha cà phê phin đậm, thêm sữa đặc theo khẩu vị, khuấy đều và thêm đá. Có thể giảm lượng sữa để giữ vị cà phê.'],['Bảo quản cà phê sau khi mở túi','kinh-nghiem','Đóng kín túi sau mỗi lần dùng. Bảo quản nơi khô ráo, tránh ánh nắng, nhiệt và độ ẩm.'],['Khám phá bộ sưu tập DeliCoffee','san-pham','Bộ sản phẩm minh họa gồm cà phê nguyên chất, tiện lợi và truyền thống. Chọn loại phù hợp với cách pha và sở thích.'],['Pha cà phê drip bag khi đi làm','huong-dan','Mở gói, đặt túi lọc lên miệng cốc, rót nước nóng từ từ theo từng lượt. Bỏ túi lọc sau khi pha xong.']];
  articles.forEach(([title,category,content],i)=>add('Blog',{slug:`deli-demo-bai-${i+1}`},{title,slug:`deli-demo-bai-${i+1}`,category,content:`<p>${content}</p><p><em>Bài viết minh họa cho đồ án DeliCoffee.</em></p>`,excerpt:content.slice(0,280),author:'DeliCoffee (DEMO)',image:p[i].image,tags:['DeliCoffee','demo'],isPublished:true,featured:i===0,views:0}));
  for(let i=0;i<12;i++) {
    const u=i%4+1, product=p[i%12], qty=1+i%3, subtotal=product.price*qty, shippingFee=subtotal>=500000?0:35000;
    const status='Giao thành công';
    const orderId=id('order'+i), userId=id('user'+u).toString();
    const info={fullName:`Khách DEMO ${u}`,phone:'0000000000',address:'Địa chỉ giả lập – Đà Nẵng',note:`[DEMO] Đơn thử nghiệm ${i+1}, không giao hàng thực tế.`};
    add('Order',{_id:orderId},{userId,items:[{name:product.name,price:product.price,quantity:qty,image:product.image,productId:String(product._id)}],info,subtotal,shippingFee,totalPrice:subtotal+shippingFee,method:'cod',promoCode:null,discountAmount:0,status,paymentStatus:status==='Giao thành công'?'paid':status==='Đã hủy'?'cancelled':'unpaid',createdAt:new Date(now.getTime()-(12-i)*day)}, {'info.note':info.note});
    if(status==='Giao thành công') add('Review',{_id:id('review'+i)},{userId,productId:product._id,orderId,rating:i%3===0?4:5,comment:'[DEMO] Đánh giá giả lập để kiểm tra hiển thị và tính điểm sản phẩm.',userName:`Khách DEMO ${u}`,userEmail:`deli-demo-${u}@example.invalid`},{orderId, userId});
  }
  const expected={PromoCode:3,User:4,Processing:6,Purchase:6,Blog:6,Order:12,Review:12};
  for(const [model,count] of Object.entries(expected)) if(plans.filter(x=>x.model===model).length!==count) throw Error('Sai số lượng '+model);
  // Kiểm tra toàn bộ trước khi ghi; không ghi đè dữ liệu đã tồn tại.
  for(const plan of plans){
    const Model=models[plan.model];
    const old=await Model.findOne(plan.key).lean();
    if(old){if(!plan.marker && !String(old.description||old.author||'').includes('DEMO')) throw Error('Xung đột mã/slug có sẵn: '+plan.model+' '+JSON.stringify(plan.key));if(plan.marker && !await Model.exists({...plan.key,...plan.marker})) throw Error('Xung đột dữ liệu: '+plan.model+' '+JSON.stringify(plan.key));plan.skip=true;continue;}
    if(plan.model==='User' && await Model.exists({email:plan.data.email})) throw Error('Email demo đã tồn tại với ID khác');
    const doc=new Model({...plan.key,...plan.data}); await doc.validate();
  }
  for(const plan of plans){console.log(`${plan.skip?'SKIP':'ADD'} ${plan.model}: ${plan.data.code||plan.data.name||plan.data.title||plan.data.info?.note||plan.data.comment}`); if(apply&&!plan.skip) await models[plan.model].create({...plan.key,...plan.data});}
  if(apply){ // Tính lại từ đánh giá thật sự có trong database, không gán số liệu tùy ý.
    for(const product of p){const agg=await models.Review.aggregate([{$match:{productId:product._id}},{$group:{_id:null,total:{$sum:1},avg:{$avg:'$rating'}}}]); if(agg.length) await models.Product.updateOne({_id:product._id},{$set:{totalReviews:agg[0].total,averageRating:Math.round(agg[0].avg*10)/10}});}
  }
  const summary={}; for(const x of plans){summary[x.model]??={add:0,skip:0};summary[x.model][x.skip?'skip':'add']++;}console.table(summary);
  console.log(apply?'Hoàn tất dữ liệu DEMO.':'Preview only. Run node scripts/seedDeliDemo.js --apply to save.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>mongoose.disconnect());
