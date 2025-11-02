import express from 'express';  // lowercase 'e'
import path, {dirname} from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

app.use(express.static(path.join(__dirname,'../public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'))  // Match the path
})

app.listen(PORT, ()=>{
    console.log(`Server running on port: ${PORT}`);
});