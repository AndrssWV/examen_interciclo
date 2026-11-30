import express from 'express';
import cors from 'cors';
import db from './db/database.js';
//import { reservaRoutes } from './routes/reservas.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/reservas', (req, res) => {
  const query = db.prepare(`select * from reservas;`).all();
  res.json(query);
});

app.post('/reserva', (req, res) => {
  const { codigo, huesped, alojamiento, noches, tarifa } = req.body;

  var codigoConfirmacion = '';

  var total = 0;
  if (noches > 0 && tarifa >= 0) {
    var desc = noches > 7? 0.9 : 1;
    total = (noches * tarifa) * desc;
  }

  if (total < 0)
    total = 0;

  const info = db.prepare(`
    insert into reservas (codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(codigo, huesped, alojamiento, noches, tarifa, total, codigoConfirmacion);

  res.status(201).json({ estado: 'correcto' });
});

app.listen(3000, () => console.log('API corriendo en http://localhost:3000'));