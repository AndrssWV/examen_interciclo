import fs from 'fs';
import db from './database.js';

const schema = fs.readFileSync('./db/tabla.sql', 'utf-8');
db.exec(schema);