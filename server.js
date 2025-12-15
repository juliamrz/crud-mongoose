require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const Good = require('./models/good');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Connect to MongoDB
connectDB();

// Routes
app.get('/', async (req, res) => {
  try {
    const goods = await Good.find({ show: { $in: [true, undefined] } });
    res.render('index', {
      title: 'CRUD App',
      message: 'All documents from MongoDB:',
      documents: goods
    });
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).render('index', {
      title: 'Error',
      message: 'Something went wrong while fetching documents.',
      documents: []
    });
  }
});

app.get('/create', (req, res) => {
  res.render('create', {
    title: 'Create Document',
    action: 'create'
  });
});

app.post('/create', async (req, res) => {
  try {
    const result = await Good.create({
      title: req.body.title,
      url: req.body.url,
      image: req.body.image,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      show: true,
    });
    console.log('Document inserted:', result._id);

    res.redirect('/');
  } catch (error) {
    console.error('Error creating document:', error);
    res.status(500).render('create', {
      title: 'Create Document',
      error: 'Error creating document. Please try again.'
    });
  }
});

//http://localhost:4000/update/69367f3c47bff227ba2c3d53

app.get('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send('ID is required');
    }

    const document = await Good.findById(id);

    if (!document) {
      return res.status(404).send('Document not found');
    }

    res.render('update', {
      title: 'Update Document',
      doc: document,
      action: 'update'
    });
  } catch (error) {
    console.error('Error fetching document:', error);
    res.status(500).send('Error fetching document');
  }
});

app.post('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send('ID is required');
    }

    const updateData = {
      title: req.body.title,
      url: req.body.url,
      image: req.body.image,
      price: parseFloat(req.body.price),
      stock: parseInt(req.body.stock),
      show: true,
    };

    const updatedDoc = await Good.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedDoc) {
      return res.status(404).send('Document not found');
    }

    console.log('Document updated:', id);
    res.redirect('/');
  } catch (error) {
    console.error('Error updating document:', error);
    res.status(500).send('Error updating document');
  }
});

app.post('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send('ID is required');
    }

    const deletedDoc = await Good.findByIdAndDelete(id);

    if (!deletedDoc) {
      return res.status(404).send('Document not found');
    }

    console.log('Document deleted:', id);
    res.redirect('/');
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).send('Error deleting document');
  }
});

app.post('/safe-delete/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send('ID is required');
    }

    const updatedDoc = await Good.findByIdAndUpdate(
      id,
      { show: false },
      { new: true }
    );

    if (!updatedDoc) {
      return res.status(404).send('Document not found');
    }

    console.log('Document soft deleted (show=false):', id);
    res.redirect('/');
  } catch (error) {
    console.error('Error soft deleting document:', error);
    res.status(500).send('Error soft deleting document');
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
