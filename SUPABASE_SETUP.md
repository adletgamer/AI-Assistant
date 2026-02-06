# Configuración de Supabase para MangoChain AI

## 1. Crear proyecto

1. Ve a [supabase.com](https://supabase.com) e inicia sesión.
2. Crea un nuevo proyecto (o usa uno existente).
3. Guarda la **URL** y la **anon key** en Settings > API.

## 2. Crear tabla lotes

1. En el dashboard, ve a **SQL Editor**.
2. Ejecuta el contenido de `supabase/migrations/001_create_lotes.sql`.

## 3. Crear bucket de Storage

1. Ve a **Storage** > **New bucket**.
2. Nombre: `fotos-lotes`.
3. Marca **Public bucket** para que las fotos tengan URL pública.
4. Crea el bucket.
5. En el bucket, ve a **Policies** y crea dos políticas con el SQL Editor:
   - Para permitir subir: `CREATE POLICY "Allow public upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'fotos-lotes');`
   - Para permitir leer: `CREATE POLICY "Allow public read" ON storage.objects FOR SELECT USING (bucket_id = 'fotos-lotes');`

## 4. Variables de entorno

Copia `.env.example` a `.env.local` y rellena los valores de Supabase (y OpenAI).
