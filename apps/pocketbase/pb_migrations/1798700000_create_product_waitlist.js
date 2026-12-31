/// <reference path="../pb_data/types.d.ts" />
// Waitlist sign-ups for Shipping Labs products (first: ChatKeep, /products/chatkeep-extension).
// Public create only; nobody can list or read entries without superuser access.
migrate((app) => {
  try { app.findCollectionByNameOrId('product_waitlist'); return; } catch (_) { /* Create only when absent. */ }
  const collection = new Collection({
    name: 'product_waitlist', type: 'base',
    listRule: null, viewRule: null, createRule: '', updateRule: null, deleteRule: null,
    fields: [
      { name: 'product', type: 'select', required: true, maxSelect: 1, values: ['chatkeep'] },
      { name: 'email', type: 'email', required: true },
      { name: 'uses', type: 'text', required: false, max: 200 },
      { name: 'would_pay', type: 'bool', required: false },
      { name: 'source', type: 'text', required: false, max: 60 },
      { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
      { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
    ],
  });
  app.save(collection);
}, (app) => { app.delete(app.findCollectionByNameOrId('product_waitlist')); });
