migrate((app) => {
  try { app.findCollectionByNameOrId('inquiries'); return; } catch (_) { /* Create only when absent. */ }
  const collection = new Collection({
    name: 'inquiries', type: 'base',
    listRule: null, viewRule: null, createRule: '', updateRule: null, deleteRule: null,
    fields: [
      { name: 'name', type: 'text', required: true, max: 120 },
      { name: 'email', type: 'email', required: true },
      { name: 'company', type: 'text', required: true, max: 200 },
      { name: 'build_type', type: 'select', required: true, maxSelect: 1, values: ['Web app', 'Mobile app', 'Website', 'Not sure yet'] },
      { name: 'budget', type: 'select', required: true, maxSelect: 1, values: ['$10k–$25k', '$25k–$50k', '$50k–$100k', '$100k+'] },
      { name: 'message', type: 'text', required: true, max: 4000 },
      { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
      { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
    ],
  });
  app.save(collection);
}, (app) => { app.delete(app.findCollectionByNameOrId('inquiries')); });
