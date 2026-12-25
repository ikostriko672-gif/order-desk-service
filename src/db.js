// In-memory store for local work
const table = () => {
  const rows = [];
  return {
    create: async (row) => { rows.push({ id: rows.length + 1, ...row }); return rows[rows.length - 1]; },
    all: async () => rows,
  };
};

module.exports = { orders: table(), holds: table(), shipments: table(), pickups: table() };
