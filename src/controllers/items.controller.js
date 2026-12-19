const { pool } = require('../config/db');

const ALLOWED_CONDITIONS = ['new', 'like_new', 'good', 'fair', 'poor'];
const ALLOWED_STATUSES = ['available', 'reserved', 'sold'];

const ITEM_COLUMNS =
  'id, title, category, price, `condition`, description, seller_contact, status, created_at, updated_at';

function parseItemId(rawId) {
  if (!/^\d+$/.test(String(rawId))) {
    return null;
  }
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validateItemPayload(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0) {
      errors.push('title is required and must be a non-empty string');
    } else if (body.title.trim().length > 150) {
      errors.push('title must be 150 characters or fewer');
    } else {
      data.title = body.title.trim();
    }
  }

  if (!partial || body.category !== undefined) {
    if (typeof body.category !== 'string' || body.category.trim().length === 0) {
      errors.push('category is required and must be a non-empty string');
    } else if (body.category.trim().length > 80) {
      errors.push('category must be 80 characters or fewer');
    } else {
      data.category = body.category.trim();
    }
  }

  if (!partial || body.price !== undefined) {
    const price = Number(body.price);
    if (body.price === '' || body.price === null || body.price === undefined || Number.isNaN(price) || price < 0) {
      errors.push('price must be a non-negative number');
    } else {
      data.price = Number(price.toFixed(2));
    }
  }

  if (body.condition !== undefined) {
    if (!ALLOWED_CONDITIONS.includes(body.condition)) {
      errors.push(`condition must be one of: ${ALLOWED_CONDITIONS.join(', ')}`);
    } else {
      data.condition = body.condition;
    }
  } else if (!partial) {
    data.condition = 'good';
  }

  if (body.description !== undefined) {
    if (body.description !== null && typeof body.description !== 'string') {
      errors.push('description must be a string or null');
    } else {
      data.description = body.description === null ? null : body.description.trim();
    }
  } else if (!partial) {
    data.description = null;
  }

  if (!partial || body.seller_contact !== undefined) {
    if (typeof body.seller_contact !== 'string' || body.seller_contact.trim().length === 0) {
      errors.push('seller_contact is required and must be a non-empty string');
    } else if (body.seller_contact.trim().length > 120) {
      errors.push('seller_contact must be 120 characters or fewer');
    } else {
      data.seller_contact = body.seller_contact.trim();
    }
  }

  if (body.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(body.status)) {
      errors.push(`status must be one of: ${ALLOWED_STATUSES.join(', ')}`);
    } else {
      data.status = body.status;
    }
  } else if (!partial) {
    data.status = 'available';
  }

  return { errors, data };
}

// GET /api/items
async function getAllItems(req, res, next) {
  try {
    const { category, status } = req.query;
    const conditions = [];
    const params = [];

    if (category) {
      conditions.push('category = ?');
      params.push(String(category).trim());
    }

    if (status) {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({
          error: `Invalid status filter. Allowed values: ${ALLOWED_STATUSES.join(', ')}`,
        });
      }
      conditions.push('status = ?');
      params.push(status);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.query(
      `SELECT ${ITEM_COLUMNS} FROM items ${whereClause} ORDER BY created_at DESC, id DESC`,
      params
    );

    return res.status(200).json({
      count: rows.length,
      data: rows,
    });
  } catch (err) {
    return next(err);
  }
}

// GET /api/items/:id
async function getItemById(req, res, next) {
  try {
    const id = parseItemId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid item ID' });
    }

    const [rows] = await pool.query(
      `SELECT ${ITEM_COLUMNS} FROM items WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }

    return res.status(200).json({ data: rows[0] });
  } catch (err) {
    return next(err);
  }
}

// POST /api/items
async function createItem(req, res, next) {
  try {
    const { errors, data } = validateItemPayload(req.body, { partial: false });
    if (errors.length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    const [result] = await pool.query(
      `INSERT INTO items (title, category, price, \`condition\`, description, seller_contact, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.category,
        data.price,
        data.condition,
        data.description,
        data.seller_contact,
        data.status,
      ]
    );

    const [rows] = await pool.query(
      `SELECT ${ITEM_COLUMNS} FROM items WHERE id = ?`,
      [result.insertId]
    );

    return res.status(201).json({
      message: 'Item created',
      data: rows[0],
    });
  } catch (err) {
    return next(err);
  }
}

async function updateItem(req, res, next, { partial }) {
  try {
    const id = parseItemId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid item ID' });
    }

    const { errors, data } = validateItemPayload(req.body, { partial });
    if (errors.length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    const entries = Object.entries(data);
    if (entries.length === 0) {
      return res.status(400).json({ error: 'At least one field must be provided for update' });
    }

    const setClause = entries
      .map(([field]) => (field === 'condition' ? '`condition` = ?' : `${field} = ?`))
      .join(', ');
    const params = entries.map(([, value]) => value);
    params.push(id);

    const [result] = await pool.query(
      `UPDATE items SET ${setClause} WHERE id = ?`,
      params
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const [rows] = await pool.query(
      `SELECT ${ITEM_COLUMNS} FROM items WHERE id = ?`,
      [id]
    );

    return res.status(200).json({
      message: 'Item updated',
      data: rows[0],
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/items/:id
function replaceItem(req, res, next) {
  return updateItem(req, res, next, { partial: false });
}

// PATCH /api/items/:id
function patchItem(req, res, next) {
  return updateItem(req, res, next, { partial: true });
}

// DELETE /api/items/:id
async function deleteItem(req, res, next) {
  try {
    const id = parseItemId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid item ID' });
    }

    const [result] = await pool.query('DELETE FROM items WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }

    return res.status(200).json({
      message: 'Item deleted',
      id,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  replaceItem,
  patchItem,
  deleteItem,
};