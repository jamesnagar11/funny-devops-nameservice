import express from 'express';
import { getKeyPairs, map, UserKeyPair } from './lib/utils.js';
import { Player } from './lib/schema.js';

const app = express();

const PORT = 8000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('welcome to name service')
})
app.get('/put', (req, res) => {
    const { key, value } = req.query;
    if(!key || !value) {
        res.send('Invalid options');
    }
    map.set(key, value);
    res.send('saved your key-pair');
})

app.get('/get/:keyId', (req, res) => {
    const { keyId } = req.params;
    if(!keyId) {
        res.send(`Key doesn't exist`);
    }
    else {
        res.json({value: map.get(keyId)});
    }
})

app.get('/genkey', async(req, res) => {
    const obj: UserKeyPair = getKeyPairs();
    res.json({PublicKey: obj.getPublicKey(), PrivateKey: obj.getSecretKey()});
})

app.post('/hitme', async(req, res) => {
    try {
        const body = req.body;
        const result = Player.safeParse(body);
        if(result.success) {
            res.json({success: true, message: 'Registered', body: result.data});
        }
        else {
            res.json({success: false, message: "invalid paramters"});
        }
    } catch (error) {
        res.json({success: false, message: 'Internal Server Error'});
    }
})

app.listen(PORT, () => console.log(`Started running on port : ${PORT}`))