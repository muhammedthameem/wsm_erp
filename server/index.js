import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
const port = Number(process.env.PORT || 3002);
const jwtSecret = process.env.JWT_SECRET || 'replace-this-development-secret';

app.use(cors());
app.use(express.json());

const schemaOptions = { timestamps: true, versionKey: false };
const User = mongoose.model('User', new mongoose.Schema({ name: { type: String, required: true }, email: { type: String, required: true, unique: true, lowercase: true }, password: { type: String, required: true }, role: { type: String, default: 'admin' } }, schemaOptions));
const Category = mongoose.model('Category', new mongoose.Schema({ name: { type: String, required: true, unique: true, trim: true }, description: { type: String, default: '' } }, schemaOptions));
const Color = mongoose.model('Color', new mongoose.Schema({ name: { type: String, required: true, unique: true, trim: true } }, schemaOptions));
const Product = mongoose.model('Product', new mongoose.Schema({ name: { type: String, required: true }, sku: { type: String, required: true, unique: true }, barcode: String, brand: String, category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' }, unit: { type: String, default: 'Piece' }, purchasePrice: { type: Number, default: 0 }, sellingPrice: { type: Number, default: 0 }, stock: { type: Number, default: 0 }, minimumStock: { type: Number, default: 0 }, description: String, status: { type: String, enum: ['active', 'inactive'], default: 'active' } }, schemaOptions));
const Customer = mongoose.model('Customer', new mongoose.Schema({ shopName: { type: String, required: true }, ownerName: { type: String, required: true }, mobile: String, city: String, creditLimit: { type: Number, default: 0 }, balance: { type: Number, default: 0 }, status: { type: String, enum: ['active', 'inactive'], default: 'active' } }, schemaOptions));
const Invoice = mongoose.model('Invoice', new mongoose.Schema({ invoiceNumber: { type: String, required: true, unique: true }, customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, amount: { type: Number, required: true }, paidAmount: { type: Number, default: 0 }, date: { type: Date, default: Date.now }, status: { type: String, enum: ['completed', 'pending', 'overdue'], default: 'pending' } }, schemaOptions));
const Payment = mongoose.model('Payment', new mongoose.Schema({ invoice: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice', required: true }, customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, amount: { type: Number, required: true }, paymentDate: { type: Date, default: Date.now }, paymentMethod: { type: String, enum: ['cash', 'credit', 'check', 'transfer'], default: 'cash' } }, schemaOptions));

const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Authentication required' });
  try { req.user = jwt.verify(token, jwtSecret); next(); } catch { return res.status(401).json({ message: 'Invalid or expired token' }); }
};
const asyncRoute = handler => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));
app.post('/api/auth/login', asyncRoute(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Invalid email or password' });
  const token = jwt.sign({ sub: user._id.toString(), role: user.role }, jwtSecret, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
  res.json({ token, user: publicUser(user) });
}));
app.get('/api/auth/me', authenticate, asyncRoute(async (req, res) => {
  const user = await User.findById(req.user.sub); if (!user) return res.status(404).json({ message: 'User not found' }); res.json({ user: publicUser(user) });
}));

function crud(path, Model, populate = '') {
  app.get(`/api/${path}`, authenticate, asyncRoute(async (_, res) => res.json(await Model.find().populate(populate).sort({ createdAt: -1 }))));
  app.get(`/api/${path}/:id`, authenticate, asyncRoute(async (req, res) => { const item = await Model.findById(req.params.id).populate(populate); if (!item) return res.status(404).json({ message: 'Not found' }); res.json(item); }));
  app.post(`/api/${path}`, authenticate, asyncRoute(async (req, res) => res.status(201).json(await Model.create(req.body))));
  app.put(`/api/${path}/:id`, authenticate, asyncRoute(async (req, res) => { const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!item) return res.status(404).json({ message: 'Not found' }); res.json(item); }));
  app.delete(`/api/${path}/:id`, authenticate, asyncRoute(async (req, res) => { const item = await Model.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ message: 'Not found' }); res.status(204).end(); }));
}
crud('categories', Category);
crud('colors', Color);
crud('products', Product, 'category');
crud('customers', Customer);
crud('invoices', Invoice, 'customer');
crud('payments', Payment, 'invoice customer');

app.get('/api/dashboard', authenticate, asyncRoute(async (_, res) => {
  const [productCount, categoryCount, customerCount, invoiceTotals, recentInvoices] = await Promise.all([
    Product.countDocuments(), Category.countDocuments(), Customer.countDocuments(),
    Invoice.aggregate([{ $group: { _id: null, sales: { $sum: '$amount' } } }]),
    Invoice.find().populate('customer').sort({ createdAt: -1 }).limit(5),
  ]);
  res.json({ stats: { productCount, categoryCount, customerCount, totalSales: invoiceTotals[0]?.sales || 0 }, recentInvoices });
}));

app.use((err, _, res, __) => { if (err.code === 11000) return res.status(409).json({ message: 'A record with that value already exists' }); res.status(500).json({ message: err.message || 'Server error' }); });

async function seed() {
  if (await User.exists({ email: 'admin@wsm.com' })) return;
  await User.create({ name: 'Admin User', email: 'admin@wsm.com', password: await bcrypt.hash('admin123', 12), role: 'admin' });
  const categories = await Category.insertMany([{ name: 'Apparel', description: 'Clothing items' }, { name: 'Footwear', description: 'Shoes and sandals' }, { name: 'Accessories', description: 'Belts, bags, etc.' }]);
  await Product.insertMany([{ name: 'Premium Cotton T-Shirt', sku: 'APP0001', category: categories[0]._id, purchasePrice: 150, sellingPrice: 350, stock: 150 }, { name: 'Denim Jeans', sku: 'APP0002', category: categories[0]._id, purchasePrice: 400, sellingPrice: 900, stock: 75 }, { name: 'Sports Shoes', sku: 'FOO0001', category: categories[1]._id, purchasePrice: 800, sellingPrice: 1500, stock: 12 }]);
}

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/wholesale_management').then(async () => { await seed(); app.listen(port, () => console.log(`API listening on http://localhost:${port}`)); }).catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
