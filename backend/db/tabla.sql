CREATE TABLE IF NOT EXISTS reservas (
  codigo string primary key,
  huesped string not null,
  alojamiento string not null,
  noches integer check(noches > 0) not null,
  tarifa_noche integer check(tarifa_noche >= 0) not null,
  total integer,
  codigo_confirmacion string not null
);