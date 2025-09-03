const express = require('express');
const router = express.Router();
const Bug = require('../models/Bug');

router.get('/', async (req, res) => {
  try {
    const { status, priority, assignedTo, createdBy, q, page = 1, limit = 50 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assignedTo) filter.assignedTo = assignedTo;
    if (createdBy) filter.createdBy = createdBy;
    if (q) {
      const rx = new RegExp(q, 'i');
      filter.$or = [{ title: rx }, { description: rx }];
    }

    const pg = Math.max(parseInt(page, 10) || 1, 1);
    const lim = Math.max(parseInt(limit, 10) || 50, 1);
    const skip = (pg - 1) * lim;

    const [items, total] = await Promise.all([
      Bug.find(filter).sort({ createdAt: -1 }).skip(skip).limit(lim),
      Bug.countDocuments(filter),
    ]);

    res.set('X-Total-Count', String(total));
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) return res.status(404).json({ error: 'Bug not found' });
    res.json(bug);
  } catch {
    res.status(400).json({ error: 'Invalid id' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, description, priority, assignedTo, createdBy, status } = req.body;
    if (!title || !description || !createdBy) {
      return res.status(400).json({ error: 'title, description, and createdBy are required' });
    }
    const bug = await Bug.create({ title, description, priority, assignedTo, createdBy, status });
    res.status(201).json(bug);
  } catch (error) {
    if (error.name === 'ValidationError') return res.status(400).json({ error: error.message });
    res.status(500).json({ error: error.message });
  }
});

router.post('/create', async (req, res) => {
  try {
    const bug = await Bug.create(req.body);
    res.status(201).json(bug);
  } catch (error) {
    if (error.name === 'ValidationError') return res.status(400).json({ error: error.message });
    res.status(500).json({ error: error.message });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const allowed = ['title', 'description', 'status', 'priority', 'assignedTo', 'createdBy'];
    const update = {};
    for (const k of allowed) if (k in req.body) update[k] = req.body[k];

    const bug = await Bug.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!bug) return res.status(404).json({ error: 'Bug not found' });
    res.json(bug);
  } catch (error) {
    if (error.name === 'ValidationError') return res.status(400).json({ error: error.message });
    res.status(400).json({ error: 'Invalid id' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) return res.status(404).json({ error: 'Bug not found' });
    res.status(204).end();
  } catch {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
