// Preview by default. Use --apply to write to the local DeliCoffee database.
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');
const products = require('./deliProducts.json');
const apply = process.argv.includes('--apply');
const normalize = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
async function main() {
  const uri = process.env.MONGO_URI;
  if (!uri || !/^mongodb:\/\/(127\.0\.0\.1|localhost):27017\/DeliCoffee(?:\?|$)/.test(uri)) {
    throw new Error('MONGO_URI must point to local database DeliCoffee. No changes made.');
  }
  for (const p of products) {
    await new Product(p).validate();
    if (!fs.existsSync(path.join(__dirname, '../../client/public', p.image.slice(1)))) throw new Error('Missing image: ' + p.image);
  }
  await mongoose.connect(uri);
  if (mongoose.connection.name !== 'DeliCoffee') throw new Error('Wrong database');
  const existing = await Product.find({}).lean();
  const plan = [];
  for (const p of products) {
    const old = existing.find(x => x.productCode === p.productCode);
    if (old) {
      const same = normalize(old.name) === normalize(p.name) || (p.productCode === 'CF001' && normalize(old.name).includes('robusta') && old.category === p.category);
      if (!same || old.category !== p.category) throw new Error('Conflicting product code: ' + p.productCode + ' - ' + old.name + '. No changes made.');
    }
    const duplicate = existing.find(x => x.productCode !== p.productCode && (normalize(x.name) === normalize(p.name) || (p.productCode === 'CF001' && normalize(x.name).includes('robusta') && x.category === p.category)));
    if (duplicate) throw new Error('Possible duplicate: ' + duplicate.productCode + ' - ' + duplicate.name + '. No changes made.');
    plan.push({p, old});
    console.log(old ? 'KEEP existing ID, update image: ' + p.productCode : 'ADD: ' + p.productCode, p.name);
  }
  if (!apply) { console.log('Preview only. Run node scripts/seedProducts.js --apply to save.'); return; }
  for (const {p,old} of plan) {
    if (old) await Product.updateOne({_id:old._id}, {$set:{image:p.image}}, {runValidators:true});
    else await Product.create(p);
  }
  console.log('Done. Product counts by category:');
  console.log(await Product.aggregate([{$group:{_id:'$category',count:{$sum:1}}}]));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>mongoose.disconnect());
