-- Somente para um banco NOVO na hospedagem de destino.
-- Não apaga nem importa cadastros. Não execute migrações no banco atual sem backup.
CREATE TABLE IF NOT EXISTS inquiries (
  id serial PRIMARY KEY,
  name text NOT NULL,
  phone text NOT NULL,
  service text,
  message text,
  created_at timestamp DEFAULT now()
);
